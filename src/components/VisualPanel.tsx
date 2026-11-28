type Props = {
  label?: string;
  title?: string;
  tone?: "cyan" | "graphite";
  className?: string;
};

export function VisualPanel({ label, title, className = "" }: Props) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line ${className}`}
      style={{
        background:
          "radial-gradient(ellipse 80% 70% at 85% 10%, rgba(62,224,212,0.28), transparent 55%), radial-gradient(ellipse 60% 50% at 0% 100%, rgba(139,155,255,0.22), transparent 50%), linear-gradient(160deg, #141b2c, #0c121c)",
      }}
    >
      {(label || title) && (
        <div className="relative flex h-full min-h-[200px] flex-col justify-end p-6 sm:min-h-[240px] sm:p-7">
          {label ? (
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7af6ec]">
              {label}
            </p>
          ) : null}
          {title ? (
            <p className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
