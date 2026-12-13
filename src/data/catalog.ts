import { solutionCategories } from "@/config/site";
import type { ImageAsset } from "@/types";

export interface ConcernEntry {
  slug: string;
  index: string;
  title: string;
  href: string;
  summary: string;
  presentation: string;
  causes: readonly string[];
  recommendedSolutions: readonly { label: string; href: string }[];
  tips: readonly string[];
  image: ImageAsset;
  secondaryImage: ImageAsset;
}

export interface SolutionCategoryOverview {
  id: string;
  index: string;
  slug: string;
  title: string;
  description: string;
  image: ImageAsset;
}

export interface TreatmentEntry {
  categorySlug: string;
  categoryTitle: string;
  slug: string;
  title: string;
  intro: string;
  summaryStatement: string;
  benefits: readonly string[];
  steps: readonly { step: string; title: string; detail: string }[];
  precautions: readonly string[];
  image: ImageAsset;
  secondaryImage: ImageAsset;
}

const CONCERN_MEDIA: Record<string, { primary: ImageAsset; secondary: ImageAsset }> = {
  acne: {
    primary: { src: "/images/concerns/acne.jpg", alt: "Acne care and corrective skin treatment", width: 800, height: 1067 },
    secondary: { src: "/images/solutions/medecine-esthetique.jpg", alt: "Calm, luminous skin complexion", width: 800, height: 1067 },
  },
  pilosite: {
    primary: { src: "/images/solutions/epilation-definitive.jpg", alt: "Long-lasting medical hair removal", width: 800, height: 1067 },
    secondary: { src: "/images/solutions/lasers.jpg", alt: "Skin care in soft daylight", width: 800, height: 1067 },
  },
  rides: {
    primary: { src: "/images/solutions/medecine-esthetique.jpg", alt: "Wrinkle prevention and targeted softening", width: 800, height: 1067 },
    secondary: { src: "/images/hero/hero-portrait.jpg", alt: "Facial harmony in natural light", width: 1024, height: 1024 },
  },
  "coup-declat": {
    primary: { src: "/images/hero/hero-portrait.jpg", alt: "Skin luminosity and deep hydration", width: 1024, height: 1024 },
    secondary: { src: "/images/solutions/lasers.jpg", alt: "Refined, even skin texture", width: 800, height: 1067 },
  },
  "les-taches-pigmentaires": {
    primary: { src: "/images/solutions/lasers.jpg", alt: "Treatment of pigmentation spots", width: 800, height: 1067 },
    secondary: { src: "/images/concerns/acne.jpg", alt: "Clear and balanced complexion", width: 800, height: 1067 },
  },
  "perte-de-cheveux": {
    primary: { src: "/images/solutions/traitements-cheveux.jpg", alt: "Scalp vitality and hair density care", width: 800, height: 1067 },
    secondary: { src: "/images/solutions/greffe-capillaire.jpg", alt: "Medical hair restoration protocols", width: 800, height: 1067 },
  },
  "levres-pulpeuses": {
    primary: { src: "/images/concerns/acne.jpg", alt: "Lip hydration and subtle contour enhancement", width: 800, height: 1067 },
    secondary: { src: "/images/hero/hero-portrait.jpg", alt: "Balanced and natural facial expression", width: 1024, height: 1024 },
  },
  relachement: {
    primary: { src: "/images/solutions/medecine-esthetique.jpg", alt: "Skin firmness and tissue support", width: 800, height: 1067 },
    secondary: { src: "/images/narrative/water-hands.jpg", alt: "Freshness and structural skin tone", width: 800, height: 600 },
  },
  "cicatrices-et-marques-dacne": {
    primary: { src: "/images/solutions/lasers.jpg", alt: "Smoothing scars and post-acne marks", width: 800, height: 1067 },
    secondary: { src: "/images/concerns/acne.jpg", alt: "Gently renewed skin surface", width: 800, height: 1067 },
  },
  "transpiration-excessive": {
    primary: { src: "/images/solutions/epilation-definitive.jpg", alt: "Daily comfort and lasting confidence", width: 800, height: 1067 },
    secondary: { src: "/images/narrative/water-hands.jpg", alt: "Mediterranean freshness", width: 800, height: 600 },
  },
  bruxisme: {
    primary: { src: "/images/hero/hero-portrait.jpg", alt: "Relieving jaw tension naturally", width: 1024, height: 1024 },
    secondary: { src: "/images/solutions/medecine-esthetique.jpg", alt: "Facial muscular balance", width: 800, height: 1067 },
  },
  "rougeurs-couperoses-et-varicosites": {
    primary: { src: "/images/concerns/acne.jpg", alt: "Calming diffuse redness and visible vessels", width: 800, height: 1067 },
    secondary: { src: "/images/solutions/lasers.jpg", alt: "Soothed and even-toned complexion", width: 800, height: 1067 },
  },
};

