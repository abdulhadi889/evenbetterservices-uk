import type { ReactNode } from "react";

type Section = { title: string; body: ReactNode };

/** Numbered sections used by the Privacy and Terms pages. */
export function LegalSections({ sections, updated }: { sections: Section[]; updated: string }) {
  return (
    <section className="section pt-12">
      <div className="shell max-w-3xl space-y-4">
        {sections.map((section, index) => (
          <article key={section.title} className="card p-6 sm:p-8">
            <p className="text-xs font-extrabold tracking-[0.16em] text-teal">{String(index + 1).padStart(2, "0")}</p>
            <h2 className="mt-2 text-2xl font-extrabold text-white">{section.title}</h2>
            <p className="mt-3 leading-relaxed text-soft">{section.body}</p>
          </article>
        ))}
        <p className="pt-2 text-sm text-muted">Last updated: {updated}</p>
      </div>
    </section>
  );
}
