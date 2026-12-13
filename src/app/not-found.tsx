import type { Metadata } from "next";
import { Heading } from "@/components/ui/Heading";
import { AppLink } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main>
      <Section
        surface="cream"
        className="flex min-h-[calc(100svh-var(--header-height))] flex-col items-center justify-center px-5 py-24 text-center"
      >
        <div className="mx-auto flex max-w-[540px] flex-col items-center gap-6">
          <SectionLabel variant="eyebrow">Error 404</SectionLabel>
          <Heading as="h1" variant="page" className="text-[var(--brand-deep-black)]">
            Page not found
          </Heading>
          <p className="font-sans text-[0.95rem] leading-[1.6] text-[var(--brand-deep-black)]/85">
            The page you are looking for is unavailable or has been moved.
          </p>
          <div className="pt-2">
            <AppLink href="/" pillVariant="outline-dark">
              Back to Home
            </AppLink>
          </div>
        </div>
      </Section>
    </main>
  );
}

