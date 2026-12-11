"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { TeamDoctor } from "@/data/pages";

interface TeamShowcaseProps {
  doctors: readonly TeamDoctor[];
}

export function TeamShowcase({ doctors }: TeamShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = doctors.length;

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const shift = (delta: -1 | 1) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const slots = [
    { doc: doctors[prevIndex], pos: "side" as const },
    { doc: doctors[activeIndex], pos: "center" as const },
    { doc: doctors[nextIndex], pos: "side" as const },
  ];

  return (
    <div id="equipe-doctors" className="w-full scroll-mt-[calc(var(--header-height)+2rem)]">
      {/* Desktop 3-Up Spotlight + Mobile Single Card */}
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        {slots.map(({ doc, pos }, idx) => (
          <div
            key={`${pos}-${idx}-${doc.name}`}
            className={
              pos === "center"
                ? "mx-auto flex w-full max-w-[360px] flex-col items-center text-center lg:col-span-6 lg:max-w-[440px]"
                : "hidden flex-col items-center text-center opacity-85 transition-opacity duration-300 hover:opacity-100 lg:col-span-3 lg:flex"
            }
          >
            <button
              type="button"
              onClick={() => {
                if (pos === "side") shift(idx === 0 ? -1 : 1);
              }}
              aria-label={pos === "side" ? `Voir ${doc.name}` : doc.name}
              className={
                pos === "side"
                  ? "relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[var(--brand-sand-stone)]/30"
                  : "relative aspect-[3/4] w-full cursor-default overflow-hidden bg-[var(--brand-sand-stone)]/30"
              }
            >
              <Image
                src={doc.image.src}
                alt={doc.image.alt}
                fill
                priority={pos === "center"}
                sizes={
                  pos === "center"
                    ? "(max-width: 1024px) 90vw, 440px"
                    : "280px"
                }
                className="object-cover"
              />
            </button>

            <p className="mt-3 font-display text-[0.9rem] font-normal text-[var(--brand-deep-black)]">
              {doc.name}
            </p>
            {pos === "center" && (
              <p className="mt-1 font-sans text-[0.8rem] font-light text-[var(--brand-deep-black)]/75">
                {doc.role}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Centered Circular Controls */}
      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => shift(-1)}
          aria-label="Praticien précédent"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[var(--brand-pure-black)] bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)] transition-colors duration-200 hover:bg-[var(--brand-deep-black)] hover:text-[var(--brand-cream-white)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => shift(1)}
          aria-label="Praticien suivant"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[var(--brand-pure-black)] bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)] transition-colors duration-200 hover:bg-[var(--brand-deep-black)] hover:text-[var(--brand-cream-white)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

