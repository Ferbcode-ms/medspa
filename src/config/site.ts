import type {
  FullscreenNavItem,
  MegaMenuCategory,
  NavLinkItem,
  SiteConfig,
} from "@/types";

export const siteConfig: SiteConfig = {
  brandName: "Solenne",
  brandWordmarkText: "SOLENNE",
  tagline: "Solenne, la santé de la peau au service de sa beauté",
  locationLabel: "Bastia, Corse",
  specialties: ["Médecine esthétique", "Lasers & Soin de la peau", "Bastia, Corse"],
  bookingUrl: "https://www.doctolib.fr/",
  bookingLabel: "Prendre rendez-vous",
  bookingMobileLabel: "Rendez-vous",
  giftCardHref: "/carte-cadeau",
  giftCardLabel: "Carte cadeau",
  contact: {
    email: "contact@solenne.fr",
    phoneDisplay: "04 95 00 00 00",
    phoneHref: "tel:+33495000000",
    addressLines: ["24 Boulevard Paoli", "20200 Bastia - Corse"],
    mapsUrl: "https://maps.google.com/?q=Bastia+Corse",
  },
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
    },
  ],
  legalLinks: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Protection des données", href: "/protection-des-donnees-personnelles" },
  ],
  seo: {
    defaultTitle: "Solenne | Centre de médecine esthétique | Bastia, Corse",
    titleTemplate: "%s | Solenne — Médecine esthétique",
    description:
      "Centre de médecine esthétique à Bastia en Corse proposant injections, lasers médicaux, soins du visage, traitements capillaires et protocoles anti-âge sur-mesure.",
    locale: "fr_FR",
    siteUrl: "https://www.centresolenne.example",
  },
};

