/**
 * Parses item text copied from PoE2 (Ctrl+C or Ctrl+Alt+C "advanced mod descriptions").
 * Format reference: docs/CRAFTING_RULES.md §7 and Exiled Exchange 2's parser (MIT).
 */
import type { GameData } from "./data";
import { displayModText } from "./text";
import type { ItemMod, ItemState, Rarity, Side } from "./types";

const SEP = /^-{8,}$/;
const HEADER =
  /^\{\s*(?:(Fractured|Desecrated|Crafted)\s+)?(Prefix|Suffix)\s+Modifier(?:\s+"([^"]*)")?(?:\s+\(Tier:\s*(\d+)\))?(?:\s+[—-]\s+(.*?))?\s*\}$/;
const OTHER_HEADER = /^\{\s*(Implicit Modifier|Corruption Enhancement|Enhancement|Unique Modifier|Corrupted Implicit Modifier)[^}]*\}$/;
const UNREVEALED = /^(?:\{\s*)?Desecrated (Prefix|Suffix)(?:\s*Modifier)?(?:\s*\})?$/;
const SUFFIX_FLAG = /\s*\((fractured|desecrated|crafted|rune|added rune|enchant|implicit|augmented|unmet)\)\s*$/i;

function rolledNumbers(line: string): number[] {
  // Drop "(min-max)" ranges first, then read the remaining numbers: "+8(5-8)" -> [8]
  const noRanges = line.replace(/\((?:[-+]?\d+(?:\.\d+)?)\s*[-–—]\s*(?:[-+]?\d+(?:\.\d+)?)\)/g, "");
  const out: number[] = [];
  for (const m of noRanges.matchAll(/[-+]?\d+(?:[.,]\d+)?/g)) out.push(Number(m[0].replace(",", "")));
  return out;
}

function stripFlags(line: string): { text: string; flags: Set<string> } {
  const flags = new Set<string>();
  let text = line;
  for (;;) {
    const m = SUFFIX_FLAG.exec(text);
    if (!m) break;
    flags.add(m[1]!.toLowerCase());
    text = text.slice(0, m.index);
  }
  return { text: text.trim(), flags };
}

function emptyItem(): ItemState {
  return {
    itemClass: null, rarity: null, name: null, baseName: null, baseId: null, itemLevel: null, quality: null,
    sockets: 0, corrupted: false, doubleCorrupted: false, sanctified: false, mirrored: false, fracturedItem: false,
    unidentified: false, implicits: [], enchants: [], runeLines: [], explicits: [], advanced: false, warnings: [],
  };
}

