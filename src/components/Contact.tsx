"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = portfolio.contact.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          id="contact-heading"
          firstWord="GET IN"
          secondWord="TOUCH"
          subtitle="Reach out by email or connect on LinkedIn and GitHub."
        />

        <div className="reveal-content mt-12 grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
          <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8">
            <div className="min-w-0">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                Email
              </p>
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="mt-2 inline-flex max-w-full items-center gap-2.5 break-all font-heading text-lg font-bold text-[var(--text)] transition-colors hover:text-[var(--accent-text)] sm:text-xl"
              >
                <Mail className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{portfolio.contact.email}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-interactive mt-5 inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[var(--text)] bg-[var(--text)] px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--bg)] hover:opacity-90"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border)] pt-7">
              <a
                href={portfolio.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text)] hover:border-[var(--text)] hover:text-[var(--accent-text)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={portfolio.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text)] hover:border-[var(--text)] hover:text-[var(--accent-text)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}
