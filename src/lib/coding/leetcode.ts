import { REVALIDATE_SECONDS, type LeetCodeActivityData } from "./types";

const USERNAME = "SwagatChougule27";
const PROFILE_URL = `https://leetcode.com/u/${USERNAME}/`;

const LEETCODE_QUERY = `
  query ($username: String!) {
    matchedUser(username: $username) {
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
      languageProblemCount {
        languageName
        problemsSolved
      }
      userCalendar {
        totalActiveDays
      }
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
    }
    userContestRankingHistory(username: $username) {
      attended
      rating
    }
  }
`;

interface LeetCodeGraphQLResponse {
  data?: {
    matchedUser?: {
      submitStatsGlobal?: {
        acSubmissionNum?: Array<{
          difficulty: string;
          count: number;
        }>;
      };
      languageProblemCount?: Array<{
        languageName: string;
        problemsSolved: number;
      }>;
      userCalendar?: {
        totalActiveDays?: number;
      };
    } | null;
    userContestRanking?: {
      attendedContestsCount?: number;
      rating?: number;
    } | null;
    userContestRankingHistory?: Array<{
      attended?: boolean;
      rating?: number;
    }> | null;
  };
}

function fallbackLeetCode(): LeetCodeActivityData {
  return {
    username: USERNAME,
    profileUrl: PROFILE_URL,
    isFallback: true,
    totalSolved: null,
    solvedLabel: "500+",
    easy: null,
    medium: null,
    hard: null,
    languages: [],
    contestRating: null,
    peakRating: 1533,
    contests: null,
    activeDays: null,
    badgeLabel: "SQL 50 badge",
  };
}

export async function fetchLeetCodeActivity(): Promise<LeetCodeActivityData> {
  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        "User-Agent": "Mozilla/5.0",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username: USERNAME },
      }),
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return fallbackLeetCode();
    }

    const json = (await response.json()) as LeetCodeGraphQLResponse;
    const matchedUser = json.data?.matchedUser;
    const counts = matchedUser?.submitStatsGlobal?.acSubmissionNum;

    if (!matchedUser || !Array.isArray(counts)) {
      return fallbackLeetCode();
    }

    const findCount = (label: string) =>
      counts.find((item) => item.difficulty === label)?.count ?? null;

    const totalSolved = findCount("All");
    if (totalSolved === null) {
      return fallbackLeetCode();
    }

    const easy = findCount("Easy");
    const medium = findCount("Medium");
    const hard = findCount("Hard");

    const languages = (matchedUser.languageProblemCount ?? [])
      .filter((item) => item.problemsSolved > 0)
      .sort((a, b) => b.problemsSolved - a.problemsSolved)
      .slice(0, 6)
      .map((item) => ({
        name: item.languageName,
        solved: item.problemsSolved,
      }));

    const contestRatingRaw = json.data?.userContestRanking?.rating;
    const contestRating =
      typeof contestRatingRaw === "number"
        ? Math.round(contestRatingRaw)
        : null;

    const contestsRaw = json.data?.userContestRanking?.attendedContestsCount;
    const contests = typeof contestsRaw === "number" ? contestsRaw : null;

    const attendedRatings = (json.data?.userContestRankingHistory ?? [])
      .filter((entry) => entry.attended && typeof entry.rating === "number")
      .map((entry) => entry.rating as number);
    const peakRating =
      attendedRatings.length > 0
        ? Math.round(Math.max(...attendedRatings))
        : null;

    const activeDaysRaw = matchedUser.userCalendar?.totalActiveDays;
    const activeDays =
      typeof activeDaysRaw === "number" ? activeDaysRaw : null;

    return {
      username: USERNAME,
      profileUrl: PROFILE_URL,
      isFallback: false,
      totalSolved,
      solvedLabel: String(totalSolved),
      easy,
      medium,
      hard,
      languages,
      contestRating,
      peakRating,
      contests,
      activeDays,
      badgeLabel: null,
    };
  } catch {
    return fallbackLeetCode();
  }
}
