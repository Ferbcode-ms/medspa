"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";

interface WordRevealTextProps {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
}

export function WordRevealText({
  text,
  as: Tag = "p",
  className,
}: WordRevealTextProps) {
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    if (prefersReducedMotion()) return;

    return createGsapContext(containerRef.current, () => {
      const spans = containerRef.current?.querySelectorAll("[data-reveal-word]");
      if (!spans || spans.length === 0) return;

      gsap.fromTo(
        spans,
        { opacity: 0.28 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            end: "bottom 42%",
            scrub: 0.5,
          },
        }
      );
    });
  }, [text]);

  return (
    <Tag ref={containerRef} className={cn("font-display font-normal", className)}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} data-reveal-word className="inline-block">
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}

