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
      <div className="card relative overflow-hidden p-7 sm:p-10">
        <p className="eyebrow">
          Confirmed
        </p>
        <p className="display mt-4 text-3xl">
          Message sent
        </p>
        <p className="mt-4 max-w-md text-soft">
          Thank you — we have received your message and will get back to you soon.
          {success.emailed ? " Your enquiry has been emailed to our team." : null}
        </p>
        <p className="mt-6 text-xs text-muted">
          Reference: {success.id}
        </p>
      </div>
    );
  }

  return (
    <form
      action={onSubmit}
      className="card relative space-y-5 p-6 sm:p-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-teal to-transparent"
      />
      <label className="block text-sm font-semibold text-white">
        Name
        <input required name="name" autoComplete="name" className="field" placeholder="Your name" />
      </label>
      <label className="block text-sm font-semibold text-white">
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
        <label className="block text-sm font-semibold text-white">
          Phone <span className="font-normal text-muted">(optional)</span>
          <input type="tel" name="phone" autoComplete="tel" className="field" placeholder="07…" />
        </label>
        <label className="block text-sm font-semibold text-white">
          Organisation <span className="font-normal text-muted">(optional)</span>
          <input name="organisation" autoComplete="organization" className="field" placeholder="Household or company" />
        </label>
      </div>
      <label className="block text-sm font-semibold text-white">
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
      <label className="block text-sm font-semibold text-white">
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
        <p className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-sm font-semibold text-[#fecdd3]" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="btn btn-primary btn-lg w-full">
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
