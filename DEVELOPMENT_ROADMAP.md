# Development Roadmap (Phases 2–6)

This roadmap sequences the original Next.js App Router implementation cleanly, keeping scope minimal and faithful to the inspected design system.

---

## Phase 2 — Project Initialization & Design System Foundation ✅ COMPLETED

1. **Scaffold Next.js App Router (`TypeScript` + `Tailwind CSS` + `ESLint`):**
   - Initialized Next.js `15.5.29` (App Router), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.5`, GSAP `3.15.1` (`ScrollTrigger`), and Lucide React `0.475.0`. (`lenis` and `swiper` deferred to Phase 3/4 to avoid unused dependencies.)
   - Configured `Hanken_Grotesk` via `next/font/google` and local self-hosted `Zalando Sans Expanded` variable WOFF2 (`300–700`, `latin` + `latin-ext`) via `next/font/local`.
2. **Define Design Tokens (`src/styles/tokens.css` & `src/app/globals.css`):**
   - Implemented exact palette tokens (`#f4ebdf` cream, `#400d1c` cherry-red, `#070103` deep black, `#a36d6c` old-rose, `#d6bfa3` sand-stone, `#fff8ef` warm ivory, `#d9e9f4` baby-blue), typography stacks, radii (`0px` / `30px`), and motion timings.
   - Built reusable UI primitives (`Container`, `Section`, `Heading`, `Button`, `AppLink`, `ImageWrapper`, `SectionLabel`) and centralized GSAP registration (`src/lib/gsap.ts`, `GsapProvider`, `useReducedMotion`).
3. **Original Brand Identity & Configuration (`src/config/site.ts` & `src/config/assets.ts`):**
   - Configured **Solenne** brand identity, navigation structure, mega-menu links, contact placeholders, SEO metadata, `next.config.ts` image optimization, and wave monogram SVG (`public/icons/monogram.svg`, `src/app/icon.svg`).
   - Replacement photography sourcing deferred to Phases 3–5 alongside section implementation.

---

## Phase 3 — Header, Navigation, Mega Menu & Hero ✅ COMPLETED

1. **Navigation System (`src/components/navigation/`, `src/components/ui/BrandWordmark.tsx`):**
   - Built fixed `70px` `Header` with `200ms` hover/mega-menu dark transition (`#f4ebdf` ↔ `#400d1c`), `DesktopNavigation` (`PRÉOCCUPATIONS ▾`, `SOLUTIONS ▾`, `À PROPOS`, `L’ÉQUIPE`, `TARIFS`, `CONTACT`), hover-intent `MegaMenu` (13 concerns + 6 solution categories), and fullscreen `#400d1c` `MobileNavigation` drawer (`01`–`08` + inline mobile sub-links).
2. **Hero Section (`src/components/sections/Hero.tsx`):**
   - Built full-bleed macro editorial portrait (`public/images/hero/hero-portrait.jpg` via `next/image` priority), oversized `SOLENNE` serif wordmark, 3-item bottom metadata strip, tagline, and GSAP entrance timeline.

---

## Phase 4 — Remaining Homepage Sections ✅ COMPLETED

1. **Built Sections & Layout Components:**
   - `ManifestoSection` (`src/components/sections/ManifestoSection.tsx`)
   - `SolutionsCarousel` (`src/components/sections/SolutionsCarousel.tsx`) with 6 category cards (`10:13`), hover zoom, and circular controls
   - `ConcernsSplitSection` (`src/components/sections/ConcernsSplitSection.tsx`) with `0.5px` top/bottom hairlines, `1–10` interactive list, and crossfading portrait stack
   - `NarrativeSection` (`src/components/sections/NarrativeSection.tsx`) with centered statement, `Nos tarifs` CTA, and 3 floating editorial frames
   - `ApproachSection` (`src/components/sections/ApproachSection.tsx`) with full-bleed Mediterranean sea backdrop, `3:4` foreground card, 4 pillars, and `←`/`→` controls
   - `Footer` (`src/components/layout/Footer.tsx`), `ClinicIllustration` (`src/components/ui/ClinicIllustration.tsx`), and `ContactForm` (`src/components/layout/ContactForm.tsx`)
