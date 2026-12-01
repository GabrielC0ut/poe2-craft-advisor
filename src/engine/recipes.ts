/**
 * Recipe library: proven crafts from docs/reports/*recipes* encoded as targets + steps.
 * Targets are matched to the game data by stat shape, so they survive tier renumbering.
 */
import { GameData, ladderKey } from "./data";
import { statShape } from "./parser";
import { displayModText } from "./text";
import type { Side } from "./types";
import type { Target, TargetMod } from "./target";

export type LuckClass = "deterministic" | "low" | "medium" | "gamble" | "lottery";
export type Technique = "easy" | "moderate" | "advanced" | "expert";

export interface RecipeTargetSpec {
  side: Side;
  /** Stat shape of the family's first line, e.g. "#% increased physical damage". */
  shape: string;
  maxTier: number;
  required: boolean;
  desecrated?: boolean;
}

export interface Recipe {
  id: string;
  name: string;
  base: string;
  itemLevel: number;
  luck: LuckClass;
  technique: Technique;
  /** English item names used per attempt (for pricing). */
  materials: string[];
  steps: string[];
  sell: string;
  source: string;
  sourceUrl: string;
  confidence: "high" | "medium" | "low";
  targets: RecipeTargetSpec[];
  /** Special guide flow; default is the normal step-by-step guide. */
  mode?: "putrefaction";
}

export const RECIPES: Recipe[] = [
  {
    id: "AR-putrefaction-es-helmet",
    mode: "putrefaction",
    name: "Putrefaction ES helmet (bulk)",
    base: "Ancestral Tiara",
    itemLevel: 82,
    luck: "gamble",
    technique: "easy",
    materials: ["Omen of Putrefaction", "Preserved Rib", "Omen of Abyssal Echoes"],
    steps: [
      "Buy ilvl 82 Ancestral Tiara bases (not corrupted, no desecrated mod); make them rare.",
      "20% quality with Armourer's Scraps; add the socket first (the item gets corrupted).",
      "Omen of Putrefaction + Preserved Rib → 6 unrevealed mods.",
      "Reveal at the Well of Souls, prefixes first. Use Abyssal Echoes only after a good first prefix.",
      "Keep flat ES + % ES (T1–T3); suffixes: crit chance > rarity > +2 minions > resists.",
    ],
    sell: "450+ ES with crit sells far above 446 ES. Undercut 10–20% if similar items sit 8–12 h.",
    source: "XTheFarmerX",
    sourceUrl: "https://www.youtube.com/watch?v=mgylemFtDzM",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "+# to maximum energy shield", maxTier: 3, required: true },
      { side: "prefix", shape: "#% increased energy shield", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased critical hit chance", maxTier: 2, required: false },
    ],
  },
  {
    id: "AW-budget-phys-bow",
    name: "Budget physical bow (league start)",
    base: "Obliterator Bow",
    itemLevel: 75,
    luck: "low",
    technique: "easy",
    materials: ["Greater Essence of Abrasion", "Preserved Jawbone", "Omen of Dextral Necromancy", "Omen of Abyssal Echoes", "Greater Exalted Orb", "Omen of Greater Exaltation"],
    steps: [
      "Buy a magic bow with high % physical damage.",
      "Greater Essence of Abrasion → rare with guaranteed flat physical damage.",
      "Omen of Dextral Necromancy (+ Omen of the Liege) + Preserved Jawbone; Echoes active before revealing.",
      "Reveal attack speed at the Well of Souls.",
      "Omen of Greater Exaltation + Greater Exalted Orb to fill.",
    ],
    sell: "Reported 4–5 div for 1–2 div spent. Reforge three failed bows of the same base.",
    source: "XTheFarmerX / Fubgun",
    sourceUrl: "https://www.youtube.com/watch?v=1OAQs3PpI7Y",
    confidence: "high",
    targets: [
      { side: "prefix", shape: "#% increased physical damage", maxTier: 3, required: true },
      { side: "prefix", shape: "adds # to # physical damage", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased attack speed", maxTier: 3, required: true },
    ],
  },
  {
    id: "CW-wand-crit-cast",
    name: "Spell wand: crit + cast speed",
    base: "Dueling Wand",
    itemLevel: 82,
    luck: "medium",
    technique: "advanced",
    materials: ["Greater Essence of Seeking", "Astrid's Creativity", "Transcendent Alloy", "Omen of Sinistral Crystallisation", "Perfect Exalted Orb"],
    steps: [
      "Magic wand with +levels to your element (or all spells).",
      "Greater Essence of Seeking → guaranteed spell crit suffix.",
      "Socket Astrid's Creativity (second crafted mod).",
      "Omen of Sinistral Crystallisation + Transcendent Alloy (cast speed; blocks flat mana).",
      "Perfect Exalted Orb for spell damage / gain as extra.",
    ],
    sell: "Budget ~30 div → 300–400 div; two-socket high end 600–800 div (creator figures).",
    source: "XTheFarmerX",
    sourceUrl: "https://www.youtube.com/watch?v=SlwiQGb5l4U",
    confidence: "medium",
    targets: [
      { side: "suffix", shape: "#% increased critical hit chance for spells", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased cast speed", maxTier: 3, required: true },
      { side: "prefix", shape: "#% increased spell damage", maxTier: 3, required: true },
    ],
  },
  {
    id: "AR-ms-res-boots",
    name: "Movement speed boots with resists",
    base: "Sandsworn Sandals",
    itemLevel: 82,
    luck: "medium",
    technique: "easy",
    materials: ["Greater Essence of Insulation", "Greater Exalted Orb", "Omen of Dextral Exaltation"],
    steps: [
      "Buy magic boots with 30%+ movement speed and a resist.",
      "Greater Essence (resist or life) instead of a Regal.",
      "Exalt the open side with a side omen.",
      "Optional: Preserved Rib desecration (lands on a suffix) for the last slot.",
    ],
    sell: "35% MS + 2 good resists is the common buyer filter.",
    source: "maxroll",
    sourceUrl: "https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2",
    confidence: "high",
    targets: [
      { side: "prefix", shape: "#% increased movement speed", maxTier: 2, required: true },
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 3, required: false },
      { side: "suffix", shape: "+#% to cold resistance", maxTier: 3, required: false },
      { side: "suffix", shape: "+#% to lightning resistance", maxTier: 3, required: false },
    ],
  },
  {
    id: "JW-life-res-ring",
    name: "Life + resist ring (catalyst)",
    base: "Gold Ring",
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
    materials: ["Greater Essence of Insulation", "Omen of Catalysing Exaltation", "Omen of Sinistral Exaltation", "Exalted Orb"],
    steps: [
      "Magic ring with a good resist.",
      "Greater Essence of Insulation → second resist.",
      "Flesh catalyst to quality, then Omen of Catalysing Exaltation + Omen of Sinistral Exaltation + Exalt for life.",
      "Re-apply quality before each catalysing slam.",
    ],
    sell: "Life + double/triple res rings sell steadily mid-league.",
    source: "maxroll",
    sourceUrl: "https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2",
    confidence: "high",
    targets: [
      { side: "prefix", shape: "+# to maximum life", maxTier: 3, required: true },
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 3, required: true },
      { side: "suffix", shape: "+#% to lightning resistance", maxTier: 3, required: true },
    ],
  },
  {
    id: "JL-crit-jewel",
    name: "Crit jewel (Emerald)",
    base: "Emerald",
    itemLevel: 82,
    luck: "gamble",
    technique: "expert",
    materials: ["Chaos Orb", "Potent Liquid Contempt", "Preserved Cranium", "Omen of Abyssal Echoes", "Potent Liquid Ferocity"],
    steps: [
      "Buy or fracture 20% crit damage.",
      "Chaos for increased crit chance (suffix).",
      "Potent Liquid Contempt for +1 suffix allowed (may remove a mod).",
      "Preserved Cranium + Echoes (+ Omen of Light retries) for attack speed.",
      "Remove the extra prefix, Chaos a good prefix, finish with Potent Liquid Ferocity (50/50).",
    ],
    sell: "Cost ~50–150 div per finished 5-mod jewel (creator figures).",
    source: "Fubgun",
    sourceUrl: "https://www.youtube.com/watch?v=NK-Oat_OtgQ",
    confidence: "medium",
    targets: [
      { side: "suffix", shape: "#% increased critical damage bonus for attack damage", maxTier: 1, required: true },
      { side: "suffix", shape: "#% increased critical hit chance for attacks", maxTier: 1, required: true },
    ],
  },
];

