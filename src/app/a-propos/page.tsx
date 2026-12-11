import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/data/pages";
import { FadeIn } from "@/components/animations/FadeIn";
import { WordRevealText } from "@/components/animations/WordRevealText";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { ClinicIllustration } from "@/components/ui/ClinicIllustration";
import { Heading } from "@/components/ui/Heading";
import { AppLink } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez Solenne à Bastia : une vision moderne de la médecine esthétique alliant rigueur médicale, technologies de pointe et expérience apaisante.",
  alternates: {
    canonical: "/a-propos",
  },
};

export default function AboutPage() {
  return (
    <main className="bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)]">
      {/* Band 1: Clinic Line-Art & Word-by-Word Manifesto */}
      <Section
        surface="cherry"
        className="flex flex-col items-center px-5 pt-20 pb-24 md:px-10 md:pt-28 md:pb-36"
      >
        <FadeIn y={20} duration={0.9} className="flex w-full justify-center">
          <ClinicIllustration className="h-auto w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] text-[var(--brand-cream-white)]" />
        </FadeIn>

        <div className="mx-auto mt-20 max-w-[780px] text-center md:mt-28">
          <WordRevealText
            as="p"
            text={aboutContent.manifesto}
            className="text-[1.15rem] sm:text-[1.35rem] md:text-[1.6rem] leading-[1.38] text-[var(--brand-cream-white)]"
          />
        </div>
      </Section>

      {/* Band 2: 50/50 Split — "Un lieu pensé comme une expérience" */}
      <Section
        surface="cherry"
        className="grid grid-cols-1 border-t-[0.5px] border-[var(--brand-cream-white)]/80 lg:grid-cols-2"
      >
        <div className="flex flex-col justify-between gap-10 px-5 py-16 md:px-10 md:py-24 lg:px-14">
          <Heading
            as="h1"
            variant="display"
            className="max-w-[440px] text-[var(--brand-pure-white)]"
          >
            {aboutContent.placeSection.title}
          </Heading>

          <div className="flex max-w-[480px] flex-col items-start gap-5">
            {aboutContent.placeSection.paragraphs.map((p) => (
              <p
                key={p}
                className="font-sans text-[0.95rem] font-light leading-[1.6] text-[var(--brand-cream-white)]/90"
              >
                {p}
              </p>
            ))}

            <div className="pt-3">
              <AppLink href={siteConfig.bookingUrl} pillVariant="outline-light">
                {aboutContent.placeSection.ctaLabel}
              </AppLink>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden border-t-[0.5px] border-[var(--brand-cream-white)]/40 lg:min-h-[680px] lg:border-t-0 lg:border-l-[0.5px] lg:border-[var(--brand-cream-white)]/80">
          <Image
            src={aboutContent.placeSection.image.src}
            alt={aboutContent.placeSection.image.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </Section>

      {/* Band 3: "Notre équipe" Word-Reveal Section */}
      <Section
        surface="cherry"
        className="flex flex-col items-center border-t-[0.5px] border-[var(--brand-cream-white)]/30 px-5 py-24 text-center md:px-10 md:py-36"
      >
        <div className="mx-auto flex max-w-[780px] flex-col items-center gap-10">
          <SectionLabel variant="eyebrow" className="text-[var(--brand-cream-white)]">
            {aboutContent.teamEyebrow}
          </SectionLabel>

          <WordRevealText
            as="p"
            text={aboutContent.teamStatement}
            className="text-[1.15rem] sm:text-[1.35rem] md:text-[1.55rem] leading-[1.38] text-[var(--brand-cream-white)]"
          />

          <div className="pt-2">
            <AppLink href="/equipe" pillVariant="outline-light">
              {aboutContent.teamCtaLabel}
            </AppLink>
          </div>
        </div>
      </Section>

      {/* Band 4: Shared 4-Pillar Editorial Slider */}
      <ApproachSection />
    </main>
  );
}

