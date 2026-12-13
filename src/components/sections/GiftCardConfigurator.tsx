"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";
import { WaveMonogram } from "@/components/ui/BrandWordmark";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";

const PRESET_AMOUNTS = [100, 300, 500, 1000] as const;

export function GiftCardConfigurator() {
  const [selectedPreset, setSelectedPreset] = useState<number | "custom">(100);
  const [customAmount, setCustomAmount] = useState("150");
  const [recipientFirst, setRecipientFirst] = useState("");
  const [recipientLast, setRecipientLast] = useState("");
  const [senderFirst, setSenderFirst] = useState("");
  const [senderLast, setSenderLast] = useState("");
  const [note, setNote] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const displayAmount =
    selectedPreset === "custom" ? Number(customAmount) || 0 : selectedPreset;
  const senderDisplay = [senderFirst.trim(), senderLast.trim()].filter(Boolean).join(" ");
  const recipientDisplay = [recipientFirst.trim(), recipientLast.trim()]
    .filter(Boolean)
    .join(" ");

  const pillInputClass =
    "w-full rounded-[var(--radius-pill)] border-[0.5px] border-[var(--brand-cream-white)]/80 bg-transparent px-5 py-3 font-sans text-[0.9rem] text-[var(--brand-pure-white)] placeholder:text-[var(--brand-cream-white)]/60 focus:border-[var(--brand-pure-white)] focus:bg-white/5 focus:outline-none";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (displayAmount < 20) {
      setStatus("error");
      setErrorMessage("Please select an amount of at least €20.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address to receive your gift card.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const summaryMessage = [
        `${siteConfig.brandName} Gift Card Request`,
        `Amount: €${displayAmount}`,
        `For: ${recipientDisplay || "Unspecified"}`,
        `From: ${senderDisplay || "Unspecified"}`,
        note.trim() ? `Message: ${note.trim()}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: senderFirst,
          lastName: senderLast,
          email,
          message: summaryMessage,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.error || "An error occurred while submitting your request.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Unable to submit your request right now.");
    }
  };

  return (
    <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-12 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-12 lg:gap-16">
      {/* Left Interactive Form */}
      <div className="lg:col-span-6">
        <Heading as="h1" variant="display" className="text-[var(--brand-pure-white)]">
          The Gift Card
          <span className="mt-1 block font-serif font-medium">{siteConfig.brandWordmarkText}</span>
        </Heading>

        <p className="mt-5 max-w-[500px] font-sans text-[0.95rem] font-light leading-[1.6] text-[var(--brand-cream-white)]/90">
          Offer a moment of tailored care. Choose a value and personalize your card: our team will
          prepare your personalized voucher and contact you for clinic pickup or email delivery.
        </p>

        {status === "success" ? (
          <div className="mt-10 border-[0.5px] border-[var(--brand-cream-white)]/80 p-8">
            <p className="font-display text-[1.1rem] font-normal leading-[1.5] text-[var(--brand-pure-white)]">
              Your €{displayAmount} gift card request has been recorded for{" "}
              {recipientDisplay || "your recipient"}. Our reception team will email you shortly to
              finalize delivery.
            </p>
            <Button
              variant="outline-light"
              onClick={() => setStatus("idle")}
              className="mt-6"
            >
              Create another card
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-7">
            {/* Amount */}
            <div>
              <p className="mb-3 font-sans text-[0.9rem] font-medium text-[var(--brand-pure-white)]">
                Amount
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {PRESET_AMOUNTS.map((amt) => {
                  const active = selectedPreset === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setSelectedPreset(amt)}
                      className={cn(
                        "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border-[0.5px] px-5 font-display text-[0.8rem] transition-colors duration-200",
                        active
                          ? "border-[var(--brand-cream-white)] bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]"
                          : "border-[var(--brand-cream-white)]/80 text-[var(--brand-cream-white)] hover:bg-white/10"
                      )}
                    >
                      €{amt}
                    </button>
                  );
                })}

                <div
                  className={cn(
                    "inline-flex min-h-[44px] items-center rounded-[var(--radius-pill)] border-[0.5px] px-4 transition-colors",
                    selectedPreset === "custom"
                      ? "border-[var(--brand-cream-white)] bg-white/10"
                      : "border-[var(--brand-cream-white)]/80"
                  )}
                >
                  <label htmlFor="gift-custom-amount" className="sr-only">
                    Custom amount in euros
                  </label>
                  <input
                    id="gift-custom-amount"
                    type="number"
                    min={20}
                    max={5000}
                    value={customAmount}
                    onFocus={() => setSelectedPreset("custom")}
                    onChange={(e) => {
                      setSelectedPreset("custom");
                      setCustomAmount(e.target.value);
                    }}
                    placeholder="Other"
                    className="w-16 bg-transparent text-right font-display text-[0.8rem] text-[var(--brand-pure-white)] placeholder:text-[var(--brand-cream-white)]/60 focus:outline-none"
                  />
                  <span className="ml-1 font-display text-[0.8rem] text-[var(--brand-cream-white)]">
                    €
                  </span>
                </div>
              </div>
            </div>

            {/* Recipient */}
            <div>
              <p className="mb-3 font-sans text-[0.9rem] font-medium text-[var(--brand-pure-white)]">
                For (Recipient)
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="gift-recipient-first" className="sr-only">
                    Recipient first name
                  </label>
                  <input
                    id="gift-recipient-first"
                    type="text"
                    placeholder="First Name"
                    value={recipientFirst}
                    onChange={(e) => setRecipientFirst(e.target.value)}
                    className={pillInputClass}
                  />
                </div>
                <div>
                  <label htmlFor="gift-recipient-last" className="sr-only">
                    Recipient last name
                  </label>
                  <input
                    id="gift-recipient-last"
                    type="text"
                    placeholder="Last Name"
                    value={recipientLast}
                    onChange={(e) => setRecipientLast(e.target.value)}
                    className={pillInputClass}
                  />
                </div>
              </div>
            </div>

            {/* Sender */}
            <div>
              <p className="mb-3 font-sans text-[0.9rem] font-medium text-[var(--brand-pure-white)]">
                From
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="gift-sender-first" className="sr-only">
                    Your first name
                  </label>
                  <input
                    id="gift-sender-first"
                    type="text"
                    placeholder="First Name"
                    value={senderFirst}
                    onChange={(e) => setSenderFirst(e.target.value)}
                    className={pillInputClass}
                  />
                </div>
                <div>
                  <label htmlFor="gift-sender-last" className="sr-only">
                    Your last name
                  </label>
                  <input
                    id="gift-sender-last"
                    type="text"
                    placeholder="Last Name"
                    value={senderLast}
                    onChange={(e) => setSenderLast(e.target.value)}
                    className={pillInputClass}
                  />
                </div>
              </div>
            </div>

            {/* Personal Note */}
            <div>
              <label
                htmlFor="gift-note"
                className="mb-3 block font-sans text-[0.9rem] font-medium text-[var(--brand-pure-white)]"
              >
                Add a personal note (optional, printed on the reverse)
              </label>
              <textarea
                id="gift-note"
                rows={4}
                maxLength={240}
                placeholder="Wishing you a relaxing moment of care..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full rounded-[20px] border-[0.5px] border-[var(--brand-cream-white)]/80 bg-transparent px-5 py-3.5 font-sans text-[0.9rem] text-[var(--brand-pure-white)] placeholder:text-[var(--brand-cream-white)]/60 focus:border-[var(--brand-pure-white)] focus:bg-white/5 focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="gift-email"
                className="mb-3 block font-sans text-[0.9rem] font-medium text-[var(--brand-pure-white)]"
              >
                Your email (to receive your gift card)
              </label>
              <input
                id="gift-email"
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                className={pillInputClass}
              />
            </div>

            {status === "error" && (
              <p role="alert" className="font-sans text-[0.85rem] text-[var(--brand-sand-stone)]">
                {errorMessage}
              </p>
            )}

            <Button
              type="submit"
              variant="solid-white"
              disabled={status === "submitting"}
              className="w-full sm:w-auto sm:min-w-[220px]"
            >
              {status === "submitting" ? "Sending…" : "Request This Gift Card"}
            </Button>
          </form>
        )}
      </div>

      {/* Right Live Cream Preview Card */}
      <div className="lg:col-span-6 lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
        <div
          aria-label="Live gift card preview"
          className="mx-auto flex min-h-[540px] w-full max-w-[520px] flex-col justify-between bg-[var(--brand-cream-white)] p-8 text-[var(--brand-cherry-red)] sm:p-12"
        >
          <p className="text-center font-display text-[1rem] font-medium uppercase tracking-wide">
            Gift Card
          </p>

          <div className="my-10 space-y-8 font-display text-[0.72rem] uppercase">
            <div>
              <span className="block font-medium">From:</span>
              <div className="mt-2 flex items-center gap-3 border-b-[0.5px] border-[var(--brand-cherry-red)] pb-1.5">
                <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.25} aria-hidden="true" />
                <span className="min-h-[1.25rem] font-sans text-[0.9rem] normal-case text-[var(--brand-deep-black)]">
                  {senderDisplay}
                </span>
              </div>
            </div>

            <div>
              <span className="block font-medium">To:</span>
              <div className="mt-2 flex items-center gap-3 border-b-[0.5px] border-[var(--brand-cherry-red)] pb-1.5">
                <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.25} aria-hidden="true" />
                <span className="min-h-[1.25rem] font-sans text-[0.9rem] normal-case text-[var(--brand-deep-black)]">
                  {recipientDisplay}
                </span>
              </div>
            </div>

            <div>
              <span className="block font-medium">Message</span>
              <div className="mt-2 flex items-start gap-3 border-b-[0.5px] border-[var(--brand-cherry-red)] pb-2">
                <ArrowRight
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <p className="min-h-[4.5rem] font-sans text-[0.88rem] normal-case leading-[1.6] text-[var(--brand-deep-black)]">
                  {note.trim() || "—"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 text-center">
            <p className="font-display text-[0.68rem] uppercase leading-[1.6]">
              This gift card valued at:{" "}
              <span className="font-medium underline underline-offset-4">
                €{displayAmount}
              </span>
              <br />
              is valid for 1 year at your {siteConfig.brandWordmarkText} clinic.
            </p>
            <WaveMonogram className="text-[var(--brand-cherry-red)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

