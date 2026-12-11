import type { ImageAsset } from "@/types";

export interface TeamDoctor {
  name: string;
  role: string;
  image: ImageAsset;
}

export interface TeamStaffMember {
  name: string;
  bio: string;
  image: ImageAsset;
}

export interface PricingSubRow {
  label: string;
  price: string;
}

export interface PricingItem {
  label: string;
  price?: string;
  subRows?: readonly PricingSubRow[];
}

export interface PricingCategory {
  id: string;
  title: string;
  items: readonly PricingItem[];
}

export const aboutContent = {
  manifesto:
    "Solenne est un lieu dédié à la santé et à la beauté de la peau et des cheveux, où la médecine esthétique rencontre l’expérience du bien-être. Inspiré par l’énergie de la mer Méditerranée, Solenne incarne une vision moderne de la médecine esthétique : une approche médicale, précise et personnalisée, au service d’une beauté naturelle. Ici, la peau se régénère comme une vague qui efface le temps.",
  placeSection: {
    title: "Un lieu pensé comme une expérience",
    paragraphs: [
      "Situé au cœur de Bastia, Solenne s’étend sur un espace entièrement imaginé et agencé pour créer une expérience patient apaisante, lumineuse et confidentielle.",
      "L’objectif : offrir un environnement où la médecine esthétique se vit sereinement, entre rigueur médicale, matériaux minéraux méditerranéens et attention portée à chaque détail.",
    ],
    ctaLabel: "Prendre rendez-vous",
    image: {
      src: "/images/clinic/interior.jpg",
      alt: "Atmosphère calme et lumineuse au sein du centre Solenne",
      width: 800,
      height: 1067,
    } satisfies ImageAsset,
  },
  teamEyebrow: "Notre équipe",
  teamStatement:
    "Chez Solenne, la qualité des soins repose avant tout sur une équipe engagée et complémentaire. Le centre réunit des médecins spécialisés en médecine esthétique, des infirmières et assistantes dédiées à l’accueil et au suivi, afin d’offrir un accompagnement attentif à chaque étape du parcours de soin.",
  teamCtaLabel: "Découvrir l’équipe",
};

