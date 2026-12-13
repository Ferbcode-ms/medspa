import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutionCategories } from "@/config/site";
import { solutionCategoryOverviews } from "@/data/catalog";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore all medical aesthetic protocols at Solenne in Bastia: injectables, aesthetic medicine, lasers, permanent hair removal, and hair transplantation.",
  alternates: {
    canonical: "/categorie-solutions",
  },
};

export default function SolutionsIndexPage() {
  return (
    <main className="bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]">
      {/* Top 6-Category Editorial Visual Grid */}
      <Section surface="cream" className="px-4 pt-10 pb-16 md:px-6 md:pt-14 md:pb-24">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <Heading as="h1" variant="display" className="text-[var(--brand-deep-black)]">
            Our Solutions
          </Heading>
          <p className="max-w-[440px] font-sans text-[0.9rem] font-light leading-[1.5] text-[var(--brand-deep-black)]/80">
            Six pillars of medical aesthetic expertise brought together to address every indication
            with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {solutionCategoryOverviews.map((cat, idx) => (
            <Link
              key={cat.id}
              href={`#${cat.id}`}
              className="group flex flex-col gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-cherry-red)]"
            >
              <div className="relative aspect-[10/13] w-full overflow-hidden bg-[var(--brand-sand-stone)]/30">
                <Image
                  src={cat.image.src}
                  alt={cat.image.alt}
                  fill
                  priority={idx < 3}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b-[0.5px] border-[var(--brand-pure-black)]/40 pb-2">
                <span className="font-display text-[0.82rem] font-normal uppercase text-[var(--brand-deep-black)]">
                  {cat.title}
                </span>
                <span className="font-sans text-[0.78rem] font-light text-[var(--brand-deep-black)]/70">
                  {cat.index}
                </span>
              </div>
              <p className="font-sans text-[0.85rem] font-light leading-[1.5] text-[var(--brand-deep-black)]/80">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Complete Category & Treatment Directory (Anchor targets for MegaMenu) */}
      <Section
        surface="cream"
        hairlineTop
        className="px-4 py-16 md:px-6 md:py-24"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
          {solutionCategories.map((cat) => {
            const anchorId = cat.anchorHref.split("#")[1] ?? cat.title.toLowerCase();
            return (
              <div
                key={cat.title}
                id={anchorId}
                className="scroll-mt-[calc(var(--header-height)+2rem)] border-t-[0.5px] border-[var(--brand-pure-black)] pt-6"
              >
                <h2 className="mb-5 font-display text-[1rem] font-normal uppercase text-[var(--brand-deep-black)]">
                  {cat.title}
                </h2>
                <ul className="space-y-2.5">
                  {cat.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-2 font-sans text-[0.92rem] font-light text-[var(--brand-deep-black)] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]"
                      >
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 opacity-50 transition-transform duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                          strokeWidth={1.25}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>
    </main>
  );
}

