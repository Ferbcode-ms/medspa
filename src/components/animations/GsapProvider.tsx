"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { prefersReducedMotion, registerGsap, ScrollTrigger, gsap } from "@/lib/gsap";

export function GsapProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    // Defer smooth scroll & ticker setup one animation frame so initial hydration settles unblocked
    const initFrame = requestAnimationFrame(() => {
      if (cancelled) return;
      registerGsap();

      if (prefersReducedMotion()) {
        if (ScrollTrigger.getAll().length > 0) {
          ScrollTrigger.refresh();
        }
        return;
      }

      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
        anchors: { offset: -70 },
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      });

      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Pause background smooth scroll when dialogs (e.g. fullscreen menu) lock body scroll
      const syncBodyLock = () => {
        if (document.body.style.overflow === "hidden") {
          lenis.stop();
        } else {
          lenis.start();
        }
      };
      const observer = new MutationObserver(syncBodyLock);
      observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
      syncBodyLock();

      if (ScrollTrigger.getAll().length > 0) {
        ScrollTrigger.refresh();
      }

      cleanup = () => {
        observer.disconnect();
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(initFrame);
      cleanup?.();
    };
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.resize();
      }
      if (ScrollTrigger.getAll().length > 0) {
        ScrollTrigger.refresh();
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return <>{children}</>;
}
