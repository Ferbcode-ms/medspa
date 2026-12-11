# Website Structure, Homepage Order & Sitemap

## 1. Complete Homepage Section Order (Verified on `1440×900`)

| Order | Identifier / Class | Section Name | Height (1440px) | Background | Key Contents & Role |
| --- | --- | --- | --- | --- | --- |
| **Overlay 1** | `.loader` | Preloader Curtain | `100vh` (fixed) | `#400d1c` | Brand monogram, "Marsea \| Bastia", `0–100%` progress bar (`3s` exit) |
| **Overlay 2** | `.container-offre` | Seasonal Gift Modal | Modal (`~4s` delay) | `#f4ebdf` | Festive promo split card linking to `/carte-cadeau` |
| **01** | `.header` / `.nav_fixed` | Fixed Header | `70px` (fixed) | `#f4ebdf` → `#400d1c` | Logo, 6 nav items, `Carte Cadeau`, `Prendre Rendez-Vous`, `Menu` |
| **02** | `.section_1_home-2` | Hero Showcase | `846px` | Photo (`cover`) | Macro portrait, `MARSEA` wordmark SVG, tagline, 3 metadata labels |
| **03** | `.section_2_home` | Editorial Manifesto | `706px` | `#f4ebdf` | Centered bespoke-protocol statement + `PRENDRE RENDEZ-VOUS` CTA |
| **04** | `.section_4_home` | Solutions Carousel | `1014px` | `#f4ebdf` | 6-card horizontal Swiper (`400×520px` cards), arrows, `VOIR TOUTES LES SOLUTIONS` |
| **05** | `.section_3_home` | Concerns Split Index | `810px` (`90vh`) | `#f4ebdf` | 50/50 split: left interactive portrait stack, right `1–10` concern list + CTA |
| **06** | `.sec5-pin` > `.section_5_home` | Pinned Narrative & Team | `1800px` pin (`120vh` view) | `#f4ebdf` | Sticky text + 3 parallax/magnetic photos; scroll-wipes to Team + `/equipe` CTA |
| **07** | `.section_6_home` | "Notre Approche" Slider | `900px` (`100vh`) | Full-bleed photo | 4-pillar dual-layer slide show (`Expertise`, `Technologies`, `Accompagnement`, `Résultats`) |
| **08** | `.footer` (`#footer-anchor`) | Global Footer & Contact | `1061px` | `#400d1c` | Clinic line-art illustration, contact form, `MARSEA` wordmark, 3 link columns, legal bar |

*(Note: `.section_equipe_home` exists in the reference DOM at `0px` height as a hidden legacy section.)*

---

## 2. Navigation Structure Diagram

```text
[Fixed Header Bar — 70px]
├── Brand Logo (/) ──► Home
├── Main Nav (Desktop > 991px)
│   ├── PRÉOCCUPATIONS ▾ (/categorie-preocupations) ──► [Hover Mega-Menu: 13 Concerns]
│   ├── SOLUTIONS ▾ (/categorie-solutions) ───────────► [Hover Mega-Menu: 6 Categories / 23 Treatments]
│   ├── À PROPOS (/a-propos)
│   ├── L'ÉQUIPE (/equipe)
│   ├── TARIFS (/tarifs)
│   └── CONTACT (#footer-anchor)
└── Right Action Strip (Hairline-Divided Full-Height Cells)
    ├── CARTE CADEAU (/carte-cadeau) [Hidden ≤ 991px]
    ├── PRENDRE RENDEZ-VOUS (Doctolib external _blank) [Shortened to "RENDEZ-VOUS" on mobile]
    └── MENU (#open-menu) ──► [Fullscreen #400d1c Overlay Drawer: 01–08 + Sub-links + Contact]
```

### Mega-Menu & Fullscreen Menu Details
- **Mega-Menu 1 — Préoccupations (`.mega-menu-ecole-container`):** Full-width `#400d1c` drop panel below header. Left title (`VOS PRÉOCCUPATIONS`), 2-column grid of concern links (`Acné`, `Coup d'éclat`, `Relâchement`, `Lèvres pulpeuses`, `Détatouage`, `Rides`, `Bruxisme`, `Perte de cheveux`, `Tâches pigmentaires`, `Cicatrices et marques`, `Rougeurs, couperoses et varicosités`, `Pilosité`).
- **Mega-Menu 2 — Solutions (`.mega-menu-programme-container`):** Full-width `#400d1c` panel. Left title (`NOS SOLUTIONS`), 4-column top / 2-column bottom grid grouped under underlined category headers:
  1. **Médecine esthétique:** Hydrafacial, Peelings, Radiofréquence - VirtueRF, Mésothérapie, Exosomes, Microneedling, Séances LED, Peeling PRX-T33, Drainage lymphatique
  2. **Traitement cheveux:** Hydrafacial Keravive, Mésothérapie capillaire, Exosomes, LaseMD Ultra Keralase, LED cheveux, Injections de peptides
  3. **Injections:** Acide hyaluronique, Toxine botulique, Skinboosters, Inducteurs de collagène, Polynucléotides
  4. **Lasers:** Détatouage, Anti-taches pigmentaire, Babyface LaseMD Ultra, Hollywood Peel, Laser vasculaire
  5. **Épilation définitive:** Épilation laser médicale, Épilation électrique
  6. **Greffe capillaire:** Greffe de cheveux
- **Fullscreen Overlay Menu (`.menu-fullscreen`):** `#400d1c` `100vw × 100vh` overlay triggered by `MENU`. Contains `FERMER` close button, cream `MARSEA` wordmark, numbered primary links `01`–`08` (`Accueil`, `Vos préoccupations`, `Nos solutions`, `À propos`, `L'équipe`, `Tarifs`, `Carte cadeau`, `Contact`). On desktop (`>991px`), hovering `02` or `03` fades in the sub-links on the right; on tablet/mobile (`≤991px`), sub-links render inline beneath `02` and `03`, followed by Bastia address, email, phone, and Instagram at the bottom.

