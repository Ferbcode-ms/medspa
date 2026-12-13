import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { concernsCatalog } from "@/data/catalog";
import { SolutionsCarousel } from "@/components/sections/SolutionsCarousel";
import { Heading } from "@/components/ui/Heading";
import { AppLink } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface ConcernPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return concernsCatalog.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: ConcernPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = concernsCatalog.find((c) => c.slug === slug);
  if (!item) return { title: "Concern Not Found" };

  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: item.href },
  };
}

export default async function ConcernDetailPage({ params }: ConcernPageProps) {
  const { slug } = await params;
  const concern = concernsCatalog.find((c) => c.slug === slug);
  if (!concern) notFound();

  return (
    <main className="bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]">
      {/* Centered Hero with Flanking Editorial Frames */}
      <Section
        surface="cream"
        className="relative flex min-h-[580px] flex-col items-center justify-center px-5 py-16 text-center md:px-10 md:py-24"
      >
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="hidden lg:col-span-3 lg:block">
            <div className="relative aspect-[3/4] w-[200px] overflow-hidden bg-[var(--brand-sand-stone)]/30">
              <Image
                src={concern.image.src}
                alt={concern.image.alt}
                fill
                priority
                sizes="200px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mx-auto flex max-w-[540px] flex-col items-center gap-5 lg:col-span-6">
            <span className="font-sans text-[0.8rem] font-normal text-[var(--brand-deep-black)]/75">
              {concern.index}
            </span>
            <Heading as="h1" variant="page" className="text-[var(--brand-deep-black)]">
              {concern.title}
            </Heading>
            <p className="font-sans text-[0.95rem] font-light leading-[1.6] text-[var(--brand-deep-black)]/85">
              {concern.summary}
            </p>
            <a
              href="#presentation"
              aria-label="Read overview"
              className="mt-4 inline-flex h-11 w-11 items-center justify-center text-[var(--brand-deep-black)] transition-transform duration-200 hover:translate-y-1"
            >
              <ArrowDown className="h-5 w-5" strokeWidth={1.25} aria-hidden="true" />
            </a>
          </div>

          <div className="hidden justify-end lg:col-span-3 lg:flex">
            <div className="relative mt-24 aspect-[3/4] w-[200px] overflow-hidden bg-[var(--brand-sand-stone)]/30">
              <Image
                src={concern.secondaryImage.src}
                alt={concern.secondaryImage.alt}
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Presentation Split */}
      <Section
        id="presentation"
        surface="cream"
        hairlineTop
        hairlineBottom
        className="scroll-mt-[var(--header-height)] grid grid-cols-1 lg:grid-cols-2"
      >
        <div className="flex flex-col justify-between gap-8 px-5 py-14 md:px-10 md:py-20 lg:px-14">
          <SectionLabel variant="eyebrow">Overview</SectionLabel>
          <div className="space-y-6">
            <p className="max-w-[500px] font-display text-[1.1rem] font-normal leading-[1.5] md:text-[1.25rem]">
              {concern.presentation}
            </p>
            <div>
              <AppLink href={siteConfig.bookingUrl} pillVariant="outline-dark">
                {siteConfig.bookingLabel}
              </AppLink>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden border-t-[0.5px] border-[var(--brand-pure-black)] lg:aspect-auto lg:min-h-[540px] lg:border-t-0 lg:border-l-[0.5px]">
          <Image
            src={concern.image.src}
            alt={concern.image.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </Section>

      {/* Causes & Recommended Solutions */}
      <Section surface="cream" className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <SectionLabel variant="eyebrow">Common Factors</SectionLabel>
            <ul className="divide-y divide-[var(--brand-pure-black)]/25 border-y border-[var(--brand-pure-black)]/25">
              {concern.causes.map((cause) => (
                <li key={cause} className="py-4 font-sans text-[0.92rem] font-light leading-[1.5]">
                  {cause}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <SectionLabel variant="eyebrow">Solutions Explored in Consultation</SectionLabel>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {concern.recommendedSolutions.map((sol) => (
                <Link
                  key={sol.href}
                  href={sol.href}
                  className="group flex items-center justify-between border-[0.5px] border-[var(--brand-pure-black)] p-5 transition-colors duration-200 hover:bg-[var(--brand-deep-black)] hover:text-[var(--brand-cream-white)]"
                >
                  <span className="font-display text-[0.85rem] uppercase">{sol.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>

            <div className="pt-4">
              <SectionLabel variant="eyebrow" className="mb-4 block">
                Daily Guidance
              </SectionLabel>
              <ul className="space-y-2.5">
                {concern.tips.map((tip) => (
                  <li key={tip} className="font-sans text-[0.9rem] font-light leading-[1.55]">
                    — {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <SolutionsCarousel />
    </main>
  );
}

