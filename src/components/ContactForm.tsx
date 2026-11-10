"use client";

import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { submitContact } from "@/app/actions/contact";
import { serviceInterestOptions } from "@/content/services";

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
      <div className="panel p-7 sm:p-10" role="status">
        <p className="eyebrow">Message received</p>
        <p className="display mt-3 text-4xl text-navy">Thank you.</p>
        <p className="mt-4 max-w-md text-muted">
          We have your note and will reply within one working day.
          {success.emailed ? " A copy has been emailed to the team." : null}
        </p>
        <p className="mt-6 text-xs font-semibold tracking-wide text-muted">Reference {success.id}</p>
      </div>
    );
  }

  return (
    <form action={onSubmit} className="panel space-y-4 p-6 sm:p-8" noValidate={false}>
      <div>
        <h2 className="display text-3xl text-navy">Send a message</h2>
        <p className="mt-2 text-sm text-muted">Tell us what you need. We reply within one working day.</p>
      </div>
      <label className="block text-sm font-semibold text-navy">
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
