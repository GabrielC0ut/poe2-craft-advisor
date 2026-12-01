import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

import { evaluateCrafts } from "./opportunities.mjs";

const league = "Forbidden Rites";
const output = resolve(process.argv[2] || "snapshots");
const prices = new Map();
let unit;
for (const type of ["Currency", "Abyss", "Ritual", "Essences"]) {
  const url = new URL("https://poe.ninja/poe2/api/economy/exchange/current/overview");
  url.search = new URLSearchParams({league, type}).toString();
  const response = await fetch(url, {signal: AbortSignal.timeout(30000)});
  if (!response.ok) throw Error(type + ": " + response.status);
  const {core, lines, items = []} = await response.json();
  if (!core?.primary || !Array.isArray(lines)) throw Error("Unexpected overview: " + type);
  if (unit && unit !== core.primary) throw Error("Mixed reference currencies");
  unit = core.primary;
  prices.set(unit, 1);
  for (const line of lines) {
    if (!(Number.isFinite(line.primaryValue) && line.primaryValue > 0)) continue;
    prices.set(line.id, line.primaryValue);
    const item = items.find(i => i.id === line.id);
    if (item?.name) prices.set(item.name.toLowerCase().replaceAll(" ", "-"), line.primaryValue);
  }
}
const rows = [];
for (const orb of ["exalted-orb", "chaos-orb", "regal-orb", "orb-of-augmentation", "orb-of-transmutation"]) {
  for (const [input, result] of [["perfect-" + orb, "greater-" + orb], ["greater-" + orb, orb]]) {
    const cost = prices.get(input), sale = prices.get(result);
    if (cost && sale) rows.push({name: input + " → 3 × " + result, cost, margin: 3 * sale - cost});
  }
}
if (!rows.length) throw Error("No matched exchange pairs; retaining last good snapshot");
rows.sort((a,b) => b.margin - a.margin);
const baskets = {
  "Putrefaction helmet": ["omen-of-putrefaction", "preserved-rib"],
  "Physical bow": ["greater-essence-of-abrasion", "preserved-jawbone", "omen-of-the-liege"],
  "Tablet (Regal + Exalt finish)": ["regal-orb", "exalted-orb"]
};
const materials = Object.entries(baskets).map(([name, inputs]) => ({
  name, inputs, cost: inputs.every(id => prices.has(id)) ? inputs.reduce((sum,id) => sum + prices.get(id), 0) : null
}));
const now = new Date();
const checked = now.toISOString();
await mkdir(output, {recursive:true});
const path = resolve(output, "history.json");
let history = [];
try { history = JSON.parse(await readFile(path, "utf8")); }
catch (err) { if (err.code !== "ENOENT") throw err; }
const hour = checked.slice(0,13);
history = history.filter(s => s.league === league && s.checked.slice(0,13) !== hour).slice(-167);
const previous = history.at(-1);
const sales = JSON.parse(await readFile(new URL("./sales.json", import.meta.url), "utf8"));
const snapshot = {
  league, unit, checked, rows,
  previousCheck: previous?.unit === unit ? previous.checked : null,
  materials: evaluateCrafts(materials, sales, previous, {league, unit, checked})
};
await writeFile(path, JSON.stringify([...history, snapshot]));
await writeFile(resolve(output, "latest.json"), JSON.stringify(snapshot, null, 2) + "\n");