export const concernsCatalog: readonly ConcernEntry[] = [
  {
    slug: "acne",
    index: "01",
    title: "Acne",
    href: "/preoccupations-cat/acne",
    summary:
      "Acne is a common skin condition marked by blemishes, excess sebum, or lingering post-inflammatory marks that benefit from a personalized medical assessment.",
    presentation:
      "At Solenne, every care plan begins with an evaluation of your skin type, level of inflammation, and previous treatments to build a progressive, supportive medical protocol.",
    causes: ["Excess sebum and congested pores", "Hormonal fluctuations", "Environmental stressors or unsuitable skincare"],
    recommendedSolutions: [
      { label: "Hydrafacial", href: "/nos-solutions/medecine-esthetique/hydrafacial" },
      { label: "Chemical Peels", href: "/nos-solutions/medecine-esthetique/peelings" },
      { label: "LED Light Therapy", href: "/nos-solutions/medecine-esthetique/seances-led" },
    ],
    tips: [
      "Cleanse morning and evening with a gentle, non-comedogenic formula",
      "Apply broad-spectrum sun protection tailored to blemish-prone skin daily",
      "Avoid picking blemishes to reduce the risk of lingering marks",
    ],
    image: CONCERN_MEDIA.acne.primary,
    secondaryImage: CONCERN_MEDIA.acne.secondary,
  },
  {
    slug: "pilosite",
    index: "02",
    title: "Unwanted Hair",
    href: "/preoccupations-cat/pilosite",
    summary:
      "Targeted medical protocols provide lasting reduction of facial and body hair while respecting your skin phototype.",
    presentation:
      "Depending on the treatment area, hair pigment, and skin tone, our medical team selects the appropriate medical laser wavelength or high-precision electrolysis.",
    causes: ["Genetic predisposition", "Hormone-sensitive zones", "Skin irritation from repeated waxing or shaving"],
    recommendedSolutions: [
      { label: "Medical Laser Hair Removal", href: "/nos-solutions/epilation-definitive/epilation-laser-medicale" },
      { label: "Electrolysis", href: "/nos-solutions/epilation-definitive/epilation-electrique" },
    ],
    tips: [
      "Avoid direct sun exposure before and after each session",
      "Shave rather than wax between laser appointments to preserve follicle targeting",
      "Mention any photosensitizing medication during your consultation",
    ],
    image: CONCERN_MEDIA.pilosite.primary,
    secondaryImage: CONCERN_MEDIA.pilosite.secondary,
  },
  {
    slug: "rides",
    index: "03",
    title: "Wrinkles",
    href: "/preoccupations-cat/rides",
    summary:
      "Whether shaped by dynamic facial expression or gradual tissue changes, wrinkles can be softened while preserving natural movement and individuality.",
    presentation:
      "An initial medical consultation distinguishes between expression lines, volume-related folds, and fine surface creases so your physician can recommend a measured approach.",
    causes: ["Repeated facial muscle contraction", "Gradual decline in collagen and elastin", "Cumulative UV photoaging"],
    recommendedSolutions: [
      { label: "Botulinum Toxin", href: "/nos-solutions/injections/toxine-botulique" },
      { label: "Hyaluronic Acid", href: "/nos-solutions/injections/acide-hyaluronique" },
      { label: "Skinboosters", href: "/nos-solutions/injections/skinboosters" },
    ],
    tips: [
      "Maintain consistent daily cellular hydration",
      "Protect your skin from UV exposure year-round",
      "Favor gradual refinements planned collaboratively with your physician",
    ],
    image: CONCERN_MEDIA.rides.primary,
    secondaryImage: CONCERN_MEDIA.rides.secondary,
  },
  {
    slug: "coup-declat",
    index: "04",
    title: "Radiance Boost",
    href: "/preoccupations-cat/coup-declat",
    summary:
      "For dull tone, dehydration, or skin fatigue, non-invasive protocols restore brightness, suppleness, and freshness.",
    presentation:
      "We combine gentle deep cleansing, controlled exfoliation, and hydrating actives to revive complexion clarity with minimal downtime.",
    causes: ["Surface epidermal dehydration", "Buildup of dull surface cells and urban pollution", "Oxidative stress and fatigue"],
    recommendedSolutions: [
      { label: "Hydrafacial", href: "/nos-solutions/medecine-esthetique/hydrafacial" },
      { label: "Mesotherapy", href: "/nos-solutions/medecine-esthetique/mesotherapie" },
      { label: "Hollywood Peel", href: "/nos-solutions/lasers/hollywood-peel" },
    ],
    tips: [
      "Incorporate an antioxidant serum into your morning routine",
      "Cleanse thoroughly each evening to remove SPF and impurities",
      "Schedule seasonal maintenance treatments as weather shifts",
    ],
    image: CONCERN_MEDIA["coup-declat"].primary,
    secondaryImage: CONCERN_MEDIA["coup-declat"].secondary,
  },
  {
    slug: "les-taches-pigmentaires",
    index: "05",
    title: "Pigmentation Spots",
    href: "/preoccupations-cat/les-taches-pigmentaires",
    summary:
      "Solar lentigines, uneven skin tone, and melasma require careful clinical evaluation before selecting a laser wavelength or brightening peel.",
    presentation:
      "Each pigment spot is examined during consultation to rule out contraindications and tailor the safest, most effective pigment-correcting protocol.",
    causes: ["Cumulative sun exposure", "Hormonal influences", "Post-inflammatory hyperpigmentation"],
    recommendedSolutions: [
      { label: "Pigment Spot Laser", href: "/nos-solutions/lasers/laser-taches-pigmentaires" },
      { label: "Chemical Peels", href: "/nos-solutions/medecine-esthetique/peelings" },
      { label: "Babyface LaseMD Ultra", href: "/nos-solutions/lasers/babyface-lasemd-ultra" },
    ],
    tips: [
      "Wear broad-spectrum SPF 50+ sunscreen every morning",
      "Limit direct sun exposure during peak UV hours",
      "Follow any prescribed pre- and post-treatment brightening skincare closely",
    ],
    image: CONCERN_MEDIA["les-taches-pigmentaires"].primary,
    secondaryImage: CONCERN_MEDIA["les-taches-pigmentaires"].secondary,
  },
  {
    slug: "perte-de-cheveux",
    index: "06",
    title: "Hair Loss",
    href: "/preoccupations-cat/perte-de-cheveux",
    summary:
      "From seasonal shedding to progressive thinning, medical scalp care helps support follicular health and hair density.",
    presentation:
      "Following a detailed scalp examination, our doctors craft a targeted plan uniting local nourishment, LED photobiomodulation, or surgical hair restoration.",
    causes: ["Androgenetic hair thinning", "Nutritional deficiencies or temporary fatigue", "Micro-inflammation around the hair follicle"],
    recommendedSolutions: [
      { label: "Hair Mesotherapy", href: "/nos-solutions/traitements-cheveux/mesotherapie-capillaire" },
      { label: "LaseMD Ultra Keralase", href: "/nos-solutions/traitements-cheveux/lasemd-ultra-keralase" },
      { label: "Hair Transplantation", href: "/nos-solutions/greffe-capillaire/greffe-de-cheveux" },
    ],
    tips: [
      "Use a mild shampoo suited to scalp sensitivity",
      "Seek medical assessment at the first signs of thinning",
      "Avoid tight hairstyles that create repeated tension along the hairline",
    ],
    image: CONCERN_MEDIA["perte-de-cheveux"].primary,
    secondaryImage: CONCERN_MEDIA["perte-de-cheveux"].secondary,
  },
  {
    slug: "levres-pulpeuses",
    index: "07",
    title: "Lip Enhancement",
    href: "/preoccupations-cat/levres-pulpeuses",
    summary:
      "Deeply hydrate lip tissue, refine the border subtly, or restore gentle volume while respecting natural facial proportions.",
    presentation:
      "Your physician carefully selects the hyaluronic acid rheology and placement technique to preserve softness and the authentic character of your smile.",
    causes: ["Dehydration and fine vertical lip lines", "Subtle asymmetry or natural volume loss over time"],
    recommendedSolutions: [
      { label: "Hyaluronic Acid", href: "/nos-solutions/injections/acide-hyaluronique" },
      { label: "Skinboosters", href: "/nos-solutions/injections/skinboosters" },
    ],
    tips: [
      "Keep lips well hydrated every day",
      "Discuss any blood-thinning supplements or medications with your doctor beforehand",
      "Allow time for mild initial swelling to settle before evaluating the final balance",
    ],
    image: CONCERN_MEDIA["levres-pulpeuses"].primary,
    secondaryImage: CONCERN_MEDIA["levres-pulpeuses"].secondary,
  },
  {
    slug: "relachement",
    index: "08",
    title: "Skin Laxity",
    href: "/preoccupations-cat/relachement",
    summary:
      "Support dermal density and stimulate new collagen production to refine the contours of the face, neck, and body.",
    presentation:
      "Based on the degree of laxity assessed during consultation, our medical team combines tissue-tightening energy devices with collagen biostimulators.",
    causes: ["Slowing collagen and elastin synthesis", "Weight fluctuations", "Loss of deeper structural support"],
    recommendedSolutions: [
      { label: "Radiofrequency — VirtueRF", href: "/nos-solutions/medecine-esthetique/radiofrequence" },
      { label: "Collagen Biostimulators", href: "/nos-solutions/injections/inducteurs-de-collagene" },
      { label: "Polynucleotides", href: "/nos-solutions/injections/polynucleotides" },
    ],
    tips: [
      "Begin preventive stimulation early when skin tone starts to soften",
      "Shield elastin fibers from daily UV radiation",
      "Pair in-clinic collagen stimulation with supportive home care",
    ],
    image: CONCERN_MEDIA.relachement.primary,
    secondaryImage: CONCERN_MEDIA.relachement.secondary,
  },
  {
    slug: "cicatrices-et-marques-dacne",
    index: "09",
    title: "Scars & Blemishes",
    href: "/preoccupations-cat/cicatrices-et-marques-dacne",
    summary:
      "Soften the appearance of acne scarring, enlarged pores, or post-traumatic marks with precision dermal remodeling technologies.",
    presentation:
      "Combining microneedling radiofrequency, non-ablative fractional lasers, and restorative topicals helps smooth texture progressively across sessions.",
    causes: ["Past inflammatory acne lesions", "Irregular dermal healing response"],
    recommendedSolutions: [
      { label: "Microneedling", href: "/nos-solutions/medecine-esthetique/microneedling" },
      { label: "Radiofrequency — VirtueRF", href: "/nos-solutions/medecine-esthetique/radiofrequence" },
      { label: "Babyface LaseMD Ultra", href: "/nos-solutions/lasers/babyface-lasemd-ultra" },
    ],
    tips: [
      "Protect treated areas diligently from direct sunlight",
      "Nourish skin generously during the post-procedure recovery phase",
      "Schedule resurfacing series preferably from autumn through spring",
    ],
    image: CONCERN_MEDIA["cicatrices-et-marques-dacne"].primary,
    secondaryImage: CONCERN_MEDIA["cicatrices-et-marques-dacne"].secondary,
  },
  {
    slug: "transpiration-excessive",
    index: "10",
    title: "Excessive Sweating",
    href: "/preoccupations-cat/transpiration-excessive",
    summary:
      "Localized axillary hyperhidrosis can be medically evaluated and managed to restore lasting daily comfort and confidence.",
    presentation:
      "During your consultation, the physician assesses symptom severity, rules out underlying causes, and reviews suitable medical options.",
    causes: ["Localized overactivity of sweat glands", "Thermal or emotional triggers"],
    recommendedSolutions: [
      { label: "Botulinum Toxin", href: "/nos-solutions/injections/toxine-botulique" },
      { label: "Contact our medical team", href: "/contact" },
    ],
    tips: [
      "Opt for breathable natural fibers next to the skin",
      "Review specific medical indications in a private consultation",
    ],
    image: CONCERN_MEDIA["transpiration-excessive"].primary,
    secondaryImage: CONCERN_MEDIA["transpiration-excessive"].secondary,
  },
  {
    slug: "bruxisme",
    index: "11",
    title: "Bruxism",
    href: "/preoccupations-cat/bruxisme",
    summary:
      "Involuntary jaw clenching can cause muscular tension, joint discomfort, or hypertrophy of the masseter muscles.",
    presentation:
      "A clinical evaluation measures masseter muscle tone and, alongside dental care where indicated, explores targeted muscle relaxation.",
    causes: ["Hypertonicity of the masseter muscles", "Daytime or nocturnal jaw clenching"],
    recommendedSolutions: [
      { label: "Botulinum Toxin", href: "/nos-solutions/injections/toxine-botulique" },
      { label: "Request a medical opinion", href: "/contact" },
    ],
    tips: [
      "Maintain regular dental follow-up (including a protective night guard if recommended)",
      "Practice mindful jaw relaxation at the end of the day",
    ],
    image: CONCERN_MEDIA.bruxisme.primary,
    secondaryImage: CONCERN_MEDIA.bruxisme.secondary,
  },
  {
    slug: "rougeurs-couperoses-et-varicosites",
    index: "12",
    title: "Redness, Rosacea & Spider Veins",
    href: "/preoccupations-cat/rougeurs-couperoses-et-varicosites",
    summary:
      "Diffuse flushing, facial telangiectasias, and fine spider veins respond selectively to medical vascular laser wavelengths.",
    presentation:
      "Your medical assessment identifies the wavelength best suited to superficial vessel diameter and your skin’s sensitivity.",
    causes: ["Micro-vascular fragility", "Sudden temperature shifts and UV exposure", "Constitutional predisposition"],
    recommendedSolutions: [
      { label: "Vascular Laser", href: "/nos-solutions/lasers/laser-vasculaire" },
      { label: "LED Light Therapy", href: "/nos-solutions/medecine-esthetique/seances-led" },
    ],
    tips: [
      "Avoid extreme heat, steam, and unprotected sun exposure",
      "Choose soothing skincare free from drying alcohols and fragrance",
    ],
    image: CONCERN_MEDIA["rougeurs-couperoses-et-varicosites"].primary,
    secondaryImage: CONCERN_MEDIA["rougeurs-couperoses-et-varicosites"].secondary,
  },
];

