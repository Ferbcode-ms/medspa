# Responsive Design Plan

Based on direct inspections at **`1440×900`** (Desktop), **`1280×800`** (Laptop), **`768×1024`** (Tablet), and **`390×844`** (Mobile), plus Webflow's observed CSS breakpoints (`min-width: 1440px`, `min-width: 1280px`, `max-width: 1092px`, `max-width: 991px`, `max-width: 767px`, `max-width: 479px`).

---

## 1. Breakpoint Comparison Matrix

| Element / Behavior | Desktop (`1440px`) & Laptop (`1280px`) | Tablet (`768px` / `≤991px`) | Mobile (`390px` / `≤479px`) |
| --- | --- | --- | --- |
| **Total Homepage Height** | `7205px` (`1440px`), `6659px` (`1280px`) | `6350px` | `6167px` |
| **Horizontal Overflow** | `0px` (`scrollWidth <= innerWidth`) | `0px` (`scrollWidth: 768`) | `0px` (`scrollWidth: 390`) |
| **Header Height** | `70px` fixed | `70px` fixed | `70px` fixed |
| **Header Navigation** | Logo + 6 inline nav links + `Carte Cadeau` + `Prendre Rendez-Vous` + `Menu` | Inline links hidden (`display: none`); Logo + `Carte Cadeau` + `Prendre Rendez-Vous` + `Menu` | Logo + `RENDEZ-VOUS` (shortened label) + `MENU` (`Carte Cadeau` hidden in bar, moved inside fullscreen menu) |
| **Mega-Menus** | Hover-triggered full-width `#400d1c` panels | Disabled (`display: none`); replaced by Fullscreen Menu | Disabled (`display: none`); replaced by Fullscreen Menu |
| **Fullscreen Menu** | `100vw × 100vh`, 2-column hover reveal (links left, sub-links right on hover) | Scrollable (`overflow-y: auto`), sub-links always visible inline (`opacity: 1`) | Scrollable (`overflow-y: auto`), stacked `01`–`08` with inline sub-links, hover arrow animations disabled |
| **Hero Composition** | `846px` tall; giant `MARSEA` SVG bottom-left (`953px` wide), tagline right, 3 labels horizontal bottom | Portrait crop, `MARSEA` spans full width, 3 labels horizontal, tagline centered below | Portrait vertical crop; `MARSEA` full width (`~358px`), 3 labels stacked vertically centered, tagline centered at bottom |
| **Section 03 (Manifesto)** | `706px` height, `580px` centered copy (`19.2px`), generous whitespace | Full-width padded (`width: 100%`), `19px` copy | Compact vertical padding (`padding-top: 1rem`), `18px` copy |
| **Section 04 (Solutions Carousel)** | `400×520px` cards, ~3.4 cards visible simultaneously (`padding-bottom: 208px`) | `slidesPerView: auto`, ~1.7 cards visible (`padding-bottom: 80px`) | `~1.1` card visible with horizontal swipe (`padding-bottom: 64px`), smaller card width |
| **Section 05 (Concerns Split)** | `90vh` (`810px`) 50/50 row: `713×808px` portrait left + `1–10` list right (`25.6px`) | Stacks vertically (`height: auto`, `padding: 48px 0`) | Stacks vertically (`padding-top: 48px`), concern titles scale down (`~19.2px`), image above/below list |
| **Section 06 (Pinned Narrative)** | `1800px` sticky pin (`120vh`), `580px` copy + 3 percentage-positioned `rem` thumbnails + cursor parallax/magnetism | `80vh` height (`padding: 48px 0 64px`), thumbnails match fallback DOM boxes, magnetic hover off | Stacked/compact flow (`height: auto`, `padding: 128px 16px`), no hover magnetism |
| **Section 07 (Notre Approche)** | `100vh` (`900px`), `450×600px` centered card + `36.8px` right title + bottom-left arrows | `min-height: auto`, `padding-bottom: 48px`, card & title stack tighter | Vertical stack: portrait card centered, smaller uppercase title below, centered arrows |
| **Footer & Contact Form** | 2-col top grid (42% illustration / 58% 2-col input table) + 3-col links + bottom legal row | Stacks top illustration above form; 3-col links wrap cleanly | Single-column stack: illustration, stacked 1-col inputs (`Prénom`, `Nom`, `E-Mail`, `Téléphone`, `Message`), stacked links, centered wordmark & legal links |
| **Promo Modal (`.container-offre`)** | Horizontal 50/50 split card (photo left, copy right) | Vertical stack card (photo top, copy bottom, `max-width ~500px`) | Full-width vertical card (`margin: 16px`, photo top, copy bottom) |

---

## 2. Mobile & Tablet Specific Interaction Rules

