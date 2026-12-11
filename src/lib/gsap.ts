"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

export function registerGsap(): typeof gsap {
  if (typeof window !== "undefined" && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isRegistered = true;
  }
  return gsap;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function createGsapContext(
  scope: HTMLElement | null,
  setup: (ctx: gsap.Context) => void
): () => void {
  registerGsap();
  if (!scope) return () => {};
  const ctx = gsap.context(setup, scope);
  return () => ctx.revert();
}

export const MOTION_EASE = {
  clipWipe: "power4.inOut",
  editorialOut: "power3.out",
  uiSmooth: "power2.out",
} as const;

export const MOTION_DURATION = {
  fast: 0.2,
  medium: 0.5,
  wipe: 0.7,
  reveal: 1.0,
  slide: 1.2,
} as const;

export { gsap, ScrollTrigger };

