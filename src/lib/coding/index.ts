import { fetchCodeChefActivity } from "./codechef";
import { fetchGitHubActivity } from "./github";
import { fetchLeetCodeActivity } from "./leetcode";
import type { CodingActivityBundle } from "./types";

export async function getCodingActivity(): Promise<CodingActivityBundle> {
  const [github, leetcode, codechef] = await Promise.all([
    fetchGitHubActivity(),
    fetchLeetCodeActivity(),
    fetchCodeChefActivity(),
  ]);

  return { github, leetcode, codechef };
}
