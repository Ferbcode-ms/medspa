import Link from "next/link";
import { siteConfig } from "@/config/site";
import { FadeIn } from "@/components/animations/FadeIn";
import { BrandWordmark } from "@/components/ui/BrandWordmark";
import { ClinicIllustration } from "@/components/ui/ClinicIllustration";
import { ContactForm } from "@/components/layout/ContactForm";

const footerNavLinks = [
  { label: "Vos préoccupations", href: "/categorie-preocupations" },
  { label: "Nos solutions", href: "/categorie-solutions" },
  { label: "À propos", href: "/a-propos" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Carte cadeau", href: "/carte-cadeau" },
] as const;

export function Footer() {
  return (
    <footer
      id="footer-anchor"
      className="w-full bg-[var(--brand-cherry-red)] p-4 text-[var(--brand-cream-white)]"
    >
      <div className="border-[0.5px] border-[var(--brand-cream-white)]/80">
        {/* Top Row: Architectural Illustration + Contact Form */}
        <div className="grid grid-cols-1 border-b-[0.5px] border-[var(--brand-cream-white)]/80 lg:grid-cols-12">
          <div className="flex items-center justify-center p-8 lg:col-span-5 lg:p-12">
            <FadeIn y={20} duration={0.9} className="flex w-full justify-center">
              <ClinicIllustration className="h-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] text-[var(--brand-cream-white)]" />
            </FadeIn>
          </div>

          <div className="flex flex-col justify-between border-t-[0.5px] border-[var(--brand-cream-white)]/80 lg:col-span-7 lg:border-t-0 lg:border-l-[0.5px]">
            <div className="p-6 md:p-10">
              <FadeIn y={18} duration={0.85}>
                <p className="max-w-[540px] font-display text-[1.125rem] md:text-[1.3rem] font-normal leading-[1.5] text-[var(--brand-pure-white)]">
                  Une question ? Contactez-nous, nous vous répondrons le plus rapidement
                  possible.
                </p>
              </FadeIn>
            </div>
            <ContactForm />
          </div>
        </div>

        {/* Middle Row: Oversized Brand Wordmark + 3 Directory Columns */}
        <div className="grid grid-cols-1 gap-10 px-5 py-10 md:px-8 md:py-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 xl:col-span-5">
            <Link
              href="/"
              aria-label={siteConfig.brandName}
              className="block w-full max-w-[440px] text-[var(--brand-cream-white)]"
            >
              <BrandWordmark />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8 lg:gap-5 xl:col-span-7 xl:gap-8">
            <div className="flex flex-col items-start gap-2">
              {footerNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="whitespace-nowrap font-display text-[0.7rem] font-light uppercase leading-[1.5] hover:underline underline-offset-4"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-6">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-[0.7rem] font-light uppercase leading-[1.5] hover:underline underline-offset-4"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 font-display text-[0.7rem] font-light uppercase leading-[1.5]">
              <Link href="/contact" className="hover:underline underline-offset-4">
                Contact
              </Link>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="hover:underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="hover:underline underline-offset-4"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>

            <div className="flex flex-col items-start gap-2 font-display text-[0.7rem] font-light uppercase leading-[1.5]">
              <Link href="/contact" className="hover:underline underline-offset-4">
                Adresse
              </Link>
              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4"
              >
                {siteConfig.contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col gap-3 border-t-[0.5px] border-[var(--brand-cream-white)]/25 px-5 py-4 font-sans text-[0.8rem] font-light sm:flex-row sm:flex-wrap sm:items-center sm:justify-between md:px-8">
          <span>Copyright © 2026 {siteConfig.brandName}</span>
          {siteConfig.legalLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:underline underline-offset-4"
            >
              {item.label}
            </Link>
          ))}
          <span className="text-[var(--brand-cream-white)]/80">
            {siteConfig.locationLabel}
          </span>
        </div>
      </div>
    </footer>
  );
}

