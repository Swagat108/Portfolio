"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { HalfCircleIcon } from "./Icons";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";

  function handleToggle() {
    const root = document.documentElement;
    root.classList.add("theme-transitioning");
    setTheme(isDark ? "light" : "dark");
    window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
    }, 340);
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={
        mounted
          ? `Switch to ${isDark ? "light" : "dark"} theme`
          : "Toggle color theme"
      }
      className="inline-flex cursor-pointer items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
    >
      <HalfCircleIcon
        className={`theme-icon h-[17px] w-[17px] shrink-0 ${
          isDark ? "rotate-180" : "rotate-0"
        }`}
      />
      <span>Theme</span>
    </button>
  );
}
