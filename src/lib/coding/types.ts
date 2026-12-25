export const REVALIDATE_SECONDS = 60 * 60 * 12;

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubActivityData {
  username: string;
  profileUrl: string;
  isLive: boolean;
  reason?: "missing-token" | "fetch-error";
  weeks: ContributionDay[][];
  totalContributions: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
}

export interface LeetCodeLanguage {
  name: string;
  solved: number;
}

export interface LeetCodeActivityData {
  username: string;
  profileUrl: string;
  isFallback: boolean;
  totalSolved: number | null;
  solvedLabel: string;
  easy: number | null;
  medium: number | null;
  hard: number | null;
  languages: LeetCodeLanguage[];
  contestRating: number | null;
  peakRating: number | null;
  contests: number | null;
  activeDays: number | null;
  badgeLabel: string | null;
}

export interface CodeChefActivityData {
  username: string;
  profileUrl: string;
  isFallback: boolean;
  totalSolved: number | null;
  solvedLabel: string;
  currentRating: number | null;
  highestRating: number | null;
  stars: number | null;
  contests: number | null;
  contestsLabel: string | null;
  globalRank: number | null;
}

export interface CodingActivityBundle {
  github: GitHubActivityData;
  leetcode: LeetCodeActivityData;
  codechef: CodeChefActivityData;
}
