import type { ImageAsset } from "@/types";

export interface SolutionCardItem {
  title: string;
  href: string;
  image: ImageAsset;
}

export interface ConcernSplitItem {
  index: string;
  title: string;
  href: string;
  image: ImageAsset;
}

export interface ApproachPillarItem {
  index: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  backgroundImage: ImageAsset;
  cardImage: ImageAsset;
}

export const manifestoContent = {
  statement: "Bespoke medical protocols tailored to every skin and aesthetic concern.",
  ctaLabel: "Book an appointment",
} as const;

export const solutionsCarouselItems: readonly SolutionCardItem[] = [
  {
    title: "Injectables",
    href: "/categorie-solutions#injections",
    image: {
      src: "/images/concerns/acne.jpg",
      alt: "Luminous complexion — Aesthetic injectables",
      width: 800,
      height: 1067,
    },
  },
  {
    title: "Aesthetic Medicine",
    href: "/categorie-solutions#medecine-esthetique",
    image: {
      src: "/images/solutions/medecine-esthetique.jpg",
      alt: "Sunlit portrait — Aesthetic medicine",
      width: 800,
      height: 1067,
    },
  },
  {
    title: "Permanent Hair Removal",
    href: "/categorie-solutions#epilation-definitive",
    image: {
      src: "/images/solutions/epilation-definitive.jpg",
      alt: "Smooth sunlit skin — Permanent hair removal",
      width: 800,
      height: 1067,
    },
  },
  {
    title: "Lasers",
    href: "/categorie-solutions#laser",
    image: {
      src: "/images/solutions/lasers.jpg",
      alt: "Radiant shoulder in sunlight — Medical laser treatments",
      width: 800,
      height: 1067,
    },
  },
  {
    title: "Hair Treatments",
    href: "/categorie-solutions#traitement-cheveux",
    image: {
      src: "/images/solutions/traitements-cheveux.jpg",
      alt: "Healthy hair by the sea — Hair restoration treatments",
      width: 800,
      height: 1067,
    },
  },
  {
    title: "Hair Transplant",
    href: "/categorie-solutions#greffe-capillaire",
    image: {
      src: "/images/solutions/greffe-capillaire.jpg",
      alt: "Outdoor male portrait — Hair transplantation",
      width: 800,
      height: 1067,
    },
  },
];

