"use client";

import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { submitContact } from "@/app/actions/contact";
import { services } from "@/content/services";

const fieldClass =
  "mt-2 w-full border border-line bg-paper/90 px-4 py-3.5 outline-none transition focus:border-green focus:bg-white";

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
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden border border-green/25 bg-gradient-to-br from-green/15 via-white to-mist p-7 sm:p-10"
      >
        <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-green">
          Confirmed
        </p>
        <p className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-navy">
          Enquiry received
        </p>
        <p className="mt-4 max-w-md text-muted">
          Thanks — we typically reply within one working day.
          {success.emailed
            ? " Your message has been emailed to our team."
            : " Your message has been logged securely on our server."}
        </p>
        <p className="mt-6 font-[family-name:var(--font-mono)] text-xs text-muted">
          Reference: {success.id}
        </p>
      </motion.div>
    );
  }

  return (
    <form
      action={onSubmit}
      className="relative space-y-5 border border-line/80 bg-white/85 p-6 shadow-[0_24px_80px_-40px_rgba(11,31,58,0.35)] backdrop-blur sm:p-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green to-transparent"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy">
          Full name
          <input
            required
            name="name"
            autoComplete="name"
            className={fieldClass}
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
            className={fieldClass}
            placeholder="alex@company.co.uk"
          />
        </label>
      </div>
      <label className="block text-sm font-medium text-navy">
        Organisation
        <input
          name="organisation"
          autoComplete="organization"
          className={fieldClass}
          placeholder="Acme Ltd"
        />
      </label>
      <label className="block text-sm font-medium text-navy">
        Service interest
        <select name="service" className={fieldClass} defaultValue={defaultService}>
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
          className={`${fieldClass} resize-y`}
          placeholder="What outcome are you aiming for, and by when?"
        />
      </label>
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
        className="w-full rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-soft disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
