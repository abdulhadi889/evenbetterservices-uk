type Props = {
  label?: string;
  title?: string;
  tone?: "bronze" | "graphite";
  className?: string;
};

/** Atmospheric visual block — premium stand-in for photography. */
export function VisualPanel({
  label,
  title,
  tone = "bronze",
  className = "",
}: Props) {
  const warm = tone === "bronze";
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/[0.07] ${className}`}
      style={{
        background: warm
          ? "radial-gradient(ellipse 80% 70% at 70% 20%, rgba(166,124,82,0.28), transparent 55%), radial-gradient(ellipse 60% 50% at 15% 80%, rgba(196,181,160,0.1), transparent 50%), linear-gradient(145deg, #1f1b17, #15120f)"
          : "radial-gradient(ellipse 70% 60% at 80% 30%, rgba(196,181,160,0.08), transparent 50%), linear-gradient(160deg, #1c1915, #100e0c)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(243,236,228,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(243,236,228,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, black 30%, transparent)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-8 h-40 w-40 rounded-full blur-3xl"
        style={{ background: warm ? "rgba(201,168,122,0.25)" : "rgba(196,181,160,0.12)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-6 h-24 w-24 rounded-full border border-metal/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 left-10 h-16 w-16 rounded-full border border-green/25"
      />
      {(label || title) && (
        <div className="relative flex h-full min-h-[220px] flex-col justify-end p-6 sm:min-h-[280px] sm:p-8">
          {label ? (
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-metal">
              {label}
            </p>
          ) : null}
          {title ? (
            <p className="mt-2 font-[family-name:var(--font-display)] text-2xl text-ink-text sm:text-3xl">
              {title}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
