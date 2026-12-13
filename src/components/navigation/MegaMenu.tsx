"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import { concernNavLinks, solutionCategories } from "@/config/site";
import type { ActiveMegaMenu } from "@/components/navigation/DesktopNavigation";

interface MegaMenuProps {
  activeMenu: ActiveMegaMenu;
  onClose: () => void;
}

export function MegaMenu({ activeMenu, onClose }: MegaMenuProps) {
  const isOpen = activeMenu !== null;

  return (
    <div
      aria-hidden={!isOpen}
      className={cn(
        "fixed inset-x-0 top-[var(--header-height)] bottom-0 z-[1000] hidden xl:flex xl:flex-col transition-opacity duration-200 ease-in-out",
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      )}
    >
      {/* Active Panel */}
      <div
        id={activeMenu ? `mega-menu-${activeMenu}` : undefined}
        className="w-full bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)] pt-8 pb-10 border-b-[0.5px] border-[var(--brand-warm-ivory)]/20"
      >
        <div className="mx-auto w-full px-8 lg:px-12">
          {activeMenu === "preoccupations" && (
            <div className="flex flex-col items-start">
              <Link
                href="/categorie-preocupations"
                prefetch={false}
                onClick={onClose}
                className="font-display text-[0.9rem] font-light uppercase text-[var(--brand-cream-white)] transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-cream-white)]"
              >
                Concerns
              </Link>
              <div className="mt-8 grid w-full max-w-[72%] grid-cols-2 gap-x-12 gap-y-2.5">
                {concernNavLinks.map((concern) => (
                  <Link
                    key={concern.href}
                    href={concern.href}
                    prefetch={false}
                    onClick={onClose}
                    className="font-display text-[0.9rem] font-light text-[var(--brand-cream-white)] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cream-white)]"
                  >
                    {concern.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {activeMenu === "solutions" && (
            <div className="flex flex-col items-start">
              <Link
                href="/categorie-solutions"
                prefetch={false}
                onClick={onClose}
                className="font-display text-[0.9rem] font-light uppercase text-[var(--brand-cream-white)] transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-cream-white)]"
              >
                Solutions
              </Link>
              <div className="mt-6 grid w-full grid-cols-4 gap-x-6 gap-y-8">
                {solutionCategories.map((category) => (
                  <div key={category.title} className="flex flex-col items-start gap-2">
                    <Link
                      href={category.anchorHref}
                      prefetch={false}
                      onClick={onClose}
                      className="mb-1.5 font-display text-[0.9rem] font-light underline underline-offset-4 text-[var(--brand-cream-white)] transition-opacity duration-200 hover:opacity-75"
                    >
                      {category.title}
                    </Link>
                    {category.items.map((treatment) => (
                      <Link
                        key={treatment.href}
                        href={treatment.href}
                        prefetch={false}
                        onClick={onClose}
                        className="font-display text-[0.9rem] font-light text-[var(--brand-cream-white)] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cream-white)]"
                      >
                        {treatment.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Transparent lower dismiss zone matching reference .close-mega-menu */}
      <div
        className="flex-1 bg-black/15"
        onMouseEnter={onClose}
        onClick={onClose}
      />
    </div>
  );
}

