# Component Plan & Next.js Architecture

## 1. Recommended Technical Architecture

- **Framework:** Next.js App Router (`app/`) with Server Components by default; `"use client"` isolated strictly to interactive leaves (header menus, carousels, pinned narrative, interactive concerns switcher, tarifs scrollspy, gift card configurator, contact form).
- **Language & Styling:** TypeScript (strict, no `any`) + Tailwind CSS v4 (or v3) mapped to CSS variables in `globals.css` (`--color-cream`, `--color-cherry`, `--color-ink`, `--color-rose`, `--color-sand`, `--color-sky`).
- **Animation:** GSAP + `ScrollTrigger` (for pinned Section 06, parallax, word reveals, and scroll-linked choreography) + Lenis smooth scroll synced to `gsap.ticker`. Use CSS transitions for simple hover/fade states; Framer Motion is **not required** if GSAP + CSS cover all observed motions cleanly (keeping bundle size lean).
- **Icons:** `lucide-react` for standard UI controls (close `X`, chevrons, arrows where appropriate) paired with clean bespoke SVGs for the brand wordmark, wave monogram, and thin directional hairline arrows.
- **Data Layer:** Typed TypeScript content modules (`src/data/concerns.ts`, `src/data/solutions.ts`, `src/data/team.ts`, `src/data/pricing.ts`, `src/data/approach.ts`) enabling statically generated routes (`generateStaticParams`) for all concern and treatment detail pages.

---

## 2. Reusable Component Inventory

### Global Layout & Navigation (`src/components/layout/`)

| Component | Type | Responsibility & Behavior |
| --- | --- | --- |
| `SmoothScrollProvider` | Client | Initializes Lenis (`duration: 1.2`), syncs with `gsap.ticker` & `ScrollTrigger.update`, exposes pause/resume for fullscreen menu & pinned lock |
| `PreloaderCurtain` | Client | Initial session `#400d1c` curtain (`0–100%` counter + progress bar, upward slide exit); respects `prefers-reduced-motion` |
| `PromoModal` | Client | Optional/configurable seasonal offer modal with split image/copy card and dismiss persistence (`sessionStorage`) |
| `SiteHeader` | Client | Fixed `70px` top bar; manages hover dark-theme switch (`#f4ebdf` ↔ `#400d1c`), logo swap, mega-menu open state, Doctolib CTA, and mobile/desktop drawer trigger |
| `MegaMenuPanel` | Client | Renders the full-width `#400d1c` dropdown overlay for `Préoccupations` (2-col list) and `Solutions` (grouped 6-category directory) |
| `FullscreenMenu` | Client | `#400d1c` `100vw × 100vh` overlay drawer with numbered `01`–`08` links, hover arrow expansion, desktop sub-panel reveal, and stacked mobile sub-links |
| `SiteFooter` | Server + Client form | `#400d1c` global footer: Bastia clinic illustration, `ContactForm` hairline grid, oversized wordmark, 3 link columns, legal bar |
| `ContactForm` | Client | Hairline-bordered grid form (`Prénom`, `Nom`, `E-Mail`, `Téléphone`, `Message`) with validation and inline success/error feedback |

### Shared UI Primitives (`src/components/ui/`)

| Component | Type | Responsibility & Behavior |
| --- | --- | --- |
| `PillButton` | Server/Client | Reusable `.cta` / `.cta-white` / `.cta-rose` `30px`-radius uppercase pill link or button (`outline-dark`, `outline-light`, `solid-rose`, `solid-white` variants) |
| `CircleArrowButton` | Client | `40px` circular `1px`-bordered prev/next control used in Section 04, Section 07, and detail sliders |
| `SectionHairline` | Server | `0.5px` crisp `#000` or `#f4ebdf` structural divider |
| `RevealFade` | Client | Lightweight `[data-fade]` intersection wrapper (`translateY(24px) → 0`, `1s cubic-bezier(0.22, 1, 0.36, 1)`) |

### Homepage Section Components (`src/components/home/`)

