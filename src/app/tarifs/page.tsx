import type { Metadata } from "next";
import { pricingCategories } from "@/data/pages";
import { SolutionsCarousel } from "@/components/sections/SolutionsCarousel";
import { TarifsDirectory } from "@/components/sections/TarifsDirectory";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "View indicative pricing at Solenne aesthetic medicine clinic in Bastia: injectables, aesthetic medicine, medical lasers, hair removal, and scalp therapies.",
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

