import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { CodingActivityBundle } from "@/lib/coding/types";
import { GitHubHeatmap } from "./GitHubHeatmap";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

interface BlockHeaderProps {
  number: string;
  platform: string;
  handle: string;
  profileUrl: string;
  isFallback?: boolean;
}

function BlockHeader({
  number,
  platform,
  handle,
  profileUrl,
  isFallback = false,
}: BlockHeaderProps) {
  return (
    <div className="border-b border-[var(--border)] pb-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-heading text-xs font-semibold tracking-[0.08em] text-[var(--accent-text)]">
            {number}
          </span>
          <h3 className="font-heading text-base font-bold uppercase tracking-[0.06em] text-[var(--text)]">
            {platform}
          </h3>
          {isFallback && (
            <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-heading text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
              saved figures
            </span>
          )}
        </div>

        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-heading text-xs font-semibold tracking-[0.04em] text-[var(--muted)] transition-colors hover:text-[var(--accent-text)]"
        >
          <span>{handle}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  staggerDelayMs?: number;
}

function StatCard({ label, value, staggerDelayMs = 0 }: StatCardProps) {
  return (
    <div
      style={{ "--stagger-delay": `${staggerDelayMs}ms` } as CSSProperties}
      className="stagger-item min-w-0 rounded-[16px] border border-[var(--border)] bg-white p-3.5 dark:bg-[var(--surface)]"
    >
      <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--muted)]">
        {label}
      </p>
      <p className="mt-1.5 break-words font-heading text-lg font-bold leading-tight tabular-nums text-[var(--text)] xl:text-xl">
        {value}
      </p>
    </div>
  );
}

interface DifficultyBarProps {
  label: string;
  count: number;
  total: number;
  barColor: string;
}

function DifficultyBar({ label, count, total, barColor }: DifficultyBarProps) {
  const width = total > 0 ? Math.max((count / total) * 100, 2) : 0;

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="font-heading font-semibold uppercase tracking-[0.06em] text-[var(--muted)]">
          {label}
        </span>
        <span className="font-heading font-bold tabular-nums text-[var(--text)]">
          {count}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--hm-0)]">
        <div
          className="difficulty-bar-fill h-full rounded-full"
          style={{ width: `${width}%`, backgroundColor: barColor }}
        />
      </div>
    </div>
  );
}

interface CodingActivityProps {
  data: CodingActivityBundle;
}

