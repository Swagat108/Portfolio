interface SectionHeadingProps {
  id: string;
  firstWord: string;
  secondWord: string;
  subtitle: string;
}

export function SectionHeading({
  id,
  firstWord,
  secondWord,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="reveal-heading max-w-2xl">
      <h2
        id={id}
        className="font-heading text-[2rem] font-bold uppercase leading-[1.05] tracking-[-0.025em] text-[var(--text)] sm:text-[2.6rem] md:text-[3rem]"
      >
        {firstWord}{" "}
        <span className="text-[var(--accent)]">{secondWord}</span>
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
        <span className="heading-subtitle">{subtitle}</span>
      </p>
    </div>
  );
}
