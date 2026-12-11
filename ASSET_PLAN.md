# Asset, Typography & Media Replacement Plan

> **Licensing & Originality Policy:** All photography, clinic illustrations, and brand logos on `centremarsea.com` belong to Marsea / their photographers. For our original Next.js implementation, every asset below **must be replaced** with original branding and properly licensed photography (e.g., Unsplash, Pexels, licensed editorial shoots, or AI-generated assets via `image-generator`) matching the exact aspect ratios, lighting, and compositions documented below.

---

## 1. Typography & Icon Assets

| Asset | Reference Implementation | Replacement / Sourcing Strategy |
| --- | --- | --- |
| **Display Font** | `Zalando Sans Expanded` (weights 300, 400, 500, 600, 700) | Load directly via `next/font/google` (`Zalando_Sans_Expanded`, or `Syne` / `Archivo` if unavailable in Next font registry — verify at Phase 2 setup) |
| **Body Font** | `Hanken Grotesk` (weights 300, 400, 500, 600, 700) | Load directly via `next/font/google` (`Hanken_Grotesk`) |
| **Brand Wordmark & Monogram** | Custom `MARSEA` flared serif SVG + stylized wave monogram | Create **original brand name & SVG wordmark** + bespoke wave/monogram SVG icon in dark (`#070103`) and cream (`#f4ebdf`) variants |
| **Architectural Footer Illustration** | Cream line-art drawing of 33 Rue César Campinchi facade + fountain (`625×406px`) | Commission or generate an original cream (`#f4ebdf`) line-art SVG illustration of our clinic facade on transparent background |
| **UI Icons** | Inline SVGs (dropdown chevron, hairline left/right arrows, vertical down-arrow, close `×`) | Use `lucide-react` for standard UI icons (`ChevronDown`, `X`) + crisp custom `1px`-stroke SVGs for the signature long hairline carousel/scroll arrows |

---

## 2. Photography & Visual Replacement Specifications

### A. Homepage Photography

| Slot | Dimensions / Aspect | Composition & Subject | Lighting & Mood | Replacement Description |
| --- | --- | --- | --- | --- |
| **Hero Backdrop** | `1440×846px` (`~16:9` crop of `1440×1473` portrait) | Extreme close-up macro of a woman's sun-kissed face (eyes, nose bridge, freckles, glowing skin, loose hair strand) | Warm golden-hour sunlight with soft bokeh orbs, authentic skin texture | High-res macro editorial skin portrait in warm Mediterranean sunset light with subtle lens flare |
| **Solutions Card 1 — Injections** | `400×520px` (`10:13` portrait) | Close-up sunlit female smile/cheek showing natural skin luminosity | Bright natural daylight, warm skin tones, crisp focus | Natural-light close-up portrait of radiant smiling woman with hydrated skin |
| **Solutions Card 2 — Aesthetic Medicine** | `400×520px` (`10:13` portrait) | Woman tilting face up into sunlight against deep cobalt blue sky | Crisp outdoor Mediterranean sun, deep blue sky contrast | Editorial side-profile portrait looking toward warm sun against clear blue sky |
| **Solutions Card 3 — Permanent Hair Removal** | `400×520px` (`10:13` portrait) | Smooth sun-tanned shoulder/arm or leg with fine water droplets against blue sky | Crisp high-key summer sun, glistening skin | Minimalist smooth skin detail shot with water droplets against clear sky |
| **Solutions Card 4 — Lasers** | `400×520px` (`10:13` portrait) | Sunlit shoulder and hand softly resting on bare skin | Warm directional light, soft shadow | Warm close-up of hand resting on luminous sun-warmed shoulder |
| **Solutions Card 5 — Hair Treatments** | `400×520px` (`10:13` portrait) | Woman seen from behind with healthy flowing hair against deep ocean blue | Backlit golden-hour rim light, deep sea background | Back-view editorial hair portrait in breeze against deep Mediterranean blue |
| **Solutions Card 6 — Hair Transplant** | `400×520px` (`10:13` portrait) | Man running fingers through thick dark hair outdoors | Crisp natural daylight, clean sky backdrop | Male editorial portrait running hand through thick hair in coastal sunlight |
| **Concerns Split Showcase (13 items)** | `713×808px` (`~7:8` portrait) | Tight editorial portraits tailored to each concern (clear skin, fine lines, lips, jawline, scalp, acne texture, tattoo detail, vascular skin) | Warm studio/sunlight editorial, zero clinical stock clichés | Curated set of 13 cohesive editorial close-up portraits matching each skin/hair concern |
| **Section 06 Floating Thumbnails (State 1)** | `130×100px`, `120×160px`, `130×170px` | 1) Hands cupping calm dark-teal sea water; 2) Glossy wavy chestnut hair macro; 3) Dappled-shadow male portrait | Atmospheric contrast: cool sea + warm dappled studio light | 3 small editorial mood frames (water hands, hair texture, dappled light portrait) |
| **Section 06 / `/equipe` Practitioner Portraits (State 2)** | `341×454px` (`3:4` portrait) | Physicians & practitioners wearing matching beige/cream medical tunics smiling naturally | Soft outdoor natural light, blurred lush Mediterranean botanical greenery | Cohesive series of 4–6 medical team portraits in neutral sand scrubs with soft foliage backdrop |
| **Section 07 "Notre Approche" (4 Slides)** | Background `1440×900px` (`16:9`) + Card `450×600px` (`3:4`) | Pairs of full-bleed backgrounds (dark rippling sea water, macro skin/water textures) + centered editorial portraits (woman with sunlit freckles, serene closed-eye coastal shot, man in warm sun, amber silk/water detail) | Deep moody teal water paired with luminous golden skin | 4 paired full-bleed backdrops + 4 `3:4` foreground portraits sharing Mediterranean sea & skin palette |

### B. Internal Page Photography

| Page | Slot | Aspect / Size | Replacement Description |
| --- | --- | --- | --- |
| `/a-propos` | Clinic Interior (`section-3-about`) | `713×898px` (`~4:5`) | Minimalist luxury medical-spa reception/treatment room in warm travertine, sand plaster, and soft indirect lighting |
| `/equipe` | Clinic Exterior Facade (`team-photo-section`) | `1440×974px` (`~3:2`) | Architectural wide shot of an authentic Mediterranean stone/stucco clinic storefront |
| `/preoccupations-cat/[slug]` | Hero Dual Floating Photos + Presentation Split + Sea Divider | `210×290px`, `720×898px`, `1344×540px` | Concern-specific close-ups + wide calm Mediterranean ocean horizon strip |
| `/nos-solutions/.../[slug]` | Split Hero + Presentation Tall + `01/05`–`05/05` Benefits Gallery | `713×840px`, `713×1208px`, `1329×585px` | Treatment-specific editorial portrait, serene procedure atmosphere photo, and 5 wide `~2.27:1` water/skin sensory visuals |
| Promo Modal (Optional) | Gift Card Festive Photo | `~1:1` / `4:5` | Styled physical cream gift card nestled in seasonal botanicals or minimal stone surface |

