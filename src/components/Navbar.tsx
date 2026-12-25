"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ids = portfolio.navLinks
      .map((link) => link.href.replace(/^#/, ""))
      .filter(Boolean);

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (visibleRatios.size === 0) {
          if (window.scrollY < 200) {
            setActiveHref("");
          }
          return;
        }

        let bestId = "";
        let bestRatio = -1;
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveHref(`#${bestId}`);
        }
      },
      {
        rootMargin: "-90px 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 bg-[var(--bg)] transition-colors ${
          scrolled ? "border-b border-[var(--border)]" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-end px-5 sm:px-8">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 md:flex lg:gap-7"
          >
            {portfolio.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  data-active={isActive ? "true" : "false"}
                  aria-current={isActive ? "location" : undefined}
                  className="nav-link font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
                >
                  {link.label}
                </a>
              );
            })}
            <span
              aria-hidden="true"
              className="h-4 w-px bg-[var(--border)]"
            />
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-5 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="inline-flex cursor-pointer items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="mobile-menu-panel fixed inset-0 z-[55] flex flex-col bg-[var(--bg)] md:hidden"
        >
          <div className="flex h-[72px] items-center justify-end border-b border-[var(--border)] px-5 sm:px-8">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex cursor-pointer items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text)] hover:text-[var(--accent-text)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <nav
            aria-label="Mobile links"
            className="flex flex-1 flex-col justify-center gap-6 px-5 sm:px-8"
          >
            {portfolio.navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={
                  { "--menu-delay": `${Math.min(index * 45, 225)}ms` } as React.CSSProperties
                }
                className="mobile-menu-link border-b border-[var(--border)] pb-4 font-heading text-3xl font-bold uppercase tracking-[-0.02em] text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-6 sm:px-8">
            <ThemeToggle />
            <a
              href={portfolio.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="footer-link font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-text)]"
            >
              Resume PDF
            </a>
          </div>
        </div>
      )}
    </>
  );
}
