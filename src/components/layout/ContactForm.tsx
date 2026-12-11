"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface FormFields {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

const initialFields: FormFields = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

export function ContactForm() {
  const [fields, setFields] = useState<FormFields>(initialFields);
  const [status, setStatus] = useState<"idle" | "submitting" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange =
    (key: keyof FormFields) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFields((prev) => ({ ...prev, [key]: event.target.value }));
      if (status === "error" || status === "success") setStatus("idle");
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fields.email.trim() || !fields.email.includes("@") || fields.message.trim().length < 5) {
      setStatus("error");
      setErrorMessage(
        "Veuillez renseigner un e-mail valide ainsi qu’un message (5 caractères minimum)."
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        setStatus("error");
        setErrorMessage(result.error || "Une erreur est survenue lors de l’envoi.");
        return;
      }

      setStatus("success");
      setFields(initialFields);
    } catch {
      setStatus("error");
      setErrorMessage("Impossible d’envoyer votre message pour le moment.");
    }
  };

  const inputClass =
    "w-full bg-transparent px-4 py-4 font-sans text-[0.9rem] text-[var(--brand-pure-white)] placeholder:text-[var(--brand-cream-white)]/80 focus:outline-none focus:bg-white/5";

  if (status === "success") {
    return (
      <div className="border-t-[0.5px] border-[var(--brand-cream-white)]/80 p-6 md:p-10">
        <p className="font-display text-[1.1rem] font-light leading-[1.5] text-[var(--brand-pure-white)]">
          Merci, votre message a bien été envoyé. Nous vous recontacterons dès que
          possible. Belle journée.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 cursor-pointer font-display text-[0.75rem] uppercase underline underline-offset-4 text-[var(--brand-cream-white)]"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border-t-[0.5px] border-[var(--brand-cream-white)]/80"
    >
      <div className="grid grid-cols-1 border-b-[0.5px] border-[var(--brand-cream-white)]/80 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-firstName" className="sr-only">
            Prénom
          </label>
          <input
            id="contact-firstName"
            name="firstName"
            type="text"
            placeholder="Prénom"
            value={fields.firstName}
            onChange={handleChange("firstName")}
            className={inputClass}
          />
        </div>
        <div className="border-t-[0.5px] border-[var(--brand-cream-white)]/80 sm:border-t-0 sm:border-l-[0.5px]">
          <label htmlFor="contact-lastName" className="sr-only">
            Nom
          </label>
          <input
            id="contact-lastName"
            name="lastName"
            type="text"
            placeholder="Nom"
            value={fields.lastName}
            onChange={handleChange("lastName")}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 border-b-[0.5px] border-[var(--brand-cream-white)]/80 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="sr-only">
            E-Mail
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="E-Mail"
            value={fields.email}
            onChange={handleChange("email")}
            className={inputClass}
          />
        </div>
        <div className="border-t-[0.5px] border-[var(--brand-cream-white)]/80 sm:border-t-0 sm:border-l-[0.5px]">
          <label htmlFor="contact-phone" className="sr-only">
            N° de téléphone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            placeholder="N° de téléphone"
            value={fields.phone}
            onChange={handleChange("phone")}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col justify-between p-4">
        <label htmlFor="contact-message" className="sr-only">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Message"
          value={fields.message}
          onChange={handleChange("message")}
          className="w-full resize-y bg-transparent font-sans text-[0.9rem] text-[var(--brand-pure-white)] placeholder:text-[var(--brand-cream-white)]/80 focus:outline-none"
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          {status === "error" ? (
            <p role="alert" className="font-sans text-[0.8rem] text-[var(--brand-sand-stone)]">
              {errorMessage}
            </p>
          ) : (
            <span />
          )}

          <Button
            type="submit"
            variant="solid-white"
            disabled={status === "submitting"}
            className="min-w-[190px]"
          >
            {status === "submitting" ? "Envoi…" : "Envoyer"}
          </Button>
        </div>
      </div>
    </form>
  );
}

