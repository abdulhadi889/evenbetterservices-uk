"use client";

import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { submitContact } from "@/app/actions/contact";
import { services } from "@/content/services";

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-ink-elevated px-4 py-3.5 text-white outline-none transition placeholder:text-white/35 focus:border-green focus:bg-panel";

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
        className="relative overflow-hidden rounded-2xl border border-green/30 bg-panel p-7 sm:p-10"
      >
        <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-green-bright">
          Confirmed
        </p>
        <p className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-white">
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
      className="relative space-y-5 rounded-2xl border border-white/10 bg-panel p-6 sm:p-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green-bright to-transparent"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-white/90">
          Full name
          <input
            required
            name="name"
            autoComplete="name"
            className={fieldClass}
            placeholder="Alex Morgan"
          />
        </label>
        <label className="block text-sm font-medium text-white/90">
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
      <label className="block text-sm font-medium text-white/90">
        Organisation
        <input
          name="organisation"
          autoComplete="organization"
          className={fieldClass}
          placeholder="Acme Ltd"
        />
      </label>
      <label className="block text-sm font-medium text-white/90">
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
      <label className="block text-sm font-medium text-white/90">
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
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-green px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-green-bright disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
