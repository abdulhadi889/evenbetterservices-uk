"use client";

import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { submitContact } from "@/app/actions/contact";
import { serviceInterestOptions } from "@/content/services";

const fieldClass =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[#333333] outline-none transition placeholder:text-[#333333]/50 focus:border-[#20B2AA]";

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
        className="relative overflow-hidden rounded-2xl border border-[#20B2AA]/40 bg-white p-7 shadow-[0_10px_28px_rgba(0,0,0,0.08)] sm:p-10"
      >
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
      </motion.div>
    );
  }

  return (
    <form
      action={onSubmit}
      className="relative space-y-5 rounded-2xl border border-line bg-white p-6 shadow-[0_10px_28px_rgba(0,0,0,0.08)] sm:p-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green to-transparent"
      />
      <label className="block text-sm font-medium text-ink-text">
        Name
        <input
          required
          name="name"
          autoComplete="name"
          className={fieldClass}
          placeholder="Your name"
        />
      </label>
      <label className="block text-sm font-medium text-ink-text">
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
      <label className="block text-sm font-medium text-ink-text">
        Phone Number
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          className={fieldClass}
          placeholder="07719 418000"
        />
      </label>
      <label className="block text-sm font-medium text-ink-text">
        Service Interest
        <select name="service" className={fieldClass} defaultValue={defaultService}>
          <option value="">Select an option</option>
          {serviceInterestOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-ink-text">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className={`${fieldClass} resize-y`}
          placeholder="How can we help?"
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
        className="btn-brand w-full rounded-lg px-6 py-3.5 text-sm font-semibold disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
