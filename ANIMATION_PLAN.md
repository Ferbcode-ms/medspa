# Animation & Interaction Plan

All timings, easings, and triggers below were directly observed in the reference site's production bundle (`global.min.js`, `global.min.css`, inline `<style>` embeds, and scroll captures).

---

## 1. Global Smooth Scroll Architecture

- **Engine:** `Lenis` (`duration: 1.2`, easing `Math.min(1, 1.001 - Math.pow(2, -10 * t))`, `smoothWheel: true`, `touchMultiplier: 2`).
- **Sync:** Coupled to `gsap.ticker.add((time) => lenis.raf(time * 1000))` with `gsap.ticker.lagSmoothing(0)` and `lenis.on("scroll", ScrollTrigger.update)` so pinned sections and scroll triggers never jitter.
- **Locking:** `lenis.stop()` is called when `.menu-fullscreen` opens and briefly (`600ms`) during the Section 06 state-swap `clip-path` wipe.

---

## 2. Observed Animations Inventory

### A. Entrance & Loading Animations

| Element | Trigger | Animation Type | Duration Estimate | Easing | Implementation Suggestion |
| --- | --- | --- | --- | --- | --- |
| **Preloader Monogram** (`.logo_loader`) | Page mount (`+200ms`) | `opacity: 0 → 1`, `scale(0.92 → 1)` | `700ms` | `ease` | CSS / GSAP `fromTo` inside `PreloaderCurtain` |
| **Preloader Labels** (`.text-loader-left` / `-right`) | Page mount (`+500ms`) | `opacity: 0 → 1`, `translateX(±20px → 0)` | `700ms` | `ease` | GSAP timeline / CSS transition |
| **Preloader Counter & Bar** (`0% → 100%`) | Page mount (`0ms`) | Numeric count + `width: 0 → 200px` | `2000ms` | Quadratic easeInOut (`2t²` / `1-(-2t+2)²/2`) | `requestAnimationFrame` counter or GSAP tween |
| **Preloader Curtain Exit** (`.loader`) | Mount `+3000ms` | `translateY(0% → -100%)` | `800ms` | `cubic-bezier(0.76, 0, 0.24, 1)` | GSAP / CSS transform; skip or shorten on repeat visits & `prefers-reduced-motion` |
| **Hero Elements** (`.reveal-img`, `.large-logo-container-home`, `.right-top-hero-home`, `.flex-titles-hero-home`) | After preloader / Webflow IX3 (`w-mod-ix3`) | Staggered visibility & reveal *(exact IX3 curve unknown; inferred fade/clip entrance)* | `~800–1000ms` *(estimate)* | `power3.out` *(suggested)* | GSAP timeline triggered on `PreloaderCurtain` exit |
| **Promo Offer Modal** (`.container-offre`) | `DOMContentLoaded` (`~4000ms` delay) | Modal fade/pop-in | `~300ms` *(estimate)* | `ease-out` | Optional configurable modal with `sessionStorage` dismiss |

### B. Scroll-Linked & Scroll-Triggered Animations

