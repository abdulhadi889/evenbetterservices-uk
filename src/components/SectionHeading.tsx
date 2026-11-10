type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
}: Props) {
  const dark = tone === "dark";
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p
          className={`font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.24em] ${
            dark ? "text-green-bright" : "text-green"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl ${
          dark ? "text-ink-text" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm font-light leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
