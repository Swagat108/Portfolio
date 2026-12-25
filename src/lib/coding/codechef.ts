import { REVALIDATE_SECONDS, type CodeChefActivityData } from "./types";

const USERNAME = "knot_array_66";
const PROFILE_URL = `https://www.codechef.com/users/${USERNAME}`;

function parseIntMatch(source: string, pattern: RegExp): number | null {
  const match = pattern.exec(source);
  if (!match?.[1]) return null;
  const parsed = Number.parseInt(match[1].replace(/,/g, ""), 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseStars(html: string): number | null {
  const match = /class="rating-star"[^>]*>([\s\S]*?)<\/div>/i.exec(html);
  if (!match?.[1]) return null;
  const count = (match[1].match(/&#9733;|★/g) ?? []).length;
  return count > 0 ? count : null;
}

function fallbackCodeChef(): CodeChefActivityData {
  return {
    username: USERNAME,
    profileUrl: PROFILE_URL,
    isFallback: true,
    totalSolved: null,
    solvedLabel: "300+",
    currentRating: null,
    highestRating: 1248,
    stars: null,
    contests: null,
    contestsLabel: "35+",
    globalRank: null,
  };
}

export async function fetchCodeChefActivity(): Promise<CodeChefActivityData> {
  try {
    const response = await fetch(PROFILE_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return fallbackCodeChef();
    }

    const html = await response.text();
    const totalSolved = parseIntMatch(
      html,
      /Total Problems Solved:\s*(\d[\d,]*)/i
    );
    const currentRating = parseIntMatch(
      html,
      /class="rating-number"[^>]*>\s*(\d[\d,]*)/i
    );
    const highestRating = parseIntMatch(
      html,
      /Highest Rating\s*(\d[\d,]*)/i
    );
    const contests = parseIntMatch(
      html,
      /No\. of Contests Participated:\s*<b>(\d[\d,]*)<\/b>/i
    );
    const globalRank = parseIntMatch(
      html,
      /href="\/ratings\/all"[^>]*>\s*<strong>\s*(\d[\d,]*)\s*<\/strong>/i
    );
    const stars = parseStars(html);

    if (totalSolved === null && currentRating === null && highestRating === null) {
      return fallbackCodeChef();
    }

    return {
      username: USERNAME,
      profileUrl: PROFILE_URL,
      isFallback: false,
      totalSolved,
      solvedLabel: totalSolved !== null ? String(totalSolved) : "300+",
      currentRating,
      highestRating,
      stars,
      contests,
      contestsLabel: contests !== null ? String(contests) : null,
      globalRank,
    };
  } catch {
    return fallbackCodeChef();
  }
}
