import { NextResponse } from "next/server";
import {
  handleContactSubmission,
  parseContactForm,
} from "@/lib/contact";

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid form payload." },
      { status: 400 },
    );
  }

  const parsed = parseContactForm(formData);
  if ("error" in parsed) {
    return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });
  }

  const result = await handleContactSubmission(parsed);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
