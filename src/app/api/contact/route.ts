import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Format de requête invalide." },
      { status: 400 }
    );
  }

  const firstName = cleanString(body.firstName, 100);
  const lastName = cleanString(body.lastName, 100);
  const email = cleanString(body.email, 200);
  const phone = cleanString(body.phone, 40);
  const message = cleanString(body.message, 3000);

  if (!email || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Veuillez renseigner une adresse e-mail valide." },
      { status: 400 }
    );
  }

  if (message.length < 5) {
    return NextResponse.json(
      {
        ok: false,
        error: "Veuillez saisir un message d’au moins 5 caractères.",
      },
      { status: 400 }
    );
  }

  // Never log raw PII or persist sensitive data unencrypted without a configured webhook
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, phone, message }),
      });
      if (!forwardRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Service de messagerie temporairement indisponible." },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        { ok: false, error: "Impossible de transmettre votre message actuellement." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    forwarded: Boolean(webhookUrl),
  });
}

