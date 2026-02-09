type PageIntroProps = {
  eyebrow?: string;
  title: string;
  text: string;
};

export function PageIntro({ eyebrow, title, text }: PageIntroProps) {
  return (
    <section className="mx-auto w-full max-w-5xl px-5 pt-10 md:px-8 md:pt-16">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      ) : null}
      <h1 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">{title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/75">{text}</p>
    </section>
  );
}
