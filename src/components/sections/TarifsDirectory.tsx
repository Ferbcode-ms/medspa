"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PricingCategory } from "@/data/pages";
import { Heading } from "@/components/ui/Heading";

interface TarifsDirectoryProps {
  categories: readonly PricingCategory[];
}

export function TarifsDirectory({ categories }: TarifsDirectoryProps) {
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? "");

  useEffect(() => {
    const sections = categories
      .map((cat) => document.getElementById(cat.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -68% 0px",
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [categories]);

  return (
    <div className="w-full border-b-[0.5px] border-[var(--brand-pure-black)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Sticky Directory Navigation */}
        <aside className="px-5 pt-10 pb-4 md:px-10 lg:col-span-4 lg:py-14">
          <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
            <Heading as="h1" variant="page" className="text-[var(--brand-deep-black)]">
              Tarifs
            </Heading>

            {/* Desktop Vertical Nav with Active Arrow Indicator */}
            <nav
              aria-label="Catégories de tarifs"
              className="mt-12 hidden flex-col items-start gap-2.5 lg:flex"
            >
              {categories.map((cat) => {
                const isActive = cat.id === activeId;
                return (
                  <a
                    key={cat.id}
                    href={`#${cat.id}`}
                    onClick={() => setActiveId(cat.id)}
                    className={cn(
                      "group inline-flex items-center font-sans text-[0.92rem] leading-[1.5] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]",
                      isActive
                        ? "font-medium text-[var(--brand-deep-black)]"
                        : "font-light text-[var(--brand-deep-black)]/80 hover:text-[var(--brand-deep-black)]"
                    )}
                  >
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className={cn(
                        "h-4 shrink-0 transition-all duration-200",
                        isActive ? "mr-2.5 w-4 opacity-100" : "mr-0 w-0 opacity-0"
                      )}
                    />
                    <span>{cat.title}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Mobile/Tablet Horizontal Sticky Jump Bar */}
        <nav
          aria-label="Catégories de tarifs mobile"
          className="sticky top-[var(--header-height)] z-20 flex gap-3 overflow-x-auto border-y-[0.5px] border-[var(--brand-pure-black)] bg-[var(--brand-cream-white)] px-5 py-3 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                onClick={() => setActiveId(cat.id)}
                className={cn(
                  "inline-flex shrink-0 items-center whitespace-nowrap rounded-[var(--radius-pill)] border-[0.5px] px-4 py-1.5 font-display text-[0.72rem] uppercase transition-colors duration-200",
                  isActive
                    ? "border-[var(--brand-deep-black)] bg-[var(--brand-deep-black)] text-[var(--brand-cream-white)]"
                    : "border-[var(--brand-deep-black)]/40 text-[var(--brand-deep-black)]"
                )}
              >
                {cat.title}
              </a>
            );
          })}
        </nav>

        {/* Right Hairline-Divided Pricing Tables */}
        <div className="px-5 py-10 md:px-10 lg:col-span-8 lg:border-l-[0.5px] lg:border-[var(--brand-pure-black)] lg:px-12 lg:py-16">
          <div className="space-y-16 lg:space-y-24">
            {categories.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-[calc(var(--header-height)+4.5rem)] lg:scroll-mt-[calc(var(--header-height)+2rem)]"
              >
                <h2 className="mb-5 font-display text-[1.1rem] font-medium text-[var(--brand-deep-black)] md:text-[1.25rem]">
                  {category.title}
                </h2>

                <div className="border-b-[0.5px] border-[var(--brand-pure-black)]">
                  {category.items.map((item) => (
                    <div
                      key={item.label}
                      className="border-t-[0.5px] border-[var(--brand-pure-black)] py-4"
                    >
                      {item.subRows ? (
                        <div>
                          <div className="mb-2.5 font-sans text-[0.9rem] font-normal text-[var(--brand-deep-black)]">
                            {item.label}
                          </div>
                          <div className="space-y-1.5">
                            {item.subRows.map((sub) => (
                              <div
                                key={sub.label}
                                className="flex items-baseline justify-between gap-4 font-sans text-[0.88rem] font-light text-[var(--brand-deep-black)]/90"
                              >
                                <span>{sub.label}</span>
                                <span className="shrink-0 text-right">{sub.price}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-baseline justify-between gap-4 font-sans text-[0.9rem] font-normal text-[var(--brand-deep-black)]">
                          <span>{item.label}</span>
                          <span className="shrink-0 text-right font-light">{item.price}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

