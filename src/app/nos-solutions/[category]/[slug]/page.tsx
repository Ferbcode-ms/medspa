import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { treatmentsCatalog } from "@/data/catalog";
import { SolutionsCarousel } from "@/components/sections/SolutionsCarousel";
import { Heading } from "@/components/ui/Heading";
import { AppLink } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface TreatmentPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export function generateStaticParams() {
  return treatmentsCatalog.map((t) => ({
    category: t.categorySlug,
    slug: t.slug,
  }));
}

export async function generateMetadata({ params }: TreatmentPageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const item = treatmentsCatalog.find((t) => t.categorySlug === category && t.slug === slug);
  if (!item) return { title: "Treatment Not Found" };

  return {
    title: `${item.title} — ${item.categoryTitle}`,
    description: item.intro,
    alternates: { canonical: `/nos-solutions/${item.categorySlug}/${item.slug}` },
  };
}

export default async function TreatmentDetailPage({ params }: TreatmentPageProps) {
  const { category, slug } = await params;
  const treatment = treatmentsCatalog.find(
    (t) => t.categorySlug === category && t.slug === slug
  );
  if (!treatment) notFound();

  return (
    <main className="bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]">
      {/* 50/50 Split Hero */}
      <Section
        surface="cream"
        hairlineBottom
        className="grid grid-cols-1 lg:min-h-[calc(100svh-var(--header-height))] lg:grid-cols-2"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-auto lg:h-full">
          <Image
            src={treatment.image.src}
            alt={treatment.image.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between gap-10 px-5 py-12 md:px-12 md:py-16 lg:border-l-[0.5px] lg:border-[var(--brand-pure-black)]">
          <SectionLabel variant="eyebrow">{treatment.categoryTitle}</SectionLabel>

          <Heading as="h1" variant="page" className="text-[var(--brand-deep-black)]">
            {treatment.title}
          </Heading>

          <div className="space-y-6">
            <p className="max-w-[520px] font-sans text-[0.95rem] font-light leading-[1.6] text-[var(--brand-deep-black)]/85">
              {treatment.intro}
            </p>
            <a
              href="#presentation"
              aria-label="Explore session overview"
              className="inline-flex h-11 w-11 items-center justify-center text-[var(--brand-deep-black)] transition-transform duration-200 hover:translate-y-1"
            >
              <ArrowDown className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Section>

      {/* Centered Statement + Booking CTA */}
      <Section
        id="presentation"
        surface="cream"
        className="scroll-mt-[var(--header-height)] px-5 py-20 text-center md:px-10 md:py-28"
      >
        <div className="mx-auto flex max-w-[680px] flex-col items-center gap-8">
          <p className="font-display text-[1.15rem] font-normal leading-[1.45] md:text-[1.4rem]">
            {treatment.summaryStatement}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <AppLink href={siteConfig.bookingUrl} pillVariant="outline-dark">
              {siteConfig.bookingLabel}
            </AppLink>
            <AppLink href="/tarifs" pillVariant="outline-dark">
              View Pricing
            </AppLink>
          </div>
        </div>
      </Section>

      {/* Benefits Split + Secondary Editorial Visual */}
      <Section
        surface="cream"
        hairlineTop
        hairlineBottom
        className="grid grid-cols-1 lg:grid-cols-2"
      >
        <div className="flex flex-col justify-center gap-8 px-5 py-14 md:px-12 md:py-20">
          <SectionLabel variant="eyebrow">Protocol Goals</SectionLabel>
          <ul className="divide-y divide-[var(--brand-pure-black)]/25 border-y border-[var(--brand-pure-black)]/25">
            {treatment.benefits.map((b) => (
              <li key={b} className="py-4 font-sans text-[0.95rem] font-light leading-[1.55]">
                {b}
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <SectionLabel variant="eyebrow" className="mb-4 block">
              General Precautions
            </SectionLabel>
            <ul className="space-y-2.5">
              {treatment.precautions.map((p) => (
                <li
                  key={p}
                  className="font-sans text-[0.88rem] font-light leading-[1.55] text-[var(--brand-deep-black)]/85"
                >
                  — {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden border-t-[0.5px] border-[var(--brand-pure-black)] lg:aspect-auto lg:min-h-[560px] lg:border-t-0 lg:border-l-[0.5px]">
          <Image
            src={treatment.secondaryImage.src}
            alt={treatment.secondaryImage.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </Section>

      {/* 3-Step Protocol Timeline */}
      <Section surface="cream" className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <SectionLabel variant="eyebrow" className="mb-8 block">
            What to Expect During a Session
          </SectionLabel>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {treatment.steps.map((s) => (
              <div
                key={s.step}
                className="flex flex-col justify-between gap-6 border-[0.5px] border-[var(--brand-pure-black)] p-6 md:p-8"
              >
                <span className="font-sans text-[0.8rem] font-light text-[var(--brand-deep-black)]/70">
                  {s.step}
                </span>
                <div className="space-y-3">
                  <h2 className="font-display text-[1rem] font-normal uppercase">{s.title}</h2>
                  <p className="font-sans text-[0.9rem] font-light leading-[1.55] text-[var(--brand-deep-black)]/85">
                    {s.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <SolutionsCarousel />
    </main>
  );
}