export const mainNavLinks: readonly NavLinkItem[] = [
  { label: "Préoccupations", href: "/categorie-preocupations", hasMegaMenu: "preoccupations" },
  { label: "Solutions", href: "/categorie-solutions", hasMegaMenu: "solutions" },
  { label: "À propos", href: "/a-propos" },
  { label: "L’équipe", href: "/equipe" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Contact", href: "#footer-anchor" },
];

export const concernNavLinks: readonly { label: string; href: string }[] = [
  { label: "Acné", href: "/preoccupations-cat/acne" },
  { label: "Pilosité", href: "/preoccupations-cat/pilosite" },
  { label: "Rides", href: "/preoccupations-cat/rides" },
  { label: "Coup d’éclat", href: "/preoccupations-cat/coup-declat" },
  { label: "Taches pigmentaires", href: "/preoccupations-cat/les-taches-pigmentaires" },
  { label: "Perte de cheveux", href: "/preoccupations-cat/perte-de-cheveux" },
  { label: "Lèvres pulpeuses", href: "/preoccupations-cat/levres-pulpeuses" },
  { label: "Relâchement", href: "/preoccupations-cat/relachement" },
  { label: "Cicatrices et marques", href: "/preoccupations-cat/cicatrices-et-marques-dacne" },
  { label: "Détatouage", href: "/nos-solutions/lasers/detatouage" },
  { label: "Transpiration excessive", href: "/preoccupations-cat/transpiration-excessive" },
  { label: "Bruxisme", href: "/preoccupations-cat/bruxisme" },
  {
    label: "Rougeurs, couperose et varicosités",
    href: "/preoccupations-cat/rougeurs-couperoses-et-varicosites",
  },
];

export const solutionCategories: readonly MegaMenuCategory[] = [
  {
    title: "Médecine esthétique",
    anchorHref: "/categorie-solutions#medecine-esthetique",
    items: [
      { label: "Hydrafacial", href: "/nos-solutions/medecine-esthetique/hydrafacial" },
      { label: "Peelings", href: "/nos-solutions/medecine-esthetique/peelings" },
      { label: "Radiofréquence - VirtueRF", href: "/nos-solutions/medecine-esthetique/radiofrequence" },
      { label: "Mésothérapie", href: "/nos-solutions/medecine-esthetique/mesotherapie" },
      { label: "Exosomes", href: "/nos-solutions/medecine-esthetique/exosomes" },
      { label: "Microneedling", href: "/nos-solutions/medecine-esthetique/microneedling" },
      { label: "Séances LED", href: "/nos-solutions/medecine-esthetique/seances-led" },
      { label: "Peeling PRX-T33", href: "/nos-solutions/medecine-esthetique/peeling-prx-t33" },
      { label: "Drainage lymphatique", href: "/nos-solutions/medecine-esthetique/drainage-lymphatique" },
    ],
  },
  {
    title: "Traitement cheveux",
    anchorHref: "/categorie-solutions#traitement-cheveux",
    items: [
      { label: "Hydrafacial Keravive", href: "/nos-solutions/traitements-cheveux/hydrafacial-keravive" },
      { label: "Mésothérapie capillaire", href: "/nos-solutions/traitements-cheveux/mesotherapie-capillaire" },
      { label: "Exosomes", href: "/nos-solutions/traitements-cheveux/exosomes-capillaires" },
      { label: "LaseMD Ultra Keralase", href: "/nos-solutions/traitements-cheveux/lasemd-ultra-keralase" },
      { label: "LED cheveux", href: "/nos-solutions/traitements-cheveux/led-capillaires" },
      { label: "Injections de peptides", href: "/nos-solutions/traitements-cheveux/injections-de-peptides" },
    ],
  },
  {
    title: "Injections",
    anchorHref: "/categorie-solutions#injections",
    items: [
      { label: "Acide hyaluronique", href: "/nos-solutions/injections/acide-hyaluronique" },
      { label: "Toxine botulique", href: "/nos-solutions/injections/toxine-botulique" },
      { label: "Skinboosters", href: "/nos-solutions/injections/skinboosters" },
      { label: "Inducteurs de collagène", href: "/nos-solutions/injections/inducteurs-de-collagene" },
      { label: "Polynucléotides", href: "/nos-solutions/injections/polynucleotides" },
    ],
  },
  {
    title: "Lasers",
    anchorHref: "/categorie-solutions#laser",
    items: [
      { label: "Détatouage", href: "/nos-solutions/lasers/detatouage" },
      { label: "Anti-taches pigmentaire", href: "/nos-solutions/lasers/laser-taches-pigmentaires" },
      { label: "Babyface LaseMD Ultra", href: "/nos-solutions/lasers/babyface-lasemd-ultra" },
      { label: "Hollywood Peel", href: "/nos-solutions/lasers/hollywood-peel" },
      { label: "Laser vasculaire", href: "/nos-solutions/lasers/laser-vasculaire" },
    ],
  },
  {
    title: "Épilation définitive",
    anchorHref: "/categorie-solutions#epilation-definitive",
    items: [
      { label: "Épilation laser médicale", href: "/nos-solutions/epilation-definitive/epilation-laser-medicale" },
      { label: "Épilation électrique", href: "/nos-solutions/epilation-definitive/epilation-electrique" },
    ],
  },
  {
    title: "Greffe capillaire",
    anchorHref: "/categorie-solutions#greffe-capillaire",
    items: [
      { label: "Greffe de cheveux", href: "/nos-solutions/greffe-capillaire/greffe-de-cheveux" },
    ],
  },
];

export const fullscreenNavItems: readonly FullscreenNavItem[] = [
  { index: "01", label: "Accueil", href: "/" },
  { index: "02", label: "Vos préoccupations", href: "/categorie-preocupations", menuKey: "preoccupations" },
  { index: "03", label: "Nos solutions", href: "/categorie-solutions", menuKey: "solutions" },
  { index: "04", label: "À propos", href: "/a-propos" },
  { index: "05", label: "L’équipe", href: "/equipe" },
  { index: "06", label: "Tarifs", href: "/tarifs" },
  { index: "07", label: "Carte cadeau", href: "/carte-cadeau" },
  { index: "08", label: "Contact", href: "#footer-anchor" },
];

