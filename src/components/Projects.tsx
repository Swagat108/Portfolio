"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { portfolio } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type FilterOption = (typeof portfolio.projectFilters)[number];

interface ActiveViewTransition {
  skipTransition: () => void;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ActiveViewTransition;
};

interface IndicatorRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [indicator, setIndicator] = useState<IndicatorRect | null>(null);
  const [gridMinHeight, setGridMinHeight] = useState<number | null>(null);

  const filterGroupRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Partial<Record<FilterOption, HTMLButtonElement | null>>>({});
  const gridRef = useRef<HTMLDivElement>(null);
  const activeTransitionRef = useRef<ActiveViewTransition | null>(null);

  const visibleProjects =
    activeFilter === "All"
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.category === activeFilter);

  const measureIndicator = useCallback(() => {
    const button = buttonRefs.current[activeFilter];
    if (!button) return;

    setIndicator({
      x: button.offsetLeft,
      y: button.offsetTop,
      width: button.offsetWidth,
      height: button.offsetHeight,
    });
  }, [activeFilter]);

  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator]);

  useEffect(() => {
    const group = filterGroupRef.current;
    if (!group) return;

    const observer = new ResizeObserver(() => {
      measureIndicator();
    });
    observer.observe(group);

    window.addEventListener("resize", measureIndicator);
    document.fonts?.ready.then(measureIndicator).catch(() => {});

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureIndicator);
    };
  }, [measureIndicator]);

  // Keep section height anchored to the full "All" grid so filtering doesn't jump the page.
  useLayoutEffect(() => {
    if (activeFilter !== "All") return;
    const grid = gridRef.current;
    if (!grid) return;

    const updateHeight = () => {
      const measured = Math.ceil(grid.getBoundingClientRect().height);
      if (measured > 0) {
        setGridMinHeight(measured);
      }
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(grid);

    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    return () => {
      activeTransitionRef.current?.skipTransition();
      activeTransitionRef.current = null;
    };
  }, []);

  function handleFilterChange(nextFilter: FilterOption) {
    if (nextFilter === activeFilter) return;

    const doc = document as DocumentWithViewTransition;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (activeTransitionRef.current) {
      activeTransitionRef.current.skipTransition();
      activeTransitionRef.current = null;
    }

    if (typeof doc.startViewTransition !== "function" || prefersReducedMotion) {
      setActiveFilter(nextFilter);
      return;
    }

    try {
      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setActiveFilter(nextFilter);
        });
      });

      activeTransitionRef.current = transition;
      transition.finished
        .catch(() => {})
        .finally(() => {
          if (activeTransitionRef.current === transition) {
            activeTransitionRef.current = null;
          }
        });
    } catch {
      setActiveFilter(nextFilter);
    }
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="projects-heading"
            firstWord="FEATURED"
            secondWord="PROJECTS"
            subtitle="Selected full-stack and backend projects."
          />

          <div
            ref={filterGroupRef}
            role="group"
            aria-label="Filter projects by category"
            className="relative flex w-fit flex-wrap gap-2"
          >
            {indicator && (
              <span
                aria-hidden="true"
                className="filter-indicator pointer-events-none absolute left-0 top-0 z-0 rounded-full bg-[var(--text)]"
                style={{
                  transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
                  width: `${indicator.width}px`,
                  height: `${indicator.height}px`,
                  viewTransitionName: "project-filter-indicator",
                }}
              />
            )}

            {portfolio.projectFilters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  ref={(node) => {
                    buttonRefs.current[filter] = node;
                  }}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  aria-pressed={isActive}
                  className={`relative z-10 cursor-pointer rounded-full border px-4 py-1.5 text-[13px] font-medium transition-[color,border-color,transform] duration-300 ease-out active:scale-[0.97] motion-reduce:active:scale-100 ${
                    isActive
                      ? indicator
                        ? "border-transparent bg-transparent text-[var(--bg)]"
                        : "border-[var(--text)] bg-[var(--text)] text-[var(--bg)]"
                      : "border-[var(--border)] bg-transparent text-[var(--text)] hover:border-[var(--text)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={gridRef}
          style={
            gridMinHeight !== null ? { minHeight: `${gridMinHeight}px` } : undefined
          }
          className="reveal-content mt-12 grid grid-cols-1 content-start gap-6 md:grid-cols-2 md:items-stretch"
        >
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
