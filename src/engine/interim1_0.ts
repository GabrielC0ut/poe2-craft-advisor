/**
 * Temporary 1.0.0 patch for 0.5.5 game data.
 *
 * The engine runs on 1.0 rules, but RePoE/poe2db have not published 1.0 game data yet. Until
 * `npm run data` brings it in, this applies the changes the official notes state exactly
 * (https://pathofexile2.com/community/post/683): mods that can no longer roll, and caster
 * +levels moving to prefixes with lower caps. Changes without final numbers (new mods, new tier
 * values, "more damage" caster prefixes) are not guessed. It does nothing on 1.0 data.
 */
import type { EngineData, ModDef } from "./types";

const JEWEL = /jewel/;
const off = (m: ModDef, tags: string[]) => {
  m.spawn = [...tags.map((t) => [t, 0] as [string, number]), ...m.spawn];
};
const posTags = (m: ModDef) => m.spawn.filter(([, w]) => w > 0).map(([t]) => t);

/** Mod types that no longer roll on jewels (crit chance, type-specific crit damage, on-hit chances). */
const JEWEL_REMOVED = new Set([
  "AttackCriticalStrikeChance", "CriticalStrikeChance", "SpellCriticalStrikeChance",
  "AttackCriticalStrikeMultiplier", "SpellCritMultiplierForJewel",
  "BaseChanceToBleed", "HybridAbyssModJewelBleedChanceAndMagnitude",
  "AttacksBlindOnHitChance", "DazeBuildup", "IncisionChance",
]);
/** Desecrated outcomes removed: chance to bleed, incision, wand bleed magnitude (replaced, value known). */
const DESECRATED_REMOVED = new Set(["BleedChanceIncrease", "IncisionChance", "HybridAbyssModJewelBleedChanceAndMagnitude", "BleedDotMultiplier"]);

/** Highest +levels per caster weapon: [all spells, one spell type]. */
const LEVEL_CAP: Record<string, [number, number]> = { wand: [3, 4], staff: [4, 5], focus: [1, 1] };

export function needsInterim1_0(raw: EngineData): boolean {
  // "+poe2db-1.0": data already bridged to the 1.0 mod lists by scripts/apply-poe2db-1_0.ts.
  return raw.gameVersion.startsWith("0.") && !raw.gameVersion.includes("+poe2db-1.0");
}

export function applyInterim1_0(raw: EngineData): EngineData {
  const mods: ModDef[] = [];
  for (const src of raw.mods) {
    const m: ModDef = { ...src, spawn: src.spawn.map((s) => [...s] as [string, number]) };
    const tags = posTags(m);
    const jewelTags = tags.filter((t) => JEWEL.test(t));

    if (jewelTags.length && m.domain !== "desecrated") {
      const weaponCrit = /CriticalDamage$/.test(m.type) && m.type !== "CriticalDamage";
      const weaponSpeed = /Attack Speed with/i.test(m.text);
      if (JEWEL_REMOVED.has(m.type) || weaponCrit || weaponSpeed) off(m, jewelTags);
    }
    if (m.domain === "desecrated" && DESECRATED_REMOVED.has(m.type)) m.spawn = m.spawn.map(([t]) => [t, 0]);
    if (m.type === "CriticalStrikeMultiplier" && tags.includes("gloves")) off(m, ["gloves"]);

    // Caster +levels: prefixes from 1.0, with lower caps.
    const isLevels = m.domain === "item" && /Level of all .*Spell/.test(m.text) && !m.essenceOnly;
    const caster = tags.filter((t) => t in LEVEL_CAP);
    if (isLevels && caster.length) {
      const all = /Level of all \[Spell/.test(m.text);
      const stat = m.stats[0]!;
      for (const t of caster) {
        const cap = LEVEL_CAP[t]![all ? 0 : 1];
        if (stat.min > cap) {
          off(m, [t]);
          continue;
        }
        const others = tags.filter((x) => x !== t && x !== "default");
        const copy: ModDef = {
          ...m, id: others.length ? `${m.id}__${t}_1_0` : m.id, side: "prefix",
          spawn: [[t, src.spawn.find(([x]) => x === t)![1]], ["default", 0]],
          stats: [{ ...stat, max: Math.min(stat.max, cap) }, ...m.stats.slice(1)],
        };
        if (others.length) {
          off(m, [t]);
          mods.push(copy);
        } else {
          Object.assign(m, copy);
        }
      }
    }
    mods.push(m);
  }
  return { ...raw, mods, gameVersion: `${raw.gameVersion}+1.0-interim` };
}