export const solutionCategoryOverviews: readonly SolutionCategoryOverview[] = [
  {
    id: "injections",
    index: "01/06",
    slug: "injections",
    title: "Injectables",
    description: "Subtle volume restoration, expression balance, and deep cellular biorevitalization.",
    image: { src: "/images/hero/hero-portrait.jpg", alt: "Aesthetic injectable treatments", width: 1024, height: 1024 },
  },
  {
    id: "medecine-esthetique",
    index: "02/06",
    slug: "medecine-esthetique",
    title: "Aesthetic Medicine",
    description: "Non-invasive protocols focused on skin radiance, texture refinement, and dermal renewal.",
    image: { src: "/images/solutions/medecine-esthetique.jpg", alt: "Aesthetic medicine", width: 800, height: 1067 },
  },
  {
    id: "epilation-definitive",
    index: "03/06",
    slug: "epilation-definitive",
    title: "Permanent Hair Removal",
    description: "Medical laser hair removal and precision electrolysis adapted to every zone and phototype.",
    image: { src: "/images/solutions/epilation-definitive.jpg", alt: "Permanent hair removal", width: 800, height: 1067 },
  },
  {
    id: "laser",
    index: "04/06",
    slug: "lasers",
    title: "Lasers",
    description: "Medical laser systems addressing pigmentation spots, vascular redness, skin texture, and tattoos.",
    image: { src: "/images/solutions/lasers.jpg", alt: "Medical lasers", width: 800, height: 1067 },
  },
  {
    id: "traitement-cheveux",
    index: "05/06",
    slug: "traitements-cheveux",
    title: "Hair Treatments",
    description: "Regenerative scalp therapies designed to nourish follicles and support healthy hair density.",
    image: { src: "/images/solutions/traitements-cheveux.jpg", alt: "Hair treatments", width: 800, height: 1067 },
  },
  {
    id: "greffe-capillaire",
    index: "06/06",
    slug: "greffe-capillaire",
    title: "Hair Transplant",
    description: "Physician-led surgical hair restoration planned around a thorough diagnostic assessment.",
    image: { src: "/images/solutions/greffe-capillaire.jpg", alt: "Hair transplantation", width: 800, height: 1067 },
  },
];

