"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";
import { BrandWordmark, WaveMonogram } from "@/components/ui/BrandWordmark";
import {
  DesktopNavigation,
  type ActiveMegaMenu,
} from "@/components/navigation/DesktopNavigation";

const MegaMenu = dynamic(
  () => import("@/components/navigation/MegaMenu").then((m) => m.MegaMenu),
  { ssr: false }
);
const MobileNavigation = dynamic(
  () => import("@/components/navigation/MobileNavigation").then((m) => m.MobileNavigation),
  { ssr: false }
);

export function Header() {
  const pathname = usePathname();
  const [activeMegaMenu, setActiveMegaMenu] = useState<ActiveMegaMenu>(null);
  const [megaMenuLoaded, setMegaMenuLoaded] = useState(false);
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [mobileMenuLoaded, setMobileMenuLoaded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isDark = isHeaderHovered || activeMegaMenu !== null;

  const clearHoverTimer = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const clearMenuTimer = () => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
      menuTimeoutRef.current = null;
    }
  };

  const handleOpenMegaMenu = useCallback((menu: ActiveMegaMenu) => {
    clearMenuTimer();
    setMegaMenuLoaded(true);
    setActiveMegaMenu(menu);
  }, []);

  const handleCloseMegaMenu = useCallback(() => {
    clearMenuTimer();
    setActiveMegaMenu(null);
  }, []);

  const handleHeaderMouseEnter = () => {
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover)").matches) {
      return;
    }
    clearHoverTimer();
    setIsHeaderHovered(true);
  };

  const handleHeaderMouseLeave = () => {
    clearHoverTimer();
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHeaderHovered(false);
    }, 200);
    clearMenuTimer();
    menuTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 180);
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMegaMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setActiveMegaMenu(null);
    setIsFullscreenOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      clearHoverTimer();
      clearMenuTimer();
    };
  }, []);

  const actionButtonClasses = cn(
    "inline-flex h-[var(--header-height)] items-center justify-center border-l-[0.5px] font-display text-[0.7rem] font-normal uppercase tracking-normal transition-colors duration-200 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-current",
    isDark
      ? "border-[var(--brand-warm-ivory)] bg-[var(--brand-cherry-red)] text-[var(--brand-warm-ivory)] hover:bg-[var(--brand-sand-stone)] hover:text-[var(--brand-deep-black)]"
      : "border-[var(--brand-deep-black)] bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)] hover:bg-[var(--brand-sand-stone)]"
  );

  return (
    <>
      <header
        className="relative z-[1001] h-[var(--header-height)] w-full"
        onMouseEnter={handleHeaderMouseEnter}
        onMouseLeave={handleHeaderMouseLeave}
      >
        <div
          className={cn(
            "fixed inset-x-0 top-0 z-[1001] h-[var(--header-height)] border-b-[0.5px] transition-colors duration-200 ease-in-out",
            isDark
              ? "border-[var(--brand-warm-ivory)] bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)]"
              : "border-[var(--brand-deep-black)] bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]",
            isScrolled && !isDark && "shadow-[0_1px_0_rgba(7,1,3,0.08)]"
          )}
        >
          <div className="flex h-full w-full items-center justify-between pl-3 sm:pl-4 xl:pl-6 2xl:pl-8">
            {/* Brand + Desktop Nav */}
            <div className="flex items-center gap-3 xl:gap-5 2xl:gap-8">
              <Link
                href="/"
                onMouseEnter={handleCloseMegaMenu}
                className="relative block w-[6.1rem] min-[390px]:w-[7.2rem] sm:w-[8.5rem] 2xl:w-[9rem] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                aria-label={`${siteConfig.brandName} — Home`}
              >
                <BrandWordmark
                  className={cn(
                    "transition-colors duration-200 ease-in-out",
                    isDark
                      ? "text-[var(--brand-cream-white)]"
                      : "text-[var(--brand-deep-black)]"
                  )}
                />
              </Link>

              <DesktopNavigation
                activeMenu={activeMegaMenu}
                pathname={pathname}
                onOpenMenu={handleOpenMegaMenu}
                onCloseMenu={handleCloseMegaMenu}
              />
            </div>

            {/* Right Hairline-Divided Action Strip */}
            <div className="flex h-full items-center">
              <Link
                href={siteConfig.giftCardHref}
                onMouseEnter={handleCloseMegaMenu}
                className={cn(
                  "hidden md:inline-flex h-[var(--header-height)] items-center justify-center whitespace-nowrap border-l-[0.5px] px-4 xl:px-5 2xl:px-6 font-display text-[0.7rem] font-normal uppercase tracking-normal transition-colors duration-200 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-current",
                  isDark
                    ? "border-[var(--brand-warm-ivory)] bg-[var(--brand-cherry-red)] text-[var(--brand-warm-ivory)] hover:bg-[var(--brand-sand-stone)] hover:text-[var(--brand-deep-black)]"
                    : "border-[var(--brand-deep-black)] bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)] hover:opacity-90"
                )}
              >
                {siteConfig.giftCardLabel}
              </Link>

              <Link
                href={siteConfig.bookingUrl}
                onMouseEnter={handleCloseMegaMenu}
                onClick={handleCloseMegaMenu}
                className={cn(
                  actionButtonClasses,
                  "gap-1.5 min-[390px]:gap-2 sm:gap-2.5 whitespace-nowrap px-2.5 min-[390px]:px-4 sm:px-5 xl:px-5 2xl:px-6"
                )}
              >
                <WaveMonogram />
                <span className="hidden md:inline">{siteConfig.bookingLabel}</span>
                <span className="md:hidden">{siteConfig.bookingMobileLabel}</span>
              </Link>

              <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={isFullscreenOpen}
                aria-controls="fullscreen-menu"
                onMouseEnter={handleCloseMegaMenu}
                onClick={() => {
                  handleCloseMegaMenu();
                  setMobileMenuLoaded(true);
                  setIsFullscreenOpen(true);
                }}
                className={cn(
                  actionButtonClasses,
                  "cursor-pointer whitespace-nowrap px-3 min-[390px]:px-4 sm:px-6 xl:px-7 2xl:px-10"
                )}
              >
                Menu
              </button>
            </div>
          </div>
        </div>

        {megaMenuLoaded && (
          <MegaMenu activeMenu={activeMegaMenu} onClose={handleCloseMegaMenu} />
        )}
      </header>

      {mobileMenuLoaded && (
        <MobileNavigation
          isOpen={isFullscreenOpen}
          onClose={() => setIsFullscreenOpen(false)}
        />
      )}
    </>
  );
}

