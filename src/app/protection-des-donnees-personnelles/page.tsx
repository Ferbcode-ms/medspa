import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy and personal data protection standards in compliance with GDPR.",
  alternates: { canonical: "/protection-des-donnees-personnelles" },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]">
      <Section surface="cream" className="px-5 py-16 md:px-10 md:py-24">
        <article className="mx-auto max-w-[760px] space-y-10 font-sans text-[0.92rem] font-light leading-[1.7]">
          <Heading as="h1" variant="page" className="text-center text-[var(--brand-deep-black)]">
            Privacy Policy
          </Heading>

          <p>
            <strong>{siteConfig.brandName}</strong> is committed to processing any personal data
            submitted on this website in compliance with the General Data Protection Regulation
            (GDPR) and applicable data protection laws.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-[1rem] font-normal uppercase">1. Data Collected</h2>
            <p>
              Only information voluntarily submitted through our contact or gift card request forms
              (first name, last name, email address, phone number, and message) is processed to
              respond to your inquiry.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-[1rem] font-normal uppercase">
              2. Purpose &amp; Retention
            </h2>
            <p>
              Submitted details are never sold or transferred to third parties. Data is retained
              solely for as long as needed to coordinate your inquiry or appointment request.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-[1rem] font-normal uppercase">3. Your Rights</h2>
            <p>
              You have the right to access, rectify, object to, or request deletion of your
              personal data at any time by writing to{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>
        </article>
      </Section>
    </main>
  );
}