export const teamContent = {
  headline:
    "Notre équipe se distingue par son expertise, son sens de l’esthétique et son approche attentive et bienveillante.",
  doctors: [
    {
      name: "Dr Camille Laurent",
      role: "Médecine esthétique & dermatologie cutanée",
      image: {
        src: "/images/concerns/acne.jpg",
        alt: "Portrait du Dr Camille Laurent",
        width: 800,
        height: 1067,
      },
    },
    {
      name: "Dr Bastien Morel",
      role: "Restauration capillaire & médecine régénérative",
      image: {
        src: "/images/solutions/greffe-capillaire.jpg",
        alt: "Portrait du Dr Bastien Morel",
        width: 800,
        height: 1067,
      },
    },
    {
      name: "Dr Inès Casanova",
      role: "Injections & harmonisation du visage",
      image: {
        src: "/images/solutions/medecine-esthetique.jpg",
        alt: "Portrait du Dr Inès Casanova",
        width: 800,
        height: 1067,
      },
    },
    {
      name: "Dr Thomas Filippi",
      role: "Lasers médicaux & qualité de peau",
      image: {
        src: "/images/hero/hero-portrait.jpg",
        alt: "Portrait du Dr Thomas Filippi",
        width: 1024,
        height: 1024,
      },
    },
  ] satisfies readonly TeamDoctor[],
  philosophyParagraphs: [
    "Chez Solenne, nos patients sont au cœur de toutes nos attentions. Nous avons à cœur de leur offrir une expérience unique, alliant excellence, écoute et accompagnement personnalisé.",
    "Chaque traitement est pensé sur mesure, dans le respect des envies, des traits et de l’harmonie naturelle de chacun. Notre philosophie est simple : sublimer votre beauté avec subtilité, pour des résultats élégants et naturels, qui se remarquent sans jamais se deviner.",
  ],
  staffGroups: [
    {
      align: "left" as const,
      members: [
        {
          name: "Lucie V.",
          bio: "Infirmière diplômée spécialisée en technologies laser et soins cutanés. Attentive au confort du patient et à la précision de chaque protocole.",
          image: {
            src: "/images/solutions/lasers.jpg",
            alt: "Soin laser et précision technique",
            width: 800,
            height: 1067,
          },
        },
        {
          name: "Marion G.",
          bio: "Assistante médicale en médecine esthétique et soins capillaires, engagée dans le suivi personnalisé avant et après chaque séance.",
          image: {
            src: "/images/solutions/traitements-cheveux.jpg",
            alt: "Accompagnement capillaire et cutané",
            width: 800,
            height: 1067,
          },
        },
      ] satisfies readonly TeamStaffMember[],
    },
    {
      align: "right" as const,
      members: [
        {
          name: "Manon B.",
          bio: "Coordinatrice d’accueil, orchestre les consultations et accompagne chaque patient avec écoute et discrétion dès son arrivée.",
          image: {
            src: "/images/solutions/epilation-definitive.jpg",
            alt: "Coordination patient et accueil",
            width: 800,
            height: 1067,
          },
        },
        {
          name: "Laura P.",
          bio: "Praticienne spécialisée en drainage lymphatique et soins remodelants, dédiée à la détente et au bien-être corporel.",
          image: {
            src: "/images/narrative/hair-texture.jpg",
            alt: "Soins du corps et bien-être",
            width: 800,
            height: 1067,
          },
        },
      ] satisfies readonly TeamStaffMember[],
    },
    {
      align: "single-left" as const,
      members: [
        {
          name: "Claire R.",
          bio: "Fondatrice & direction de l’expérience patient, attachée à créer à Bastia un lieu où exigence médicale, calme et sens du détail guident chaque rencontre.",
          image: {
            src: "/images/concerns/acne.jpg",
            alt: "Portrait direction Solenne",
            width: 800,
            height: 1067,
          },
        },
      ] satisfies readonly TeamStaffMember[],
    },
  ],
  clinicFeatureImage: {
    src: "/images/clinic/facade.jpg",
    alt: "Façade architecturale du centre Solenne à Bastia",
    width: 1440,
    height: 960,
  } satisfies ImageAsset,
};

