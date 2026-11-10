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
          "radial-gradient(ellipse 80% 70% at 85% 10%, rgba(32,178,170,0.22), transparent 55%), linear-gradient(160deg, #f4fbfb, #ffffff)",
      }}
    >
      {(label || title) && (
        <div className="relative flex h-full min-h-[200px] flex-col justify-end p-6 sm:min-h-[240px] sm:p-7">
          {label ? (
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#20B2AA]">
              {label}
            </p>
          ) : null}
          {title ? (
            <p className="mt-2 text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl">
              {title}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
