type Props = {
  label?: string;
  title?: string;
  tone?: "cyan" | "graphite";
  className?: string;
};

export function VisualPanel({
  label,
  title,
  tone = "cyan",
  className = "",
}: Props) {
  const cyan = tone === "cyan";
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/[0.07] ${className}`}
      style={{
        background: cyan
          ? "radial-gradient(ellipse 80% 70% at 75% 15%, rgba(46,196,182,0.28), transparent 55%), radial-gradient(ellipse 50% 45% at 10% 85%, rgba(59,130,246,0.16), transparent 50%), linear-gradient(145deg, #0c1522, #03070c)"
          : "radial-gradient(ellipse 70% 60% at 80% 30%, rgba(139,163,184,0.1), transparent 50%), linear-gradient(160deg, #0a1420, #03070c)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(234,242,248,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(234,242,248,0.14) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "linear-gradient(to bottom, black 35%, transparent)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 top-6 h-44 w-44 rounded-full blur-3xl"
        style={{ background: cyan ? "rgba(46,196,182,0.28)" : "rgba(139,163,184,0.14)" }}
      />
      {(label || title) && (
        <div className="relative flex h-full min-h-[200px] flex-col justify-end p-6 sm:min-h-[240px] sm:p-7">
          {label ? (
            <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-green-bright">
              {label}
            </p>
          ) : null}
          {title ? (
            <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-ink-text sm:text-3xl">
              {title}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