export const pricingCategories: readonly PricingCategory[] = [
  {
    id: "injections",
    title: "Injections",
    items: [
      { label: "Consultation", price: "80 euros" },
      {
        label: "Injection d’acide hyaluronique",
        subRows: [
          { label: "1ère seringue", price: "370 euros" },
          { label: "2ème seringue", price: "330 euros" },
          { label: "3ème seringue", price: "300 euros" },
          { label: "À partir de la 4ème", price: "270 euros" },
        ],
      },
      { label: "Injection de toxine botulique", price: "à partir de 390 euros" },
      { label: "Injection lèvres", price: "400 euros" },
      { label: "Skinboosters", price: "à partir de 350 euros" },
      { label: "Inducteur de collagène", price: "à partir de 490 euros" },
      { label: "Polynucléotides", price: "à partir de 400 euros" },
    ],
  },
  {
    id: "medecine-esthetique",
    title: "Médecine esthétique",
    items: [
      {
        label: "Hydrafacial",
        subRows: [
          { label: "Signature", price: "180 euros" },
          { label: "Deluxe (avec booster)", price: "220 euros" },
          { label: "Platinum (Deluxe + drainage lymphatique)", price: "250 euros" },
          { label: "Hydrafacial PRX T-33", price: "250 euros" },
        ],
      },
      { label: "Radiofréquence fractionnée Virtue RF", price: "à partir de 290 euros" },
      {
        label: "Peelings",
        subRows: [
          { label: "1 séance", price: "160 euros" },
          { label: "3 séances", price: "420 euros" },
        ],
      },
      { label: "Mésothérapie", price: "à partir de 200 euros" },
      { label: "Exosomes", price: "à partir de 270 euros" },
      { label: "Microneedling", price: "à partir de 160 euros" },
      {
        label: "PRX T-33",
        subRows: [
          { label: "1 séance", price: "190 euros" },
          { label: "3 séances", price: "480 euros" },
        ],
      },
      {
        label: "Séances LED",
        subRows: [
          { label: "1 séance", price: "50 euros" },
          { label: "5 séances", price: "200 euros" },
        ],
      },
    ],
  },
  {
    id: "lasers",
    title: "Lasers",
    items: [
      { label: "Laser taches pigmentaires", price: "à partir de 160 euros" },
      { label: "Laser cicatrices d’acné et pores dilatés", price: "à partir de 160 euros" },
      { label: "Laser vasculaire", price: "à partir de 160 euros" },
      { label: "Babyface LaseMD Ultra + LED", price: "290 euros" },
      {
        label: "Hollywood Peel",
        subRows: [
          { label: "1 séance", price: "250 euros" },
          { label: "3 séances", price: "610 euros" },
        ],
      },
      { label: "Détatouage", price: "à partir de 100 euros" },
    ],
  },
  {
    id: "epilation-definitive",
    title: "Épilation définitive",
    items: [
      {
        label: "Épilation électrique",
        subRows: [
          { label: "1 séance - 15 minutes", price: "60 euros" },
          { label: "5 séances - 15 minutes", price: "250 euros" },
          { label: "1 séance - 30 minutes", price: "100 euros" },
          { label: "5 séances - 30 minutes", price: "400 euros" },
          { label: "1 séance - 45 minutes", price: "140 euros" },
          { label: "5 séances - 45 minutes", price: "600 euros" },
        ],
      },
      {
        label: "Épilation laser femme",
        subRows: [
          { label: "Aisselles", price: "80 euros" },
          { label: "Demi-jambes / cuisses", price: "170 euros" },
          { label: "Jambes entières", price: "270 euros" },
          { label: "Maillot échancré", price: "120 euros" },
          { label: "Maillot intégral + SIF", price: "150 euros" },
          { label: "Lèvres ou menton", price: "70 euros" },
        ],
      },
      {
        label: "Épilation laser homme",
        subRows: [
          { label: "Barbe", price: "210 euros" },
          { label: "Nuque ou cou", price: "120 euros" },
          { label: "Torse", price: "160 euros" },
          { label: "Dos entier", price: "260 euros" },
          { label: "Aisselles", price: "120 euros" },
        ],
      },
      {
        label: "Forfaits multizones Femme / Homme",
        subRows: [
          { label: "2 zones", price: "- 10 %" },
          { label: "3 zones", price: "- 15 %" },
          { label: "4 zones", price: "- 20 %" },
        ],
      },
    ],
  },
  {
    id: "traitement-cheveux",
    title: "Traitement cheveux",
    items: [
      { label: "Mésothérapie capillaire", price: "à partir de 200 euros" },
      { label: "Exosomes (facteurs de croissance — 5 séances + LED)", price: "1250 euros" },
      { label: "LaseMD Ultra Keralase + LED", price: "350 euros" },
      { label: "Hydrafacial Keravive", price: "300 euros" },
      {
        label: "LED capillaires",
        subRows: [
          { label: "1 séance", price: "50 euros" },
          { label: "5 séances", price: "200 euros" },
        ],
      },
      { label: "Injections de peptides", price: "à partir de 350 euros" },
    ],
  },
  {
    id: "greffe-capillaire",
    title: "Greffe capillaire",
    items: [{ label: "Greffe de cheveux (sur devis médical)", price: "à partir de 3000 euros" }],
  },
  {
    id: "soins-du-corps",
    title: "Soins du corps",
    items: [
      {
        label: "Drainage lymphatique",
        subRows: [
          { label: "1 séance", price: "130 euros" },
          { label: "5 séances", price: "585 euros" },
          { label: "10 séances", price: "1100 euros" },
        ],
      },
      {
        label: "Remodelage & madérothérapie",
        subRows: [
          { label: "1 séance", price: "145 euros" },
          { label: "5 séances", price: "650 euros" },
          { label: "10 séances", price: "1200 euros" },
        ],
      },
    ],
  },
];
