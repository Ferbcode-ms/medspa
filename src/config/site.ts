import type {
  FullscreenNavItem,
  MegaMenuCategory,
  NavLinkItem,
  SiteConfig,
} from "@/types";

export const siteConfig: SiteConfig = {
  brandName: "Solenne",
  brandWordmarkText: "SOLENNE",
  tagline: "Solenne — where skin health serves natural beauty",
  locationLabel: "Bastia, Corsica",
  specialties: ["Aesthetic Medicine", "Lasers & Skin Care", "Bastia, Corsica"],
  bookingUrl: "/appointment",
  bookingLabel: "Book an appointment",
  bookingMobileLabel: "Book now",
  giftCardHref: "/carte-cadeau",
  giftCardLabel: "Gift Card",
  contact: {
    email: "contact@solenne.fr",
    phoneDisplay: "+33 4 95 00 00 00",
    phoneHref: "tel:+33495000000",
    addressLines: ["24 Boulevard Paoli", "20200 Bastia — Corsica"],
    mapsUrl: "https://maps.google.com/?q=Bastia+Corse",
  },
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
    },
  ],
  legalLinks: [
    { label: "Legal Notice", href: "/mentions-legales" },
    { label: "Privacy Policy", href: "/protection-des-donnees-personnelles" },
  ],
  seo: {
    defaultTitle: "Solenne | Aesthetic Medicine Clinic | Bastia, Corsica",
    titleTemplate: "%s | Solenne — Aesthetic Medicine",
    description:
      "Aesthetic medicine clinic in Bastia, Corsica offering injectables, medical lasers, facial treatments, hair restoration, and bespoke longevity protocols.",
    locale: "en_US",
    siteUrl: "https://www.centresolenne.example",
  },
};

export const mainNavLinks: readonly NavLinkItem[] = [
  { label: "Concerns", href: "/categorie-preocupations", hasMegaMenu: "preoccupations" },
  { label: "Solutions", href: "/categorie-solutions", hasMegaMenu: "solutions" },
  { label: "About", href: "/a-propos" },
  { label: "Team", href: "/equipe" },
  { label: "Pricing", href: "/tarifs" },
  { label: "Contact", href: "#footer-anchor" },
];

export const concernNavLinks: readonly { label: string; href: string }[] = [
  { label: "Acne", href: "/preoccupations-cat/acne" },
  { label: "Unwanted Hair", href: "/preoccupations-cat/pilosite" },
  { label: "Wrinkles", href: "/preoccupations-cat/rides" },
  { label: "Radiance Boost", href: "/preoccupations-cat/coup-declat" },
  { label: "Pigmentation Spots", href: "/preoccupations-cat/les-taches-pigmentaires" },
  { label: "Hair Loss", href: "/preoccupations-cat/perte-de-cheveux" },
  { label: "Lip Enhancement", href: "/preoccupations-cat/levres-pulpeuses" },
  { label: "Skin Laxity", href: "/preoccupations-cat/relachement" },
  { label: "Scars & Blemishes", href: "/preoccupations-cat/cicatrices-et-marques-dacne" },
  { label: "Tattoo Removal", href: "/nos-solutions/lasers/detatouage" },
  { label: "Excessive Sweating", href: "/preoccupations-cat/transpiration-excessive" },
  { label: "Bruxism", href: "/preoccupations-cat/bruxisme" },
  {
    label: "Redness, Rosacea & Spider Veins",
    href: "/preoccupations-cat/rougeurs-couperoses-et-varicosites",
  },
];

