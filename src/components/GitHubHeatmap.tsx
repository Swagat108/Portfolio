"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ContributionDay } from "@/lib/coding/types";

const LEVEL_COLORS: Record<ContributionDay["level"], string> = {
  0: "var(--hm-0)",
  1: "var(--hm-1)",
  2: "var(--hm-2)",
  3: "var(--hm-3)",
  4: "var(--hm-4)",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (!Number.isFinite(year) || !Number.isFinite(monthIndex) || !Number.isFinite(day)) {
    return isoDate;
  }
  return `${MONTH_NAMES[monthIndex] ?? ""} ${day}, ${year}`;
}

interface GitHubHeatmapProps {
  weeks: ContributionDay[][];
}

export function GitHubHeatmap({ weeks }: GitHubHeatmapProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [weeks.length]);

  const monthLabels = useMemo(() => {
    const labels: Array<{ weekIndex: number; label: string }> = [];
    let lastMonth = -1;

    weeks.forEach((week, weekIndex) => {
      const firstDay = week[0];
      if (!firstDay) return;
      const month = Number(firstDay.date.split("-")[1]) - 1;
      if (month !== lastMonth) {
        const prev = labels[labels.length - 1];
        // Skip crowding if two month labels would land fewer than 3 columns apart.
        if (!prev || weekIndex - prev.weekIndex >= 3) {
          labels.push({ weekIndex, label: MONTH_NAMES[month] ?? "" });
        }
        lastMonth = month;
      }
    });

    return labels;
  }, [weeks]);

  return (
    <div>
      <div
        ref={scrollRef}
        className="overflow-x-auto pb-2"
        aria-label="GitHub contribution heatmap for the past year"
      >
        <div className="inline-block min-w-full">
          {/* Month labels aligned to week columns (12px cell + 4px gap = 16px) */}
          <div
            className="relative mb-2 h-4"
            style={{ width: `${weeks.length * 16 - 4}px` }}
            aria-hidden="true"
          >
            {monthLabels.map((item) => (
              <span
                key={`${item.label}-${item.weekIndex}`}
                className="absolute top-0 font-heading text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--muted)]"
                style={{ left: `${item.weekIndex * 16}px` }}
              >
                {item.label}
              </span>
            ))}
          </div>

          <div className="flex gap-[4px]" role="group" aria-label="Contribution calendar">
            {weeks.map((week, weekIndex) => {
              const colRatio =
                weeks.length > 1 ? weekIndex / (weeks.length - 1) : 0;
              const colDelay = Math.round(colRatio * 450);

              return (
                <div
                  key={weekIndex}
                  style={{ "--col-delay": `${colDelay}ms` } as React.CSSProperties}
                  className="heatmap-col flex flex-col gap-[4px]"
                >
                  {week.map((day) => {
                    const isSelected = selected?.date === day.date;
                    const summary = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`;

                    return (
                      <button
                        key={day.date}
                        type="button"
                        aria-label={summary}
                        aria-pressed={isSelected}
                        onMouseEnter={() => setSelected(day)}
                        onFocus={() => setSelected(day)}
                        onClick={() => setSelected(day)}
                        onMouseLeave={() => setSelected(null)}
                        onBlur={() => setSelected(null)}
                        className={`h-[12px] w-[12px] cursor-pointer rounded-[3px] border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${
                          isSelected ? "border-[var(--text)]" : "border-transparent"
                        }`}
                        style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <p className="min-h-[18px] text-[var(--muted)]" aria-live="polite">
          {selected
            ? `${selected.count} contribution${selected.count === 1 ? "" : "s"} on ${formatDate(selected.date)}`
            : "Hover, focus, or tap a day to see details."}
        </p>

        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted)]">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span
              key={level}
              aria-hidden="true"
              className="h-[11px] w-[11px] rounded-[3px]"
              style={{ backgroundColor: LEVEL_COLORS[level] }}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
