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
  statement: "Des protocoles sur-mesure pour répondre à chacune de vos préoccupations.",
  ctaLabel: "Prendre rendez-vous",
} as const;

export const solutionsCarouselItems: readonly SolutionCardItem[] = [
  {
    title: "Injections",
    href: "/categorie-solutions#injections",
    image: {
      src: "/images/concerns/acne.jpg",
      alt: "Visage lumineux — Injections esthétiques",
      width: 800,
      height: 1067,
    },
  },
  {
    title: "Médecine esthétique",
    href: "/categorie-solutions#medecine-esthetique",
    image: {
      src: "/images/solutions/medecine-esthetique.jpg",
      alt: "Femme au soleil — Médecine esthétique",
      width: 800,
      height: 1067,
    },
  },
  {
    title: "Épilation définitive",
    href: "/categorie-solutions#epilation-definitive",
    image: {
      src: "/images/solutions/epilation-definitive.jpg",
      alt: "Peau lisse sous le soleil — Épilation définitive",
      width: 800,
      height: 1067,
    },
  },
  {
    title: "Lasers",
    href: "/categorie-solutions#laser",
    image: {
      src: "/images/solutions/lasers.jpg",
      alt: "Épaule lumineuse — Traitement lasers",
      width: 800,
      height: 1067,
    },
  },
  {
    title: "Traitements cheveux",
    href: "/categorie-solutions#traitement-cheveux",
    image: {
      src: "/images/solutions/traitements-cheveux.jpg",
      alt: "Chevelure face à la mer — Traitements cheveux",
      width: 800,
      height: 1067,
    },
  },
  {
    title: "Greffe capillaire",
    href: "/categorie-solutions#greffe-capillaire",
    image: {
      src: "/images/solutions/greffe-capillaire.jpg",
      alt: "Portrait homme en plein air — Greffe capillaire",
      width: 800,
      height: 1067,
    },
  },
];

