import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const SOURCE = "https://pobarchives.com/meta?game=poe2";
const run = promisify(execFile);

export function currentTradeLeague(leagues) {
  const id = leagues?.[0]?.id;
  if (typeof id !== "string" || !id.trim() || /^(?:Standard$|Hardcore\b|HC\b|SSF\b)/i.test(id)) {
    throw Error("No current temporary trade league in the PoE2 economy feed");
  }
  return id;
}

// Partners publish aggregate counts only; each count is the number of distinct
// characters in the sample with that build, skill, or item.
export function readSample(feed, league, checked) {
  if (!feed || typeof feed.league !== "string" || !feed.league.trim()) throw Error("Missing sample league");
  if (feed.league !== league) return {status:"different-league", sourceLeague:feed.league};
  const age = Date.parse(checked) - Date.parse(feed.observedAt);
  if (!Number.isFinite(age) || age < 0 || age > 48 * 3_600_000) throw Error("Expired build sample");
  if (!Number.isSafeInteger(feed.sampleSize) || feed.sampleSize < 1) throw Error("Invalid sample size");
  const result = {status:"ready", sourceLeague:league, observedAt:feed.observedAt, sampleSize:feed.sampleSize};
  for (const key of ["builds", "skills", "ascendancies", "uniques", "rareBases"]) {
    const rows = feed[key] ?? [];
    if (!Array.isArray(rows)) throw Error("Invalid " + key);
    const names = new Set();
    for (const row of rows) {
      if (typeof row?.name !== "string" || !row.name.trim() || names.has(row.name) ||
          !Number.isSafeInteger(row.count) || row.count <= 0 || row.count > feed.sampleSize) throw Error("Invalid " + key);
      names.add(row.name);
    }
    result[key] = [...rows].sort((a,b) => b.count - a.count)
      .slice(0,100).map(({name,count}) => ({name, count:String(count)}));
  }
  if (!result.builds.length && !result.skills.length && !result.rareBases.length) throw Error("Empty build sample");
  return result;
}

export async function buildUsage(league, checked, previous) {
  if (process.env.POE2_BUILD_USAGE_URL) {
    const info = {provider:"partner", observedAt:checked};
    try {
      const url = new URL(process.env.POE2_BUILD_USAGE_URL);
      if (url.protocol !== "https:" || url.username || url.password) throw Error("Expected an HTTPS feed");
      const res = await fetch(url, {redirect:"error", signal:AbortSignal.timeout(15000)});
      if (!res.ok) throw Error("HTTP " + res.status);
      return {...info, ...readSample(await res.json(), league, checked)};
    } catch {
      console.warn("Seasonal build sample is unavailable, stale, or invalid");
      return {...info, status:"unavailable"};
    }
  }
  const last = previous?.league === league && previous.buildUsage?.source === SOURCE ? previous.buildUsage : null;
  const age = Date.parse(checked) - Date.parse(last?.observedAt);
  if (last && last.status !== "unavailable" && age >= 0 && age < 6 * 3_600_000) return last;
  const script = fileURLToPath(new URL("./build_rankings.py", import.meta.url));
  const source = { source: SOURCE, observedAt: checked };
  try {
    const { stdout } = await run(process.platform === "win32" ? "python" : "python3", [script, league], {timeout: 40_000});
    return {...source, ...JSON.parse(stdout)};
  } catch (error) {
    console.warn("Build rankings unavailable:", error.stderr?.trim().split("\n").at(-1) || error.message);
    return {...source, status: "unavailable"};
  }
}

export function matchRecipes(usage, catalog, materials) {
  if (usage.status !== "ready") return [];
  const candidates = [];
  for (const [id, recipe] of Object.entries(catalog)) {
    const matched = usage.skills.filter(skill => recipe.skills.includes(skill.name));
    const baseUsage = usage.rareBases?.find(row => row.name === recipe.base);
    if (!matched.length && !baseUsage) continue;
    const basket = materials.find(row => row.name === recipe.name);
    candidates.push({id, name: recipe.name, base: recipe.base, matched, baseUsage,
      cost: basket.cost, profit: basket.profit, attempts: basket.attempts});
  }
  return candidates.sort((a,b) => {
    if (a.profit != null || b.profit != null) {
      if (a.profit == null) return 1;
      if (b.profit == null) return -1;
      if (a.profit !== b.profit) return b.profit - a.profit;
    }
    const difference = Number(b.baseUsage?.count ?? 0) - Number(a.baseUsage?.count ?? 0);
    if (difference) return difference;
    const rank = row => row.matched.length ? usage.skills.indexOf(row.matched[0]) : Infinity;
    return rank(a) - rank(b) || a.name.localeCompare(b.name);
  });
}
