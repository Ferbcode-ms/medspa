# Reference Website Analysis — Marsea (`https://www.centremarsea.com/`)

## 1. Overview & Brand Positioning

- **Reference URL:** `https://www.centremarsea.com/`
- **Brand:** Marsea — *Centre de médecine esthétique* (Bastia, Corsica, France — 33 Rue César Campinchi)
- **Language & Locale:** French (`fr-FR`)
- **Creative Direction:** Designed by Cinqseptembre and developed by CétéStudio. The site blends high-fashion Mediterranean editorial warmth with clinical credibility—pairing sun-drenched, close-up skin and coastal photography against a warm cream canvas (`#f4ebdf`), deep burgundy/cherry-red (`#400d1c`) architectural accents, hairline `0.5px` dividers, wide extended sans-serif typography (`Zalando Sans Expanded`), and calm, deliberate motion choreography.
- **Original Production Stack (Observed):**
  - **Platform:** Webflow (`marsea-stagging.webflow.shared.51c6e9d83.css`, Webflow CMS collections for concerns, treatments, and practitioners)
  - **Custom Code Bundle:** `Cetezer44/marsea-webflow-custom-code` (`global.min.js` + `global.min.css`)
  - **Animation & Smooth Scroll:** GSAP `3.15.0`, ScrollTrigger, Lenis `1.3.19`, `simpleParallax.js` `5.6.2`, CSS `clip-path` & `IntersectionObserver` reveals
  - **Carousels:** Swiper `11` (`swiper-bundle.min.js`) + custom split-layer approach slider
  - **Booking Integration:** External redirect to Doctolib (`https://www.doctolib.fr/centre-laser-et-esthetique/bastia/centre-marsea`)
  - **Fonts:** `Hanken Grotesk` (300–700) and `Zalando Sans Expanded` (300–700) via Google Fonts / WebFontLoader; custom SVG wordmark (`MARSEA` with signature wave-shaped `S`).

---

## 2. Inspection Methodology & Limitations

- **Method:** The `chrome_devtools` MCP server was unavailable in this session. Inspection was performed directly via local headless Chromium (`158.x`) driven over the Chrome DevTools Protocol (CDP) at `1440×900`, `1280×800`, `768×1024`, and `390×844`, capturing rendered screenshots, computed CSS styles, full DOM snapshots, inline `<style>` embeds, and production stylesheets/scripts (`webflow.css`, `global.min.css`, `global.min.js`).
- **Scope Inspected:** Complete homepage (all 8 structural bands + preloader + seasonal offer modal), both desktop mega-menus, fullscreen mobile/desktop drawer, and all 11 discovered internal routes (`/categorie-preocupations`, `/preoccupations-cat/acne`, `/categorie-solutions`, `/nos-solutions/medecine-esthetique/hydrafacial`, `/a-propos`, `/equipe`, `/tarifs`, `/carte-cadeau`, `/contact`, `/mentions-legales`, `/protection-des-donnees-personnelles`).
- **Explicit Limitations / Unknowns:**
  - Live form submission (footer contact form & `/carte-cadeau` Stripe/PDF payment backend) and the third-party Doctolib booking flow were not submitted/transacted.
  - Because headless captures are static frames, continuous 60fps spring/parallax feel (Lenis inertia and mouse magnetic attraction) was verified through source inspection of `global.min.js` combined with multi-scroll state captures rather than live pointer playback.
  - Interactive Webflow IX3 (`w-mod-ix3`) hero reveal timings on initial paint are inferred from the CSS visibility gate (`html.w-mod-js:not(.w-mod-ix3)`) and settled DOM state; exact Webflow IX3 keyframe curves are compiled inside `webflow.b876a03a.*.js` and marked as approximate where not explicitly defined in `global.min.js`.

---

## 3. Complete Homepage Section Breakdown (1440px Desktop)

Total page height observed at `1440×900`: **`7205px`** (8 core structural bands plus 2 global overlays).

