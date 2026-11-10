import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/content/site";

export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  organisation?: string;
  service?: string;
  message: string;
};

export type ContactResult =
  | { ok: true; emailed: boolean; id: string }
  | { ok: false; error: string };

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function parseContactForm(formData: FormData): ContactPayload | { error: string } {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const organisation = String(formData.get("organisation") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const honeypot = String(formData.get("company_website") ?? "").trim();

  if (honeypot) {
    return { error: "Unable to submit right now." };
  }
  if (name.length < 2) {
    return { error: "Please enter your name." };
  }
  if (!isValidEmail(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (message.length < 10) {
    return { error: "Please add a short message (at least 10 characters)." };
  }

  return {
    name,
    email,
    phone: phone || undefined,
    organisation: organisation || undefined,
    service: service || undefined,
    message,
  };
}

async function persistSubmission(payload: ContactPayload, id: string) {
  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  const line = JSON.stringify({
    id,
    receivedAt: new Date().toISOString(),
    ...payload,
  });
  await appendFile(path.join(dir, "contact-submissions.jsonl"), `${line}\n`, "utf8");
}

async function sendEmail(payload: ContactPayload, id: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return false;
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from =
    process.env.CONTACT_FROM_EMAIL || "Even Better Services <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email,
      subject: `[EBS] Enquiry from ${payload.name}${payload.service ? ` — ${payload.service}` : ""}`,
      text: [
        `Submission ID: ${id}`,
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone || "—"}`,
        `Organisation: ${payload.organisation || "—"}`,
        `Service: ${payload.service || "—"}`,
        "",
        payload.message,
      ].join("\n"),
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error("[contact] Resend error", res.status, body);
    return false;
  }

  return true;
}

export async function handleContactSubmission(
  payload: ContactPayload,
): Promise<ContactResult> {
  const id = `ebs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

  try {
    await persistSubmission(payload, id);
  } catch (err) {
    console.error("[contact] persist failed", err);
    // Still continue — logging to console is the fallback store
    console.info("[contact] submission", id, payload);
  }

  let emailed = false;
  try {
    emailed = await sendEmail(payload, id);
  } catch (err) {
    console.error("[contact] email failed", err);
  }

  if (!emailed) {
    console.info("[contact] logged (no email provider or send failed)", id, {
      name: payload.name,
      email: payload.email,
      service: payload.service,
    });
  }

  return { ok: true, emailed, id };
}
