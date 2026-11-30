/**
 * Downloads the RePoE PoE2 export (MIT; game data belongs to Grinding Gear Games)
 * when the game version changes. Output: data/repoe/*.json + version.txt
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const BASE = "https://repoe-fork.github.io/poe2/";
const FILES = [
  ["mods.min.json", "mods.min.json"],
  ["mods_by_base.min.json", "mods_by_base.min.json"],
  ["base_items.json", "base_items.json"],
  ["tags.min.json", "tags.min.json"],
  ["item_classes.min.json", "item_classes.min.json"],
  ["augments.min.json", "augments.min.json"],
  ["uniques.min.json", "uniques.min.json"],
] as const;

async function main() {
  const force = process.argv.includes("--force");
  mkdirSync("data/repoe", { recursive: true });
  const remote = (await (await fetch(BASE + "version.txt")).text()).trim();
  const local = existsSync("data/repoe/version.txt") ? readFileSync("data/repoe/version.txt", "utf8").trim() : "";
  if (remote === local && !force) {
    console.log(`RePoE already at ${local}`);
    return;
  }
  console.log(`Updating RePoE ${local || "(none)"} -> ${remote}`);
  for (const [remoteName, localName] of FILES) {
    const res = await fetch(BASE + remoteName);
    if (!res.ok) throw new Error(`${remoteName}: HTTP ${res.status}`);
    writeFileSync(`data/repoe/${localName}`, Buffer.from(await res.arrayBuffer()));
    console.log(`  ${localName}`);
  }
  writeFileSync("data/repoe/version.txt", remote + "\n");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
