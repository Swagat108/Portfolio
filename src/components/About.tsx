import { portfolio } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          id="about-heading"
          firstWord="ABOUT"
          secondWord="ME"
          subtitle={portfolio.aboutSubtitle}
        />

        <div className="reveal-content mt-12 grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="max-w-[65ch] space-y-5">
            {portfolio.about.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[16px] leading-[1.75] text-[var(--text)] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
              Education
            </h3>
            <ol className="mt-5 border-l border-[var(--border)] pl-6">
              {portfolio.education.map((item, index) => (
                <li
                  key={item.institution}
                  className={index < portfolio.education.length - 1 ? "relative pb-8" : "relative"}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                      index === 0
                        ? "border-[var(--accent)] bg-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--bg)]"
                    }`}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="font-heading text-[1.05rem] font-semibold leading-snug text-[var(--text)]">
                      {item.institution}
                    </h4>
                    <span className="font-heading text-xs font-semibold uppercase tracking-[0.06em] text-[var(--muted)]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[15px] text-[var(--muted)]">
                    {item.degree}
                  </p>
                  <p className="mt-1 font-heading text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-text)]">
                    {item.score}
                  </p>
                  {item.note && (
                    <p className="mt-1 text-[15px] font-medium text-[var(--muted)]">
                      {item.note}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
