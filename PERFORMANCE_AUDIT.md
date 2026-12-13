# PERFORMANCE_AUDIT.md — Phase 1 Complete Performance Audit

**Target Application:** Solenne Aesthetic Medicine Website (`c:\Users\Manpreet\Desktop\medspa`)  
**Stack:** Next.js `15.5.29` (App Router), React `19`, TypeScript, Tailwind CSS `4`, GSAP `3.12` + ScrollTrigger, Lenis `1.3.30`, OpenNext Cloudflare `1.21.0`  
**Audit Date:** 2026-12-13  

---

## 1. Baseline Measurements (Production `next start` via Headless Chrome CDP)

Measured against a clean production build (`next build`: 58/58 static/SSG pages, 18 route keys) with browser cache disabled:

| Scenario | TTFB | FCP | LCP | CLS | Long Tasks (Count / Total) | Total Resources | Transfer Size (`Encoded`) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Desktop `1280×800` (`/`)** | 11 ms | 236 ms | **664 ms** (`hero-portrait.jpg`) | `0.0028` | `2` / `165 ms` | `63` | **721 KB** (`Image: 246 KB`, `Script: 213 KB`, `Fetch: 122 KB`, `Font: 113 KB`, `CSS: 10.7 KB`) |
| **Mobile `390×844` (`/` · 4× CPU)** | 28 ms | 708 ms | **932 ms** (`hero-portrait.jpg`) | `0.0000` | **`6` / `676 ms`** | `52` | **829 KB** (`Image: 396 KB`, `Script: 195 KB`, `Fetch: 99 KB`, `Font: 113 KB`, `CSS: 10.7 KB`) |
| **Desktop `1280×800` (`/appointment`)** | 12 ms | 100 ms | **3,560 ms** (below-fold image after post-load scroll) | **`0.5154` (FAIL)** | `0` / `0 ms` | `62` | **623 KB** (`Script: 213 KB`, `Fetch: 146 KB`, `Image: 128 KB`, `Font: 113 KB`, `CSS: 10.7 KB`) |

### Build Output & Asset Inventory
- **First Load JS (`/`):** `168 kB` (`103 kB` shared + `c15bf2b0` GSAP/Lenis chunk `50.8 kB` raw / `layout` `30.6 kB` raw / `page` `23.8 kB` raw; uncompressed runtime chunks `framework` `213.9 KB`, `255` `170.1 KB`, `4bd1b696` `169 KB`, `main` `119.4 KB`, `polyfills` `110 KB`).
- **CSS Bundle:** Single compiled stylesheet `a94c654ec1db09a4.css` (`59.5 KB` raw / `10.9 KB` transferred).
- **Fonts (`115,736 B` / `113 KB` transferred):**
  - `src/app/fonts/zalando-sans-expanded-latin.woff2` (`37,616 B`)
  - `src/app/fonts/zalando-sans-expanded-latin-ext.woff2` (`18,300 B`)
  - Google Fonts `Hanken_Grotesk` (`300`, `400`, `500`, `600`, `700`) + `Cormorant_Garamond` (`500`).
- **Source Photography (`public/images/`, 12 JPEGs totaling ~8.2 MB on disk):**
  - `narrative/hair-texture.jpg` (`864×1152`, `894.0 KB`)
  - `clinic/facade.jpg` (`1248×832`, `862.2 KB`)
  - `hero/hero-portrait.jpg` (`1024×1024`, `749.0 KB`)
  - `approach/sea-background.jpg` (`1344×756`, `715.1 KB`)
  - `concerns/acne.jpg` (`864×1152`, `700.2 KB`)
  - All 12 files range between `593 KB` and `894 KB` raw.

---

## 2. Detailed Bottlenecks & Findings

### CRITICAL Priority

#### 1. Severe Cumulative Layout Shift (`CLS: 0.5154`) on `/appointment`
- **File & Component:** `src/components/sections/AppointmentScheduler.tsx` (`useEffect` populating `quickDates` after mount).
- **Problem:** `quickDates` starts as `[]` during SSR and is populated inside `useEffect`, conditionally rendering (`{quickDates.length > 0 && (...)}`) an entire row of date selector buttons *above* the custom date input, time slots, contact inputs, and submit button.
- **Impact:** Pushes the lower half of the form downward after initial paint, causing a measured **CLS of `0.5154`** (more than 5× above the `0.1` Core Web Vitals failure threshold).
- **Recommended Solution:** Reserve the exact container height / render deterministic skeleton placeholders matching the 5 date chips (`min-h-[42px]`) during initial render, or populate fixed slots cleanly inside a pre-sized wrapper so layout coordinates never shift on hydration.