| Element | Trigger | Animation Type | Duration Estimate | Easing | Implementation Suggestion |
| --- | --- | --- | --- | --- | --- |
| **Global Fade Blocks** (`[data-fade]`) | `IntersectionObserver` (`threshold: 0.2`, `rootMargin: 0 0 -8% 0`) | `opacity: 0 → 1`, `translateY(24px → 0)` with `0.15s` sibling stagger | `1000ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | GSAP `ScrollTrigger` or `IntersectionObserver` + CSS utility |
| **Parallax Images** (`[data-parallax] img`) | Scroll position | Vertical image parallax (`scale: 1.2`, `orientation: down`, `delay: 0.4`) | Continuous | Scrubbed | GSAP `ScrollTrigger` `yPercent` scrub inside `overflow-hidden` wrapper |
| **Pinned Narrative Wipe** (`.sec5-pin` > `.section_5_home`) | Scroll progress inside `1800px` pin (`>0.45` forward, `<0.3` reverse) | Sticky container; all text + 3 floating images wipe vertically via `clip-path`: exit `inset(0 0 100% 0)`, swap to Team copy & portraits, enter `inset(100% 0 0 0) → inset(0 0 0 0)` | `700ms` (plus `600ms` wheel lock) | `cubic-bezier(0.77, 0, 0.175, 1)` | GSAP `ScrollTrigger` `pin: true` + `clipPath` tween (prefer non-scroll-blocking trigger or smooth scrub in Next.js) |
| **Solutions Carousel Entry** (`.swiper` on `/preoccupations-cat/*` desktop) | `IntersectionObserver` (`90%` visible) + `1000ms` delay | Track slides horizontally from `translateX(22%) → 0` then starts `2000ms` autoplay | `900ms` | `cubic-bezier(0.77, 0, 0.175, 1)` | GSAP + Swiper (or Embla) triggered via `ScrollTrigger` |
| **About Manifesto Word Reveal** (`.h1-about`, `.text-about`) | `IntersectionObserver` (`threshold: 0.15`) + `3000ms` auto-scroll on `/a-propos` (`1.5s` cubic ease) | Word-by-word `<span>` opacity `0.2 → 1` (`90ms` per word stagger) | `400ms` per word | `ease` | GSAP `SplitText`-style span map + `ScrollTrigger` |
| **Concerns Grid Reveal** (`.link-preoc-cat-item`) | `IntersectionObserver` (`threshold: 0.1`, `rootMargin: 0 0 -50px 0`) | Row-based left-to-right column stagger (`index * 200ms`) | `~500ms` | `ease-out` | GSAP `ScrollTrigger.batch` or CSS class stagger |
| **Tarifs Sidebar Scrollspy** (`.arrow-tarif-wrapper`) | `IntersectionObserver` (`rootMargin: -20% 0 -60% 0`) | Active link bold (`400 → 600`) + arrow width `0 → 20px`, `margin-right: 0 → 10px` | `400ms` | `ease` | `IntersectionObserver` + CSS transition |

### C. Interactive, Carousel & Hover Animations

| Element | Trigger | Animation Type | Duration Estimate | Easing | Implementation Suggestion |
| --- | --- | --- | --- | --- | --- |
| **Header Hover / Mega-Menu Dark Theme** (`.header`) | Mouse hover on header (`@media (hover: hover)`) or active mega-menu (`200ms` close debounce) | `#f4ebdf → #400d1c` bg, `#070103 → #f4ebdf` text, `#070103 → #fff8ef` border, black logo fades out while white logo fades in | `200ms` | `ease-in-out` | CSS transitions driven by React state (`isHeaderDark`) |
| **Mega-Menu Dropdowns** (`.mega-menu-ecole-container`, `-programme-container`) | `mouseenter` on `PRÉOCCUPATIONS` or `SOLUTIONS`; closes on hover of brand/other nav links/CTAs | `display: flex`, `opacity: 0 → 1` | `200ms` | `ease-in-out` | React hover intent + CSS opacity transition |
| **Header Action Buttons in Dark State** (`.button.menu-sand`) | Hover when header is dark | Background `#400d1c → #d6bfa3`, text `#fff8ef → #070103`, totem icon crossfades white → dark | `200ms` | `ease-in-out` | CSS hover rules |
| **Fullscreen Menu Overlay** (`.menu-fullscreen`) | Click `MENU` (`#open-menu`) / `FERMER` (`.close-cta`) | `opacity: 0 → 1` fullscreen `#400d1c` curtain + body scroll lock; desktop hover on item slides arrow `width: 0 → 20px` and shifts ink `#f4ebdf → #a36d6c`, fading sub-menu (`0.4s ease`) & dimming base image (`0.15 → 0`) | `500ms` overlay; `200ms` link hover; `400ms` sub-menu | `ease` / `ease-in-out` | React state + CSS transitions + `lenis.stop()`/`start()` |
| **Section 04 & Grid Card Images** (`.slide-content`, `.card-sec-4`) | Card hover | Inner `.img-cover` scales `1 → 1.05` inside `overflow: hidden`; `.hover-slider-item` fades `0 → 1` & pauses Swiper autoplay | `500ms` | `ease` | Tailwind `group-hover:scale-105 transition-transform duration-500` |
| **Section 05 Concerns Split** (`.item-list-link`) | Hover on numbered concern (`1`–`10`) | Crossfades corresponding stacked portrait `opacity: 0 → 1` | `400ms` | `ease` | React `activeIndex` state + stacked images with `transition-opacity duration-400` |
| **Section 06 Magnetic Parallax Portraits** (`.section_5_home` images) | Continuous `mousemove` (`@media (hover: hover)`) | Ambient cursor parallax (`24–38px`) + magnetic attraction (`180–220px` radius, strength `0.5–0.6`, lerp `0.08`/`0.14`) | `60fps` `rAF` | Exponential lerp | `requestAnimationFrame` loop inside `useEffect` (desktop pointer only) |
| **Section 07 "Notre Approche" Split Slider** (`.slider-approach-item`) | Auto-advance (`5000ms`) or `←`/`→` click | Staggered 3-layer horizontal transition: full-bleed bg slides `±100vw` (`1200ms`), foreground portrait card slides `±100%` (`+250ms` delay), text fades & slides `±40px` (`960–1080ms`, `+250ms` delay) | `1200ms` + `250ms` stagger | `cubic-bezier(0.77, 0, 0.175, 1)` (images); `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (text) | GSAP timeline per slide transition |
| **Single Solution Benefits Slider** (`.section-5-single-solution`) | Auto (`4000ms`) or `←`/`→` click | Crossfade `opacity: 0 ↔ 1` | `600ms` | `ease` | React index + CSS opacity transition |
| **Accordions** (`.flex-title-item-accordeon`) | Click | `max-height: 0 → 500px`, `opacity: 0 → 1`; vertical bar `.barre-v` rotates `90deg → 0deg` | `450ms` (`400ms` icon) | `ease` | CSS grid/max-height transition |
| **Pill Button Light** (`.cta-white`) | Hover | `transform: scale(0.95) → scale(1)` *(observed in CSS)* | `300ms` | `all ease` | Tailwind transition |

---

## 3. Accessibility & Reduced Motion Recommendations

- Honor `@media (prefers-reduced-motion: reduce)`: skip the preloader countdown, disable ScrollTrigger/GSAP entrance animations, disable Section 06 magnetic cursor movement and pin wipe, and disable carousel auto-advance.
- Keep `global` page transitions clean (Next.js App Router default instant navigation + subtle `[data-fade]` entrance) rather than blocking route changes with heavy full-screen curtains.

---

## 4. Phase 5 Implementation Record (Actual Implemented Specs)

| Component | Implemented Animations | Durations & Easing | ScrollTrigger Configuration | Differences from Reference |
| --- | --- | --- | --- | --- |
| `PreloaderCurtain` (`src/components/animations/PreloaderCurtain.tsx`) | `#400d1c` curtain rendered immediately from SSR Frame 0 (`no homepage flash`), monogram scale (`0.92 → 1`), side labels (`±12px → 0`), ramps `0–92%`, completes to `100%` after `window.load` (`1.6s` cap), slides upward (`yPercent: -100`) | `0.5s power2.out`, `0.85s + 0.3s power2.inOut`, `0.65s power4.inOut` | None (initial land only) | Renders at SSR Frame 0 on every initial landing/hard reload (`motion-reduce:hidden` + `prefers-reduced-motion` immediate dismiss), updating progress via DOM refs. |
| `RouteTransition` (`src/components/animations/RouteTransition.tsx`) | Full-viewport `#400d1c` curtain (`WaveMonogram`) slides cleanly upward (`yPercent: 100 → 0`) on internal link click (`0.42s power3.inOut`) while prefetching target route, then glides out upward (`yPercent: 0 → -100`, `0.58s power4.inOut`) as new page settles (`y: 20 → 0`); soft lift fallback for browser back/forward | `0.42s power3.inOut` cover + `0.58s power4.inOut` reveal | `ScrollTrigger.refresh()` after timeline settles | Same-page hash anchors (`#footer-anchor`, `#injections`), external links, downloads, and modifier-key clicks pass straight through untouched; respects `prefers-reduced-motion`. |
| `Hero` (`src/components/sections/Hero.tsx`) | Entrance timeline: image `scale: 1.06 → 1` + staggered wordmark/meta/tagline `y: 22 → 0, opacity: 0 → 1`; scroll parallax `yPercent: 10` | `1.25s` & `0.85s power3.out` (`0.12s` stagger) | `trigger: section`, `start: "top top"`, `end: "bottom top"`, `scrub: true` | Uses GSAP `ScrollTrigger` `scrub` directly instead of external `simpleParallax.js`. |
| `ManifestoSection` & `Footer` (`FadeIn.tsx`) | Scroll-triggered entrance (`y: 24 → 0` / `20 → 0`, `opacity: 0 → 1`) | `0.85s–1.0s power3.out` (`0.15s` CTA delay) | `start: "top 86%"`, `once: true` | Uses `gsap.from` with `clearProps` so text remains readable if JS fails. |
| `SolutionsCarousel` | Staggered card entrance + `2600ms` auto-advance (pauses on hover/focus) + `scale(1.05)` hover zoom | `0.85s power3.out` (`0.08s` stagger); `500ms ease-out` hover zoom | Card reveal `start: "top 84%"`, `once: true`; autoplay gate `start: "top 75%"`, `end: "bottom 20%"` | Native horizontal scroll-track + GSAP rather than installing external `swiper` runtime. |
| `ConcernsSplitSection` | Staggered `1–10` list entrance + `400ms ease-out` portrait stack crossfade on hover/focus | `0.7s power3.out` (`0.045s` stagger); `400ms ease-out` crossfade | `start: "top 82%"`, `once: true` | Matches reference; mobile taps navigate directly to concern route. |
| `NarrativeSection` | Desktop (`≥1024px`) pinned narrative with `clip-path` vertical wipe (`inset(0 0 100% 0)` → State 2 → `inset(100% 0 0 0) → inset(0 0 0 0)`) + continuous `rAF` cursor parallax & magnetic attraction (`180–220px` radius) | `0.55s` out + `0.65s` in `power4.inOut`; `60fps` `rAF` lerp (`0.08` / `0.14`) | `gsap.matchMedia()` `(min-width: 1024px)`: `start: "top top"`, `end: "+=85%"`, `pin: true`, `anticipatePin: 1`, `onUpdate` thresholds `0.45` / `0.30` | Removed reference's `wheel` event blocking so pin scrolling remains smooth and natural; Team State 2 portraits use existing generated editorial photos (see roadmap). |
| `ApproachSection` | 3-layer staggered slide transition (`bgRef`, `cardRef`, `textRef`) + `5000ms` auto-advance (pauses on hover/focus) + `←`/`→` controls | Background `1.1s power4.inOut`; Card `0.95s` (`+0.16s` delay); Text `0.85s power2.out` (`+0.22s` delay) | None (interval + button driven) | Uses bounded `xPercent`/`x` transforms inside `overflow-hidden` to avoid full-width DOM duplication. |
| `Header`, `MegaMenu`, `MobileNavigation` | Header `#f4ebdf ↔ #400d1c` transition (`200ms`), `200ms` mega-menu fade, `500ms` fullscreen `#400d1c` overlay + arrow expand | `200ms`–`500ms` CSS transitions | Scroll listener (`scrollY > 12`) | Fixes reference dead `href="#"` and duplicate links. |