const CATEGORY_DESCRIPTIONS: Record<string, { introPrefix: string; image: ImageAsset; secondary: ImageAsset }> = {
  "medecine-esthetique": {
    introPrefix:
      "A non-invasive aesthetic medicine protocol crafted to improve skin quality, support cellular regeneration, and awaken natural radiance.",
    image: { src: "/images/solutions/medecine-esthetique.jpg", alt: "Solenne aesthetic medicine care", width: 800, height: 1067 },
    secondary: { src: "/images/concerns/acne.jpg", alt: "Close-up of luminous skin", width: 800, height: 1067 },
  },
  "traitements-cheveux": {
    introPrefix:
      "A targeted medical scalp protocol designed to stimulate microcirculation and support hair bulb vitality and density.",
    image: { src: "/images/solutions/traitements-cheveux.jpg", alt: "Solenne hair care protocol", width: 800, height: 1067 },
    secondary: { src: "/images/narrative/hair-texture.jpg", alt: "Healthy luminous hair texture", width: 800, height: 1067 },
  },
  injections: {
    introPrefix:
      "A precise medical procedure performed exclusively by a qualified physician to hydrate, restore tissue support, or gently soften dynamic tension.",
    image: { src: "/images/hero/hero-portrait.jpg", alt: "Bespoke aesthetic injectable care", width: 1024, height: 1024 },
    secondary: { src: "/images/solutions/medecine-esthetique.jpg", alt: "Natural, measured aesthetic result", width: 800, height: 1067 },
  },
  lasers: {
    introPrefix:
      "A medical laser platform calibrated precisely to your skin phototype and the cutaneous indication identified during consultation.",
    image: { src: "/images/solutions/lasers.jpg", alt: "Solenne medical laser treatment", width: 800, height: 1067 },
    secondary: { src: "/images/approach/sea-background.jpg", alt: "Mediterranean serenity", width: 1440, height: 810 },
  },
  "epilation-definitive": {
    introPrefix:
      "A medical permanent hair reduction protocol designed for safety, progressive efficacy, and lasting skin comfort.",
    image: { src: "/images/solutions/epilation-definitive.jpg", alt: "Solenne medical hair removal", width: 800, height: 1067 },
    secondary: { src: "/images/solutions/lasers.jpg", alt: "Smooth, soothed skin", width: 800, height: 1067 },
  },
  "greffe-capillaire": {
    introPrefix:
      "A physician-supervised restoration procedure preceded by a complete scalp evaluation to rebuild density naturally.",
    image: { src: "/images/solutions/greffe-capillaire.jpg", alt: "Solenne hair transplant", width: 800, height: 1067 },
    secondary: { src: "/images/solutions/traitements-cheveux.jpg", alt: "Natural hair density", width: 800, height: 1067 },
  },
};

