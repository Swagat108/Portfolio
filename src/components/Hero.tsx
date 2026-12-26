import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDownRight, FileText } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { RoleRotator } from "./RoleRotator";

const heroDelay = (ms: number): CSSProperties =>
  ({ "--hero-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="mx-auto w-full max-w-[1200px] px-5 pb-20 pt-[120px] sm:px-8 sm:pb-24 lg:pb-28"
    >
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
        <div className="order-2 lg:order-1">
          <div className="hero-item" style={heroDelay(0)}>
            <RoleRotator roles={portfolio.roles} />
          </div>

          <h1
            className="hero-item mt-3 font-heading text-[2.6rem] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--text)] sm:text-[3.5rem] lg:text-[4.25rem]"
            style={heroDelay(80)}
          >
            {portfolio.name}
          </h1>

          <p
            className="hero-item mt-6 max-w-[560px] text-[16px] leading-[1.68] text-[var(--muted)] sm:text-[17px]"
            style={heroDelay(160)}
          >
            {portfolio.intro}
          </p>

          <div
            className="hero-item mt-8 flex flex-wrap items-center gap-3.5"
            style={heroDelay(240)}
          >
            <a
              href="#projects"
              className="btn-interactive inline-flex items-center gap-2 rounded-full border border-[var(--text)] bg-[var(--text)] px-6 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--bg)] hover:opacity-90"
            >
              <span>View projects</span>
              <ArrowDownRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={portfolio.resumePath}
              download="Swagat_Chougule_Resume.pdf"
              className="btn-interactive inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-transparent px-6 py-3 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text)] hover:border-[var(--text)]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>

          <div
            className="hero-item mt-8 max-w-[560px] border-t border-[var(--border)] pt-5"
            style={heroDelay(320)}
          >
            <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
              Currently
            </p>
            <div className="mt-3 flex items-start gap-[14px]">
              <Image
                src={portfolio.currentExperience.logoPath}
                alt=""
                width={48}
                height={48}
                aria-hidden="true"
                className="h-12 w-12 shrink-0 rounded-[10px] border border-transparent bg-black object-cover dark:border-[var(--border)]"
              />
              <div className="min-w-0">
                <p className="text-[16px] font-semibold leading-snug text-[var(--text)] sm:text-[17px]">
                  {portfolio.currentExperience.role}
                </p>
                <p className="mt-0.5 text-[15px] font-medium leading-snug text-[#0A66C2] sm:text-[16px] dark:text-[#70B5F9]">
                  {portfolio.currentExperience.company}
                </p>
                <p className="mt-2 text-[15px] leading-[1.55] text-[var(--muted)]">
                  {portfolio.currentExperience.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-photo order-1 lg:order-2 lg:justify-self-end">
          <div className="hero-photo-stage relative mx-auto w-[294px] max-w-full pb-[14px] pr-[14px] sm:w-[354px] lg:mx-0 lg:w-[394px]">
            <div
              aria-hidden="true"
              className="hero-photo-outline absolute bottom-0 left-[14px] right-0 top-[14px] rounded-[20px] border border-[var(--accent)]"
            />
            <div className="hero-photo-frame relative aspect-[4/5] w-full overflow-hidden rounded-[20px] border border-[var(--border)] bg-white">
              <Image
                src={portfolio.photoPath}
                alt="Swagat Chougule"
                fill
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 380px"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
