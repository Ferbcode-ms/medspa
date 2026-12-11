"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { solutionsCarouselItems } from "@/data/homepage";
import { createGsapContext, gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { AppLink } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";

export function SolutionsCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.min(416, Math.round(track.clientWidth * 0.75));
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (direction === 1 && track.scrollLeft >= maxScroll - 8) {
      track.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (direction === -1 && track.scrollLeft <= 8) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
      return;
    }
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

    return createGsapContext(sectionRef.current, () => {
      const cards = trackRef.current?.querySelectorAll("[data-solution-card]");
      if (cards && cards.length > 0) {
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top 84%",
            once: true,
          },
        });
      }

      if (sectionRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 20%",
          onEnter: () => setInView(true),
          onEnterBack: () => setInView(true),
          onLeave: () => setInView(false),
          onLeaveBack: () => setInView(false),
        });
      }
    });
  }, []);

  useEffect(() => {
    if (!inView || isPaused || prefersReducedMotion()) return;

    const timer = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;

      if (track.scrollLeft >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: 416, behavior: "smooth" });
      }
    }, 2600);

    return () => clearInterval(timer);
  }, [inView, isPaused]);

  return (
    <Section
      ref={sectionRef}
      surface="cream"
      className="pt-8 pb-20 md:pt-16 md:pb-52"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Horizontal Editorial Card Track */}
      <div
        ref={trackRef}
        aria-label="Catégories de solutions"
        className="flex gap-4 overflow-x-auto px-4 pb-2 md:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {solutionsCarouselItems.map((item, idx) => (
          <Link
            key={item.href}
            href={item.href}
            data-solution-card
            className="group flex w-[76vw] max-w-[340px] shrink-0 flex-col gap-3 sm:w-[360px] lg:w-[400px]"
          >
            <div className="relative aspect-[10/13] w-full overflow-hidden bg-[var(--brand-sand-stone)]/30">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                loading={idx < 3 ? "eager" : undefined}
                sizes="(max-width: 640px) 76vw, 400px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <span className="font-display text-[0.9rem] font-normal leading-[1.5] text-[var(--brand-deep-black)]">
              {item.title}
            </span>
          </Link>
        ))}
      </div>

      {/* Centered Circular Controls & Primary CTA */}
      <div className="mt-10 flex flex-col items-center gap-8 px-4 md:mt-14">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Solution précédente"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[var(--brand-pure-black)] bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)] transition-colors duration-200 hover:bg-[var(--brand-deep-black)] hover:text-[var(--brand-cream-white)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Solution suivante"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[var(--brand-pure-black)] bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)] transition-colors duration-200 hover:bg-[var(--brand-deep-black)] hover:text-[var(--brand-cream-white)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
          </button>
        </div>

        <AppLink href="/categorie-solutions" pillVariant="outline-dark">
          Voir toutes les solutions
        </AppLink>
      </div>
    </Section>
  );
}