### Overlay A — Preloader Curtain (`.loader`)
- **Order:** Initial mount overlay (`z-index: 9999`)
- **Background:** `#400d1c` (Cherry Red)
- **Layout:** Fullscreen centered flex layout (`100vw × 100vh`) with horizontal row (`Marsea` — cream monogram SVG — `Bastia`) above a numeric `0%`–`100%` counter and `200px` horizontal progress bar.
- **Behavior:** Scales monogram (`0.92 → 1`) and slides left/right labels (`±20px → 0`) over `700ms`, animates counter & progress bar over `2000ms`, then translates the entire curtain up (`translateY(-100%)`) at `3000ms` over `800ms cubic-bezier(0.76, 0, 0.24, 1)`.

### Overlay B — Seasonal Offer Modal (`.container-offre`)
- **Order:** Triggered ~4s after `DOMContentLoaded`
- **Layout:** Centered split modal card on page overlay — left 50% festive gift-card photo, right 50% `#f4ebdf` panel with wave monogram, `"OFFREZ DES RÉSULTATS VISIBLES POUR LES FÊTES"`, bordered offer box (`"LA CARTE CADEAU MARSEA"`), close `×` icon, and `#a36d6c` pill CTA `"OFFRIR"` linking to `/carte-cadeau`.

### Section 01 — Fixed Header & Navigation (`.header` / `.nav_fixed`)
- **Order:** 01 (Fixed top bar, `z-index: 1001`)
- **Dimensions:** `100% × 70px` (`position: fixed; inset: 0 0 auto`)
- **Background & Border:** `#f4ebdf` with `0.5px solid #070103` bottom border. Transitions (`200ms ease-in-out`) to `#400d1c` background with `#fff8ef` borders and `#f4ebdf` text on header hover or open mega-menu.
- **Alignment:** Left brand wordmark (`144×71px` container), center-left 6 inline nav items (`PRÉOCCUPATIONS ▾`, `SOLUTIONS ▾`, `À PROPOS`, `L’ÉQUIPE`, `TARIFS`, `CONTACT`), right full-height hairline-divided action cells (`CARTE CADEAU` in `#400d1c`, `PRENDRE RENDEZ-VOUS` with wave icon, `MENU`).

