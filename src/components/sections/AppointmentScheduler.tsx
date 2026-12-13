"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig, solutionCategories } from "@/config/site";
import { teamContent } from "@/data/pages";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { AppLink } from "@/components/ui/Link";
import { SectionLabel } from "@/components/ui/SectionLabel";

const FIRST_CONSULTATION_OPTION = {
  title: "Initial Consultation",
  items: [
    { label: "Aesthetic Medicine Assessment (€80)", href: "/tarifs#injections" },
    { label: "Laser & Hair Removal Patch Test", href: "/tarifs#epilation-definitive" },
    { label: "Hair Loss & Scalp Evaluation", href: "/tarifs#traitement-cheveux" },
  ],
} as const;

const CATEGORIES = [FIRST_CONSULTATION_OPTION, ...solutionCategories] as const;

const TIME_SLOTS = [
  "09:30",
  "10:30",
  "11:30",
  "14:00",
  "15:30",
  "17:00",
  "18:00",
] as const;

interface QuickDateOption {
  iso: string;
  label: string;
}

function formatQuickDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function AppointmentScheduler() {
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0].title);
  const [selectedTreatment, setSelectedTreatment] = useState<string>(
    CATEGORIES[0].items[0].label
  );
  const [selectedDoctor, setSelectedDoctor] = useState<string>("First available physician");
  const [quickDates, setQuickDates] = useState<QuickDateOption[]>([]);
  const [minDate, setMinDate] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("10:30");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Generate next 5 open Mon–Sat days on the client only so SSR stays deterministic
  useEffect(() => {
    const options: QuickDateOption[] = [];
    const cursor = new Date();
    cursor.setHours(12, 0, 0, 0);

    while (options.length < 5) {
      cursor.setDate(cursor.getDate() + 1);
      if (cursor.getDay() !== 0) {
        options.push({
          iso: toIsoDate(cursor),
          label: formatQuickDate(cursor),
        });
      }
    }

    setQuickDates(options);
    setMinDate(options[0].iso);
    setSelectedDate((prev) => prev || options[0].iso);
  }, []);

  const currentCategory =
    CATEGORIES.find((cat) => cat.title === selectedCategory) ?? CATEGORIES[0];

  const handleCategorySelect = (title: string) => {
    setSelectedCategory(title);
    const matched = CATEGORIES.find((cat) => cat.title === title);
    if (matched?.items[0]) {
      setSelectedTreatment(matched.items[0].label);
    }
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!firstName.trim() || !lastName.trim()) {
      setStatus("error");
      setErrorMessage("Please enter both your first and last name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setStatus("error");
      setErrorMessage("Please provide a valid email address for confirmation.");
      return;
    }
    if (!selectedDate) {
      setStatus("error");
      setErrorMessage("Please choose a preferred appointment date.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const summary = [
        `${siteConfig.brandName} Appointment Request`,
        `Category: ${selectedCategory}`,
        `Treatment: ${selectedTreatment}`,
        `Practitioner: ${selectedDoctor}`,
        `Preferred Date: ${selectedDate} at ${selectedTime}`,
        notes.trim() ? `Notes: ${notes.trim()}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          message: summary,
        }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        setStatus("error");
        setErrorMessage(result.error || "Unable to submit your booking request right now.");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Unable to reach the clinic scheduling service right now.");
    }
  };

  const hairlineInputClass =
    "w-full border-[0.5px] border-[var(--brand-pure-black)]/40 bg-transparent px-4 py-3.5 font-sans text-[0.9rem] text-[var(--brand-deep-black)] placeholder:text-[var(--brand-deep-black)]/50 focus:border-[var(--brand-pure-black)] focus:bg-white/40 focus:outline-none";

  return (
    <div className="w-full border-b-[0.5px] border-[var(--brand-pure-black)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Sticky Column: Headline, Summary & Clinic Practical Info */}
        <aside className="px-5 py-10 md:px-10 lg:col-span-5 lg:py-16">
          <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)] flex flex-col gap-8">
            <div className="space-y-4">
              <SectionLabel variant="eyebrow">{siteConfig.locationLabel}</SectionLabel>
              <Heading as="h1" variant="page" className="text-[var(--brand-deep-black)]">
                Book an Appointment
              </Heading>
              <p className="max-w-[440px] font-sans text-[0.94rem] font-light leading-[1.6] text-[var(--brand-deep-black)]/85">
                Every treatment journey at {siteConfig.brandName} begins with an attentive medical
                consultation tailored to your skin, hair, and individual aesthetic goals.
              </p>
            </div>

            {/* Live Booking Summary Card */}
            <div className="border-[0.5px] border-[var(--brand-pure-black)] bg-[var(--brand-cream-white)] p-6 space-y-4">
              <p className="font-display text-[0.68rem] uppercase tracking-wider text-[var(--brand-deep-black)]/65">
                Your Selection
              </p>
              <div className="space-y-2.5 border-t-[0.5px] border-[var(--brand-pure-black)]/25 pt-4 font-sans text-[0.88rem]">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-light text-[var(--brand-deep-black)]/65">Service</span>
                  <span className="text-right font-normal text-[var(--brand-deep-black)]">
                    {selectedTreatment}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-light text-[var(--brand-deep-black)]/65">Practitioner</span>
                  <span className="text-right font-normal text-[var(--brand-deep-black)]">
                    {selectedDoctor}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-light text-[var(--brand-deep-black)]/65">Schedule</span>
                  <span className="text-right font-normal text-[var(--brand-deep-black)]">
                    {selectedDate ? `${selectedDate} · ${selectedTime}` : selectedTime}
                  </span>
                </div>
              </div>
            </div>

            {/* Clinic Practical Details */}
            <div className="grid grid-cols-1 gap-6 border-t-[0.5px] border-[var(--brand-pure-black)]/25 pt-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="space-y-1.5 font-sans text-[0.85rem] font-light leading-[1.55]">
                <p className="font-display text-[0.68rem] uppercase text-[var(--brand-deep-black)]/65">
                  Clinic Hours
                </p>
                <p>Mon – Fri: 09:00 – 19:00</p>
                <p>Saturday: 09:30 – 14:00</p>
              </div>

              <div className="space-y-1.5 font-sans text-[0.85rem] font-light leading-[1.55]">
                <p className="font-display text-[0.68rem] uppercase text-[var(--brand-deep-black)]/65">
                  Direct Reception
                </p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="block hover:underline underline-offset-4"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
                <AppLink href="/tarifs" className="text-[0.82rem] underline underline-offset-4">
                  View Pricing Guide
                </AppLink>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Column: Interactive Step-by-Step Request Form */}
        <div className="border-t-[0.5px] border-[var(--brand-pure-black)] px-5 py-10 md:px-10 lg:col-span-7 lg:border-t-0 lg:border-l-[0.5px] lg:px-12 lg:py-16">
          {status === "success" ? (
            <div className="flex min-h-[420px] flex-col justify-between border-[0.5px] border-[var(--brand-pure-black)] p-8 md:p-12">
              <div className="space-y-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-[0.5px] border-[var(--brand-pure-black)] bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)]">
                  <Check className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <Heading as="h2" variant="statement" className="text-[var(--brand-deep-black)]">
                  Appointment Request Received
                </Heading>
                <p className="max-w-[540px] font-sans text-[0.95rem] font-light leading-[1.6] text-[var(--brand-deep-black)]/85">
                  Thank you, {firstName}. Our patient coordinator will confirm your request for{" "}
                  <strong className="font-normal text-[var(--brand-deep-black)]">
                    {selectedTreatment}
                  </strong>{" "}
                  with{" "}
                  <strong className="font-normal text-[var(--brand-deep-black)]">
                    {selectedDoctor}
                  </strong>{" "}
                  on{" "}
                  <strong className="font-normal text-[var(--brand-deep-black)]">
                    {selectedDate} at {selectedTime}
                  </strong>{" "}
                  shortly by email or phone.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button
                  type="button"
                  variant="outline-dark"
                  onClick={() => {
                    setStatus("idle");
                    setNotes("");
                  }}
                >
                  Book Another Visit
                </Button>
                <AppLink href="/" pillVariant="outline-dark">
                  Back to Home
                </AppLink>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-12">
              {/* Step 01: Category & Treatment */}
              <fieldset className="space-y-5">
                <legend className="font-display text-[0.7rem] uppercase tracking-wider text-[var(--brand-deep-black)]/70">
                  01 — Select a Specialty &amp; Treatment
                </legend>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CATEGORIES.map((cat) => {
                    const active = cat.title === selectedCategory;
                    return (
                      <button
                        key={cat.title}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleCategorySelect(cat.title)}
                        className={cn(
                          "inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border-[0.5px] px-4 py-2 text-center font-display text-[0.72rem] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]",
                          active
                            ? "border-[var(--brand-deep-black)] bg-[var(--brand-deep-black)] text-[var(--brand-cream-white)]"
                            : "border-[var(--brand-deep-black)]/40 text-[var(--brand-deep-black)] hover:border-[var(--brand-deep-black)]"
                        )}
                      >
                        {cat.title}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {currentCategory.items.map((item) => {
                    const active = item.label === selectedTreatment;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedTreatment(item.label)}
                        className={cn(
                          "flex min-h-[44px] cursor-pointer items-center justify-between border-[0.5px] px-4 py-3 text-left font-sans text-[0.88rem] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]",
                          active
                            ? "border-[var(--brand-cherry-red)] bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)]"
                            : "border-[var(--brand-pure-black)]/30 text-[var(--brand-deep-black)] hover:border-[var(--brand-pure-black)]"
                        )}
                      >
                        <span>{item.label}</span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Step 02: Practitioner */}
              <fieldset className="space-y-5 border-t-[0.5px] border-[var(--brand-pure-black)]/25 pt-10">
                <legend className="font-display text-[0.7rem] uppercase tracking-wider text-[var(--brand-deep-black)]/70">
                  02 — Preferred Practitioner
                </legend>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <button
                    type="button"
                    aria-pressed={selectedDoctor === "First available physician"}
                    onClick={() => setSelectedDoctor("First available physician")}
                    className={cn(
                      "flex min-h-[58px] cursor-pointer flex-col items-start justify-center border-[0.5px] px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]",
                      selectedDoctor === "First available physician"
                        ? "border-[var(--brand-deep-black)] bg-[var(--brand-deep-black)] text-[var(--brand-cream-white)]"
                        : "border-[var(--brand-pure-black)]/30 text-[var(--brand-deep-black)] hover:border-[var(--brand-pure-black)]"
                    )}
                  >
                    <span className="font-display text-[0.82rem] font-normal">
                      No Preference
                    </span>
                    <span className="mt-0.5 font-sans text-[0.75rem] font-light opacity-75">
                      Earliest availability
                    </span>
                  </button>

                  {teamContent.doctors.map((doc) => {
                    const active = selectedDoctor === doc.name;
                    return (
                      <button
                        key={doc.name}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedDoctor(doc.name)}
                        className={cn(
                          "flex min-h-[58px] cursor-pointer flex-col items-start justify-center border-[0.5px] px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]",
                          active
                            ? "border-[var(--brand-deep-black)] bg-[var(--brand-deep-black)] text-[var(--brand-cream-white)]"
                            : "border-[var(--brand-pure-black)]/30 text-[var(--brand-deep-black)] hover:border-[var(--brand-pure-black)]"
                        )}
                      >
                        <span className="font-display text-[0.82rem] font-normal">{doc.name}</span>
                        <span className="mt-0.5 line-clamp-1 font-sans text-[0.75rem] font-light opacity-75">
                          {doc.role}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Step 03: Date & Time */}
              <fieldset className="space-y-5 border-t-[0.5px] border-[var(--brand-pure-black)]/25 pt-10">
                <legend className="font-display text-[0.7rem] uppercase tracking-wider text-[var(--brand-deep-black)]/70">
                  03 — Date &amp; Preferred Time
                </legend>

                <div className="space-y-4">
                  <div className="flex min-h-[42px] flex-wrap items-center gap-2.5">
                    {quickDates.length > 0
                      ? quickDates.map((d) => {
                          const active = selectedDate === d.iso;
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSelectedDate(d.iso)}
                              className={cn(
                                "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[var(--radius-pill)] border-[0.5px] px-4 py-2 font-sans text-[0.84rem] transition-colors duration-200",
                                active
                                  ? "border-[var(--brand-deep-black)] bg-[var(--brand-deep-black)] text-[var(--brand-cream-white)]"
                                  : "border-[var(--brand-deep-black)]/35 text-[var(--brand-deep-black)] hover:border-[var(--brand-deep-black)]"
                              )}
                            >
                              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{d.label}</span>
                            </button>
                          );
                        })
                      : Array.from({ length: 5 }).map((_, idx) => (
                          <span
                            key={idx}
                            aria-hidden="true"
                            className="inline-flex h-[42px] w-[124px] rounded-[var(--radius-pill)] border-[0.5px] border-[var(--brand-deep-black)]/15 bg-[var(--brand-deep-black)]/[0.03]"
                          />
                        ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label
                      htmlFor="appointment-custom-date"
                      className="font-sans text-[0.84rem] font-light text-[var(--brand-deep-black)]/75"
                    >
                      Or choose another date:
                    </label>
                    <input
                      id="appointment-custom-date"
                      type="date"
                      min={minDate || undefined}
                      value={selectedDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      className="min-h-[42px] rounded-[var(--radius-pill)] border-[0.5px] border-[var(--brand-pure-black)]/40 bg-transparent px-4 py-1.5 font-sans text-[0.85rem] text-[var(--brand-deep-black)] focus:border-[var(--brand-pure-black)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedTime(slot)}
                        className={cn(
                          "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[var(--radius-pill)] border-[0.5px] px-4 py-2 font-sans text-[0.84rem] transition-colors duration-200",
                          active
                            ? "border-[var(--brand-cherry-red)] bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)]"
                            : "border-[var(--brand-deep-black)]/35 text-[var(--brand-deep-black)] hover:border-[var(--brand-deep-black)]"
                        )}
                      >
                        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{slot}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Step 04: Patient Information */}
              <fieldset className="space-y-4 border-t-[0.5px] border-[var(--brand-pure-black)]/25 pt-10">
                <legend className="font-display text-[0.7rem] uppercase tracking-wider text-[var(--brand-deep-black)]/70">
                  04 — Your Contact Details
                </legend>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="appt-firstName" className="sr-only">
                      First Name
                    </label>
                    <input
                      id="appt-firstName"
                      type="text"
                      required
                      placeholder="First Name *"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      className={hairlineInputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="appt-lastName" className="sr-only">
                      Last Name
                    </label>
                    <input
                      id="appt-lastName"
                      type="text"
                      required
                      placeholder="Last Name *"
                      value={lastName}
                      onChange={(e) => {
                        setLastName(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      className={hairlineInputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="appt-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="appt-email"
                      type="email"
                      required
                      placeholder="Email *"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      className={hairlineInputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="appt-phone" className="sr-only">
                      Phone Number
                    </label>
                    <input
                      id="appt-phone"
                      type="tel"
                      placeholder="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={hairlineInputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="appt-notes" className="sr-only">
                    Consultation notes or questions
                  </label>
                  <textarea
                    id="appt-notes"
                    rows={3}
                    maxLength={500}
                    placeholder="Specific goals, skin concerns, or scheduling notes (optional)…"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className={cn(hairlineInputClass, "resize-y")}
                  />
                </div>
              </fieldset>

              {status === "error" && (
                <p role="alert" className="font-sans text-[0.86rem] text-[var(--brand-cherry-red)]">
                  {errorMessage}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t-[0.5px] border-[var(--brand-pure-black)]/25 pt-6">
                <p className="font-sans text-[0.8rem] font-light text-[var(--brand-deep-black)]/65">
                  No payment is taken online. Our reception team confirms your slot promptly.
                </p>
                <Button
                  type="submit"
                  variant="outline-dark"
                  disabled={status === "submitting"}
                  className="min-w-[240px]"
                >
                  {status === "submitting" ? "Submitting Request…" : "Confirm Appointment Request"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

