import type { ImageAsset } from "@/types";

export const assetPaths = {
  imagesRoot: "/images",
  iconsRoot: "/icons",
  fontsRoot: "/fonts",
} as const;

/**
 * Planned replacement asset manifest matching ASSET_PLAN.md aspect ratios.
 * Actual photography assets will be populated in Phases 3-5 with properly licensed media.
 */
export const plannedAssets = {
  hero: {
    src: "/images/hero/hero-portrait.jpg",
    alt: "Portrait macro lumière naturelle — Solenne Centre de médecine esthétique",
    width: 1024,
    height: 1024,
  },
  clinicFacade: {
    src: "/images/clinic/facade.jpg",
    alt: "Façade architecturale du centre esthétique à Bastia",
    width: 1440,
    height: 960,
  },
  clinicInterior: {
    src: "/images/clinic/interior.jpg",
    alt: "Espace de soin et d'accueil épuré en pierre naturelle",
    width: 800,
    height: 1067,
  },
} satisfies Record<string, ImageAsset>;