#### 2. Full-Viewport Preloader Curtain Blocking Visual Readiness & Triggering ~80 React Re-Renders on First Visit
- **File & Component:** `src/components/animations/PreloaderCurtain.tsx`.
- **Problem:** On every new session, `PreloaderCurtain` mounts inside `useEffect` (`setVisible(true)`), covers the entire viewport for `~2.3s`, and invokes `setPercent(Math.round(progress.value))` inside GSAP's `onUpdate` callback at 60fps.
- **Impact:** Causes ~80 synchronous React state updates during the critical startup/hydration window (contributing to the **676 ms total long tasks on 390px mobile**) and keeps first-time visitors waiting behind an opaque curtain after the page is already painted.
- **Recommended Solution:** Eliminate `useState` percentage updates entirely (update a `<span>` ref's `textContent` directly in `onUpdate`), keep the visual signature snappy (~0.85s–1.1s max total timeline or auto-dismiss immediately on user interaction/reduced motion), and avoid blocking interactive readiness (`pointer-events-none` during exit wipe).

#### 3. Continuous Global 60fps `requestAnimationFrame` Loop & Forced Layout Thrashing
- **File & Component:** `src/components/sections/NarrativeSection.tsx` (lines 131–182).
- **Problem:** On desktop devices with hover (`min-width: 1024px`), `NarrativeSection` launches an infinite `requestAnimationFrame(tick)` loop on initial mount that runs permanently across the entire user session—even when `NarrativeSection` is thousands of pixels off-screen—calling `section.getBoundingClientRect()` and 3× `el.getBoundingClientRect()` every frame (**~240 forced layout reads/sec**).
- **Impact:** Continuous main-thread frame work and layout queries while scrolling Hero, Solutions, Concerns, Approach, or Footer, increasing CPU usage and risking INP/scroll jank.
- **Recommended Solution:** Observe `sectionRef` with `IntersectionObserver` so the RAF loop only runs while `NarrativeSection` is visible on screen, pause when settled (delta `< 0.05px`) until mouse moves again, and cache/read element centers lazily instead of querying 4 bounding rects per frame.

---

### HIGH Priority

#### 4. Redundant Hidden Image Downloads on Mobile & Desktop (`ConcernsSplitSection`)
- **File & Component:** `src/components/sections/ConcernsSplitSection.tsx` (lines 49–67).
- **Problem:** All 10 stacked `<Image>` elements are mounted simultaneously (`opacity-0`, `pointer-events-none`) with `sizes="(max-width: 1024px) 100vw, 50vw"`. On mobile (`390px` @ 2× DPR), where hover-switching never occurs and only item `0` is visible, Chrome still decoded **10 separate `w=1024` images** once scrolled near the section—inflating mobile image transfer to **396 KB** (60% larger than desktop!).
- **Impact:** Wastes mobile bandwidth, image decode CPU, and Cloudflare `IMAGES` transform invocations on 9 invisible images.
- **Recommended Solution:** Mount only the currently `activeIndex` image cleanly on mobile (or active + previously visited indices so hover transitions stay instant on desktop without pre-downloading all 10 hidden images on first scroll), and constrain mobile `sizes` to `(max-width: 1024px) 100vw, 50vw` with pre-compressed WebP sources.

#### 5. Oversized Uncompressed Source Images (`8.2 MB` across 12 JPEGs)
- **Files:** `public/images/**/*.jpg` (`593 KB – 894 KB` each), `src/config/assets.ts`, `src/data/homepage.ts`, `src/data/pages.ts`, `src/data/catalog.ts`.
- **Problem:** Source photography assets are stored as heavy, minimally compressed JPEGs up to `894 KB` apiece. This inflates Worker asset upload (`5.49 MiB`), adds origin decode overhead for Cloudflare's `IMAGES` binding, and degrades performance wherever static files are served directly.
- **Impact:** Slow image pipeline and inflated repository/edge asset footprint.
- **Recommended Solution:** Re-encode all 12 source assets into high-efficiency WebP/JPEG (keeping exact editorial sharpness and aspect ratios) reducing total `public/images/` footprint by ~75–85% (from `8.2 MB` down to `~1.0–1.5 MB`), and update paths consistently if extensions change (or keep `.jpg`/`.webp` matching `src` cleanly). Ensure Hero `<Image>` sets explicit `fetchPriority="high"`.

#### 6. Closed `MegaMenu` & `MobileNavigation` Mounting ~45 Prefetched `<Link>` Trees at Initial Boot
- **Files & Components:** `src/components/navigation/Header.tsx`, `src/components/navigation/MegaMenu.tsx`, `src/components/navigation/MobileNavigation.tsx`.
- **Problem:** Both closed overlays remain permanently mounted in the DOM at initial page load, causing ~45 `<Link>` elements across concerns, solutions, and fullscreen items to register Next.js router prefetches immediately (`Fetch: 122–146 KB` across **62–63 total requests** at initial load!) and increasing initial React hydration work + DOM node count.
- **Impact:** Unnecessary network congestion competing with LCP Hero image and Google Fonts during the first 1s of page load, plus heavier mobile main-thread long tasks (`676 ms`).
- **Recommended Solution:** Lazy-mount / conditionally render inner `MegaMenu` columns & `MobileNavigation` drawer content when opened (or dynamically import `MobileNavigation` / disable `prefetch={false}` on secondary drawer/mega-menu links), cutting initial requests and RSC payload chatter sharply without changing menu animations.

#### 7. Unused / Excessive Client Boundaries & Bundle Overhead on Non-Animated Pages
- **Files & Components:** `src/components/animations/GsapProvider.tsx`, `src/app/layout.tsx`, `src/components/sections/Hero.tsx`, `src/hooks/useReducedMotion.ts`, `src/components/sections/ApproachSection.tsx`.
- **Problem:**
  - `GsapProvider` imports full `gsap`, `ScrollTrigger`, and `Lenis` (`c15bf2b0` `50.8 KB` + `layout` `30.6 KB`) eagerly in the Root Layout for *every* route—even static legal/contact/pricing pages.
  - `Hero.tsx` animates the Hero image container `scale: 1.06` (`will-change-transform`) + hides the wordmark/tagline (`opacity: 0`) inside `useEffect`, delaying visible Hero text paint until GSAP runs on mobile 4× CPU.
  - `ApproachSection.tsx` runs an active `setInterval` (`5000ms`) continuously even when the user is at the top of the page (no `IntersectionObserver` pause, unlike `SolutionsCarousel`).
  - `src/hooks/useReducedMotion.ts` is completely unused dead code (components use `prefersReducedMotion()` from `@/lib/gsap`).
- **Impact:** Increases mobile JS execution (`676 ms` long tasks) and delays Hero visual readiness.
- **Recommended Solution:**
  - Keep above-the-fold Hero wordmark & tagline immediately visible (`opacity: 1` at initial SSR paint, applying only subtle subtle transform/GPU motion if reduced-motion is off, removing permanent `will-change-transform` after settle).
  - Add `IntersectionObserver` pause to `ApproachSection` (matching `SolutionsCarousel`) so it never runs timers/GSAP off-screen.
  - Remove unused `src/hooks/useReducedMotion.ts`.
  - Defer Lenis/ScrollTrigger initialization via `requestIdleCallback` / microtask after first paint (or dynamic import in `GsapProvider`) so main-thread hydration completes first.

---

### MEDIUM Priority

#### 8. Unnecessary Google Font Weights Loaded (`Hanken_Grotesk` 600 & 700) & Fallback Font Tuning
- **File:** `src/app/layout.tsx` (lines 11–23), `src/components/sections/GiftCardConfigurator.tsx` (single `font-semibold`).
- **Problem:** `Hanken_Grotesk` requests 5 weights (`300`, `400`, `500`, `600`, `700`), contributing to `113 KB` of font transfer. Codebase audit confirms weight `700` is unused (`0` occurrences) and `600` is used only once (`GiftCardConfigurator.tsx` price readout, easily served cleanly by `500` or kept if trimmed—removing `700` saves a weight request immediately; trimming unused `latin-ext` if unused or keeping preloaded `latin` cleanly).
- **Impact:** Extra font weight requests during initial paint.
- **Recommended Solution:** Drop unused `"700"` (and verify `"600"` usage) in `Hanken_Grotesk`, verify `Cormorant_Garamond` loads only `"500"`, and ensure only critical weights are preloaded cleanly.

#### 9. Static Asset `Cache-Control` Headers & Cloudflare `next.config.ts` Delivery Tuning
- **File:** `next.config.ts`.
- **Problem:** `next.config.ts` configures security headers on `/(.*)` and image formats (`avif`, `webp`), but omits explicit immutable cache headers for `/images/*` and `/icons/*` assets served by Cloudflare Workers `ASSETS` binding. Also `SolutionsCarousel` marks first 3 cards `loading="eager"` even on subpages (`/appointment`, `/tarifs`, `/preoccupations-cat/[slug]`) where the carousel sits far below the fold!
- **Impact:** Forces sub-pages like `/appointment` and `/tarifs` to eagerly fetch 3 carousel images immediately on initial page load (`128 KB` image bytes on `/appointment` above the fold!).
- **Recommended Solution:**
  - Configure long-lived `Cache-Control: public, max-age=31536000, immutable` headers for `/images/:path*` and `/icons/:path*` in `next.config.ts` (since image URLs are static assets).
  - Change `SolutionsCarousel` to `loading={idx === 0 ? "eager" : undefined}` or default lazy loading (with explicit `sizes`), so subpages like `/appointment` & `/tarifs` avoid eagerly downloading off-screen bottom carousel images during initial route load.

---

### LOW Priority

#### 10. Minor DOM / Tailwind & Scroll Overhead
- **Files:** `Hero.tsx`, `ConcernsSplitSection.tsx`, `ApproachSection.tsx`, `TarifsDirectory.tsx`.
- **Problem:** Scroll-triggered `FadeIn` components wrap simple headings/buttons in extra `<div>` containers even when parents can animate or remain crisp SSR blocks; `Hero.tsx` leaves `will-change-transform` permanently on the full-screen backdrop container even after GSAP completes; `ConcernsSplitSection.tsx` applies CSS `transition-opacity` even when only 1 slide is needed.
- **Recommended Solution:** Remove persistent `will-change` after animations settle (`clearProps: "transform,willChange"`), keep DOM hierarchy minimal, and check `ScrollTrigger.refresh()` debouncing on `pathname` changes inside `GsapProvider.tsx`.

---

## 3. Recommended Execution Order (Phases 2–12)

1. **Images & `SolutionsCarousel` / `ConcernsSplitSection`:** Compress/optimize source assets in `public/images/`, stop rendering 9 invisible `<Image>` elements in `ConcernsSplitSection`, stop eager-loading off-screen carousel images on sub-pages, add `fetchPriority="high"` to Hero LCP image.
2. **Core Web Vitals CLS & Startup TBT Fixes:** Fix `/appointment` `CLS: 0.5154` in `AppointmentScheduler.tsx`, replace `PreloaderCurtain` `setPercent` state loop with ref DOM mutation + crisp timing, guard `NarrativeSection` RAF with `IntersectionObserver`, guard `ApproachSection` interval with `IntersectionObserver`, remove `useReducedMotion.ts`.
3. **Navigation Prefetch & GSAP Deferred Init:** Lazy-mount closed `MegaMenu`/`MobileNavigation` interiors (`prefetch={false}` on dropdown links) + defer Lenis/ScrollTrigger initialization post-paint in `GsapProvider.tsx` while keeping animations & visual presentation 100% intact.
4. **Fonts & Cloudflare Cache Headers:** Trim unused `Hanken_Grotesk` weight(s) in `layout.tsx`, add immutable cache headers in `next.config.ts`, verify `opennextjs-cloudflare build` + `wrangler deploy --dry-run`.
5. **Re-Measure & Report:** Re-run identical Chrome CDP metrics + full cross-viewport responsive checks (`1440`, `1280`, `1024`, `768`, `390`, `360`) and create `PERFORMANCE_OPTIMIZATION_REPORT.md` + update `DEVELOPMENT_ROADMAP.md`.

