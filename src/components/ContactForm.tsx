"use client";

import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { submitContact } from "@/app/actions/contact";
import { services } from "@/content/services";

export function ContactForm() {
  const searchParams = useSearchParams();
  const defaultService = searchParams.get("service") ?? "";
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ id: string; emailed: boolean } | null>(
    null,
  );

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
      <div className="border border-green/30 bg-green/10 p-6 sm:p-8">
        <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-navy">
          Enquiry received
        </p>
        <p className="mt-3 text-muted">
          Thanks — we typically reply within one working day.
          {success.emailed
            ? " Your message has been emailed to our team."
            : " Your message has been logged securely on our server."}
        </p>
        <p className="mt-4 text-xs text-muted">Reference: {success.id}</p>
      </div>
    );
  }

  return (
    <form action={onSubmit} className="space-y-4 border border-line bg-white/80 p-6 backdrop-blur sm:p-8">
      <label className="block text-sm font-medium text-navy">
        Full name
        <input
          required
          name="name"
          autoComplete="name"
          className="mt-2 w-full border border-line bg-paper px-4 py-3 outline-none transition focus:border-green"
          placeholder="Alex Morgan"
        />
      </label>
      <label className="block text-sm font-medium text-navy">
        Work email
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className="mt-2 w-full border border-line bg-paper px-4 py-3 outline-none transition focus:border-green"
          placeholder="alex@company.co.uk"
        />
      </label>
      <label className="block text-sm font-medium text-navy">
        Organisation
        <input
          name="organisation"
          autoComplete="organization"
          className="mt-2 w-full border border-line bg-paper px-4 py-3 outline-none transition focus:border-green"
          placeholder="Acme Ltd"
        />
      </label>
      <label className="block text-sm font-medium text-navy">
        Service interest
        <select
          name="service"
          className="mt-2 w-full border border-line bg-paper px-4 py-3 outline-none transition focus:border-green"
          defaultValue={defaultService}
        >
          <option value="">General enquiry</option>
          {services.map((service) => (
            <option key={service.slug} value={service.name}>
              {service.name}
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
          className="mt-2 w-full resize-y border border-line bg-paper px-4 py-3 outline-none transition focus:border-green"
          placeholder="What outcome are you aiming for, and by when?"
        />
      </label>
      {/* Honeypot */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-soft disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
