import {
  REVALIDATE_SECONDS,
  type ContributionDay,
  type GitHubActivityData,
} from "./types";

const USERNAME = "Swagat108";
const PROFILE_URL = `https://github.com/${USERNAME}`;

const CONTRIBUTION_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

interface GitHubGraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{
              date: string;
              contributionCount: number;
            }>;
          }>;
        };
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
}

function computeLevel(count: number, maxCount: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0 || maxCount <= 0) return 0;
  const ratio = count / maxCount;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

function computeStreaks(days: ContributionDay[]) {
  let activeDays = 0;
  let longestStreak = 0;
  let run = 0;

  for (const day of days) {
    if (day.count > 0) {
      activeDays += 1;
      run += 1;
      if (run > longestStreak) longestStreak = run;
    } else {
      run = 0;
    }
  }

  let currentStreak = 0;
  let index = days.length - 1;
  if (index >= 0 && days[index].count === 0) {
    index -= 1;
  }
  while (index >= 0 && days[index].count > 0) {
    currentStreak += 1;
    index -= 1;
  }

  return { activeDays, longestStreak, currentStreak };
}

function missingData(
  reason: "missing-token" | "fetch-error"
): GitHubActivityData {
  return {
    username: USERNAME,
    profileUrl: PROFILE_URL,
    isLive: false,
    reason,
    weeks: [],
    totalContributions: 0,
    activeDays: 0,
    longestStreak: 0,
    currentStreak: 0,
  };
}

export async function fetchGitHubActivity(): Promise<GitHubActivityData> {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) {
    return missingData("missing-token");
  }

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "swagat-chougule-portfolio",
      },
      body: JSON.stringify({
        query: CONTRIBUTION_QUERY,
        variables: { login: USERNAME },
      }),
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return missingData("fetch-error");
    }

    const json = (await response.json()) as GitHubGraphQLResponse;
    const calendar =
      json.data?.user?.contributionsCollection?.contributionCalendar;

    if (!calendar || !Array.isArray(calendar.weeks)) {
      return missingData("fetch-error");
    }

    const rawCounts = calendar.weeks.flatMap((week) =>
      week.contributionDays.map((day) => day.contributionCount)
    );
    const maxCount = rawCounts.reduce((max, value) => (value > max ? value : max), 0);

    const weeks: ContributionDay[][] = calendar.weeks.map((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: computeLevel(day.contributionCount, maxCount),
      }))
    );

    const allDays = weeks.flat();
    const { activeDays, longestStreak, currentStreak } = computeStreaks(allDays);

    return {
      username: USERNAME,
      profileUrl: PROFILE_URL,
      isLive: true,
      weeks,
      totalContributions: calendar.totalContributions,
      activeDays,
      longestStreak,
      currentStreak,
    };
  } catch {
    return missingData("fetch-error");
  }
}
