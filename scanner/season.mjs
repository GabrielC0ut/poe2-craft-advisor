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

export async function buildUsage(league, checked, previous) {
  const last = previous?.league === league ? previous.buildUsage : null;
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
    if (!matched.length) continue;
    const basket = materials.find(row => row.name === recipe.name);
    candidates.push({id, name: recipe.name, base: recipe.base, matched,
      cost: basket.cost, profit: basket.profit, attempts: basket.attempts});
  }
  return candidates.sort((a,b) => {
    if (a.profit != null || b.profit != null) {
      if (a.profit == null) return 1;
      if (b.profit == null) return -1;
      if (a.profit !== b.profit) return b.profit - a.profit;
    }
    return usage.skills.indexOf(a.matched[0]) - usage.skills.indexOf(b.matched[0]);
  });
}
