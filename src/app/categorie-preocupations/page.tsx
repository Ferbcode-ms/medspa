import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { concernsCatalog } from "@/data/catalog";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Concerns",
  description:
    "Explore our 13 aesthetic medicine and skin care focus areas in Bastia: acne, wrinkles, radiance, pigmentation spots, hair removal, and hair loss.",
  alternates: {
    canonical: "/categorie-preocupations",
  },
};

const gridCards = [
  ...concernsCatalog.map((c) => ({
    title: c.title,
    href: c.href,
    image: c.image,
  })),
  {
    title: "Tattoo Removal",
    href: "/nos-solutions/lasers/detatouage",
    image: {
      src: "/images/solutions/lasers.jpg",
      alt: "Medical laser tattoo removal",
      width: 800,
      height: 1067,
    },
  },
] as const;

export default function ConcernsIndexPage() {
  return (
    <main className="bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]">
      <Section surface="cream" className="px-4 pt-10 pb-20 md:px-6 md:pt-14 md:pb-28">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <Heading as="h1" variant="display" className="text-[var(--brand-deep-black)]">
            Your Concerns
          </Heading>
          <p className="max-w-[420px] font-sans text-[0.9rem] font-light leading-[1.5] text-[var(--brand-deep-black)]/80">
            Select a skin or hair concern to discover our clinical approach and tailored medical
            solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {gridCards.map((card, idx) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-cherry-red)]"
            >
              <div className="relative aspect-[10/14] w-full overflow-hidden bg-[var(--brand-sand-stone)]/30">
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  priority={idx < 4}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <span className="font-display text-[0.82rem] font-normal uppercase leading-[1.45] text-[var(--brand-deep-black)]">
                {card.title}
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}