---

## 3. Preliminary Sitemap

```text
/                                                        (Homepage)
├── /categorie-preocupations                             (Concerns Index — 13-item editorial grid)
│   └── /preoccupations-cat/[slug]                       (12 Concern Detail Pages + Détatouage link)
│       ├── /preoccupations-cat/acne
│       ├── /preoccupations-cat/pilosite
│       ├── /preoccupations-cat/rides
│       ├── /preoccupations-cat/coup-declat
│       ├── /preoccupations-cat/les-taches-pigmentaires
│       ├── /preoccupations-cat/perte-de-cheveux
│       ├── /preoccupations-cat/levres-pulpeuses
│       ├── /preoccupations-cat/relachement
│       ├── /preoccupations-cat/cicatrices-et-marques-dacne
│       ├── /preoccupations-cat/transpiration-excessive
│       ├── /preoccupations-cat/bruxisme
│       └── /preoccupations-cat/rougeurs-couperoses-et-varicosites
├── /categorie-solutions                                 (Solutions Index — 6 grouped categories)
│   ├── /nos-solutions/medecine-esthetique/[slug]        (9 treatments: hydrafacial, peelings, radiofrequence, mesotherapie, exosomes, microneedling, seances-led, peeling-prx-t33, drainage-lymphatique)
│   ├── /nos-solutions/traitements-cheveux/[slug]        (6 treatments: hydrafacial-keravive, mesotherapie-capillaire, exosomes-capillaires, lasemd-ultra-keralase, led-capillaires, injections-de-peptides)
│   ├── /nos-solutions/injections/[slug]                 (5 treatments: acide-hyaluronique, toxine-botulique, skinboosters, inducteurs-de-collagene, polynucleotides)
│   ├── /nos-solutions/lasers/[slug]                     (5 treatments: detatouage, laser-taches-pigmentaires, babyface-lasemd-ultra, hollywood-peel, laser-vasculaire)
│   ├── /nos-solutions/epilation-definitive/[slug]       (2 treatments: epilation-laser-medicale, epilation-electrique)
│   └── /nos-solutions/greffe-capillaire/[slug]          (1 treatment: greffe-de-cheveux)
├── /a-propos                                            (Clinic Philosophy, 180m² Space & Approach)
├── /equipe                                              (Medical Team & Practitioners)
├── /tarifs                                              (Pricing Directory with Sticky Category Nav)
├── /carte-cadeau                                        (Interactive Gift Card Customizer & Purchase)
├── /contact                                             (Direct Contact View)
├── /mentions-legales                                    (Legal Notice)
└── /protection-des-donnees-personnelles                 (Privacy Policy)
```

---

## 4. Internal Page Layouts & Shared Patterns

1. **Concern Detail Template (`/preoccupations-cat/[slug]`):**
   - Split/floating hero with index (`01`), `H1`, short clinical summary, dual flanking portraits, down-arrow.
   - 50/50 split `"PRÉSENTATION"` text + full-height portrait.
   - Horizontal multi-column `"LES CAUSES"` breakdown.
   - `"LES SOLUTIONS"` showcase linking directly to relevant treatment detail pages + `PRENDRE RENDEZ-VOUS` CTA.
   - Full-width coastal divider image + `"CONSEILS"` prevention cards.
   - Reusable `"Toutes vos préoccupations"` horizontal carousel + Global Footer.

2. **Treatment Detail Template (`/nos-solutions/[category]/[slug]`):**
   - 50/50 split hero (`713×840px` photo left, `#f4ebdf` panel right with category eyebrow, `H1`, intro, down-arrow).
   - Centered summary statement + `PRENDRE RENDEZ-VOUS` CTA.
   - 50/50 split `"PRÉSENTATION"` bullet list + tall portrait (`713×1208px`).
   - `"LE DÉROULÉ DE LA SÉANCE"` step cards + `"LES RÉSULTATS"` block.
   - `01/05`–`05/05` full-width crossfading benefits gallery (`.section-5-single-solution`).
   - `"PRÉCAUTIONS À RESPECTER"` aftercare list + Reusable Solutions Carousel + Global Footer.

3. **About Page (`/a-propos`):**
   - Full `#400d1c` immersion: initial spacer auto-scrolls (`3s` delay) to word-by-word opacity manifesto (`.h1-about`), `"UN LIEU PENSÉ COMME UNE EXPÉRIENCE"` (180m² clinic narrative + photo), `"NOTRE ÉQUIPE"` summary, shared `"Notre Approche"` 4-slide section, Global Footer.

4. **Team Page (`/equipe`):**
   - `#f4ebdf` header manifesto + down-arrow, interactive doctor carousel (`Dr Manzi`, `Dr Jridi`, `Dr Medori`, `Dr Saubiez`) + practitioner portrait grid, full-width clinic facade photograph (`1440×974px`), Global Footer.

5. **Pricing Page (`/tarifs`):**
   - Asymmetric 2-column directory: sticky left category index (`Injections`, `Médecine esthétique`, `Lasers`, `Épilation définitive`, `Traitement cheveux`, `Greffe capillaire`, `Soins du corps`) with IntersectionObserver scrollspy + right hairline-divided itemized Euro pricing tables, followed by Solutions Carousel + Global Footer.

6. **Gift Card Page (`/carte-cadeau`):**
   - `#400d1c` 2-column builder: interactive pill selector (`100 €`–`1000 €` + custom), recipient/sender/message/email inputs on left; live cream gift-card preview updating in real time on right + `OFFRIR` button.

