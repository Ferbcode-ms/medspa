# Design System — Marsea-Inspired Aesthetic Medicine Platform

All tokens below are derived directly from the computed styles and `:root` custom properties inspected on `https://www.centremarsea.com/`.

---

## 1. Color Palette

| Color Name | HEX Value | Usage | Confidence |
| --- | --- | --- | --- |
| **Cream White** (`--brand-color--cream-white`) | `#f4ebdf` | Primary page canvas background, header resting surface, inverse text on cherry-red surfaces, hero wordmark, pill CTA fill | High (observed in `:root` & computed styles) |
| **Cherry Red** (`--brand-color--cherry-red`) | `#400d1c` | Preloader overlay, header hover/mega-menu background, "Carte Cadeau" header block, fullscreen menu, `/a-propos`, `/carte-cadeau`, global footer | High (observed in `:root` & computed styles) |
| **Deep Black** (`--brand-color--deep-black`) | `#070103` | Primary ink, navigation links, pill CTA text, resting header logo | High (observed in `:root` & computed styles) |
| **Pure Black** | `#000000` | `0.5px` hairline section dividers, card/form/button borders | High (observed in computed styles) |
| **Old Rose** (`--brand-color--old-rose`) | `#a36d6c` | Accent rose: promo modal CTA pill, fullscreen menu hover text/number highlight, secondary CTA surface variant | High (observed in `:root` & inline styles) |
| **Sand Stone** (`--brand-color--sand-stone`) | `#d6bfa3` | Warm sand hover surface for header buttons in dark state, secondary highlight panels | High (observed in `:root` & inline styles) |
| **Pure White** (`--brand-color--pure-white`) | `#ffffff` | Display headings and pill outlines over full-bleed photography (Hero, Section 07, Footer form text) | High (observed in `:root` & computed styles) |
| **Warm Ivory** | `#fff8ef` | Hairline borders and button outlines inside dark (`#400d1c`) header state | High (observed in inline header CSS) |
| **Baby Blue** (`--brand-color--baby-blue`) | `#d9e9f4` | Secondary Mediterranean palette token defined in `:root` (reserved accent) | High (observed in `:root`) |
| **Neutral Greys** (`grey-1` to `grey-7`) | `#eee`, `#ccc`, `#aaa`, `#666`, `#444`, `#222`, `#111` | Subtle dividers, muted placeholders, secondary UI states | High (observed in `:root`) |

---

## 2. Typography

### Font Families
1. **Display & UI Headings:** `Zalando Sans Expanded` (Google Fonts, weights `300`, `400`, `500`, `600`, `700`)
   - *Fallback recommendation if self-hosting or substituting:* `Syne`, `Archivo Expanded`, or `Plus Jakarta Sans` (extended tracking), though `Zalando Sans Expanded` is freely available on Google Fonts.
2. **Body & Editorial Prose:** `Hanken Grotesk` (Google Fonts, weights `300`, `400`, `500`, `600`, `700`)
   - *Fallback recommendation:* `Inter` or `DM Sans`, though `Hanken Grotesk` is freely available via `next/font/google`.
3. **Brand Wordmark:** Custom flared editorial serif SVG (`MARSEA` with signature wave-shaped `S`) used exclusively in the header, fullscreen menu, hero overlay, and footer.

### Type Scale (`1rem = 16px` root)

| Role | Font Family | Size (Desktop) | Size (Mobile `390px`) | Weight | Line Height | Transform |
| --- | --- | --- | --- | --- | --- | --- |
| **Approach Display Title** | `Zalando Sans Expanded` | `36.8px` (`2.3rem`) | `~24px` (`1.5rem`) | `400` | `1.1` (`40.48px`) | `uppercase` |
| **Tarifs / Page H1** | `Zalando Sans Expanded` | `48px–56px` (visual scale) | `~32px` | `400` | `1.1` | `uppercase` |
| **Fullscreen Menu Item** | `Zalando Sans Expanded` | `25.6px` (`1.6rem`) | `20px–22px` | `300` | `1.5` (`38.4px`) | `uppercase` |
| **Concerns List Item** | `Zalando Sans Expanded` | `25.6px` (`1.6rem`) | `19.2px` (`1.2rem`) | `300` | `1.5` (`38.4px`) | `uppercase` |
| **Section 06 Statement** | `Zalando Sans Expanded` | `24px` (`1.5rem`) | `19.2px` (`1.2rem`) | `400` | `1.3` (`31.2px`) | `none` |
| **Footer Form Prompt** | `Zalando Sans Expanded` | `20.8px` (`1.3rem`) | `18px` | `400` | `1.5` (`31.2px`) | `none` |
| **Section 03 Manifesto** | `Zalando Sans Expanded` | `19.2px` (`1.2rem`) | `18px` | `400` | `1.5` (`28.8px`) | `none` |
| **Section Eyebrow** | `Hanken Grotesk` | `16px` (`1rem`) | `14.4px` | `300` / `400` | `1.5` (`24px`) | `uppercase` |
| **Body Copy / Card Caption** | `Hanken Grotesk` / `Zalando Sans Expanded` | `14.4px` (`0.9rem`) | `14.4px` | `400` | `1.5` (`21.6px`) | `none` |
| **Hero Metadata / Pill CTA** | `Zalando Sans Expanded` | `12.8px` (`0.8rem`) | `11.2px–12px` | `400` | `1.5` (`19.2px`) | `uppercase` |
| **Nav Links / Footer Links** | `Zalando Sans Expanded` | `11.2px` (`0.7rem`) | `11.2px` | `300` / `400` | `1.5` (`16.8px`) | `uppercase` |
| **Index Numbers (`01`, `1..10`)** | `Hanken Grotesk` | `12.8px` (`0.8rem`) | `12px` | `300` / `400` | `1.5` (`19.2px`) | `none` |

