export function SectionHeading({ eyebrow, title, description }) {
  return (
    <header className="max-w-3xl">
      {eyebrow ? (
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">{eyebrow}</p>
      ) : null}
      <h2 className="mt-4 font-heading text-4xl font-semibold text-white sm:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-lg leading-8 text-slate-300">{description}</p> : null}
    </header>
  );
}