export const solutionCategories: readonly MegaMenuCategory[] = [
  {
    title: "Aesthetic Medicine",
    anchorHref: "/categorie-solutions#medecine-esthetique",
    items: [
      { label: "Hydrafacial", href: "/nos-solutions/medecine-esthetique/hydrafacial" },
      { label: "Chemical Peels", href: "/nos-solutions/medecine-esthetique/peelings" },
      { label: "Radiofrequency — VirtueRF", href: "/nos-solutions/medecine-esthetique/radiofrequence" },
      { label: "Mesotherapy", href: "/nos-solutions/medecine-esthetique/mesotherapie" },
      { label: "Exosomes", href: "/nos-solutions/medecine-esthetique/exosomes" },
      { label: "Microneedling", href: "/nos-solutions/medecine-esthetique/microneedling" },
      { label: "LED Light Therapy", href: "/nos-solutions/medecine-esthetique/seances-led" },
      { label: "PRX-T33 Peel", href: "/nos-solutions/medecine-esthetique/peeling-prx-t33" },
      { label: "Lymphatic Drainage", href: "/nos-solutions/medecine-esthetique/drainage-lymphatique" },
    ],
  },
  {
    title: "Hair Treatments",
    anchorHref: "/categorie-solutions#traitement-cheveux",
    items: [
      { label: "Hydrafacial Keravive", href: "/nos-solutions/traitements-cheveux/hydrafacial-keravive" },
      { label: "Hair Mesotherapy", href: "/nos-solutions/traitements-cheveux/mesotherapie-capillaire" },
      { label: "Hair Exosomes", href: "/nos-solutions/traitements-cheveux/exosomes-capillaires" },
      { label: "LaseMD Ultra Keralase", href: "/nos-solutions/traitements-cheveux/lasemd-ultra-keralase" },
      { label: "Hair LED Therapy", href: "/nos-solutions/traitements-cheveux/led-capillaires" },
      { label: "Peptide Injections", href: "/nos-solutions/traitements-cheveux/injections-de-peptides" },
    ],
  },
  {
    title: "Injectables",
    anchorHref: "/categorie-solutions#injections",
    items: [
      { label: "Hyaluronic Acid", href: "/nos-solutions/injections/acide-hyaluronique" },
      { label: "Botulinum Toxin", href: "/nos-solutions/injections/toxine-botulique" },
      { label: "Skinboosters", href: "/nos-solutions/injections/skinboosters" },
      { label: "Collagen Biostimulators", href: "/nos-solutions/injections/inducteurs-de-collagene" },
      { label: "Polynucleotides", href: "/nos-solutions/injections/polynucleotides" },
    ],
  },
  {
    title: "Lasers",
    anchorHref: "/categorie-solutions#laser",
    items: [
      { label: "Tattoo Removal", href: "/nos-solutions/lasers/detatouage" },
      { label: "Pigment Spot Laser", href: "/nos-solutions/lasers/laser-taches-pigmentaires" },
      { label: "Babyface LaseMD Ultra", href: "/nos-solutions/lasers/babyface-lasemd-ultra" },
      { label: "Hollywood Peel", href: "/nos-solutions/lasers/hollywood-peel" },
      { label: "Vascular Laser", href: "/nos-solutions/lasers/laser-vasculaire" },
    ],
  },
  {
    title: "Permanent Hair Removal",
    anchorHref: "/categorie-solutions#epilation-definitive",
    items: [
      { label: "Medical Laser Hair Removal", href: "/nos-solutions/epilation-definitive/epilation-laser-medicale" },
      { label: "Electrolysis", href: "/nos-solutions/epilation-definitive/epilation-electrique" },
    ],
  },
  {
    title: "Hair Transplant",
    anchorHref: "/categorie-solutions#greffe-capillaire",
    items: [
      { label: "Hair Transplantation", href: "/nos-solutions/greffe-capillaire/greffe-de-cheveux" },
    ],
  },
];

export const fullscreenNavItems: readonly FullscreenNavItem[] = [
  { index: "01", label: "Home", href: "/" },
  { index: "02", label: "Concerns", href: "/categorie-preocupations", menuKey: "preoccupations" },
  { index: "03", label: "Solutions", href: "/categorie-solutions", menuKey: "solutions" },
  { index: "04", label: "About", href: "/a-propos" },
  { index: "05", label: "Team", href: "/equipe" },
  { index: "06", label: "Pricing", href: "/tarifs" },
  { index: "07", label: "Gift Card", href: "/carte-cadeau" },
  { index: "08", label: "Contact", href: "#footer-anchor" },
];

