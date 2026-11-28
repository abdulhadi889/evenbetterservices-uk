"use client";

import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { submitContact } from "@/app/actions/contact";
import { serviceInterestOptions } from "@/content/services";

const fieldClass =
  "mt-2 w-full rounded-md border border-white/15 bg-[#12191f] px-4 py-3 text-[#f4f1ea] outline-none transition placeholder:text-white/40 focus:border-[#8fd9d2]";

export function ContactForm() {
  const searchParams = useSearchParams();
  const defaultService = searchParams.get("service") ?? "";
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ id: string; emailed: boolean } | null>(null);

  function onSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await submitContact(formData);
      if (!result.ok) {
        setSuccess(null);
        setError(result.error);
        return;
      }
      setSuccess({ id: result.id, emailed: result.emailed });
    });
  }

  if (success) {
    return (
      <div className="premium-card relative overflow-hidden p-7 sm:p-10">
        <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-metal">
          Confirmed
        </p>
        <p className="mt-3 font-[family-name:var(--font-display)] text-3xl text-ink-text">
          Message sent
        </p>
        <p className="mt-4 max-w-md font-light text-muted">
          Thank you — we have received your message and will get back to you soon.
          {success.emailed ? " Your enquiry has been emailed to our team." : null}
        </p>
        <p className="mt-6 font-[family-name:var(--font-mono)] text-xs text-muted">
          Reference: {success.id}
        </p>
      </div>
    );
  }

  return (
    <form
      action={onSubmit}
      className="premium-card relative space-y-5 p-6 sm:p-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green to-transparent"
      />
      <label className="block text-sm font-medium text-ink-text">
        Name
        <input required name="name" autoComplete="name" className="field" placeholder="Your name" />
      </label>
      <label className="block text-sm font-semibold text-navy">
        Email
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className="field"
          placeholder="you@example.com"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-navy">
          Phone <span className="font-medium text-muted">(optional)</span>
          <input type="tel" name="phone" autoComplete="tel" className="field" placeholder="07…" />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Organisation <span className="font-medium text-muted">(optional)</span>
          <input name="organisation" autoComplete="organization" className="field" placeholder="Household or company" />
        </label>
      </div>
      <label className="block text-sm font-semibold text-navy">
        Service interest
        <select name="service" className="field" defaultValue={defaultService}>
          <option value="">Select an option</option>
          {serviceInterestOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-semibold text-navy">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className="field resize-y"
          placeholder="What would you like help with?"
        />
      </label>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {error ? (
        <p className="text-sm font-semibold text-[#9f1239]" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="btn inline-flex btn-brand w-full">
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