### Section 02 — Hero Showcase (`.section_1_home-2`)
- **Order:** 02 (`top: 70px`, `height: 846px` on `1440×900`)
- **Background:** Full-bleed edge-to-edge macro portrait photograph (`object-fit: cover`, warm golden-hour close-up of a woman's face with soft lens bokeh).
- **Content & Alignment:** Overlaid at the bottom edge in `#f4ebdf` / `#ffffff`:
  - Giant `MARSEA` cream SVG wordmark (`~953×171px`, bottom-left spanning ~66% width)
  - Right-middle tagline (`14.4px` `Zalando Sans Expanded`): *"Marsea, la santé de la peau au service de sa beauté"*
  - Bottom 3-label horizontal bar (`12.8px` uppercase `Zalando Sans Expanded`): `MÉDECINE ESTHÉTIQUE` | `LASERS & SOIN DE LA PEAU` | `BASTIA, CORSE`
- **Responsive:** On `390px` mobile, the portrait scales vertically, the wordmark spans full width above the 3 stacked metadata labels, and the tagline sits below at the bottom edge.

### Section 03 — Manifesto & Primary Booking CTA (`.section_2_home`)
- **Order:** 03 (`top: 916px`, `height: 706px`)
- **Background:** `#f4ebdf` (Cream White)
- **Layout:** Full-width flex column with generous vertical whitespace, centered block (`max-width: 580px`).
- **Content:**
  - Centered 3-line statement (`19.2px` / `1.2rem` `Zalando Sans Expanded`, `line-height: 28.8px`): *"Des protocoles sur-mesure pour répondre à chacune de vos préoccupations."*
  - Centered pill CTA (`border-radius: 30px`, `0.5px solid #000`, `12.8px` uppercase): `PRENDRE RENDEZ-VOUS` → Doctolib.

### Section 04 — Solutions Category Carousel (`.section_4_home`)
- **Order:** 04 (`top: 1621px`, `height: 1014px`, `padding: 64px 0 208px`)
- **Background:** `#f4ebdf`
- **Layout:** Full-bleed horizontal Swiper carousel (`slidesPerView: auto`, `spaceBetween: 16px`, `slidesOffsetBefore: 16px`).
- **Cards:** 6 category cards (`400px` wide × `558px` tall; `400×520px` `object-fit: cover` editorial photo + `14.4px` `Zalando Sans Expanded` title underneath): `Injections`, `Médecine esthétique`, `Épilation définitive`, `Lasers`, `Traitements cheveux`, `Greffe capillaire`.
- **Controls & CTA:** Centered below carousel: circular `←` and `→` arrow buttons + pill CTA `VOIR TOUTES LES SOLUTIONS` (`/categorie-solutions`).
- **Interactions:** Autoplay (`2000ms`, `600ms` speed) triggers via `IntersectionObserver` at 90% visibility; hover zooms card image `scale(1.05)` (`0.5s ease`) and pauses autoplay.

### Section 05 — Interactive Concerns Split Index (`.section_3_home`)
- **Order:** 05 (`top: 2634px`, `height: 810px` / `90vh`)
- **Background & Borders:** `#f4ebdf`, framed by `0.5px solid #000` top and bottom borders.
- **Layout:** 50/50 split row (`713×808px` left media column, `712px` right interactive index column).
- **Content:**
  - Left: Stacked full-height portrait photos (`opacity: 0 → 1` crossfade over `0.4s ease`).
  - Right: Centered vertical stack of 10 numbered concerns (`1 ACNÉ` through `10 DÉTATOUAGE`, superscript `12.8px` `Hanken Grotesk` number + `25.6px` light uppercase `Zalando Sans Expanded` label) + pill CTA `VOIR TOUTES LES PRÉOCCUPATIONS` (`/categorie-preocupations`).
- **Interactions:** Hovering any numbered item immediately crossfades the left portrait to match that concern.

### Section 06 — Pinned Narrative & Dynamic Team Reveal (`.sec5-pin` > `.section_5_home`)
- **Order:** 06 (`top: 3443px`, wrapper height `1800px`, pinned section `120vh` sticky)
- **Background:** `#f4ebdf`
- **Layout:** Centered `580px` editorial text column surrounded by 3 asymmetrically positioned floating small portrait frames (`~120–130px` wide × `100–170px` tall).
- **State 1 (0%–45% pin progress):** Eyebrow `"RÉVÉLEZ VOTRE BEAUTÉ SINGULIÈRE"` (`16px` `Hanken Grotesk` uppercase) + headline `"Une maîtrise des technologies les plus performantes alliée à une prise en charge sur-mesure, pour vous accompagner dans un parcours de soin adapté à vos besoins."` (`24px` `Zalando Sans Expanded`) + `NOS TARIFS` pill CTA (`/tarifs`), framed by 3 lifestyle/texture photos (hands in water, wavy hair, sunlit portrait).
- **State 2 (>45% pin progress):** Vertical CSS `clip-path` wipe (`700ms cubic-bezier(0.77, 0, 0.175, 1)`) swaps copy to `"UNE ÉQUIPE EXPERTE, ATTENTIVE ET BIENVEILLANTE."` / `"Chez Marsea, nos patients sont au cœur de toutes nos attentions."` + `L’ÉQUIPE` CTA (`/equipe`) and swaps floating frames to 3 practitioner portraits fetched dynamically from `/equipe`.
- **Interactions:** Continuous desktop mouse parallax (`24–38px`) + magnetic cursor pull (`180–220px` radius) on all floating images.
- *(Note: A hidden legacy `.section_equipe_home` exists in DOM with `0px` height, superseded by State 2 of Section 06.)*

### Section 07 — "Notre Approche" Split-Layer Carousel (`.section_6_home`)
- **Order:** 07 (`top: 5243px`, `height: 900px` / `100vh`)
- **Background:** Full-bleed atmospheric photography (Mediterranean sea ripples, editorial close-ups).
- **Layout:** Full-bleed background image + top-left uppercase eyebrow `NOTRE APPROCHE` (`16px` `Hanken Grotesk` `#f4ebdf`) + centered portrait card (`450×600px`) + right-side numbered title (`1 EXPERTISE MÉDICALE`, `2 TECHNOLOGIES DE POINTE`, `3 ACCOMPAGNEMENT PERSONNALISÉ`, `4 RÉSULTATS NATURELS` in `36.8px` uppercase `Zalando Sans Expanded`) + white-border pill CTA `À PROPOS DE NOUS` + bottom-left circular `←` / `→` arrows.
- **Interactions:** Auto-advances every `5000ms` with staggered horizontal transitions (`1200ms` background slide, `+250ms` delay on foreground card and text fade/slide).

### Section 08 — Global Footer & Contact Form (`.footer`, `#footer-anchor`)
- **Order:** 08 (`top: 6143px`, `height: 1061px`)
- **Background:** `#400d1c` (Cherry Red) with `#f4ebdf` text and `0.5px` cream-white hairline grid dividers.
- **Layout:**
  - **Top Grid (2 columns):** Left (~42%) features a custom cream line-art illustration of the Bastia building & fountain (`625×406px`); Right (~58%) contains prompt `"Une question ? Contactez-nous, nous vous répondrons le plus rapidement possible."` (`20.8px`) above a flush hairline-bordered contact form (`Prénom`, `Nom`, `E-Mail`, `N° de téléphone`, `Message`, white pill `ENVOYER` button).
  - **Middle Grid:** Left oversized `MARSEA` cream SVG wordmark; Right 3 uppercase navigation/contact columns (Site links, `CONTACT@CENTREMARSEA.COM` / `04 95 45 56 36`, `33 RUE CESAR CAMPINCHI / BASTIA - CORSE`, `INSTAGRAM`).
  - **Bottom Bar:** `Copyright © 2026`, `Mentions légales`, `Protection des données`, `Réalisé par Cinqseptembre - Développé par CétéStudio`.

---

## 4. UX Journey & Observed Quirks on Reference

1. **Discovery Paths:** Visitors can enter treatments either by **patient concern** (`Préoccupations`, 13 clinical concerns) or by **medical modality** (`Solutions`, 6 categories / 22+ individual treatments).
2. **Trust Building:** Established via clinical photography (real practitioners in clinic uniforms fetched onto the homepage), architectural Bastia heritage illustration, transparent `/tarifs` pricing grid, and medical consultation-first messaging.
3. **Appointment Conversion:** Every primary CTA (`PRENDRE RENDEZ-VOUS` in header, Section 03, concern pages, solution pages, about page) routes directly to the clinic's **Doctolib** booking portal in a new tab.
4. **Reference Quirks / Bugs to Fix in Our Rebuild:**
   - Homepage uses `<div>` tags instead of semantic `<h1>`/`<h2>`/`<header>`/`<main>`/`<footer>` elements.
   - Section 07 (`À propos de nous`) CTAs have `href="#"` instead of `/a-propos`.
   - Mega-menu and fullscreen menu contain a duplicate `"Rides"` entry and minor typos (`"Microneeding"`, `"préoCcupations"`, `"Tâches"` instead of `"Taches"`).
   - Hidden `.menu-sm` DOM remnant contains placeholder Paris phone (`01 40 18 00 01`) and `contact@marsea.com`.
   - Always-on `3000ms` scroll-locking preloader on every navigation can hurt perceived speed; in Next.js we should limit the preloader to initial session entry (or keep it skippable/reduced-motion aware).

