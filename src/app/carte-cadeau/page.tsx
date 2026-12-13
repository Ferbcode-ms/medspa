import type { Metadata } from "next";
import { GiftCardConfigurator } from "@/components/sections/GiftCardConfigurator";

export const metadata: Metadata = {
  title: "Gift Card",
  description:
    "Give a Solenne gift card in Bastia: select the value, add a personal note, and receive your bespoke aesthetic care voucher.",
  alternates: {
    canonical: "/carte-cadeau",
  },
};

export default function GiftCardPage() {
  return (
    <main className="bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)]">
      <GiftCardConfigurator />
    </main>
  );
}