---

## 3. Spacing, Layout & Borders

- **Canvas Architecture:** Full-bleed edge-to-edge layout (`100%` viewport width) with structural hairline dividers rather than boxed cards with drop shadows.
- **Header Height:** Fixed `70px` across all breakpoints (`inset: 0 0 auto`).
- **Horizontal Padding:**
  - Header left padding: `32px` (`2rem`) on desktop, `0–16px` on mobile.
  - Content sections: `32px` (`2rem`) to `80px` (`5rem`) / `8%` side padding on inner pages; `580px` max-width for centered editorial statements (`.flex-elements-sec-2-home`, `.flex-elements-sec-5-home`).
  - Footer container padding: `16px` (`1rem`) outer frame with `32px` (`2rem`) internal padding.
- **Vertical Rhythm:**
  - Hero: `846px` (fills `~100vh - 70px` on `1440×900`).
  - Section 03 (Intro): `706px` height (generous breathing room around centered copy).
  - Section 04 (Solutions Carousel): `64px` top padding, `208px` bottom padding (`1014px` total).
  - Section 05 (Concerns Split): `810px` (`90vh`).
  - Section 06 (Pinned Narrative): `1800px` scroll wrapper (`120vh` sticky block, `128px` top/bottom padding).
  - Section 07 (Notre Approche): `900px` (`100vh`).
  - Footer: `~1061px`.
- **Border Radius & Elevation:**
  - **Images & Structural Containers:** Sharp `0px` corners across all editorial photographs, header blocks, forms, and grid cells.
  - **Interactive Pill Buttons & Badges:** `30px` (`9999px` pill) exclusively on `.cta`, `.cta-white`, `.cta-offre`, gift-card amount pills, and circular carousel arrow controls (`40px` circles).
  - **Shadows:** Flat editorial aesthetic — `0px` box-shadows; hierarchy is created through contrast (`#f4ebdf` vs `#400d1c`), whitespace, and `0.5px` / `1px` crisp hairline borders.

---

## 4. Button & Form Tokens

### Primary Pill Outline CTA (`.cta`)
- Background: `transparent` / `#f4ebdf`
- Border: `0.5px solid #000000` (renders `1px` crisp)
- Text: `#070103`, `12.8px` (`0.8rem`) `Zalando Sans Expanded` uppercase
- Padding: `11.2px 27.2px` (`0.7rem 1.7rem`), `border-radius: 30px`
- Hover: Subtle invert/scale or underline transition (`300ms`)

### Light Pill Outline CTA (`.cta-white` — over dark photography)
- Background: `transparent`
- Border: `0.5px solid #ffffff`
- Text: `#ffffff` (note: CSS base sets `#070103` overridden by `.text-cta-white` `#ffffff`)
- Padding: `11.2px 27.2px`, `border-radius: 30px`, `transform: scale(0.95)` resting → `1.0` on hover

### Header Action Blocks (`.button.menu-sand`)
- Full header height (`70px`), `0px` border-radius, separated by `0.5px` vertical left border:
  - `CARTE CADEAU`: `#400d1c` fill, `#f4ebdf` text (`padding: 0 24px`)
  - `PRENDRE RENDEZ-VOUS`: `#f4ebdf` fill, `#070103` text, `20px` wave monogram (`padding: 0 24px`)
  - `MENU`: `#f4ebdf` fill, `#070103` text (`padding: 0 40px`)
- Hover inside dark header state: `#d6bfa3` (Sand Stone) fill with `#070103` ink.

### Footer / Gift Card Form Inputs
- **Footer Contact Form:** Flush `0px`-radius table cells bounded by `0.5px solid #f4ebdf` grid lines, transparent background, `#ffffff` input text, white pill `ENVOYER` submit button.
- **Gift Card Page Inputs:** Pill-shaped (`30px` radius) transparent inputs with `1px solid rgba(244,235,223,0.45)` border on `#400d1c` background.

---

## 5. Photography Direction

- **Tone & Lighting:** Warm Mediterranean golden-hour sunlight, soft natural lens flare/bokeh, high skin texture authenticity (freckles, natural pores, zero over-retouched plastic look), rich cobalt-blue coastal sky and deep teal Mediterranean sea backdrops.
- **Framing & Crop:** Tight macro facial crops (Hero, Concerns), sun-lit shoulder/leg/hair detail shots (Solutions), and clean natural-light practitioner portraits in matching beige clinic scrubs against lush greenery (`/equipe`).
- **Aspect Ratios:**
  - Hero: Full-bleed landscape-to-square (`1440×1473` natural, cropped `1440×846`)
  - Solutions & Concerns carousel cards: Vertical portrait `~10:13` (`400×520px`)
  - Concerns split showcase: Vertical portrait (`713×808px`, `~0.88:1`)
  - Pinned narrative floating cards: Compact portrait (`~3:4`) and landscape (`~13:10`)
  - Approach foreground card: Portrait `3:4` (`450×600px`) over `16:9` full-bleed background.

