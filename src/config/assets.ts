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
    alt: "Natural-light macro portrait — Solenne Aesthetic Medicine Clinic",
    width: 1024,
    height: 1024,
  },
  clinicFacade: {
    src: "/images/clinic/facade.jpg",
    alt: "Architectural facade of the aesthetic clinic in Bastia",
    width: 1440,
    height: 960,
  },
  clinicInterior: {
    src: "/images/clinic/interior.jpg",
    alt: "Minimalist treatment room and natural stone reception lounge",
    width: 800,
    height: 1067,
  },
} satisfies Record<string, ImageAsset>;

