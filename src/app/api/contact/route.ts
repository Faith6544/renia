import { NextResponse } from "next/server";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Both addresses receive every enquiry. The mailbox list can be overridden in
// the hosting environment without touching the code.
const DEFAULT_RECIPIENTS = [
  "contact@reniaservices.fr",
  "sabiratakinboh@gmail.com",
];

function getRecipients() {
  const configured = (process.env.CONTACT_RECIPIENTS || "")
    .split(",")
    .map((address) => address.trim())
    .filter((address) => EMAIL_PATTERN.test(address));

  return configured.length > 0 ? configured : DEFAULT_RECIPIENTS;
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 200).toLowerCase();
  const phone = clean(payload.phone, 60);
  const subject = clean(payload.subject, 160);
  const message = clean(payload.message, 5000);

  if (!name || !EMAIL_PATTERN.test(email) || !message) {
    return NextResponse.json(
      { error: "Name, a valid email and a message are required." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 503 },
    );
  }

  const from = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
  const recipients = getRecipients();
  const emailSubject = `${subject || "New website enquiry"} — ${name}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    `Enquiry: ${subject || "General enquiry"}`,
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: recipients,
        reply_to: email,
        subject: emailSubject,
        text,
      }),
    });

    if (!response.ok) {
      console.error("Resend email request failed:", await response.text());
      return NextResponse.json(
        { error: "Email could not be sent." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Resend email request failed:", error);
    return NextResponse.json(
      { error: "Email could not be sent." },
      { status: 502 },
    );
  }
}
