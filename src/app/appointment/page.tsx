import type { Metadata } from "next";
import { AppointmentScheduler } from "@/components/sections/AppointmentScheduler";
import { SolutionsCarousel } from "@/components/sections/SolutionsCarousel";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Schedule an aesthetic medicine, laser, injectable, or hair consultation at Solenne in Bastia, Corsica.",
  alternates: {
    canonical: "/appointment",
  },
};

export default function AppointmentPage() {
  return (
    <main className="bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]">
      <AppointmentScheduler />
      <SolutionsCarousel />
    </main>
  );
}