2. **Content & Assets (`src/data/homepage.ts`, `public/images/`):**
   - Generated 10 bespoke editorial photographs for hero, solutions, concerns, narrative water/hair frames, and Mediterranean sea backdrop.
   - **Remaining Asset / Visual Notes:**
     - Dedicated `Injections` portrait, dedicated male dappled-light portrait, and 3 dedicated practitioner clinic-uniform portraits (for Section 06 State 2) hit a temporary `image-generator` server capacity error (`HTTP 503`); existing generated editorial portraits from our cohesive shoot were mapped cleanly as placeholders without broken links and can be swapped in `src/data/homepage.ts` once generated.
     - Footer `ClinicIllustration` is a custom vector line-art facade inspired by Corsican architecture rather than a traced copy of the reference's specific building illustration.

---

## Phase 5 — Animations & Interactions ✅ COMPLETED

1. **Implemented GSAP, ScrollTrigger & CSS Motion:**
   - `PreloaderCurtain` (`src/components/animations/PreloaderCurtain.tsx`) — first-session `#400d1c` curtain (`sessionStorage` gated, non-blocking)
   - `FadeIn` (`src/components/animations/FadeIn.tsx`) — reusable scroll-triggered entrance wrapper (`ManifestoSection`, `Footer`)
   - `Hero` scroll-linked downward parallax (`yPercent: 10`, `scrub: true`)
   - `SolutionsCarousel` viewport-gated auto-advance (`2600ms`) + staggered card reveal
   - `ConcernsSplitSection` staggered `1–10` reveal + `400ms` crossfade
   - `NarrativeSection` desktop `ScrollTrigger` pin (`+=85%`), bidirectional `clip-path` vertical wipe (`State 1 ↔ State 2`), and `rAF` cursor parallax + magnetic attraction
   - `ApproachSection` 3-layer staggered GSAP slide transitions + `5000ms` auto-advance
2. **Remaining Issues / Deferred Items:**
   - Internal routes linked from nav/CTAs (`/categorie-preocupations`, `/preoccupations-cat/[slug]`, `/categorie-solutions`, `/nos-solutions/...`, `/a-propos`, `/equipe`, `/tarifs`, `/carte-cadeau`, `/contact`, `/mentions-legales`, `/protection-des-donnees-personnelles`) are not yet built (planned for internal-page expansion / Phase 6).
   - Smooth scroll uses native CSS + GSAP `ScrollTrigger` rather than installing `lenis`, honoring the minimal-dependency constraint.

---

## Phase 6 — Complete Responsive Optimization ✅ COMPLETED

1. **Multi-Viewport Layout & Header Fixes:**
   - Realigned `DesktopNavigation` and `MegaMenu` breakpoints to `xl:` (`1280px+`) and `whitespace-nowrap` spacing so `1280px` and `1024px` headers render cleanly without wrapping or right-edge clipping.
   - Tuned `360px` small mobile header wordmark/action sizing, `44×44px` circular controls and pill CTA `min-h-[44px]`, `1024px` `NarrativeSection` / `ApproachSection` / `Footer` directory column proportions, and `<FadeIn>` flex width for `Footer` `<ClinicIllustration />`.
   - Inspected rendered captures across `1440×900`, `1280×800`, `1024×768`, `768×1024`, `640×900`, `390×844`, and `360×780`.

---

## Phase 7 — Core Informational & Transactional Pages ✅ PARTIAL (About, Team, Pricing, Contact Built)

