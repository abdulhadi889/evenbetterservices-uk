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
  tone = "light",
}: Props) {
  const dark = tone === "dark";
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p
          className={`text-sm font-semibold uppercase tracking-[0.18em] ${
            dark ? "text-green-bright" : "text-green"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-5xl ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-white/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
