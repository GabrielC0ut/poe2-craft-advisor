import type { BaseItem, EngineData, GuaranteedCraft, ModDef, Side } from "./types";
import { RULES } from "./rules";
import { applyInterim1_0, needsInterim1_0 } from "./interim1_0";

/** Indexed view over EngineData with cached per-base lookups. */
export class GameData {
  readonly raw: EngineData;
  readonly modsById = new Map<string, ModDef>();
  readonly basesById = new Map<string, BaseItem>();
  readonly basesByName = new Map<string, BaseItem>();
  private spawnCache = new Map<string, ModDef[]>();
  private ladderCache = new Map<string, Map<string, ModDef[]>>();
  /** Memo for pure, expensive lookups keyed by item signature (used by the pool and simulator). */
  readonly memo = new Map<string, unknown>();
  /** Learned weight multipliers from the player's own results, key `${weightPage}|${modId}`. */
  private weightAdjust = new Map<string, number>();

  constructor(raw: EngineData) {
    // 1.0 rules on 0.5.5 data: apply the exact mod changes from the notes until 1.0 data is out.
    if (RULES.patch === "1.0.0" && needsInterim1_0(raw)) raw = applyInterim1_0(raw);
    this.raw = raw;
    for (const m of raw.mods) this.modsById.set(m.id, m);
    for (const b of raw.bases) {
      this.basesById.set(b.id, b);
      // Several bases can share a display name (e.g. alternate art); keep the first released one.
      if (!this.basesByName.has(b.name)) this.basesByName.set(b.name, b);
    }
  }

  /** True when `mod` can spawn on `base`: the first spawn tag present on the base decides. */
  static spawnsOn(mod: ModDef, base: BaseItem): boolean {
    for (const [tag, weight] of mod.spawn) {
      if (base.tags.includes(tag)) return weight > 0;
    }
    return false;
  }

  /**
   * Mod domains follow the base: flask mods only roll on flasks (several carry the catch-all "default"
   * spawn tag, which every equipment base has), jewel ("misc") mods only on jewels.
   */
  static domainFits(mod: ModDef, base: BaseItem): boolean {
    const flask = /Flask$/.test(base.itemClass);
    if (mod.domain === "flask") return flask;
    if (flask) return false;
    if (mod.domain === "misc") return base.itemClass === "Jewel";
    return true;
  }

  /** All prefix/suffix mods that can naturally spawn on this base (any item level). */
  modsForBase(base: BaseItem): ModDef[] {
    let list = this.spawnCache.get(base.id);
    if (!list) {
      list = this.raw.mods.filter((m) => !m.essenceOnly && GameData.domainFits(m, base) && GameData.spawnsOn(m, base));
      this.spawnCache.set(base.id, list);
    }
    return list;
  }

  /**
   * Tier ladders for a base: key `${domain}|${side}|${type}` -> mods sorted best first
   * (highest required level first). In game, Tier 1 = the first entry.
   */
  ladders(base: BaseItem): Map<string, ModDef[]> {
    let ladders = this.ladderCache.get(base.id);
    if (!ladders) {
      ladders = new Map();
      for (const m of this.modsForBase(base)) {
        const key = ladderKey(m);
        const arr = ladders.get(key) ?? [];
        arr.push(m);
        ladders.set(key, arr);
      }
      for (const arr of ladders.values()) arr.sort((a, b) => b.level - a.level);
      this.ladderCache.set(base.id, ladders);
    }
    return ladders;
  }

  /** In-game tier of a mod on a base (1 = best), or null if it cannot spawn there. */
  tierOf(mod: ModDef, base: BaseItem): number | null {
    if (mod.craftOnly || mod.essenceOnly) return 1; // crafted-only mods have no ladder: treat as top
    const ladder = this.ladders(base).get(ladderKey(mod));
    if (!ladder) return null;
    const i = ladder.findIndex((m) => m.id === mod.id);
    return i < 0 ? null : i + 1;
  }

  /** Community weight estimate for a mod on a base, or null when unknown. */
  weightOf(mod: ModDef, base: BaseItem): number | null {
    if (!base.weightPage) return null;
    const w = this.raw.weightPages[base.weightPage]?.weights[mod.id];
    if (w === undefined) return null;
    if (w <= 1) return w; // placeholder: keep it flagged as unknown
    return w * (this.weightAdjust.get(`${base.weightPage}|${mod.id}`) ?? 1);
  }

  /** Replaces the learned weight multipliers and clears cached pools. */
  setWeightAdjust(adjust: Map<string, number>) {
    this.weightAdjust = adjust;
    this.memo.clear();
  }

  /** Essences, alloys and liquid emotions usable on this base, with their mod definitions. */
  craftsForBase(base: BaseItem): Array<GuaranteedCraft & { mod: ModDef }> {
    if (!base.weightPage) return [];
    const crafts = this.raw.weightPages[base.weightPage]?.crafts ?? [];
    const out: Array<GuaranteedCraft & { mod: ModDef }> = [];
    for (const c of crafts) {
      const mod = this.modsById.get(c.modId);
      if (mod) out.push({ ...c, mod });
    }
    return out;
  }

  /** Mods that can only come from crafts on this base (not on the natural tier ladders). */
  craftOnlyModsForBase(base: BaseItem): ModDef[] {
    const natural = new Set(this.modsForBase(base).map((m) => m.id));
    const seen = new Set<string>();
    return this.craftsForBase(base)
      .map((c) => c.mod)
      .filter((m) => !natural.has(m.id) && !seen.has(m.id) && (seen.add(m.id), true));
  }

  findBase(name: string): BaseItem | undefined {
    return this.basesByName.get(name);
  }

  /** Mods with a given affix name and side that can spawn on the base. */
  modsByAffixName(base: BaseItem, name: string, side: Side | null): ModDef[] {
    return this.modsForBase(base).filter((m) => m.name === name && (side === null || m.side === side));
  }
}

export function ladderKey(m: ModDef): string {
  return `${m.domain}|${m.side}|${m.type}`;
}
