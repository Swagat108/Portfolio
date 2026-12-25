import { portfolio } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--muted)]">
          <span className="font-heading font-bold text-[var(--text)]">
            {portfolio.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>© {year}</span>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={`mailto:${portfolio.contact.email}`}
            className="footer-link font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--accent-text)]"
          >
            Email
          </a>
          <a
            href={portfolio.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--accent-text)]"
          >
            LinkedIn
          </a>
          <a
            href={portfolio.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--accent-text)]"
          >
            GitHub
          </a>
          <a
            href={portfolio.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:text-[var(--accent-text)]"
          >
            Resume
          </a>
        </nav>
      </div>
    </footer>
  );
}
