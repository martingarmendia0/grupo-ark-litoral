export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-[1440px] px-6 py-14 md:px-10 md:py-20">
        <p className="font-mono text-[11px] tracking-[0.08em] text-ink-soft uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-normal text-balance">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-ink-soft">{intro}</p>
        )}
      </div>
    </section>
  );
}
