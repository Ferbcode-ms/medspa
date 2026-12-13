"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";
import { WaveMonogram } from "@/components/ui/BrandWordmark";

const STORAGE_KEY = "solenne_preloader_seen";

export function PreloaderCurtain() {
  const [visible, setVisible] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLSpanElement>(null);
  const rightTextRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      sessionStorage.setItem(STORAGE_KEY, "1");
      setVisible(true);
    } catch {
      return;
    }
  }, []);

  useEffect(() => {
    if (!visible) return;

    const progress = { value: 0 };
    const cleanup = createGsapContext(curtainRef.current, () => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      if (logoRef.current) {
        tl.fromTo(
          logoRef.current,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
          0.1
        );
      }

      if (leftTextRef.current) {
        tl.fromTo(
          leftTextRef.current,
          { opacity: 0, x: 18 },
          { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" },
          0.25
        );
      }

      if (rightTextRef.current) {
        tl.fromTo(
          rightTextRef.current,
          { opacity: 0, x: -18 },
          { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" },
          0.25
        );
      }

      tl.to(
        progress,
        {
          value: 100,
          duration: 0.8,
          ease: "power2.inOut",
          onUpdate: () => {
            if (percentRef.current) {
              percentRef.current.textContent = `${Math.round(progress.value)}%`;
            }
            if (barRef.current) {
              barRef.current.style.width = `${progress.value}%`;
            }
          },
        },
        0.05
      );

      if (curtainRef.current) {
        tl.to(
          curtainRef.current,
          {
            yPercent: -100,
            duration: 0.5,
            ease: "power4.inOut",
          },
          0.95
        );
      }
    });

    return cleanup;
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)] pointer-events-none"
    >
      <div className="flex items-center gap-5 font-display text-[1rem] font-light uppercase tracking-wider">
        <span ref={leftTextRef}>{siteConfig.brandName}</span>
        <div ref={logoRef}>
          <WaveMonogram className="h-5 w-8" />
        </div>
        <span ref={rightTextRef}>Bastia</span>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <span ref={percentRef} className="font-sans text-[0.8rem] font-light tabular-nums">
          0%
        </span>
        <div className="relative h-[1px] w-[200px] overflow-hidden bg-[var(--brand-cream-white)]/25">
          <div
            ref={barRef}
            className="h-full w-0 bg-[var(--brand-cream-white)]"
          />
        </div>
      </div>
    </div>
  );
}

