/**
 * Resistance Fluxes (Blazing / Chilling / Crackling / Void Flux), magic or rare items.
 * 1.0 game text (poe2db): "Transforms a random Fire or Lightning Resistance modifier on an item to an
 * equivalent Cold Resistance modifier" (Chilling; the others likewise). Before 1.0 they transformed every
 * matching modifier (`RULES.fluxTransformsAll`).
 * "Equivalent" is read as the same tier position counted from the top of the ladder on this base
 * (fire/cold/lightning ladders have identical values; chaos has fewer tiers, so it is an estimate there).
 * Fractured modifiers can't be changed, so they are never picked.
 */
import { ladderKey, type GameData } from "./data";
import { RULES } from "./rules";
import type { BaseItem, ItemMod, ItemState, ModDef } from "./types";

export type FluxKey = "flux_fire" | "flux_cold" | "flux_lightning" | "flux_chaos";

/** Mod type each flux produces, and the mod types it can transform. */
export const FLUXES: Record<FluxKey, { to: string; from: string[] }> = {
  flux_fire: { to: "FireResistance", from: ["ColdResistance", "LightningResistance"] },
  flux_cold: { to: "ColdResistance", from: ["FireResistance", "LightningResistance"] },
  flux_lightning: { to: "LightningResistance", from: ["FireResistance", "ColdResistance"] },
  flux_chaos: { to: "ChaosResistance", from: ["FireResistance", "ColdResistance", "LightningResistance"] },
};

export function isFlux(key: string): key is FluxKey {
  return key in FLUXES;
}

/** Mods on the item a flux can pick (revealed, not fractured, of a source type). */
export function fluxSources(data: GameData, item: ItemState, key: FluxKey): ItemMod[] {
  const from = FLUXES[key].from;
  return item.explicits.filter((m) => {
    if (m.fractured || m.unrevealed || !m.modId) return false;
    const def = data.modsById.get(m.modId);
    return !!def && def.domain === "item" && from.includes(def.type);
  });
}

/** The mod a source mod becomes (same tier position on this base), or null. */
export function fluxResult(data: GameData, base: BaseItem, m: ItemMod, key: FluxKey): ModDef | null {
  const def = m.modId ? data.modsById.get(m.modId) : undefined;
  if (!def) return null;
  const ladders = data.ladders(base);
  const src = ladders.get(ladderKey(def));
  const dst = ladders.get(`item|${def.side}|${FLUXES[key].to}`);
  if (!src || !dst?.length) return null;
  const i = src.findIndex((x) => x.id === def.id);
  if (i < 0) return null;
  // Same position from the top; a shorter ladder (chaos) keeps the relative position.
  const j = src.length === dst.length ? i : Math.min(dst.length - 1, Math.round((i * (dst.length - 1)) / Math.max(1, src.length - 1)));
  return dst[j] ?? null;
}

/** Can this flux be used (magic/rare, a source mod present, the item has no mod of the produced type)? */
export function canFlux(data: GameData, item: ItemState, key: FluxKey): boolean {
  if (!RULES.steps[key] || item.corrupted) return false;
  if (item.rarity !== "Magic" && item.rarity !== "Rare") return false;
  const to = FLUXES[key].to;
  if (item.explicits.some((m) => m.modId && data.modsById.get(m.modId)?.type === to)) return false;
  return fluxSources(data, item, key).length > 0;
}

/** Applies a flux: one random source mod (or all, before 1.0) becomes the equivalent produced mod. */
export function applyFlux(data: GameData, base: BaseItem, item: ItemState, key: FluxKey, r: () => number, toItemMod: (m: ModDef, from: ItemMod) => ItemMod): ItemState {
  const sources = fluxSources(data, item, key);
  if (!sources.length) return item;
  const picked = RULES.fluxTransformsAll ? sources : [sources[Math.floor(r() * sources.length)]!];
  return {
    ...item,
    explicits: item.explicits.map((m) => {
      if (!picked.includes(m)) return m;
      const res = fluxResult(data, base, m, key);
      return res ? toItemMod(res, m) : m;
    }),
  };
}
