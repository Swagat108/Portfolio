import { portfolio } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="mx-auto w-full max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          id="achievements-heading"
          firstWord="CREDENTIALS &"
          secondWord="ACHIEVEMENTS"
          subtitle="Hackathon results and notable milestones."
        />

        <div className="reveal-content mt-12 border-l-2 border-[var(--accent)] pl-5 sm:pl-6">
          <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-text)]">
            {portfolio.hackathon.event} · {portfolio.hackathon.title}
          </p>
          <h3 className="mt-1.5 font-heading text-xl font-bold text-[var(--text)]">
            {portfolio.hackathon.project}
          </h3>
          <p className="mt-2 max-w-[68ch] text-[15px] leading-[1.68] text-[var(--muted)]">
            {portfolio.hackathon.description}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
