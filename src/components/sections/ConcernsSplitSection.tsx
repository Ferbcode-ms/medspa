"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { concernsSplitItems } from "@/data/homepage";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";
import { AppLink } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";

export function ConcernsSplitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mountedIndices, setMountedIndices] = useState<number[]>([0]);

  const activateIndex = (idx: number) => {
    setActiveIndex(idx);
    setMountedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

    return createGsapContext(sectionRef.current, () => {
      const items = listRef.current?.querySelectorAll("li");
      if (items && items.length > 0) {
        gsap.from(items, {
          y: 16,
          opacity: 0,
          duration: 0.7,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }
    });
  }, []);

  return (
    <Section
      ref={sectionRef}
      surface="cream"
      hairlineTop
      hairlineBottom
      className="grid grid-cols-1 lg:h-[90vh] lg:min-h-[680px] lg:max-h-[860px] xl:min-h-[760px] lg:grid-cols-2"
    >
      {/* Left Column: Crossfading Editorial Portrait Stack (lazy-mounted on interaction) */}
      <div className="relative h-[400px] w-full overflow-hidden sm:h-[520px] lg:h-full">
        {concernsSplitItems.map((item, idx) => {
          if (!mountedIndices.includes(idx)) return null;
          return (
            <div
              key={`${item.index}-${item.href}`}
              aria-hidden={idx !== activeIndex}
              className={cn(
                "absolute inset-0 h-full w-full transition-opacity duration-400 ease-out",
                idx === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"
              )}
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          );
        })}
      </div>

      {/* Right Column: Centered Numbered 1-10 Index */}
      <div className="flex flex-col items-center justify-center px-4 py-12 sm:px-6 md:px-10 lg:py-14">
        <ul ref={listRef} className="flex flex-col items-center gap-2.5 text-center lg:gap-1.5">
          {concernsSplitItems.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={item.index}>
                <Link
                  href={item.href}
                  prefetch={false}
                  onMouseEnter={() => activateIndex(idx)}
                  onFocus={() => activateIndex(idx)}
                  className={cn(
                    "inline-flex items-baseline justify-center gap-1.5 py-0.5 transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-cherry-red)] lg:py-0",
                    isActive ? "opacity-100" : "opacity-85 hover:opacity-100"
                  )}
                >
                  <span className="font-sans text-[0.72rem] md:text-[0.8rem] font-normal leading-[1.5] -translate-y-1.5 sm:-translate-y-2">
                    {item.index}
                  </span>
                  <span
                    className={cn(
                      "font-display text-[1.05rem] min-[390px]:text-[1.2rem] sm:text-[1.4rem] lg:text-[1.3rem] xl:text-[1.6rem] font-light uppercase leading-[1.4] text-[var(--brand-deep-black)]",
                      isActive && "underline decoration-[0.5px] underline-offset-4"
                    )}
                  >
                    {item.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-10">
          <AppLink href="/categorie-preocupations" pillVariant="outline-dark">
            View All Concerns
          </AppLink>
        </div>
      </div>
    </Section>
  );
}