1. **Touch-Safe Hover Fallbacks:**
   - Header dark hover state (`header-hovered`) is gated behind `@media (hover: hover)` so tapping the header on iOS/Android doesn't leave it stuck in dark mode.
   - Section 06 magnetic cursor parallax (`fe()`) is gated behind `@media (hover: hover)`.
   - Fullscreen menu hover arrow expansion (`width: 20px`) and rose color shift are disabled at `≤991px`.
2. **Touch Carousel Behavior:**
   - Swiper (`Section 04` and detail carousels) supports touch swipe with `touchMultiplier: 2` in Lenis and native Swiper touch dragging.
   - Because hover-to-reveal concerns (`Section 05`) cannot rely on hover on mobile, tapping/clicking a concern item on `≤991px` should navigate directly to `/preoccupations-cat/[slug]` (since the stacked photo is shown statically or paired).
3. **Typography & Viewport Scaling:**
   - Base body remains `14.4px` (`0.9rem`) across viewports, while display headings (`36.8px` → `~24px`, `25.6px` → `~19.2px`, `24px` → `~19.2px`) and padding (`208px` → `64px`) scale proportionally to avoid cramped vertical scroll.
   - Verify `overflow-x: hidden` on page wrappers (without breaking `position: sticky` on `.section_5_home` or `/tarifs` sidebar — use `overflow-x: clip`).

---

## 3. Phase 6 Implementation & Verification Results

### Breakpoints & Fixes Applied
- **Inline Desktop Nav & Mega-Menu (`xl:` = `1280px+`):** Moved `DesktopNavigation` and `MegaMenu` from `lg:` (`1024px`) to `xl:` (`1280px+`) with `whitespace-nowrap` and compact `1280px` padding (`px-[0.55rem] 2xl:px-[0.75rem]`) so all 6 links + action cells fit on one line at `1280px` and below-`1280px` viewports (`1024px`) cleanly fall back to `[Brand] | [Carte cadeau] | [Prendre rendez-vous] | [Menu]`.
- **Fullscreen Mobile Menu (`MobileNavigation.tsx`):** Aligned split hover layout to `xl:` (`1280px+`), keeping inline sub-links directly visible and tappable under `02 Vos préoccupations` and `03 Nos solutions` at `<=1024px` (including `1024×768` touchscreens), and enlarged the `Fermer` button tap height to `min-h-[44px]`.
- **Small Mobile Header (`360px` & `390px`):** Adjusted wordmark width (`w-[6.1rem] min-[390px]:w-[7.2rem] sm:w-[8.5rem]`) and right-strip `whitespace-nowrap` padding so `SOLENNE`, `RENDEZ-VOUS`, and `MENU` sit cleanly on one single row with clear horizontal separation at `360px`.
- **Hero, Carousel, Concerns Split, Narrative & Approach Scaling:**
  - `Hero.tsx`: Adjusted mobile min-height to `min-h-[540px] md:min-h-[580px]` to avoid clipping on short viewports.
  - `SolutionsCarousel.tsx` & `ApproachSection.tsx`: Enlarged circular arrow controls to `h-11 w-11` (`44×44px`), eager-loaded the first 3 carousel cards, and tuned `1024×768` Approach card sizing (`lg:w-[360px] xl:w-[430px]`) and section min-height (`lg:min-h-[680px] xl:min-h-[780px]`).
  - `ConcernsSplitSection.tsx` & `Button.tsx`: Tuned `360px`/`1024px` concern item scale (`text-[1.05rem] min-[390px]:text-[1.2rem] sm:text-[1.4rem] lg:text-[1.3rem] xl:text-[1.6rem]`) and pill button padding/height (`min-h-[44px]`) so long labels like `9 CICATRICES ET MARQUES` and `VOIR TOUTES LES PRÉOCCUPATIONS` stay crisp without orphan wrapping.
  - `NarrativeSection.tsx` & `src/data/homepage.ts`: Added corner-safe `lg:` (`1024px`) thumbnail coordinates and `max-w-[460px] xl:max-w-[580px]` text bounds so floating frames never overlap centered copy at `1024px`.
  - `Footer.tsx` & `ClinicIllustration.tsx`: Added flex container width (`flex w-full justify-center`) on `<FadeIn>`, explicit SVG `width="420" height="340"`, and adjusted `1024px` directory column span (`lg:col-span-4` / `lg:col-span-8` with `whitespace-nowrap`) so `Vos préoccupations` renders cleanly on one line.

### Visually Verified Viewports
Inspected screenshots and DOM metrics across **`1440×900`**, **`1280×800`**, **`1024×768`**, **`768×1024`**, **`640×900`**, **`390×844`**, and **`360×780`**:
- `0px` horizontal overflow (`scrollWidth <= innerWidth`) verified at `1440px` and `390px` in final production audit, and across all 7 widths in visual captures.
- Remaining limitations: Dedicated promo modal (`.container-offre`) and internal subpages (`/a-propos`, `/tarifs`, etc.) are deferred beyond the homepage scope.