export function parseItemText(text: string, data?: GameData): ItemState {
  const item = emptyItem();
  const lines = text.replace(/\r/g, "").split("\n").map((l) => l.trim());
  const sections: string[][] = [[]];
  for (const l of lines) {
    if (SEP.test(l)) sections.push([]);
    else if (l) sections[sections.length - 1]!.push(l);
  }

  // Header section: Item Class, Rarity, name lines.
  const head = sections[0] ?? [];
  const nameLines: string[] = [];
  for (const l of head) {
    if (l.startsWith("Item Class:")) item.itemClass = l.slice(11).trim();
    else if (l.startsWith("Rarity:")) item.rarity = l.slice(7).trim() as Rarity;
    else nameLines.push(l);
  }
  if (item.rarity === "Rare" || item.rarity === "Unique") {
    item.name = nameLines[0] ?? null;
    item.baseName = nameLines[1] ?? nameLines[0] ?? null;
  } else {
    item.baseName = nameLines[0] ?? null;
  }

  let current: ItemMod | null = null;
  let mode: "explicit" | "implicit" | "enchant" | null = null;

  for (const sec of sections.slice(1)) {
    for (const raw of sec) {
      const l = raw;
      let m: RegExpExecArray | null;
      if ((m = /^Item Level:\s*(\d+)/.exec(l))) { item.itemLevel = Number(m[1]); continue; }
      if ((m = /^Quality(?:\s*\([^)]*\))?:\s*\+?(\d+)%/.exec(l))) { item.quality = Number(m[1]); continue; }
      if ((m = /^Sockets:\s*(.*)$/.exec(l))) { item.sockets = m[1]!.split(/\s+/).filter(Boolean).length; continue; }
      if (l === "Corrupted") { item.corrupted = true; continue; }
      if (l === "Twice Corrupted") { item.corrupted = true; item.doubleCorrupted = true; continue; }
      if (l === "Sanctified") { item.sanctified = true; continue; }
      if (l === "Mirrored") { item.mirrored = true; continue; }
      if (l === "Fractured Item") { item.fracturedItem = true; continue; }
      if (l === "Unidentified") { item.unidentified = true; continue; }
      if (/^(Requires|Item Level|Stack Size|Note|Level|Physical Damage|Elemental Damage|Chaos Damage|Critical Hit Chance|Attacks per Second|Reload Time|Armour|Evasion Rating|Energy Shield|Block chance|Spirit|Charm Slots|Limited to|Radius|Recovers|Consumes|Currently has)/.test(l) && !current) {
        continue;
      }

      if ((m = HEADER.exec(l))) {
        item.advanced = true;
        mode = "explicit";
        const kind = m[1]?.toLowerCase();
        current = {
          modId: null, side: m[2]!.toLowerCase() as Side, name: m[3] ?? null, tier: m[4] ? Number(m[4]) : null,
          tags: m[5] ? m[5].split(",").map((t) => t.trim()).filter(Boolean) : [],
          lines: [], values: [], fractured: kind === "fractured", desecrated: kind === "desecrated",
          crafted: kind === "crafted", unrevealed: false,
        };
        item.explicits.push(current);
        continue;
      }
      if ((m = UNREVEALED.exec(l))) {
        current = null;
        item.explicits.push({
          modId: null, side: m[1]!.toLowerCase() as Side, name: null, tier: null, tags: [], lines: [], values: [],
          fractured: false, desecrated: true, crafted: false, unrevealed: true,
        });
        continue;
      }
      if ((m = OTHER_HEADER.exec(l))) {
        item.advanced = true;
        current = null;
        mode = /Implicit/.test(m[1]!) ? "implicit" : "enchant";
        continue;
      }

      const { text: stat, flags } = stripFlags(l);
      if (flags.has("rune") || flags.has("added rune")) { item.runeLines.push(stat); continue; }
      if (flags.has("enchant")) { item.enchants.push(stat); continue; }
      if (flags.has("implicit") || mode === "implicit") { item.implicits.push(stat); continue; }
      if (mode === "enchant") { item.enchants.push(stat); continue; }

      if (current) {
        current.lines.push(stat);
        current.values.push(...rolledNumbers(stat));
        if (flags.has("fractured")) current.fractured = true;
        if (flags.has("desecrated")) current.desecrated = true;
        if (flags.has("crafted")) current.crafted = true;
      } else if (looksLikeModLine(stat) && sec !== sections[0]) {
        // Plain Ctrl+C: no headers. Keep the line; sides/tiers are matched later if possible.
        item.explicits.push({
          modId: null, side: null, name: null, tier: null, tags: [], lines: [stat], values: rolledNumbers(stat),
          fractured: flags.has("fractured"), desecrated: flags.has("desecrated"), crafted: flags.has("crafted"),
          unrevealed: false,
        });
      }
    }
    // A section boundary ends any open modifier block.
    current = null;
    if (mode !== "explicit") mode = null;
  }

  if (!item.advanced && item.explicits.length > 0) {
    item.warnings.push("not_advanced_copy"); // tiers and sides need Ctrl+Alt+C
  }
  if (data) resolveAgainstData(item, data);
  return item;
}

function looksLikeModLine(l: string): boolean {
  return /\d|to |increased|reduced|more|less|chance|Adds/i.test(l) && !/^[A-Z][a-z]+(?: [A-Z][a-z]+)*:/.test(l);
}