| Component | Type | Responsibility & Behavior |
| --- | --- | --- |
| `HeroSection` | Server | Edge-to-edge macro portrait (`next/image` priority), oversized brand SVG wordmark, tagline, and 3-column bottom metadata bar |
| `ManifestoSection` | Server | Centered `#f4ebdf` statement block (`max-w-[580px]`) + Doctolib `PillButton` |
| `SolutionsCarousel` | Client | Infinite horizontal carousel (`400×520px` cards, `16px` gap, image zoom on hover, autoplay on 90% visibility, circular arrows, `Voir toutes les solutions` CTA) |
| `ConcernsSplitIndex` | Client | 50/50 bordered split (`90vh`): left crossfading photo stack (`0.4s ease`), right numbered `1–10` interactive list + CTA |
| `PinnedNarrativeSection` | Client | `1800px` GSAP/sticky pin container with 3 cursor-parallax/magnetic portraits and `700ms` `clip-path` vertical wipe from clinic manifesto to Team reveal |
| `ApproachSlider` | Client | `100vh` 4-slide dual-layer carousel: full-bleed backdrop + centered `450×600px` card + numbered pillar title + `/a-propos` CTA |

### Internal Page Components (`src/components/pages/`)

| Component | Type | Responsibility & Behavior |
| --- | --- | --- |
| `EditorialGridCards` | Client | 4-column (`326×530px`) portrait grid for `/categorie-preocupations` with row-by-row column stagger reveal |
| `SolutionsDirectory` | Client | Interactive 6-category index (`01/06`–`06/06`) + sticky right preview image for `/categorie-solutions` |
| `DetailSplitHero` | Server | Reusable hero for `/nos-solutions/...` (50/50 split) and `/preoccupations-cat/...` (floating dual-image centered hero) |
| `BenefitPhotoSlider` | Client | `01/05`–`05/05` auto-crossfading (`4000ms`) full-width image/caption showcase for treatment detail pages |
| `AccordionList` | Client | Expandable FAQ / protocol steps (`.flex-title-item-accordeon` + rotating plus/minus `.barre-v` bar) |
| `WordRevealText` | Client | Word-by-word `opacity: 0.2 → 1` (`90ms` stagger) manifesto component for `/a-propos` |
| `TeamShowcase` | Client | Doctor profile carousel (`Dr Manzi`, etc.) + practitioner grid for `/equipe` |
| `TarifsDirectory` | Client | Sticky scrollspy category sidebar (`0 → 20px` expanding arrow indicator) + hairline-divided pricing tables for `/tarifs` |
| `GiftCardConfigurator` | Client | Interactive amount selector (`100 €`–`1000 €` + custom), form fields, and live synchronized gift-card PDF-style preview for `/carte-cadeau` |

---

## 3. Shared Layout Architecture

- **`src/app/layout.tsx`:** Loads `Hanken_Grotesk` and `Zalando_Sans_Expanded` via `next/font/google`, attaches `SmoothScrollProvider`, `PreloaderCurtain`, `SiteHeader`, `<main>`, and `SiteFooter` globally.
- **Route Groups / Theme Wrappers:**
  - Light routes (`/`, `/categorie-preocupations`, `/preoccupations-cat/*`, `/categorie-solutions`, `/nos-solutions/*`, `/equipe`, `/tarifs`, `/mentions-legales`, `/protection-des-donnees-personnelles`) inherit `#f4ebdf` canvas + `#070103` ink.
  - Dark routes (`/a-propos`, `/carte-cadeau`, `/contact`) set `#400d1c` page canvas with `#f4ebdf` text while reusing the identical `SiteHeader` and `SiteFooter`.
- **Reused Carousels Across Routes:** `SolutionsCarousel` is reused at the bottom of `/tarifs` and `/nos-solutions/[category]/[slug]`; a `ConcernsCarousel` variant is reused at the bottom of `/preoccupations-cat/[slug]`; `ApproachSlider` is reused on `/a-propos`.

