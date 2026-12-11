"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { mainNavLinks } from "@/config/site";

export type ActiveMegaMenu = "preoccupations" | "solutions" | null;

interface DesktopNavigationProps {
  activeMenu: ActiveMegaMenu;
  pathname: string;
  onOpenMenu: (menu: ActiveMegaMenu) => void;
  onCloseMenu: () => void;
}

export function DesktopNavigation({
  activeMenu,
  pathname,
  onOpenMenu,
  onCloseMenu,
}: DesktopNavigationProps) {
  return (
    <nav aria-label="Navigation principale" className="hidden items-center xl:flex">
      {mainNavLinks.map((item) => {
        const menuKey = item.hasMegaMenu ?? null;
        const isDropdown = menuKey !== null;
        const isOpen = isDropdown && activeMenu === menuKey;
        const isActive =
          item.href !== "#footer-anchor" &&
          (pathname === item.href ||
            (menuKey === "preoccupations" && pathname.startsWith("/preoccupations-cat")) ||
            (menuKey === "solutions" && pathname.startsWith("/nos-solutions")));

        return (
          <div
            key={item.href}
            className="relative flex items-center"
            onMouseEnter={() => {
              if (menuKey) onOpenMenu(menuKey);
              else onCloseMenu();
            }}
          >
            <Link
              href={item.href}
              aria-expanded={isDropdown ? isOpen : undefined}
              aria-controls={isDropdown ? `mega-menu-${menuKey}` : undefined}
              onFocus={() => {
                if (menuKey) onOpenMenu(menuKey);
              }}
              onClick={() => onCloseMenu()}
              onKeyDown={(event) => {
                if (menuKey && (event.key === "ArrowDown" || event.key === "Enter")) {
                  if (!isOpen && event.key === "ArrowDown") {
                    event.preventDefault();
                    onOpenMenu(menuKey);
                  }
                }
              }}
              className={cn(
                "inline-flex h-[var(--header-height)] items-center gap-1.5 whitespace-nowrap px-[0.55rem] 2xl:px-[0.75rem] font-display text-[0.7rem] font-normal uppercase leading-[1.5] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-current",
                isActive && "underline underline-offset-4",
                !isDropdown && "hover:underline hover:underline-offset-4"
              )}
            >
              <span>{item.label}</span>
              {isDropdown && (
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-3 w-3 transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                  strokeWidth={1.5}
                />
              )}
            </Link>
          </div>
        );
      })}
    </nav>
  );
}