/** Matches base type and each explicit mod to RePoE definitions. */
export function resolveAgainstData(item: ItemState, data: GameData): void {
  if (item.baseName) {
    let base = data.findBase(item.baseName);
    if (!base && (item.rarity === "Magic" || item.rarity === "Normal")) {
      // Magic names wrap the base ("Shocking Rider Bow of Radiance"); normal items may say "Superior X".
      let best: string | null = null;
      for (const name of data.basesByName.keys()) {
        if (item.baseName.includes(name) && (!best || name.length > best.length)) best = name;
      }
      if (best) base = data.findBase(best);
    }
    if (base) {
      item.baseId = base.id;
      item.baseName = base.name;
      // The game text says "Rings", "Body Armours", "Bows"; the rules use the data's class names
      // ("Ring", "Body Armour", "Bow"), as simulated items do.
      item.itemClass = base.itemClass;
    } else item.warnings.push("unknown_base");
  }
  const base = item.baseId ? data.basesById.get(item.baseId) : undefined;
  if (!base) return;

  for (const em of item.explicits) {
    if (em.unrevealed) continue;
    if (!em.name) {
      matchByText(em, base, data);
      if (!em.modId && em.lines.length) item.warnings.push(`unmatched_mod:${em.lines[0]}`);
      continue;
    }
    const domainPref = em.desecrated ? "desecrated" : "item";
    let candidates = data.modsByAffixName(base, em.name, em.side);
    if (candidates.length === 0 && em.crafted) {
      candidates = data.craftOnlyModsForBase(base).filter((m) => m.name === em.name);
    }
    if (candidates.length === 0 && em.desecrated) candidates = data.modsByAffixName(base, em.name, em.side);
    if (candidates.length > 1) {
      const sameDomain = candidates.filter((c) => c.domain === domainPref);
      if (sameDomain.length) candidates = sameDomain;
    }
    // One affix name can cover several stats ("Reinforced": flat Armour or % Armour): the text decides.
    if (candidates.length && em.lines.length) {
      const shape = em.lines.map(statShape).join(" | ");
      const sameText = candidates.filter((c) => displayModText(c.text).split("\n").map(statShape).join(" | ") === shape);
      if (sameText.length) candidates = sameText;
      else {
        const byText: ItemMod = { ...em, modId: null, tier: null };
        matchByText(byText, base, data);
        const alt = byText.modId ? data.modsById.get(byText.modId) : undefined;
        if (alt) candidates = [alt];
      }
    }
    if (candidates.length > 1 && em.values.length) {
      // Pick the candidate whose stat ranges contain the rolled values.
      const fits = candidates.filter((c) => valuesFit(c.stats, em.values));
      if (fits.length) candidates = fits;
    }
    if (candidates.length > 1 && em.tier !== null) {
      const byTier = candidates.filter((c) => data.tierOf(c, base) === em.tier);
      if (byTier.length) candidates = byTier;
    }
    let pick = candidates[0];
    // The affix name points at a tier whose range doesn't hold the rolled value (renamed or shifted
    // tiers between the game and the data): trust the stat text and value for the mod. The tier shown
    // stays the game's header.
    if (pick && em.values.length && !valuesFit(pick.stats, em.values)) {
      const byText: ItemMod = { ...em, modId: null, tier: null };
      matchByText(byText, base, data);
      const alt = byText.modId ? data.modsById.get(byText.modId) : undefined;
      if (alt && valuesFit(alt.stats, em.values)) pick = alt;
    }
    if (pick) {
      em.modId = pick.id;
      em.side = pick.side;
      if (em.tier === null) em.tier = data.tierOf(pick, base);
    } else {
      matchByText(em, base, data);
      if (!em.modId) item.warnings.push(`unmatched_mod:${em.name}`);
    }
  }
}

/** Normalises stat text so "+65(61-73) to maximum Energy Shield" and "+(61-73) to maximum Energy Shield" compare equal. */
export function statShape(line: string): string {
  return line
    .replace(/\((?:[-+]?\d+(?:\.\d+)?)\s*[-–—]\s*(?:[-+]?\d+(?:\.\d+)?)\)/g, "#")
    .replace(/\d+(?:[.,]\d+)?/g, "#")
    .replace(/#+/g, "#")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function matchByText(em: ItemMod, base: import("./types").BaseItem, data: GameData): void {
  if (!em.lines.length) return;
  const shapes = em.lines.map(statShape).join(" | ");
  let candidates = [...data.modsForBase(base), ...(em.crafted ? data.craftOnlyModsForBase(base) : [])].filter(
    (m) => (em.side === null || m.side === em.side) && displayModText(m.text).split("\n").map(statShape).join(" | ") === shapes,
  );
  if (candidates.length === 0) return;
  const domain = em.desecrated ? "desecrated" : "item";
  const sameDomain = candidates.filter((c) => c.domain === domain);
  if (sameDomain.length) candidates = sameDomain;
  if (em.values.length) {
    const fits = candidates.filter((c) => valuesFit(c.stats, em.values));
    if (fits.length) candidates = fits;
  }
  if (em.tier !== null) {
    const byTier = candidates.filter((c) => data.tierOf(c, base) === em.tier);
    if (byTier.length) candidates = byTier;
  }
  // Prefer the highest tier whose range contains the values (lowest ladder index).
  candidates.sort((a, b) => (data.tierOf(a, base) ?? 99) - (data.tierOf(b, base) ?? 99));
  const pick = candidates[candidates.length > 1 && em.values.length ? candidates.length - 1 : 0];
  const exact = candidates.find((c) => valuesFit(c.stats, em.values) && c.stats.every((s, i) => em.values[i] === undefined || (em.values[i]! >= Math.min(s.min, s.max) && em.values[i]! <= Math.max(s.min, s.max))));
  const chosen = exact ?? pick;
  if (!chosen) return;
  em.modId = chosen.id;
  em.side = chosen.side;
  if (em.tier === null) em.tier = data.tierOf(chosen, base);
}

function valuesFit(stats: { min: number; max: number }[], values: number[]): boolean {
  const ranges = stats.filter((s) => !(s.min === 0 && s.max === 0));
  if (!ranges.length) return true;
  // Values appear in stat order; tolerate quality-scaled numbers by allowing 30% headroom.
  return values.slice(0, ranges.length).every((v, i) => {
    const r = ranges[i];
    if (!r) return true;
    const lo = Math.min(r.min, r.max);
    const hi = Math.max(r.min, r.max);
    return Math.abs(v) >= Math.abs(lo) * 0.99 && Math.abs(v) <= Math.abs(hi) * 1.3 + 1;
  });
}
