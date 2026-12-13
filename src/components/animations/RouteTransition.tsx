"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { WaveMonogram } from "@/components/ui/BrandWordmark";

export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const contentRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);

  const isFirstRenderRef = useRef(true);
  const isCoveringRef = useRef(false);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeTweenRef = useRef<gsap.core.Tween | gsap.core.Timeline | null>(null);

  const clearSafetyTimer = () => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  };

  // Smooth Cover-In phase when clicking an internal route link
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        prefersReducedMotion() ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        isCoveringRef.current
      ) {
        return;
      }

      const target = (event.target as HTMLElement | null)?.closest("a[href]");
      if (!(target instanceof HTMLAnchorElement)) return;
      if (target.target && target.target !== "_self") return;
      if (target.hasAttribute("download")) return;

      const rawHref = target.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(target.href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      // Same-pathname links (e.g., #footer-anchor or #injections) scroll smoothly via Lenis
      if (url.pathname === window.location.pathname) return;

      event.preventDefault();
      isCoveringRef.current = true;
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;

      // Preload target route immediately while the curtain glides up cleanly
      router.prefetch(nextUrl);

      activeTweenRef.current?.kill();
      const curtain = curtainRef.current;
      const monogram = monogramRef.current;

      if (!curtain) {
        isCoveringRef.current = false;
        router.push(nextUrl);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          router.push(nextUrl);
        },
      });
      activeTweenRef.current = tl;

      tl.set(curtain, { autoAlpha: 1, yPercent: 100, force3D: true }, 0)
        .to(
          curtain,
          {
            yPercent: 0,
            duration: 0.42,
            ease: "power3.inOut",
            force3D: true,
          },
          0
        );

      if (monogram) {
        tl.fromTo(
          monogram,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.34, ease: "power2.out" },
          0.1
        );
      }

      clearSafetyTimer();
      safetyTimerRef.current = setTimeout(() => {
        if (!isCoveringRef.current) return;
        isCoveringRef.current = false;
        gsap.to(curtain, {
          yPercent: -100,
          duration: 0.5,
          ease: "power3.inOut",
          force3D: true,
          onComplete: () => {
            gsap.set(curtain, { autoAlpha: 0 });
          },
        });
      }, 2000);
    };

    document.addEventListener("click", handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleDocumentClick, { capture: true });
      clearSafetyTimer();
    };
  }, [router]);

  // Smooth Reveal-Out phase once the new route renders
  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    clearSafetyTimer();
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const curtain = curtainRef.current;
    const monogram = monogramRef.current;
    const content = contentRef.current;

    if (prefersReducedMotion()) {
      isCoveringRef.current = false;
      if (curtain) gsap.set(curtain, { autoAlpha: 0 });
      if (ScrollTrigger.getAll().length > 0) ScrollTrigger.refresh();
      return;
    }

    const wasCovered = isCoveringRef.current;
    isCoveringRef.current = false;

    const raf = requestAnimationFrame(() => {
      activeTweenRef.current?.kill();

      if (wasCovered && curtain) {
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(curtain, { autoAlpha: 0 });
            if (ScrollTrigger.getAll().length > 0) {
              ScrollTrigger.refresh();
            }
          },
        });
        activeTweenRef.current = tl;

        if (monogram) {
          tl.to(monogram, { opacity: 0, duration: 0.22, ease: "power2.out" }, 0);
        }

        tl.to(
          curtain,
          {
            yPercent: -100,
            duration: 0.58,
            ease: "power4.inOut",
            force3D: true,
          },
          0.04
        );

        if (content) {
          tl.fromTo(
            content,
            { y: 20, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              duration: 0.62,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.16
          );
        }
      } else if (content) {
        // Browser back/forward fallback: gentle lift & fade without curtain snap
        activeTweenRef.current = gsap.fromTo(
          content,
          { y: 14, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
            clearProps: "transform,opacity",
            onComplete: () => {
              if (ScrollTrigger.getAll().length > 0) {
                ScrollTrigger.refresh();
              }
            },
          }
        );
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      activeTweenRef.current?.kill();
    };
  }, [pathname]);

  return (
    <div className="relative">
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-0 z-[9990] flex items-center justify-center bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)] opacity-0"
      >
        <div ref={monogramRef}>
          <WaveMonogram className="h-5 w-9" />
        </div>
      </div>

      <div ref={contentRef}>{children}</div>
    </div>
  );
}
