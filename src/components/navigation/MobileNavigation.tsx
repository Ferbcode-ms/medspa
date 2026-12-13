"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  concernNavLinks,
  fullscreenNavItems,
  siteConfig,
  solutionCategories,
} from "@/config/site";
import { BrandWordmark, WaveMonogram } from "@/components/ui/BrandWordmark";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const [hoveredSubmenu, setHoveredSubmenu] = useState<"preoccupations" | "solutions" | null>(
    null
  );
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setHoveredSubmenu(null);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      id="fullscreen-menu"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      aria-hidden={!isOpen}
      className={cn(
        "fixed inset-0 z-[1002] h-[100dvh] w-full overflow-y-auto bg-[var(--brand-cherry-red)] p-4 text-[var(--brand-cream-white)] transition-opacity duration-500 ease-in-out md:p-8",
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      )}
    >
      <div className="flex min-h-full flex-col justify-between gap-10">
        {/* Top Row: Close CTA */}
        <div className="flex items-start justify-end">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="-mr-2 -mt-2 inline-flex min-h-[44px] cursor-pointer items-center px-2 font-display text-[0.7rem] font-light uppercase tracking-normal text-[var(--brand-cream-white)] transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-cream-white)]"
          >
            Close
          </button>
        </div>

        {/* Main Content: Wordmark + Numbered Nav + Sub-menus */}
        <div
          className="flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-20"
          onMouseLeave={() => setHoveredSubmenu(null)}
        >
          <Link
            href="/"
            onClick={onClose}
            className="w-[144px] shrink-0 text-[var(--brand-cream-white)]"
            aria-label={siteConfig.brandName}
          >
            <BrandWordmark />
          </Link>

          <nav aria-label="Fullscreen menu" className="flex w-full max-w-[460px] flex-col gap-3 xl:gap-2">
            {fullscreenNavItems.map((item) => {
              const isHovered = item.menuKey && hoveredSubmenu === item.menuKey;
              return (
                <div key={item.index} className="flex flex-col">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    onMouseEnter={() => setHoveredSubmenu(item.menuKey ?? null)}
                    onFocus={() => setHoveredSubmenu(item.menuKey ?? null)}
                    className="group flex items-baseline gap-3 py-0.5 text-[var(--brand-cream-white)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-cream-white)]"
                  >
                    <span
                      className={cn(
                        "font-sans text-[0.8rem] font-light transition-colors duration-200 xl:group-hover:text-[var(--brand-old-rose)]",
                        isHovered && "xl:text-[var(--brand-old-rose)]"
                      )}
                    >
                      {item.index}
                    </span>
                    <span className="flex items-center overflow-hidden">
                      <span
                        className={cn(
                          "hidden xl:inline-flex w-0 overflow-hidden transition-all duration-200 ease-in-out group-hover:w-6 group-hover:pr-2",
                          isHovered && "w-6 pr-2 text-[var(--brand-old-rose)]"
                        )}
                      >
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </span>
                      <span
                        className={cn(
                          "font-display text-[1.25rem] md:text-[1.6rem] font-light uppercase leading-[1.45] transition-colors duration-200 xl:group-hover:text-[var(--brand-old-rose)]",
                          isHovered && "xl:text-[var(--brand-old-rose)]"
                        )}
                      >
                        {item.label}
                      </span>
                    </span>
                  </Link>

                  {/* Inline Sub-links on Tablet/Small-Laptop/Mobile (<xl) */}
                  {item.menuKey === "preoccupations" && (
                    <div className="mt-2 mb-3 flex flex-col gap-1.5 pl-7 xl:hidden">
                      {concernNavLinks.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          prefetch={false}
                          onClick={onClose}
                          className="py-0.5 font-display text-[0.9rem] font-light leading-[1.5] text-[var(--brand-cream-white)]/90"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}

                  {item.menuKey === "solutions" && (
                    <div className="mt-2 mb-3 flex flex-col gap-1.5 pl-7 xl:hidden">
                      {solutionCategories.map((cat) => (
                        <Link
                          key={cat.title}
                          href={cat.anchorHref}
                          prefetch={false}
                          onClick={onClose}
                          className="py-0.5 font-display text-[0.9rem] font-light leading-[1.5] text-[var(--brand-cream-white)]/90"
                        >
                          {cat.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Hover Sub-menu Column (xl+) */}
          <div className="relative hidden min-h-[340px] flex-1 xl:block">
            <div
              className={cn(
                "absolute inset-0 flex flex-col gap-2 transition-opacity duration-400 ease-out",
                hoveredSubmenu === "preoccupations"
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0"
              )}
            >
              {concernNavLinks.map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  prefetch={false}
                  onClick={onClose}
                  className="font-display text-[0.9rem] font-light text-[var(--brand-cream-white)] transition-opacity duration-200 hover:opacity-70"
                >
                  {c.label}
                </Link>
              ))}
            </div>

            <div
              className={cn(
                "absolute inset-0 flex flex-col gap-2.5 transition-opacity duration-400 ease-out",
                hoveredSubmenu === "solutions"
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0"
              )}
            >
              {solutionCategories.map((cat) => (
                <Link
                  key={cat.title}
                  href={cat.anchorHref}
                  prefetch={false}
                  onClick={onClose}
                  className="font-display text-[0.9rem] font-light text-[var(--brand-cream-white)] transition-opacity duration-200 hover:opacity-70"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Clinic Contact Strip + Mobile Booking */}
        <div className="flex flex-col gap-6 pt-4 border-t-[0.5px] border-[var(--brand-cream-white)]/20 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-1 font-display text-[0.7rem] font-light uppercase leading-[1.5]">
            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4"
            >
              {siteConfig.contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </a>
          </div>

          <div className="flex flex-col gap-1 font-display text-[0.7rem] font-light uppercase leading-[1.5]">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="hover:underline underline-offset-4"
            >
              {siteConfig.contact.email}
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              className="hover:underline underline-offset-4"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
          </div>

          <div className="flex items-center justify-between gap-4">
            {siteConfig.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-[0.7rem] font-light uppercase hover:underline underline-offset-4"
              >
                {social.label}
              </a>
            ))}
            <Link
              href={siteConfig.bookingUrl}
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-pill)] border-[0.5px] border-[var(--brand-cream-white)] px-4 py-2 font-display text-[0.7rem] uppercase md:hidden"
            >
              <WaveMonogram />
              <span>{siteConfig.bookingLabel}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

