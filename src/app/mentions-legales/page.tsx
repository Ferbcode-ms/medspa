import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: "Legal notice and regulatory information for the Solenne clinic website.",
  alternates: { canonical: "/mentions-legales" },
};

export default function LegalNoticePage() {
  return (
    <main className="bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]">
      <Section surface="cream" className="px-5 py-16 md:px-10 md:py-24">
        <article className="mx-auto max-w-[760px] space-y-10 font-sans text-[0.92rem] font-light leading-[1.7]">
          <Heading as="h1" variant="page" className="text-center text-[var(--brand-deep-black)]">
            Legal Notice
          </Heading>

          <p>
            In accordance with applicable digital transparency regulations (including French Law No.
            2004-575 of June 21, 2004), the details below identify the publisher and host of the{" "}
            <strong>{siteConfig.brandName}</strong> website.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-[1rem] font-normal uppercase">1. Publisher</h2>
            <p>{siteConfig.brandName} — Aesthetic Medicine Clinic</p>
            <p>Address: {siteConfig.contact.addressLines.join(", ")}</p>
            <p>Phone: {siteConfig.contact.phoneDisplay}</p>
            <p>Email: {siteConfig.contact.email}</p>
            <p>
              Corporate entity, registration ID, VAT number &amp; publication director: [To be
              completed before production launch]
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-[1rem] font-normal uppercase">2. Hosting</h2>
            <p>
              This website is hosted on Cloudflare Workers infrastructure (Cloudflare, Inc., 101
              Townsend St, San Francisco, CA 94107, USA).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-[1rem] font-normal uppercase">
              3. Intellectual Property
            </h2>
            <p>
              All editorial copy, graphic elements, logos, and visual assets presented on this site
              are protected under applicable intellectual property law. Unauthorized reproduction is
              prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-[1rem] font-normal uppercase">4. Medical Notice</h2>
            <p>
              Content published on this website is provided solely for informational purposes and
              never replaces an individualized medical consultation with a licensed physician.
            </p>
          </section>
        </article>
      </Section>
    </main>
  );
}

