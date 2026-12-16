/** Builds trade-site stat filters for an item or a target (matched to trade stats by stat shape). */
import type { GameData } from "./data";
import { statShape } from "./parser";
import { displayModText } from "./text";
import type { Target } from "./target";
import type { ItemState } from "./types";

export interface StatFilterSpec {
  line: string;
  min: number | null;
}

/** Filters for the item as it is: each explicit line, min = 90% of the rolled value (rounded down). */
export function filtersForItem(item: ItemState): StatFilterSpec[] {
  const out: StatFilterSpec[] = [];
  for (const m of item.explicits) {
    if (m.unrevealed) continue;
    for (const line of m.lines) {
      const v = line.replace(/\([^)]*\)/g, "").match(/\d+(?:\.\d+)?/);
      out.push({ line, min: v ? Math.floor(Number(v[0]) * 0.9) : null });
    }
  }
  return out;
}

/** Filters for a target: each required mod at the minimum of its worst acceptable tier. */
export function filtersForTarget(data: GameData, target: Target): StatFilterSpec[] {
  const base = data.basesById.get(target.baseId);
  if (!base) return [];
  const out: StatFilterSpec[] = [];
  for (const tm of target.mods) {
    if (!tm.required) continue;
    const ladder = data.ladders(base).get(tm.family)?.filter((m) => m.level <= target.itemLevel) ?? [];
    const worst = ladder[Math.min(tm.maxTier, ladder.length) - 1] ?? ladder[0];
    if (!worst) continue;
    const line = displayModText(worst.text).split("\n")[0] ?? "";
    out.push({ line, min: worst.stats[0] ? Math.min(worst.stats[0].min, worst.stats[0].max) : null });
  }
  return out;
}

/**
 * Trade stat matching. The trade site writes most stats without the "+" ("# to maximum Life") and
 * negative stats as "increased" with a negative value ("#% increased Duration of Bleeding on You"),
 * while item text says "+52 to maximum Life" / "41% reduced Duration of Bleeding on You".
 */
export function tradeShape(line: string): string {
  return statShape(line).replace(/(^|\s)\+#/g, "$1#");
}

/** Last-resort shape: singular words, "an additional" = "# additional" ("Loads an additional bolt"). */
function looseShape(shape: string): string {
  return "~" + shape.replace(/\ban additional\b/g, "# additional").replace(/\+#/g, "#").replace(/(\w{3,})s\b/g, "$1");
}

/** Index of trade stat shapes -> ids (exact shape first, then the "+"-less shape, then loose). */
export function buildStatIndex(entries: Array<{ id: string; text: string }>): Map<string, string> {
  const index = new Map<string, string>();
  for (const shape of [statShape, tradeShape, (t: string) => looseShape(tradeShape(t))]) {
    for (const e of entries) if (!index.has(shape(e.text))) index.set(shape(e.text), e.id);
  }
  return index;
}

const FLIPS: Array<[RegExp, string]> = [
  [/\breduced\b/, "increased"],
  [/\bless\b/, "more"],
];

/** Trade filter for one line, or null when the site has no such stat. "reduced" lines flip sign. */
export function matchTradeStat(
  index: Map<string, string>,
  line: string,
  min: number | null,
  max: number | null = null,
): { id: string; value: { min?: number; max?: number } } | null {
  const value = (lo: number | null, hi: number | null) => ({ ...(lo !== null ? { min: lo } : {}), ...(hi !== null ? { max: hi } : {}) });
  const direct = index.get(statShape(line)) ?? index.get(tradeShape(line)) ?? index.get(looseShape(tradeShape(line)));
  if (direct) return { id: direct, value: value(min, max) };
  const shape = tradeShape(line);
  for (const [re, to] of FLIPS) {
    if (!re.test(shape)) continue;
    const id = index.get(shape.replace(re, to));
    // "at least 41% reduced" = "at most -41% increased".
    if (id) return { id, value: value(max === null ? null : -max, min === null ? null : -min) };
  }
  return null;
}

/** A listed item as the trade site shows it (for the hover preview in the price check). */
export interface ListingItem {
  name: string;
  typeLine: string;
  rarity: string;
  ilvl: number | null;
  corrupted: boolean;
  icon: string | null;
  /** Properties as "Name: value" (Armour, Physical Damage, Quality...). */
  properties: string[];
  implicits: string[];
  enchants: string[];
  runes: string[];
  fractured: string[];
  explicits: string[];
  desecrated: string[];
  crafted: string[];
}

/** Raw trade "fetch" item -> ListingItem (markup like [Tag|Text] removed). */
export function toListingItem(raw: Record<string, unknown> | undefined): ListingItem | null {
  if (!raw) return null;
  const mods = (k: string) => ((raw[k] as string[] | undefined) ?? []).flatMap((l) => displayModText(l).split("\n"));
  const props = ((raw.properties as Array<{ name: string; values?: Array<[string, number]> }> | undefined) ?? []).map((p) => {
    const name = displayModText(p.name);
    const vals = (p.values ?? []).map((v) => v[0]);
    if (!vals.length) return name;
    // "{0}" placeholders: "Grants {0} Life", otherwise "Name: value".
    return /\{\d\}/.test(name) ? name.replace(/\{(\d)\}/g, (_a, i: string) => vals[Number(i)] ?? "") : `${name}: ${vals.join(", ")}`;
  });
  return {
    name: String(raw.name ?? ""),
    typeLine: String(raw.typeLine ?? raw.baseType ?? ""),
    rarity: String(raw.rarity ?? ""),
    ilvl: typeof raw.ilvl === "number" ? raw.ilvl : null,
    corrupted: raw.corrupted === true,
    icon: typeof raw.icon === "string" ? raw.icon : null,
    properties: props,
    implicits: mods("implicitMods"),
    enchants: mods("enchantMods"),
    runes: mods("runeMods"),
    fractured: mods("fracturedMods"),
    explicits: mods("explicitMods"),
    desecrated: mods("desecratedMods"),
    crafted: mods("craftedMods"),
  };
}

/** My line with the same stat as a listed line ("+52 to maximum Life" vs "+80 to maximum Life"), or null. */
export function sameStat(line: string, mine: string[]): string | null {
  const shape = tradeShape(line.replace(/\([^)]*\)/g, ""));
  return mine.find((m) => tradeShape(m.replace(/\([^)]*\)/g, "")) === shape) ?? null;
}