export const treatmentsCatalog: readonly TreatmentEntry[] = solutionCategories.flatMap((category) =>
  category.items.map((item) => {
    const parts = item.href.split("/").filter(Boolean);
    const categorySlug = parts[1] ?? "medecine-esthetique";
    const slug = parts[2] ?? "soin";
    const preset = CATEGORY_DESCRIPTIONS[categorySlug] ?? CATEGORY_DESCRIPTIONS["medecine-esthetique"];

    return {
      categorySlug,
      categoryTitle: category.title,
      slug,
      title: item.label,
      intro: `${item.label} — ${preset.introPrefix}`,
      summaryStatement: `Every ${item.label} session begins with a tailored medical assessment to calibrate parameters precisely to your skin, goals, and lifestyle.`,
      benefits: [
        "Bespoke protocol established during a medical consultation",
        "Attentive guidance before, during, and after your visit",
        "Progressive approach honoring natural facial and skin harmony",
      ],
      steps: [
        {
          step: "01",
          title: "Assessment & Preparation",
          detail: "Review of your goals, screening for any contraindications, and gentle preparation of the treatment area.",
        },
        {
          step: "02",
          title: "Protocol Session",
          detail: "Precision clinical application or medical procedure performed in a serene setting under strict safety standards.",
        },
        {
          step: "03",
          title: "Recovery & Follow-Up",
          detail: "Application of calming post-care topicals alongside personalized recovery guidance.",
        },
      ],
      precautions: [
        "Follow the prescribed sun protection guidelines after your session",
        "Avoid intense heat sources (sauna, steam room) for 48 hours depending on the procedure",
        "Inform your physician of any pregnancy, allergies, or current medications during consultation",
      ],
      image: preset.image,
      secondaryImage: preset.secondary,
    };
  })
);

