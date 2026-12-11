import { siteConfig } from "@/config/site";
import { manifestoContent } from "@/data/homepage";
import { FadeIn } from "@/components/animations/FadeIn";
import { Heading } from "@/components/ui/Heading";
import { AppLink } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";

export function ManifestoSection() {
  return (
    <Section
      surface="cream"
      className="flex min-h-[520px] items-center justify-center px-5 py-36 md:min-h-[706px] md:py-56"
    >
      <div className="mx-auto flex w-full max-w-[580px] flex-col items-center gap-8 text-center">
        <FadeIn y={24} duration={1}>
          <Heading as="h2" variant="manifesto">
            {manifestoContent.statement}
          </Heading>
        </FadeIn>

        <FadeIn y={20} delay={0.15} duration={0.9}>
          <AppLink href={siteConfig.bookingUrl} pillVariant="outline-dark">
            {manifestoContent.ctaLabel}
          </AppLink>
        </FadeIn>
      </div>
    </Section>
  );
}