export function CodingActivity({ data }: CodingActivityProps) {
  const { github, leetcode, codechef } = data;

  const lcHasBreakdown =
    leetcode.easy !== null &&
    leetcode.medium !== null &&
    leetcode.hard !== null &&
    leetcode.totalSolved !== null;

  const lcStats: StatCardProps[] = [];
  if (leetcode.contestRating !== null) {
    lcStats.push({
      label: "Contest rating",
      value: String(leetcode.contestRating),
    });
  } else if (leetcode.peakRating !== null) {
    lcStats.push({
      label: "Peak rating",
      value: String(leetcode.peakRating),
    });
  }
  if (leetcode.contests !== null) {
    lcStats.push({ label: "Contests", value: String(leetcode.contests) });
  }
  if (leetcode.activeDays !== null) {
    lcStats.push({ label: "Active days", value: String(leetcode.activeDays) });
  }
  if (leetcode.isFallback && leetcode.badgeLabel) {
    lcStats.push({ label: "Badge", value: leetcode.badgeLabel });
  }

  const ccStats: StatCardProps[] = [];
  if (codechef.highestRating !== null) {
    ccStats.push({
      label: "Peak rating",
      value: String(codechef.highestRating),
    });
  }
  if (codechef.contestsLabel !== null) {
    ccStats.push({ label: "Contests", value: codechef.contestsLabel });
  }
  if (codechef.globalRank !== null) {
    ccStats.push({
      label: "Global rank",
      value: `#${codechef.globalRank.toLocaleString("en-IN")}`,
    });
  }

  return (
    <section
      id="coding-activity"
      aria-labelledby="coding-activity-heading"
      className="mx-auto w-full max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <SectionHeading
          id="coding-activity-heading"
          firstWord="CODING"
          secondWord="ACTIVITY"
          subtitle="What I build on GitHub and how I practise."
        />

        {/* 01 GITHUB (full width) */}
        <div className="reveal-content mt-12">
          <BlockHeader
            number="01"
            platform="GitHub"
            handle={github.username}
            profileUrl={github.profileUrl}
          />

          <div className="mt-5 rounded-[16px] border border-[var(--border)] bg-white p-5 sm:p-6 dark:bg-[var(--surface)]">
            {github.isLive ? (
              <GitHubHeatmap weeks={github.weeks} />
            ) : (
              <div className="py-4">
                <p className="font-heading text-sm font-semibold text-[var(--text)]">
                  Live contribution heatmap unavailable
                </p>
                <p className="mt-1.5 max-w-[65ch] text-sm text-[var(--muted)]">
                  {github.reason === "missing-token"
                    ? "Set GITHUB_TOKEN in .env.local (or Vercel environment variables) to load contributions from GitHub's GraphQL API."
                    : "Could not reach GitHub's GraphQL API right now. Visit the profile link above to view recent activity."}
                </p>
              </div>
            )}
          </div>

          {github.isLive && (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <StatCard
                label="Total contributions"
                value={github.totalContributions.toLocaleString("en-IN")}
                staggerDelayMs={0}
              />
              <StatCard
                label="Active days"
                value={String(github.activeDays)}
                staggerDelayMs={45}
              />
              <StatCard
                label="Longest streak"
                value={`${github.longestStreak} day${github.longestStreak === 1 ? "" : "s"}`}
                staggerDelayMs={90}
              />
              <StatCard
                label="Current streak"
                value={`${github.currentStreak} day${github.currentStreak === 1 ? "" : "s"}`}
                staggerDelayMs={135}
              />
            </div>
          )}
        </div>

        {/* 02-03 Platforms */}
        <div className="reveal-content mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
          {/* 02 LEETCODE */}
          <div className="flex flex-col">
            <BlockHeader
              number="02"
              platform="LeetCode"
              handle={leetcode.username}
              profileUrl={leetcode.profileUrl}
              isFallback={leetcode.isFallback}
            />

            <div className="mt-5 flex flex-1 flex-col gap-6 rounded-[16px] border border-[var(--border)] bg-white p-5 sm:p-6 dark:bg-[var(--surface)]">
              <div>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                  Problems solved
                </p>
                <p className="mt-1 font-heading text-4xl font-bold leading-none tracking-[-0.03em] text-[var(--text)]">
                  {leetcode.solvedLabel}
                </p>
              </div>

              {lcHasBreakdown && (
                <div className="space-y-3">
                  <DifficultyBar
                    label="Easy"
                    count={leetcode.easy as number}
                    total={leetcode.totalSolved as number}
                    barColor="#22A06B"
                  />
                  <DifficultyBar
                    label="Medium"
                    count={leetcode.medium as number}
                    total={leetcode.totalSolved as number}
                    barColor="#D97706"
                  />
                  <DifficultyBar
                    label="Hard"
                    count={leetcode.hard as number}
                    total={leetcode.totalSolved as number}
                    barColor="#DC2626"
                  />
                </div>
              )}

              {leetcode.languages.length > 0 && (
                <ul
                  className="mt-auto flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4"
                  aria-label="LeetCode languages"
                >
                  {leetcode.languages.map((lang) => (
                    <li
                      key={lang.name}
                      className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)]"
                    >
                      {lang.name}{" "}
                      <span className="font-semibold text-[var(--text)]">
                        {lang.solved}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lcStats.length > 0 && (
              <div
                className={`mt-4 grid gap-3 ${
                  lcStats.length === 1
                    ? "grid-cols-1"
                    : lcStats.length === 2
                      ? "grid-cols-2"
                      : "grid-cols-2 sm:grid-cols-3"
                }`}
              >
                {lcStats.map((stat, index) => (
                  <StatCard
                    key={stat.label}
                    label={stat.label}
                    value={stat.value}
                    staggerDelayMs={Math.min(index * 45, 360)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* 03 CODECHEF */}
          <div className="flex flex-col">
            <BlockHeader
              number="03"
              platform="CodeChef"
              handle={codechef.username}
              profileUrl={codechef.profileUrl}
              isFallback={codechef.isFallback}
            />

            <div className="mt-5 flex flex-1 flex-col justify-between gap-6 rounded-[16px] border border-[var(--border)] bg-white p-5 sm:p-6 dark:bg-[var(--surface)]">
              <div>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                  Problems solved
                </p>
                <p className="mt-1 font-heading text-4xl font-bold leading-none tracking-[-0.03em] text-[var(--text)]">
                  {codechef.solvedLabel}
                </p>
              </div>

              {(codechef.currentRating !== null ||
                codechef.highestRating !== null ||
                codechef.stars !== null) && (
                <div className="flex flex-col gap-3.5 border-t border-[var(--border)] pt-4">
                  {codechef.currentRating !== null && (
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted)]">
                        Current rating
                      </span>
                      <span className="font-heading text-lg font-bold tabular-nums text-[var(--text)]">
                        {codechef.currentRating}
                      </span>
                    </div>
                  )}
                  {codechef.highestRating !== null && (
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted)]">
                        Highest rating
                      </span>
                      <span className="font-heading text-lg font-bold tabular-nums text-[var(--text)]">
                        {codechef.highestRating}
                      </span>
                    </div>
                  )}
                  {codechef.stars !== null && (
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted)]">
                        Star level
                      </span>
                      <span className="font-heading text-base font-bold text-[var(--accent-text)]">
                        {codechef.stars} star{codechef.stars === 1 ? "" : "s"}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {ccStats.length > 0 && (
              <div
                className={`mt-4 grid gap-3 ${
                  ccStats.length === 1
                    ? "grid-cols-1"
                    : ccStats.length === 2
                      ? "grid-cols-2"
                      : "grid-cols-2 sm:grid-cols-3"
                }`}
              >
                {ccStats.map((stat, index) => (
                  <StatCard
                    key={stat.label}
                    label={stat.label}
                    value={stat.value}
                    staggerDelayMs={Math.min(index * 45, 360)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
