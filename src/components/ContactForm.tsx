"use client";

import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { submitContact } from "@/app/actions/contact";
import { ActionButton } from "@/components/Button";
import { serviceInterestOptions } from "@/content/services";

const fieldClass =
  "mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-[var(--text)] outline-none transition placeholder:text-muted/70 focus:border-teal focus:ring-2 focus:ring-teal/20";

export function ContactForm() {
  const searchParams = useSearchParams();
  const defaultService = searchParams.get("service") ?? "";
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ id: string } | null>(null);

  function onSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await submitContact(formData);
      if (!result.ok) {
        setSuccess(null);
        setError(result.error);
        return;
      }
      setSuccess({ id: result.id });
    });
  }

  if (success) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-teal/30 bg-teal/5 p-7 sm:p-9"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">
          Message sent
        </p>
        <h3 className="mt-3 text-2xl font-bold text-navy">Thank you</h3>
        <p className="mt-3 text-[var(--text)]">
          Your message has been received. We will get back to you as soon as possible.
        </p>
        <p className="mt-5 text-xs text-muted">Reference: {success.id}</p>
      </div>
    );
  }

  return (
    <form action={onSubmit} className="relative space-y-5 rounded-2xl border border-line bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:p-8">
      {/* Honeypot anti-spam field */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          Company website
          <input tabIndex={-1} autoComplete="off" name="company_website" />
        </label>
      </div>

      <label className="relative block text-sm font-medium text-navy">
        Name
        <input required name="name" autoComplete="name" className={fieldClass} placeholder="Your name" />
      </label>

      <label className="block text-sm font-medium text-navy">
        Email
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className={fieldClass}
          placeholder="you@example.com"
        />
      </label>

      <label className="block text-sm font-medium text-navy">
        Phone Number
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          className={fieldClass}
          placeholder="07719 418000"
        />
      </label>

      <label className="block text-sm font-medium text-navy">
        Service Interest
        <select name="service" defaultValue={defaultService} className={fieldClass}>
          <option value="">Select an option</option>
          {serviceInterestOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-medium text-navy">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className={fieldClass}
          placeholder="How can we help?"
        />
      </label>

      {error ? (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : null}

      <ActionButton disabled={pending} className="w-full sm:w-auto">
        {pending ? "Sending…" : "Send Message"}
      </ActionButton>
    </form>
  );
}
