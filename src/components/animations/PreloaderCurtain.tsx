"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";
import { WaveMonogram } from "@/components/ui/BrandWordmark";

export function PreloaderCurtain() {
  const [visible, setVisible] = useState(true);
  const curtainRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLSpanElement>(null);
  const rightTextRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setVisible(false);
      return;
    }

    let isDisposed = false;
    let loadHandled = false;
    let delayTimer: ReturnType<typeof setTimeout> | null = null;
    const progress = { value: 0 };

    const updateProgressUi = () => {
      if (percentRef.current) {
        percentRef.current.textContent = `${Math.round(progress.value)}%`;
      }
      if (barRef.current) {
        barRef.current.style.width = `${progress.value}%`;
      }
    };

    const completeAndReveal = () => {
      if (isDisposed || loadHandled) return;
      loadHandled = true;

      gsap.to(progress, {
        value: 100,
        duration: 0.3,
        ease: "power2.inOut",
        onUpdate: updateProgressUi,
        onComplete: () => {
          if (isDisposed || !curtainRef.current) {
            if (!isDisposed) setVisible(false);
            return;
          }
          gsap.to(curtainRef.current, {
            yPercent: -100,
            duration: 0.55,
            ease: "power4.inOut",
            force3D: true,
            onComplete: () => {
              if (!isDisposed) setVisible(false);
            },
          });
        },
      });
    };

    const cleanupGsap = createGsapContext(curtainRef.current, () => {
      const tl = gsap.timeline();

      if (logoRef.current) {
        tl.fromTo(
          logoRef.current,
          { scale: 0.92 },
          { scale: 1, duration: 0.5, ease: "power2.out" },
          0
        );
      }

      if (leftTextRef.current) {
        tl.fromTo(
          leftTextRef.current,
          { x: 12 },
          { x: 0, duration: 0.5, ease: "power2.out" },
          0.05
        );
      }

      if (rightTextRef.current) {
        tl.fromTo(
          rightTextRef.current,
          { x: -12 },
          { x: 0, duration: 0.5, ease: "power2.out" },
          0.05
        );
      }

      // Smooth continuous single-ramp progress to 92% while assets settle
      tl.to(
        progress,
        {
          value: 92,
          duration: 0.65,
          ease: "power2.out",
          onUpdate: updateProgressUi,
        },
        0
      );
    });

    const onWindowLoad = () => {
      delayTimer = setTimeout(completeAndReveal, 220);
    };

    if (document.readyState === "complete") {
      delayTimer = setTimeout(completeAndReveal, 350);
    } else {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    const fallbackTimer = setTimeout(completeAndReveal, 1100);

    return () => {
      isDisposed = true;
      window.removeEventListener("load", onWindowLoad);
      if (delayTimer) clearTimeout(delayTimer);
      clearTimeout(fallbackTimer);
      cleanupGsap();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)] pointer-events-none motion-reduce:hidden"
    >
      <div className="flex items-center gap-5 font-display text-[1rem] font-light uppercase tracking-wider">
        <span ref={leftTextRef}>{siteConfig.brandName}</span>
        <div ref={logoRef}>
          <WaveMonogram className="h-5 w-8" />
        </div>
        <span ref={rightTextRef}>Bastia</span>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <span ref={percentRef} className="font-sans text-[0.8rem] font-light tabular-nums">
          0%
        </span>
        <div className="relative h-[1px] w-[200px] overflow-hidden bg-[var(--brand-cream-white)]/25">
          <div
            ref={barRef}
            className="h-full w-0 bg-[var(--brand-cream-white)]"
          />
        </div>
      </div>
    </div>
  );
}

