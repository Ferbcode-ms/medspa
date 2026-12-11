"use client";

import { useEffect, useRef } from "react";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
}

export function FadeIn({
  children,
  className,
  y = 24,
  delay = 0,
  duration = 1,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    return createGsapContext(ref.current, () => {
      if (!ref.current) return;
      gsap.from(ref.current, {
        y,
        opacity: 0,
        duration,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 86%",
          once: true,
        },
      });
    });
  }, [y, delay, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

