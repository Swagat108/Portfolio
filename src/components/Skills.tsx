import { portfolio } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SkillPill } from "./SkillPill";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto w-full max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          id="skills-heading"
          firstWord="TECHNICAL"
          secondWord="SKILLS"
          subtitle="Languages, frameworks, databases, and fundamentals I work with."
        />

        <div className="reveal-content mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group) => (
            <div
              key={group.category}
              className="border-t border-[var(--border)] pt-5"
            >
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill, index) => (
                  <SkillPill
                    key={skill.name}
                    skill={skill}
                    staggerDelayMs={Math.min(index * 40, 360)}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
