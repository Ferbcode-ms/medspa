"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { narrativeContent } from "@/data/homepage";
import { createGsapContext, gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { Heading } from "@/components/ui/Heading";
import { AppLink } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

const MAGNET_SPECS = [
  { parallax: 32, magnetRadius: 200, magnetStrength: 0.5 },
  { parallax: 24, magnetRadius: 220, magnetStrength: 0.55 },
  { parallax: 36, magnetRadius: 180, magnetStrength: 0.45 },
] as const;

export function NarrativeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wipeGroupRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [phase, setPhase] = useState<1 | 2>(1);
  const activePhaseRef = useRef<1 | 2>(1);
  const targetPhaseRef = useRef<1 | 2>(1);
  const isAnimatingRef = useRef(false);

  const activeContent =
    phase === 1
      ? {
          eyebrow: narrativeContent.eyebrow,
          statement: narrativeContent.statement,
          ctaLabel: narrativeContent.ctaLabel,
          ctaHref: narrativeContent.ctaHref,
          images: narrativeContent.floatingImages,
        }
      : {
          eyebrow: narrativeContent.teamState.eyebrow,
          statement: narrativeContent.teamState.statement,
          ctaLabel: narrativeContent.teamState.ctaLabel,
          ctaHref: narrativeContent.teamState.ctaHref,
          images: narrativeContent.teamState.floatingImages,
        };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const triggerWipe = (nextPhase: 1 | 2) => {
      targetPhaseRef.current = nextPhase;
      if (isAnimatingRef.current || activePhaseRef.current === nextPhase) return;

      const targets = [
        wipeGroupRef.current,
        ...frameRefs.current.filter(Boolean),
      ].filter(Boolean);

      if (targets.length === 0) {
        activePhaseRef.current = nextPhase;
        setPhase(nextPhase);
        return;
      }

      isAnimatingRef.current = true;
      gsap.to(targets, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.55,
        ease: "power4.inOut",
        onComplete: () => {
          activePhaseRef.current = nextPhase;
          setPhase(nextPhase);
          gsap.fromTo(
            targets,
            { clipPath: "inset(100% 0 0 0)" },
            {
              clipPath: "inset(0 0 0 0)",
              duration: 0.65,
              ease: "power4.inOut",
              clearProps: "clipPath",
              onComplete: () => {
                isAnimatingRef.current = false;
                if (targetPhaseRef.current !== activePhaseRef.current) {
                  triggerWipe(targetPhaseRef.current);
                }
              },
            }
          );
        },
      });
    };

    const cleanupGsap = createGsapContext(section, () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=85%",
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (self.progress > 0.45) {
              triggerWipe(2);
            } else if (self.progress < 0.3) {
              triggerWipe(1);
            }
          },
        });
      });

      mm.add("(max-width: 1023px)", () => {
        if (wipeGroupRef.current) {
          gsap.from(wipeGroupRef.current, {
            y: 24,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              once: true,
            },
          });
        }
      });
    });

    // Desktop hover cursor parallax & magnetic attraction — runs only while in viewport and active
    let rafId = 0;
    const canHover = window.matchMedia("(hover: hover) and (min-width: 1024px)").matches;
    if (canHover) {
      let inView = false;
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let cachedSectionRect = section.getBoundingClientRect();
      let cachedCenters = frameRefs.current.map((el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
      });
      const state = MAGNET_SPECS.map(() => ({ tx: 0, ty: 0 }));

      const refreshRects = () => {
        cachedSectionRect = section.getBoundingClientRect();
        cachedCenters = frameRefs.current.map((el) => {
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
        });
      };

      const tick = () => {
        rafId = 0;
        if (!inView) return;

        const nx =
          (mouseX - cachedSectionRect.left) / (cachedSectionRect.width || window.innerWidth) -
          0.5;
        const ny =
          (mouseY - cachedSectionRect.top) / (cachedSectionRect.height || window.innerHeight) -
          0.5;

        let settled = true;
        frameRefs.current.forEach((el, idx) => {
          if (!el) return;
          const spec = MAGNET_SPECS[idx % MAGNET_SPECS.length];
          const cur = state[idx];
          const center = cachedCenters[idx];

          let mx = 0;
          let my = 0;
          let dist = Infinity;
          if (center) {
            const dx = mouseX - (center.cx + cur.tx);
            const dy = mouseY - (center.cy + cur.ty);
            dist = Math.hypot(dx, dy);
            if (dist < spec.magnetRadius) {
              const pull = (1 - dist / spec.magnetRadius) * spec.magnetStrength;
              mx = dx * pull;
              my = dy * pull;
            }
          }

          const targetX = nx * spec.parallax + mx;
          const targetY = ny * spec.parallax + my;
          const lerp = dist < spec.magnetRadius ? 0.14 : 0.08;
          const nextTx = cur.tx + (targetX - cur.tx) * lerp;
          const nextTy = cur.ty + (targetY - cur.ty) * lerp;

          if (Math.abs(targetX - nextTx) > 0.05 || Math.abs(targetY - nextTy) > 0.05) {
            settled = false;
          }

          cur.tx = nextTx;
          cur.ty = nextTy;
          el.style.transform = `translate3d(${cur.tx.toFixed(2)}px, ${cur.ty.toFixed(2)}px, 0)`;
        });

        if (!settled) {
          rafId = requestAnimationFrame(tick);
        }
      };

      const startLoop = () => {
        if (!inView || rafId) return;
        rafId = requestAnimationFrame(tick);
      };

      const onMouseMove = (event: MouseEvent) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        startLoop();
      };

      const io = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
          if (inView) {
            refreshRects();
            startLoop();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.05 }
      );
      io.observe(section);

      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("resize", refreshRects, { passive: true });

      return () => {
        io.disconnect();
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("resize", refreshRects);
        cleanupGsap();
      };
    }

    return cleanupGsap;
  }, []);

  return (
    <Section
      ref={sectionRef}
      surface="cream"
      className="relative flex min-h-[600px] flex-col items-center justify-center overflow-hidden px-5 py-24 md:py-36 lg:h-[100vh] lg:min-h-[680px] xl:min-h-[760px] lg:py-0"
    >
      {/* Centered Editorial Copy */}
      <div
        ref={wipeGroupRef}
        className="relative z-10 mx-auto flex w-full max-w-[460px] flex-col items-center gap-7 text-center xl:max-w-[580px]"
      >
        <SectionLabel variant="eyebrow">{activeContent.eyebrow}</SectionLabel>

        <Heading as="h2" variant="statement">
          {activeContent.statement}
        </Heading>

        <div className="pt-1">
          <AppLink href={activeContent.ctaHref} pillVariant="outline-dark">
            {activeContent.ctaLabel}
          </AppLink>
        </div>
      </div>

      {/* Single Responsive Set of 3 Floating Frames (Row on <lg, Absolute Parallax on lg+) */}
      <div className="mt-12 grid w-full max-w-[460px] grid-cols-3 gap-3 lg:pointer-events-none lg:static lg:mt-0 lg:max-w-none">
        {activeContent.images.map((img, idx) => (
          <div
            key={`${phase}-${idx}`}
            ref={(el) => {
              frameRefs.current[idx] = el;
            }}
            className={cn(
              "relative aspect-[3/4] w-full overflow-hidden will-change-transform lg:absolute",
              img.desktopClass
            )}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 1023px) 30vw, 160px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
