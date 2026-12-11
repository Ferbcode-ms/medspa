import type { Metadata } from "next";
import { pricingCategories } from "@/data/pages";
import { SolutionsCarousel } from "@/components/sections/SolutionsCarousel";
import { TarifsDirectory } from "@/components/sections/TarifsDirectory";

export const metadata: Metadata = {
  title: "Tarifs",
  description:
    "Consultez les tarifs indicatifs du centre de médecine esthétique Solenne à Bastia : injections, médecine esthétique, lasers médicaux, épilation définitive et soins capillaires.",
  alternates: {
    canonical: "/tarifs",
  },
};

export default function TarifsPage() {
  return (
    <main className="bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]">
      <TarifsDirectory categories={pricingCategories} />
      <SolutionsCarousel />
    </main>
  );
}