/** Builds a target from a recipe; specs that match nothing on the base are skipped. */
export function recipeToTarget(data: GameData, recipe: Recipe): { target: Target | null; unmatched: string[] } {
  const base = data.findBase(recipe.base);
  if (!base) return { target: null, unmatched: [recipe.base] };
  const ladders = data.ladders(base);
  const mods: TargetMod[] = [];
  const unmatched: string[] = [];
  for (const spec of recipe.targets) {
    let found: TargetMod | null = null;
    for (const [key, ladder] of ladders) {
      const top = ladder.find((m) => m.level <= recipe.itemLevel);
      if (!top || top.side !== spec.side) continue;
      if ((top.domain === "desecrated") !== !!spec.desecrated) continue;
      const firstLine = displayModText(top.text).split("\n")[0] ?? "";
      const lines = displayModText(top.text).split("\n").length;
      if (lines === 1 && statShape(firstLine) === spec.shape) {
        const tiers = ladder.filter((m) => m.level <= recipe.itemLevel).length;
        found = { family: key, side: spec.side, maxTier: Math.min(spec.maxTier, tiers), required: spec.required, label: displayModText(top.text) };
        break;
      }
    }
    if (found && !mods.some((m) => m.family === found!.family)) mods.push(found);
    else if (!found) unmatched.push(spec.shape);
  }
  return {
    target: mods.length
      ? { name: recipe.name, baseId: base.id, itemLevel: recipe.itemLevel, mods, recipeId: recipe.id, ...(recipe.mode ? { mode: recipe.mode } : {}) }
      : null,
    unmatched,
  };
}

export { ladderKey };
