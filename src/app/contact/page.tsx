import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Heading } from "@/components/ui/Heading";
import { AppLink } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Solenne aesthetic medicine clinic in Bastia, book an appointment online, or write directly to our care team.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="bg-[var(--brand-cherry-red)] px-4 pt-6 text-[var(--brand-cream-white)]">
      <Section
        surface="cherry"
        className="border-[0.5px] border-[var(--brand-cream-white)]/80"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 p-6 md:p-10 lg:col-span-5">
            <div className="space-y-4">
              <SectionLabel variant="eyebrow" className="text-[var(--brand-cream-white)]">
                Bastia, Corsica
              </SectionLabel>
              <Heading as="h1" variant="page" className="text-[var(--brand-pure-white)]">
                Contact
              </Heading>
            </div>

            <div>
              <AppLink href={siteConfig.bookingUrl} pillVariant="outline-light">
                {siteConfig.bookingLabel}
              </AppLink>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t-[0.5px] border-[var(--brand-cream-white)]/80 p-6 sm:grid-cols-3 md:p-10 lg:col-span-7 lg:border-t-0 lg:border-l-[0.5px]">
            <div className="flex flex-col gap-2">
              <span className="font-display text-[0.7rem] font-normal uppercase text-[var(--brand-cream-white)]/70">
                Address
              </span>
              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-[0.8rem] font-light leading-[1.55] hover:underline underline-offset-4"
              >
                {siteConfig.contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-display text-[0.7rem] font-normal uppercase text-[var(--brand-cream-white)]/70">
                Phone &amp; Email
              </span>
              <a
                href={siteConfig.contact.phoneHref}
                className="font-display text-[0.8rem] font-light leading-[1.55] hover:underline underline-offset-4"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-display text-[0.8rem] font-light leading-[1.55] hover:underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-display text-[0.7rem] font-normal uppercase text-[var(--brand-cream-white)]/70">
                Consultations
              </span>
              <p className="font-sans text-[0.85rem] font-light leading-[1.55] text-[var(--brand-cream-white)]/90">
                By appointment only — book online or submit an inquiry via the form below.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}

