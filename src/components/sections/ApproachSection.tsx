"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { approachPillars } from "@/data/homepage";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";
import { Heading } from "@/components/ui/Heading";
import { AppLink } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ApproachSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  const current = approachPillars[activeIndex];

  const goTo = useCallback((nextIdx: number, dir: 1 | -1) => {
    setDirection(dir);
    setActiveIndex(
      (nextIdx + approachPillars.length) % approachPillars.length
    );
  }, []);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (prefersReducedMotion()) return;

    return createGsapContext(sectionRef.current, () => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { xPercent: direction * 6, opacity: 0.6 },
          {
            xPercent: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power4.inOut",
            clearProps: "transform,opacity",
          }
        );
      }
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { x: direction * 56, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.95,
            delay: 0.16,
            ease: "power4.inOut",
            clearProps: "transform,opacity",
          }
        );
      }
      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { x: direction * 36, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            delay: 0.22,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }
    });
  }, [activeIndex, direction]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || isPaused || prefersReducedMotion()) return;

    const timer = setInterval(() => {
      goTo(activeIndex + 1, 1);
    }, 5000);

    return () => clearInterval(timer);
  }, [activeIndex, goTo, inView, isPaused]);

  return (
    <Section
      ref={sectionRef}
      surface="cherry"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative flex min-h-[680px] flex-col justify-between overflow-hidden px-5 py-10 text-[var(--brand-pure-white)] md:px-10 md:py-12 lg:h-[100vh] lg:min-h-[680px] lg:max-h-[940px] xl:min-h-[780px]"
    >
      {/* Full-Bleed Atmospheric Backdrop */}
      <div
        ref={bgRef}
        className="absolute -inset-x-[6%] inset-y-0 will-change-transform"
      >
        <Image
          src={current.backgroundImage.src}
          alt={current.backgroundImage.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/25" />
      </div>

      {/* Top-Left Section Eyebrow */}
      <div className="relative z-10">
        <SectionLabel variant="eyebrow" className="text-[var(--brand-cream-white)]">
          Our Approach
        </SectionLabel>
      </div>

      {/* Center Foreground Portrait Card + Right Pillar Title */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-8 py-8 lg:flex-row lg:gap-10 xl:gap-12">
        <div className="hidden lg:block lg:flex-1" aria-hidden="true" />

        <div
          ref={cardRef}
          className="relative aspect-[3/4] w-[250px] shrink-0 overflow-hidden will-change-transform sm:w-[320px] lg:w-[360px] xl:w-[430px]"
        >
          <Image
            src={current.cardImage.src}
            alt={current.cardImage.alt}
            fill
            sizes="(max-width: 640px) 250px, (max-width: 1024px) 320px, (max-width: 1280px) 360px, 430px"
            className="object-cover"
          />
        </div>

        <div
          ref={textRef}
          className="flex w-full flex-col items-center text-center will-change-transform lg:flex-1 lg:items-start lg:text-left"
        >
          <span className="mb-2 font-display text-[0.9rem] font-normal text-[var(--brand-pure-white)]">
            {current.index}
          </span>
          <Heading as="h2" variant="display" className="max-w-[440px] text-[var(--brand-pure-white)]">
            {current.title}
          </Heading>
          <div className="mt-7">
            <AppLink href={current.ctaHref} pillVariant="outline-light">
              {current.ctaLabel}
            </AppLink>
          </div>
        </div>
      </div>

      {/* Bottom-Left Slide Controls */}
      <div className="relative z-10 flex items-center justify-center gap-6 lg:justify-start lg:pl-10 lg:pb-6">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1, -1)}
          aria-label="Previous pillar"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[var(--brand-pure-white)] text-[var(--brand-pure-white)] transition-colors duration-200 hover:bg-[var(--brand-pure-white)] hover:text-[var(--brand-deep-black)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-pure-white)]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => goTo(activeIndex + 1, 1)}
          aria-label="Next pillar"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[var(--brand-pure-white)] text-[var(--brand-pure-white)] transition-colors duration-200 hover:bg-[var(--brand-pure-white)] hover:text-[var(--brand-deep-black)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-pure-white)]"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
        </button>
      </div>
    </Section>
  );
}