export const concernsSplitItems: readonly ConcernSplitItem[] = [
  {
    index: "1",
    title: "Acné",
    href: "/preoccupations-cat/acne",
    image: {
      src: "/images/concerns/acne.jpg",
      alt: "Soin et traitement de l'acné",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "2",
    title: "Pilosité",
    href: "/preoccupations-cat/pilosite",
    image: {
      src: "/images/solutions/epilation-definitive.jpg",
      alt: "Épilation durable et pilosité",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "3",
    title: "Rides",
    href: "/preoccupations-cat/rides",
    image: {
      src: "/images/solutions/medecine-esthetique.jpg",
      alt: "Prévention et correction des rides",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "4",
    title: "Coup d'éclat",
    href: "/preoccupations-cat/coup-declat",
    image: {
      src: "/images/hero/hero-portrait.jpg",
      alt: "Éclat du teint et hydratation profonde",
      width: 1024,
      height: 1024,
    },
  },
  {
    index: "5",
    title: "Taches pigmentaires",
    href: "/preoccupations-cat/les-taches-pigmentaires",
    image: {
      src: "/images/solutions/lasers.jpg",
      alt: "Traitement des taches pigmentaires",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "6",
    title: "Perte de cheveux",
    href: "/preoccupations-cat/perte-de-cheveux",
    image: {
      src: "/images/solutions/traitements-cheveux.jpg",
      alt: "Traitement de la perte de cheveux",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "7",
    title: "Lèvres pulpeuses",
    href: "/preoccupations-cat/levres-pulpeuses",
    image: {
      src: "/images/concerns/acne.jpg",
      alt: "Harmonie et hydratation des lèvres",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "8",
    title: "Relâchement",
    href: "/preoccupations-cat/relachement",
    image: {
      src: "/images/solutions/medecine-esthetique.jpg",
      alt: "Raffermissement et relâchement cutané",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "9",
    title: "Cicatrices et marques",
    href: "/preoccupations-cat/cicatrices-et-marques-dacne",
    image: {
      src: "/images/solutions/lasers.jpg",
      alt: "Atténuation des cicatrices et marques",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "10",
    title: "Détatouage",
    href: "/nos-solutions/lasers/detatouage",
    image: {
      src: "/images/solutions/epilation-definitive.jpg",
      alt: "Détatouage médical par laser",
      width: 800,
      height: 1067,
    },
  },
];

export const narrativeContent = {
  eyebrow: "Révélez votre beauté singulière",
  statement:
    "Une maîtrise des technologies les plus performantes alliée à une prise en charge sur-mesure, pour vous accompagner dans un parcours de soin adapté à vos besoins.",
  ctaLabel: "Nos tarifs",
  ctaHref: "/tarifs",
  floatingImages: [
    {
      src: "/images/narrative/water-hands.jpg",
      alt: "Mains dans l'eau méditerranéenne",
      width: 800,
      height: 600,
      desktopClass: "lg:left-[4%] lg:top-[12%] lg:h-[96px] lg:w-[124px] xl:left-[21%] xl:h-[100px] xl:w-[130px]",
    },
    {
      src: "/images/narrative/hair-texture.jpg",
      alt: "Texture lumineuse de chevelure",
      width: 800,
      height: 1067,
      desktopClass: "lg:left-[4%] lg:bottom-[14%] lg:h-[140px] lg:w-[106px] xl:left-[8%] xl:bottom-[16%] xl:h-[160px] xl:w-[120px]",
    },
    {
      src: "/images/solutions/greffe-capillaire.jpg",
      alt: "Portrait en lumière naturelle",
      width: 800,
      height: 1067,
      desktopClass: "lg:right-[4%] lg:top-[28%] lg:h-[150px] lg:w-[114px] xl:right-[17%] xl:h-[170px] xl:w-[130px]",
    },
  ] as const,
  teamState: {
    eyebrow: "Une équipe experte, attentive et bienveillante.",
    statement: "Chez Solenne, nos patients sont au cœur de toutes nos attentions.",
    ctaLabel: "L’équipe",
    ctaHref: "/equipe",
    floatingImages: [
      {
        src: "/images/concerns/acne.jpg",
        alt: "Médecin esthétique Solenne",
        width: 800,
        height: 1067,
        desktopClass: "lg:left-[5%] lg:top-[35%] lg:h-[152px] lg:w-[112px] xl:left-[13.7%] xl:h-[168px] xl:w-[123px]",
      },
      {
        src: "/images/solutions/medecine-esthetique.jpg",
        alt: "Praticienne spécialiste soins du visage",
        width: 800,
        height: 1067,
        desktopClass: "lg:left-[76%] lg:top-[16%] lg:h-[124px] lg:w-[112px] xl:left-[67%] xl:top-[22%] xl:h-[134px] xl:w-[123px]",
      },
      {
        src: "/images/hero/hero-portrait.jpg",
        alt: "Accueil et suivi médical personnalisé",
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
    title: "Expertise Médicale",
    ctaLabel: "À propos de nous",
    ctaHref: "/a-propos",
    backgroundImage: {
      src: "/images/approach/sea-background.jpg",
      alt: "Mer Méditerranée — Expertise médicale",
      width: 1440,
      height: 810,
    },
    cardImage: {
      src: "/images/solutions/medecine-esthetique.jpg",
      alt: "Soin médical personnalisé en lumière naturelle",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "2",
    title: "Technologies de pointe",
    ctaLabel: "À propos de nous",
    ctaHref: "/a-propos",
    backgroundImage: {
      src: "/images/approach/sea-background.jpg",
      alt: "Mer Méditerranée — Technologies de pointe",
      width: 1440,
      height: 810,
    },
    cardImage: {
      src: "/images/solutions/lasers.jpg",
      alt: "Technologies laser et soin cutané de précision",
      width: 800,
      height: 1067,
    },
  },
  {
    index: "3",
    title: "Accompagnement Personnalisé",
    ctaLabel: "À propos de nous",
    ctaHref: "/a-propos",
    backgroundImage: {
      src: "/images/approach/sea-background.jpg",
      alt: "Mer Méditerranée — Accompagnement personnalisé",
      width: 1440,
      height: 810,
    },
    cardImage: {
      src: "/images/hero/hero-portrait.jpg",
      alt: "Accompagnement sur-mesure de la santé de la peau",
      width: 1024,
      height: 1024,
    },
  },
  {
    index: "4",
    title: "Résultats Naturels",
    ctaLabel: "À propos de nous",
    ctaHref: "/a-propos",
    backgroundImage: {
      src: "/images/approach/sea-background.jpg",
      alt: "Mer Méditerranée — Résultats naturels",
      width: 1440,
      height: 810,
    },
    cardImage: {
      src: "/images/concerns/acne.jpg",
      alt: "Résultats naturels et harmonieux",
      width: 800,
      height: 1067,
    },
  },
];

