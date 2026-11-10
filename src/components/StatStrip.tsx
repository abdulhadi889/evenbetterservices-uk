import { Stagger } from "@/components/Stagger";

type Item = { label: string; value: string };

export function StatStrip({ items }: { items: Item[] }) {
  return (
    <section className="border-y border-white/[0.06] bg-ink-elevated">
      <Stagger className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label}>
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              {item.label}
            </p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-2xl text-ink-text">
              {item.value}
            </p>
          </div>
        ))}
      </Stagger>
    </section>
  );
}
