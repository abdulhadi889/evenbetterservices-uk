"use server";

import {
  handleContactSubmission,
  parseContactForm,
  type ContactResult,
} from "@/lib/contact";

export async function submitContact(formData: FormData): Promise<ContactResult> {
  const parsed = parseContactForm(formData);
  if ("error" in parsed) {
    return { ok: false, error: parsed.error };
  }
  return handleContactSubmission(parsed);
}
