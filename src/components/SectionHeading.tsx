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
          className={`font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] ${
            dark ? "text-green-bright" : "text-green"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-2 text-sm text-muted sm:text-base">{description}</p>
      ) : null}
    </div>
  );
}
