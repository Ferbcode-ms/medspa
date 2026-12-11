import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { ConcernsSplitSection } from "@/components/sections/ConcernsSplitSection";
import { Hero } from "@/components/sections/Hero";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { NarrativeSection } from "@/components/sections/NarrativeSection";
import { SolutionsCarousel } from "@/components/sections/SolutionsCarousel";

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.seo.siteUrl).replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: siteConfig.brandName,
    description: siteConfig.seo.description,
    url: `${siteUrl}/`,
    image: `${siteUrl}/images/hero/hero-portrait.jpg`,
    medicalSpecialty: "Dermatology",
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <ManifestoSection />
      <SolutionsCarousel />
      <ConcernsSplitSection />
      <NarrativeSection />
      <ApproachSection />
    </main>
  );
}