1. **Implemented Internal Routes (`src/data/pages.ts`, `src/app/`):**
   - `/a-propos` (`src/app/a-propos/page.tsx`): Full `#400d1c` Cherry Red immersion with `ClinicIllustration`, `WordRevealText` scroll-scrubbed opacity statements, 50/50 split `"Un lieu pensé comme une expérience"` with generated architectural interior photo (`public/images/clinic/interior.jpg`), team transition block, and shared `<ApproachSection />`.
   - `/equipe` (`src/app/equipe/page.tsx`, `src/components/sections/TeamShowcase.tsx`): Centered header + scroll cue, interactive spotlight physician carousel (`←`/`→` controls), philosophy copy, staggered asymmetric practitioner rows, and full-width generated clinic storefront photograph (`public/images/clinic/facade.jpg`).
   - `/tarifs` (`src/app/tarifs/page.tsx`, `src/components/sections/TarifsDirectory.tsx`): Sticky scrollspy left navigation with `→` active indicator (horizontal sticky category strip `<1024px`), hairline-divided indicative Euro pricing tables across 7 categories, and shared `<SolutionsCarousel />`.
   - `/contact` (`src/app/contact/page.tsx`): Dedicated Bastia contact coordinates & Doctolib CTA header flowing directly into `<Footer />` and server-validated `<ContactForm />`.
2. **Remaining Unbuilt Routes:**
   - `/categorie-preocupations`, `/preoccupations-cat/[slug]`, `/categorie-solutions`, `/nos-solutions/...`, `/carte-cadeau`, `/mentions-legales`, and `/protection-des-donnees-personnelles` remain unimplemented (`not-found.tsx` handles them cleanly).

---

## Phase 8 — Final Production Audit & Deployment Prep ✅ COMPLETED

1. **SEO, Security & Server Validation Hardening:**
   - Added `metadataBase`, canonical URLs, `openGraph.images`, `twitter` card metadata, `robots` directives, and `MedicalClinic` JSON-LD in `src/app/layout.tsx` and `src/app/page.tsx`.
   - Added `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/not-found.tsx`, security response headers in `next.config.ts`, `.env.example`, `.gitignore`, and `POST /api/contact` server-side validation wired to `ContactForm.tsx`.
2. **Verification & Documentation:**
   - Verified `tsc --noEmit`, `next lint`, production `next build`, live `next start` HTTP/SEO/API/404 checks, and Chrome CDP Core Web Vitals (`FCP`, `LCP`, `CLS`, resource sizes).
   - Generated `FINAL_AUDIT_REPORT.md` with full findings, limitations, and Cloudflare deployment instructions.

---

## Post-Phase 8 Enhancements & Performance Optimization ✅ COMPLETED

1. **Full Catalog Completion, Smooth Scroll & English Localization:**
   - Implemented `/categorie-preocupations`, `/preoccupations-cat/[slug]`, `/categorie-solutions`, `/nos-solutions/[category]/[slug]`, `/carte-cadeau`, `/mentions-legales`, `/protection-des-donnees-personnelles`, `/appointment` (`/api/contact`), Lenis smooth scrolling, and full English localization (`lang="en"`).
2. **Production Performance Optimization (`PERFORMANCE_AUDIT.md`, `PERFORMANCE_OPTIMIZATION_REPORT.md`):**
   - Compressed all 12 source images (`8.32 MB → 1.84 MB`), fixed `/appointment` CLS (`0.5154 → 0.0029`), eliminated Preloader React re-render churn, gated NarrativeSection cursor RAF & ApproachSection auto-advance via `IntersectionObserver`, lazy-mounted closed `MegaMenu`/`MobileNavigation` overlays (`prefetch={false}`), trimmed unused font weights, and added static asset immutable cache headers.
   - Re-verified `next lint`, `tsc --noEmit`, `opennextjs-cloudflare build` (`58/58` static pages → `.open-next/worker.js`), `wrangler deploy --dry-run`, and 6-viewport Chrome CDP checks (`1440px`–`360px`) with zero errors.
