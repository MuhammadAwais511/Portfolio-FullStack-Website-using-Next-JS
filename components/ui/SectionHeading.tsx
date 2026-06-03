export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm uppercase tracking-[0.3em] text-sky-400">
        {subtitle}
      </p>
      <h2 className="text-3xl font-semibold text-(--text) sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
