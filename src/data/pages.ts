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
    "Solenne is a sanctuary dedicated to skin and hair health and beauty, where aesthetic medicine meets restorative well-being. Inspired by the serene energy of the Mediterranean Sea, Solenne embodies a modern vision of aesthetic medicine: medical precision paired with bespoke care in service of natural beauty. Here, skin renews itself like a gentle wave softening the passage of time.",
  placeSection: {
    title: "A space designed as an experience",
    paragraphs: [
      "Located in the heart of Bastia, Solenne occupies an architectural setting thoughtfully crafted to offer a calm, sunlit, and discreet patient journey.",
      "Our goal is to create an atmosphere where aesthetic medicine is experienced serenely—combining clinical rigor, Mediterranean natural stone, and thoughtful attention to every detail.",
    ],
    ctaLabel: "Book an appointment",
    image: {
      src: "/images/clinic/interior.jpg",
      alt: "Calm and sunlit interior inside the Solenne clinic",
      width: 800,
      height: 1067,
    } satisfies ImageAsset,
  },
  teamEyebrow: "Our Team",
  teamStatement:
    "At Solenne, the quality of care begins with a dedicated, multidisciplinary team. The clinic brings together aesthetic physicians, specialist nurses, and patient care coordinators to provide attentive guidance at every step.",
  teamCtaLabel: "Meet the team",
};

