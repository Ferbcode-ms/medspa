import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { teamContent } from "@/data/pages";
import { FadeIn } from "@/components/animations/FadeIn";
import { TeamShowcase } from "@/components/sections/TeamShowcase";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "L’équipe",
  description:
    "Rencontrez les médecins et l’équipe médicale Solenne à Bastia : expertise esthétique, écoute et accompagnement sur mesure.",
  alternates: {
    canonical: "/equipe",
  },
};

export default function TeamPage() {
  return (
    <main className="bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]">
      {/* Centered Statement Header + Down Scroll Cue */}
      <Section surface="cream" className="px-5 pt-20 pb-14 text-center md:px-10 md:pt-28 md:pb-20">
        <div className="mx-auto flex max-w-[680px] flex-col items-center gap-8">
          <Heading as="h1" variant="statement" className="text-[var(--brand-deep-black)]">
            {teamContent.headline}
          </Heading>
          <a
            href="#equipe-doctors"
            aria-label="Découvrir les praticiens"
            className="inline-flex h-11 w-11 items-center justify-center text-[var(--brand-deep-black)] transition-transform duration-200 hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]"
          >
            <ArrowDown className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
          </a>
        </div>
      </Section>

      {/* Physicians Spotlight Carousel */}
      <Section surface="cream" className="pb-20 md:pb-28">
        <TeamShowcase doctors={teamContent.doctors} />
      </Section>

      {/* Centered Editorial Philosophy */}
      <Section surface="cream" className="px-5 py-12 md:px-10 md:py-20">
        <FadeIn y={20} duration={0.85}>
          <div className="mx-auto flex max-w-[600px] flex-col gap-5 text-center font-sans text-[0.95rem] font-light leading-[1.6] text-[var(--brand-deep-black)]">
            {teamContent.philosophyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </FadeIn>
      </Section>

      {/* Asymmetric Staggered Team Grid */}
      <Section surface="cream" className="space-y-16 px-5 py-14 md:space-y-24 md:px-10 md:py-20">
        {teamContent.staffGroups.map((group, gIdx) => (
          <div
            key={`${group.align}-${gIdx}`}
            className={cn(
              "grid gap-8",
              group.align === "left" && "grid-cols-1 sm:grid-cols-2 lg:w-[58%]",
              group.align === "right" && "grid-cols-1 sm:grid-cols-2 lg:ml-auto lg:w-[58%]",
              group.align === "single-left" && "grid-cols-1 sm:max-w-[340px] lg:w-[29%]"
            )}
          >
            {group.members.map((member) => (
              <FadeIn key={member.name} y={20} duration={0.85}>
                <article className="flex flex-col">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--brand-sand-stone)]/30">
                    <Image
                      src={member.image.src}
                      alt={member.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                  <h2 className="mt-4 font-display text-[0.95rem] font-normal text-[var(--brand-deep-black)]">
                    {member.name}
                  </h2>
                  <p className="mt-2 font-sans text-[0.85rem] font-light leading-[1.55] text-[var(--brand-deep-black)]/85">
                    {member.bio}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        ))}
      </Section>

      {/* Full-Width Clinic Atmosphere Visual */}
      <Section surface="cream" className="pt-8">
        <div className="relative aspect-[16/10] max-h-[760px] w-full overflow-hidden">
          <Image
            src={teamContent.clinicFeatureImage.src}
            alt={teamContent.clinicFeatureImage.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </Section>
    </main>
  );
}

