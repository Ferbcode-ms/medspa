"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { plannedAssets } from "@/config/assets";
import { siteConfig } from "@/config/site";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";
import { BrandWordmark } from "@/components/ui/BrandWordmark";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const parallaxImgRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    return createGsapContext(rootRef.current, () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (imageWrapRef.current) {
        tl.from(
          imageWrapRef.current,
          { scale: 1.06, duration: 1.25, clearProps: "transform" },
          0
        );
      }

      const textTargets = [
        wordmarkRef.current,
        metaRef.current,
        taglineRef.current,
      ].filter(Boolean);

      if (textTargets.length > 0) {
        tl.from(
          textTargets,
          {
            y: 22,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
            clearProps: "transform,opacity",
          },
          0.15
        );
      }

      if (parallaxImgRef.current && rootRef.current) {
        gsap.to(parallaxImgRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label={`${siteConfig.brandName} — ${siteConfig.locationLabel}`}
      className="relative w-full overflow-hidden bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)] h-[calc(100svh-var(--header-height))] min-h-[540px] md:min-h-[580px] max-h-[920px]"
    >
      {/* Full-Bleed Macro Editorial Portrait */}
      <div
        ref={imageWrapRef}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <div ref={parallaxImgRef} className="relative h-[112%] w-full -top-[4%]">
          <Image
            src={plannedAssets.hero.src}
            alt={plannedAssets.hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_28%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent"
        />
      </div>

      {/* Bottom Editorial Overlay */}
      <div className="relative z-10 flex h-full w-full flex-col justify-end px-5 pb-5 md:px-8 md:pb-8">
        <div className="flex w-full flex-col gap-5 lg:flex-row lg:items-start lg:gap-16 xl:gap-20">
          {/* Left Column (70% on Desktop): Giant Wordmark + 3-Part Metadata */}
          <div className="flex w-full flex-col items-center gap-3 md:gap-4 lg:w-[70%] lg:items-stretch">
            <div
              ref={wordmarkRef}
              className="w-full max-w-[953px] text-[var(--brand-cream-white)]"
            >
              <h1 className="sr-only">
                {siteConfig.brandName} — {siteConfig.specialties.join(", ")}
              </h1>
              <BrandWordmark />
            </div>

            <div
              ref={metaRef}
              className="flex w-full max-w-[953px] flex-col items-center gap-0.5 text-center md:flex-row md:items-center md:justify-between md:text-left"
            >
              {siteConfig.specialties.map((label) => (
                <span
                  key={label}
                  className="font-display text-[0.75rem] md:text-[0.8rem] font-normal uppercase leading-[1.5] text-[var(--brand-cream-white)]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Editorial Tagline */}
          <div className="w-full text-center lg:w-[220px] lg:pt-2 lg:text-left">
            <p
              ref={taglineRef}
              className="mx-auto max-w-[260px] font-display text-[0.85rem] md:text-[0.9rem] font-normal leading-[1.5] text-[var(--brand-cream-white)] lg:mx-0"
            >
              {siteConfig.tagline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