export const teamContent = {
  headline:
    "Our team is defined by clinical expertise, an eye for natural harmony, and a warm, attentive approach.",
  doctors: [
    {
      name: "Dr. Camille Laurent",
      role: "Aesthetic Medicine & Cutaneous Dermatology",
      image: {
        src: "/images/concerns/acne.jpg",
        alt: "Portrait of Dr. Camille Laurent",
        width: 800,
        height: 1067,
      },
    },
    {
      name: "Dr. Bastien Morel",
      role: "Hair Restoration & Regenerative Medicine",
      image: {
        src: "/images/solutions/greffe-capillaire.jpg",
        alt: "Portrait of Dr. Bastien Morel",
        width: 800,
        height: 1067,
      },
    },
    {
      name: "Dr. Ines Casanova",
      role: "Injectables & Facial Harmonization",
      image: {
        src: "/images/solutions/medecine-esthetique.jpg",
        alt: "Portrait of Dr. Ines Casanova",
        width: 800,
        height: 1067,
      },
    },
    {
      name: "Dr. Thomas Filippi",
      role: "Medical Lasers & Skin Quality",
      image: {
        src: "/images/hero/hero-portrait.jpg",
        alt: "Portrait of Dr. Thomas Filippi",
        width: 1024,
        height: 1024,
      },
    },
  ] satisfies readonly TeamDoctor[],
  philosophyParagraphs: [
    "At Solenne, every patient stands at the heart of our attention. We are dedicated to offering an intimate experience combining medical excellence, careful listening, and individualized guidance.",
    "Every protocol is thoughtfully tailored to respect your desires, proportions, and unique facial balance. Our philosophy is simple: elevate your natural beauty with subtlety, achieving refined results that feel effortless and authentic.",
  ],
  staffGroups: [
    {
      align: "left" as const,
      members: [
        {
          name: "Lucie V.",
          bio: "Registered aesthetic nurse specializing in medical laser platforms and advanced skin care. Committed to patient comfort and clinical precision in every session.",
          image: {
            src: "/images/solutions/lasers.jpg",
            alt: "Laser therapy and clinical precision",
            width: 800,
            height: 1067,
          },
        },
        {
          name: "Marion G.",
          bio: "Medical aesthetic assistant supporting facial and scalp protocols, dedicated to personalized pre- and post-treatment follow-up.",
          image: {
            src: "/images/solutions/traitements-cheveux.jpg",
            alt: "Scalp and skin treatment support",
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
          bio: "Patient Care Coordinator orchestrating consultations and welcoming every visitor with warmth, attentiveness, and discretion from the moment you arrive.",
          image: {
            src: "/images/solutions/epilation-definitive.jpg",
            alt: "Patient coordination and welcome experience",
            width: 800,
            height: 1067,
          },
        },
        {
          name: "Laura P.",
          bio: "Specialist practitioner in lymphatic drainage and body sculpting rituals, devoted to restorative comfort and silhouette well-being.",
          image: {
            src: "/images/narrative/hair-texture.jpg",
            alt: "Body care and restorative therapy",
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
          bio: "Founder & Director of Patient Experience, dedicated to cultivating a sanctuary in Bastia where medical rigor, calm, and thoughtful detail guide every visit.",
          image: {
            src: "/images/concerns/acne.jpg",
            alt: "Solenne leadership portrait",
            width: 800,
            height: 1067,
          },
        },
      ] satisfies readonly TeamStaffMember[],
    },
  ],
  clinicFeatureImage: {
    src: "/images/clinic/facade.jpg",
    alt: "Architectural facade of the Solenne clinic in Bastia",
    width: 1440,
    height: 960,
  } satisfies ImageAsset,
};

export const pricingCategories: readonly PricingCategory[] = [
  {
    id: "injections",
    title: "Injectables",
    items: [
      { label: "Consultation", price: "€80" },
      {
        label: "Hyaluronic Acid Fillers",
        subRows: [
          { label: "1st syringe", price: "€370" },
          { label: "2nd syringe", price: "€330" },
          { label: "3rd syringe", price: "€300" },
          { label: "4th syringe & above", price: "€270" },
        ],
      },
      { label: "Botulinum Toxin", price: "from €390" },
      { label: "Lip Enhancement", price: "€400" },
      { label: "Skinboosters", price: "from €350" },
      { label: "Collagen Biostimulator", price: "from €490" },
      { label: "Polynucleotides", price: "from €400" },
    ],
  },
  {
    id: "medecine-esthetique",
    title: "Aesthetic Medicine",
    items: [
      {
        label: "Hydrafacial",
        subRows: [
          { label: "Signature", price: "€180" },
          { label: "Deluxe (with targeted booster)", price: "€220" },
          { label: "Platinum (Deluxe + lymphatic drainage)", price: "€250" },
          { label: "Hydrafacial PRX-T33", price: "€250" },
        ],
      },
      { label: "Virtue RF Fractional Radiofrequency", price: "from €290" },
      {
        label: "Chemical Peels",
        subRows: [
          { label: "1 session", price: "€160" },
          { label: "3 sessions", price: "€420" },
        ],
      },
      { label: "Mesotherapy", price: "from €200" },
      { label: "Exosomes", price: "from €270" },
      { label: "Microneedling", price: "from €160" },
      {
        label: "PRX-T33 Peel",
        subRows: [
          { label: "1 session", price: "€190" },
          { label: "3 sessions", price: "€480" },
        ],
      },
      {
        label: "LED Light Therapy",
        subRows: [
          { label: "1 session", price: "€50" },
          { label: "5 sessions", price: "€200" },
        ],
      },
    ],
  },
  {
    id: "lasers",
    title: "Lasers",
    items: [
      { label: "Pigment Spot Laser", price: "from €160" },
      { label: "Acne Scars & Enlarged Pores Laser", price: "from €160" },
      { label: "Vascular Laser", price: "from €160" },
      { label: "Babyface LaseMD Ultra + LED", price: "€290" },
      {
        label: "Hollywood Peel",
        subRows: [
          { label: "1 session", price: "€250" },
          { label: "3 sessions", price: "€610" },
        ],
      },
      { label: "Laser Tattoo Removal", price: "from €100" },
    ],
  },
  {
    id: "epilation-definitive",
    title: "Permanent Hair Removal",
    items: [
      {
        label: "Electrolysis",
        subRows: [
          { label: "1 session — 15 minutes", price: "€60" },
          { label: "5 sessions — 15 minutes", price: "€250" },
          { label: "1 session — 30 minutes", price: "€100" },
          { label: "5 sessions — 30 minutes", price: "€400" },
          { label: "1 session — 45 minutes", price: "€140" },
          { label: "5 sessions — 45 minutes", price: "€600" },
        ],
      },
      {
        label: "Women’s Laser Hair Removal",
        subRows: [
          { label: "Underarms", price: "€80" },
          { label: "Half Legs / Thighs", price: "€170" },
          { label: "Full Legs", price: "€270" },
          { label: "Extended Bikini", price: "€120" },
          { label: "Brazilian / Full Bikini", price: "€150" },
          { label: "Upper Lip or Chin", price: "€70" },
        ],
      },
      {
        label: "Men’s Laser Hair Removal",
        subRows: [
          { label: "Beard Shaping", price: "€210" },
          { label: "Neck or Nape", price: "€120" },
          { label: "Chest", price: "€160" },
          { label: "Full Back", price: "€260" },
          { label: "Underarms", price: "€120" },
        ],
      },
      {
        label: "Multi-Area Packages (Women / Men)",
        subRows: [
          { label: "2 areas", price: "- 10%" },
          { label: "3 areas", price: "- 15%" },
          { label: "4 areas", price: "- 20%" },
        ],
      },
    ],
  },
  {
    id: "traitement-cheveux",
    title: "Hair Treatments",
    items: [
      { label: "Hair Mesotherapy", price: "from €200" },
      { label: "Exosomes (growth factors — 5 sessions + LED)", price: "€1,250" },
      { label: "LaseMD Ultra Keralase + LED", price: "€350" },
      { label: "Hydrafacial Keravive", price: "€300" },
      {
        label: "Hair LED Therapy",
        subRows: [
          { label: "1 session", price: "€50" },
          { label: "5 sessions", price: "€200" },
        ],
      },
      { label: "Peptide Injections", price: "from €350" },
    ],
  },
  {
    id: "greffe-capillaire",
    title: "Hair Transplant",
    items: [{ label: "Hair Transplantation (by personalized medical quote)", price: "from €3,000" }],
  },
  {
    id: "soins-du-corps",
    title: "Body Treatments",
    items: [
      {
        label: "Lymphatic Drainage",
        subRows: [
          { label: "1 session", price: "€130" },
          { label: "5 sessions", price: "€585" },
          { label: "10 sessions", price: "€1,100" },
        ],
      },
      {
        label: "Body Contouring & Maderotherapy",
        subRows: [
          { label: "1 session", price: "€145" },
          { label: "5 sessions", price: "€650" },
          { label: "10 sessions", price: "€1,200" },
        ],
      },
    ],
  },
];