export const concernsSplitItems: readonly ConcernSplitItem[] = [
  {
    index: "1",
    title: "Acne",
    href: "/preoccupations-cat/acne",
    image: {
      src: "/images/concerns/acne.jpg",
      alt: "Acne care and corrective skin treatment",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "2",
    title: "Unwanted Hair",
    href: "/preoccupations-cat/pilosite",
    image: {
      src: "/images/solutions/epilation-definitive.jpg",
      alt: "Lasting hair reduction and smooth skin",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "3",
    title: "Wrinkles",
    href: "/preoccupations-cat/rides",
    image: {
      src: "/images/solutions/medecine-esthetique.jpg",
      alt: "Wrinkle prevention and softening treatments",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "4",
    title: "Radiance Boost",
    href: "/preoccupations-cat/coup-declat",
    image: {
      src: "/images/hero/hero-portrait.jpg",
      alt: "Complexion luminosity and deep hydration",
      width: 1024,
      height: 1024,
    },
  },
  {
    index: "5",
    title: "Pigmentation Spots",
    href: "/preoccupations-cat/les-taches-pigmentaires",
    image: {
      src: "/images/solutions/lasers.jpg",
      alt: "Targeted treatment for pigmentation spots",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "6",
    title: "Hair Loss",
    href: "/preoccupations-cat/perte-de-cheveux",
    image: {
      src: "/images/solutions/traitements-cheveux.jpg",
      alt: "Clinical treatments for hair thinning and loss",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "7",
    title: "Lip Enhancement",
    href: "/preoccupations-cat/levres-pulpeuses",
    image: {
      src: "/images/concerns/acne.jpg",
      alt: "Subtle lip harmony and hydration",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "8",
    title: "Skin Laxity",
    href: "/preoccupations-cat/relachement",
    image: {
      src: "/images/solutions/medecine-esthetique.jpg",
      alt: "Skin tightening and structural firmness",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "9",
    title: "Scars & Blemishes",
    href: "/preoccupations-cat/cicatrices-et-marques-dacne",
    image: {
      src: "/images/solutions/lasers.jpg",
      alt: "Refining skin texture, scars, and acne marks",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "10",
    title: "Tattoo Removal",
    href: "/nos-solutions/lasers/detatouage",
    image: {
      src: "/images/solutions/epilation-definitive.jpg",
      alt: "Medical laser tattoo removal",
      width: 800,
      height: 1067,
    },
  },
];

export const narrativeContent = {
  eyebrow: "Reveal your singular beauty",
  statement:
    "Mastery of leading aesthetic technologies combined with bespoke medical care, guiding you through a treatment journey tailored precisely to your needs.",
  ctaLabel: "View Pricing",
  ctaHref: "/tarifs",
  floatingImages: [
    {
      src: "/images/narrative/water-hands.jpg",
      alt: "Hands in clear Mediterranean water",
      width: 800,
      height: 600,
      desktopClass: "lg:left-[4%] lg:top-[12%] lg:h-[96px] lg:w-[124px] xl:left-[21%] xl:h-[100px] xl:w-[130px]",
    },
    {
      src: "/images/narrative/hair-texture.jpg",
      alt: "Luminous hair texture in natural light",
      width: 800,
      height: 1067,
      desktopClass: "lg:left-[4%] lg:bottom-[14%] lg:h-[140px] lg:w-[106px] xl:left-[8%] xl:bottom-[16%] xl:h-[160px] xl:w-[120px]",
    },
    {
      src: "/images/solutions/greffe-capillaire.jpg",
      alt: "Natural-light editorial portrait",
      width: 800,
      height: 1067,
      desktopClass: "lg:right-[4%] lg:top-[28%] lg:h-[150px] lg:w-[114px] xl:right-[17%] xl:h-[170px] xl:w-[130px]",
    },
  ] as const,
  teamState: {
    eyebrow: "An expert, attentive, and compassionate team.",
    statement: "At Solenne, every patient stands at the heart of our care.",
    ctaLabel: "Our Team",
    ctaHref: "/equipe",
    floatingImages: [
      {
        src: "/images/concerns/acne.jpg",
        alt: "Solenne aesthetic physician",
        width: 800,
        height: 1067,
        desktopClass: "lg:left-[5%] lg:top-[35%] lg:h-[152px] lg:w-[112px] xl:left-[13.7%] xl:h-[168px] xl:w-[123px]",
      },
      {
        src: "/images/solutions/medecine-esthetique.jpg",
        alt: "Aesthetic skin care specialist",
        width: 800,
        height: 1067,
        desktopClass: "lg:left-[76%] lg:top-[16%] lg:h-[124px] lg:w-[112px] xl:left-[67%] xl:top-[22%] xl:h-[134px] xl:w-[123px]",
      },
      {
        src: "/images/hero/hero-portrait.jpg",
        alt: "Personal consultation and medical follow-up",
        width: 1024,
        height: 1024,
        desktopClass: "lg:left-[80%] lg:top-[58%] lg:h-[144px] lg:w-[112px] xl:left-[80.5%] xl:top-[56%] xl:h-[157px] xl:w-[123px]",
      },
    ] as const,
  },
};

export const approachPillars: readonly ApproachPillarItem[] = [
  {
    index: "1",
    title: "Medical Expertise",
    ctaLabel: "About Us",
    ctaHref: "/a-propos",
    backgroundImage: {
      src: "/images/approach/sea-background.jpg",
      alt: "Mediterranean Sea — Medical Expertise",
      width: 1440,
      height: 810,
    },
    cardImage: {
      src: "/images/solutions/medecine-esthetique.jpg",
      alt: "Bespoke medical care in natural daylight",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "2",
    title: "Advanced Technologies",
    ctaLabel: "About Us",
    ctaHref: "/a-propos",
    backgroundImage: {
      src: "/images/approach/sea-background.jpg",
      alt: "Mediterranean Sea — Advanced Technologies",
      width: 1440,
      height: 810,
    },
    cardImage: {
      src: "/images/solutions/lasers.jpg",
      alt: "Precision laser systems and cutaneous care",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "3",
    title: "Tailored Guidance",
    ctaLabel: "About Us",
    ctaHref: "/a-propos",
    backgroundImage: {
      src: "/images/approach/sea-background.jpg",
      alt: "Mediterranean Sea — Tailored Guidance",
      width: 1440,
      height: 810,
    },
    cardImage: {
      src: "/images/hero/hero-portrait.jpg",
      alt: "Individualized skin health support",
      width: 1024,
      height: 1024,
    },
  },
  {
    index: "4",
    title: "Natural Results",
    ctaLabel: "About Us",
    ctaHref: "/a-propos",
    backgroundImage: {
      src: "/images/approach/sea-background.jpg",
      alt: "Mediterranean Sea — Natural Results",
      width: 1440,
      height: 810,
    },
    cardImage: {
      src: "/images/concerns/acne.jpg",
      alt: "Balanced and natural-looking aesthetic outcomes",
      width: 800,
      height: 1067,
    },
  },
];

