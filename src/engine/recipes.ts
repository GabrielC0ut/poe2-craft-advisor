/**
 * Recipe library: proven crafts from docs/reports/*recipes* encoded as targets + steps.
 * Targets are matched to the game data by stat shape, so they survive tier renumbering.
 */
import watchRecipes from "./build-watch.json";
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
  /** Buy the base with this mod already on it (fractured or not). */
  start?: "bought" | "fractured";
}

export type Audience = "all" | "caster" | "attack" | "bow" | "monk";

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
  /** Who wears this item (for demand from class popularity). */
  audience?: Audience;
  /** Recipes made by the route optimizer keep their exact target. */
  customTarget?: Target;
}

export const RECIPES: Recipe[] = [
  {
    id: "AR-putrefaction-es-helmet",
    audience: "caster",
    ...watchRecipes["AR-putrefaction-es-helmet"],
    mode: "putrefaction",
    itemLevel: 82,
    luck: "gamble",
    technique: "easy",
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
    audience: "bow",
    ...watchRecipes["AW-budget-phys-bow"],
    itemLevel: 75,
    luck: "low",
    technique: "easy",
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
    audience: "caster",
    ...watchRecipes["CW-wand-crit-cast"],
    itemLevel: 82,
    luck: "medium",
    technique: "advanced",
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
    audience: "all",
    ...watchRecipes["AR-ms-res-boots"],
    itemLevel: 82,
    luck: "medium",
    technique: "easy",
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
    audience: "all",
    ...watchRecipes["JW-life-res-ring"],
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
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
    audience: "attack",
    ...watchRecipes["JL-crit-jewel"],
    itemLevel: 82,
    luck: "gamble",
    technique: "expert",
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
  {
    id: "KS-es-helmet-fractured-res",
    audience: "caster",
    name: "ES helmet on a fractured resist base",
    base: "Ancestral Tiara",
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
    materials: ["Chaos Orb", "Preserved Rib", "Omen of Abyssal Echoes", "Omen of Sinistral Necromancy"],
    steps: [
      "Buy an ilvl 82 helmet with a fractured T1 resistance (cheaper than fracturing yourself).",
      "Chaos spam the suffixes until a second good resistance.",
      "Prefixes: % ES and flat ES with Exalts (side omens); ilvl 82 keeps the pool clean.",
      "Preserved Rib + Sinistral Necromancy + Echoes for a hybrid ES prefix; Omen of Light removes a miss.",
    ],
    sell: "Creator: under 200 chaos in, sold for ~505 chaos.",
    source: "Keyson",
    sourceUrl: "https://www.youtube.com/watch?v=HQIfKiKzpaY",
    confidence: "medium",
    targets: [
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 2, required: true, start: "fractured" },
      { side: "suffix", shape: "+#% to cold resistance", maxTier: 3, required: true },
      { side: "prefix", shape: "#% increased energy shield", maxTier: 2, required: true },
      { side: "prefix", shape: "+# to maximum energy shield", maxTier: 3, required: false },
    ],
  },
  {
    id: "MB-caster-ring",
    audience: "caster",
    name: "Caster mana ring (fractured cast speed)",
    base: "Gold Ring",
    itemLevel: 82,
    luck: "gamble",
    technique: "advanced",
    materials: ["Chaos Orb", "Greater Exalted Orb", "Essence of the Breach", "Omen of Sinistral Crystallisation"],
    steps: [
      "Buy a ring with fractured cast speed (MazBro failed 16 fractures doing it himself).",
      "Exalt the open slot, then Essence of the Breach for +20% quality.",
      "Mana catalyst to 40% quality, then Chaos spam for T1 flat mana / T1 mana regeneration.",
      "Greater Exalt the last prefix; Sinistral Crystallisation + essence to fix a bad prefix.",
    ],
    sell: "Creator: ~100 div per ring, sold 190–500+ div. Settle for T2 when budgeting.",
    source: "MazBro",
    sourceUrl: "https://www.youtube.com/watch?v=o3Fh1DJmxBA",
    confidence: "medium",
    targets: [
      { side: "suffix", shape: "#% increased cast speed", maxTier: 2, required: true, start: "fractured" },
      { side: "prefix", shape: "+# to maximum mana", maxTier: 2, required: true },
      { side: "suffix", shape: "#% increased mana regeneration rate", maxTier: 2, required: true },
    ],
  },
  {
    id: "BT-plus-levels-wand",
    audience: "caster",
    name: "+levels spell wand under 100 div",
    base: "Dueling Wand",
    itemLevel: 80,
    luck: "medium",
    technique: "advanced",
    materials: ["Greater Essence of Sorcery", "Astrid's Creativity", "Transcendent Alloy", "Omen of Sinistral Exaltation", "Preserved Jawbone"],
    steps: [
      "Buy an ilvl 80 wand with +4 to all spell skills and no prefix (ilvl 80 keeps bad top tiers out).",
      "Greater Essence of Sorcery → rare with spell damage.",
      "Socket Astrid's Creativity (second crafted mod).",
      "Transcendent Alloy for cast speed; Sinistral Exaltation + Exalt for a prefix.",
      "Preserved Jawbone desecration for the last suffix.",
    ],
    sell: "Creator: base ~61 div, finished wand well above cost early league.",
    source: "Belton",
    sourceUrl: "https://www.youtube.com/watch?v=j0FeuX0NZQI",
    confidence: "medium",
    targets: [
      { side: "suffix", shape: "+# to level of all spell skills", maxTier: 1, required: true, start: "bought" },
      { side: "prefix", shape: "#% increased spell damage", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased cast speed", maxTier: 3, required: true },
    ],
  },
  {
    id: "DZ-spirit-vile-robe",
    audience: "caster",
    name: "Spirit ES Vile Robe (fractured spirit)",
    base: "Vile Robe",
    itemLevel: 82,
    luck: "gamble",
    technique: "expert",
    materials: ["Greater Exalted Orb", "Greater Chaos Orb", "Preserved Rib", "Omen of Abyssal Echoes", "Omen of Light"],
    steps: [
      "Fracture spirit first (or buy it fractured).",
      "Build ES prefixes with Greater Exalts and side omens.",
      "Desecrate a suffix (Rib + Echoes) for spirit reservation efficiency; Omen of Light removes misses.",
      "Fill resistances; quality and sockets last.",
    ],
    sell: "Creator: ~515 div spent, a similar robe sold for 999 div.",
    source: "Diztoh",
    sourceUrl: "https://www.youtube.com/watch?v=S0ZwZEHGwcI",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "+# to spirit", maxTier: 1, required: true, start: "fractured" },
      { side: "prefix", shape: "#% increased energy shield", maxTier: 2, required: true },
      { side: "prefix", shape: "+# to maximum energy shield", maxTier: 2, required: true },
      { side: "suffix", shape: "#% increased spirit reservation efficiency of skills", maxTier: 1, required: false, desecrated: true },
    ],
  },
  {
    id: "BT-spell-jewel",
    audience: "caster",
    name: "Spell crit jewel (Sapphire)",
    base: "Sapphire",
    itemLevel: 82,
    luck: "gamble",
    technique: "expert",
    materials: ["Chaos Orb", "Orb of Annulment", "Omen of Dextral Exaltation", "Exalted Orb"],
    steps: [
      "Fracture or buy crit damage first (only fracture top-tier crit).",
      "Annul down, then side-omen Exalts to force the missing side.",
      "Craft in batches of 5–10 jewels to smooth bad luck.",
    ],
    sell: "Creator: ~158 div average per finished jewel; batch of 527 div sold for 1,268 div.",
    source: "Belton",
    sourceUrl: "https://www.youtube.com/watch?v=YwahcwQF_HE",
    confidence: "medium",
    targets: [
      { side: "suffix", shape: "#% increased critical spell damage bonus", maxTier: 1, required: true, start: "fractured" },
      { side: "suffix", shape: "#% increased critical hit chance for spells", maxTier: 1, required: true },
      { side: "prefix", shape: "#% increased spell damage", maxTier: 1, required: true },
    ],
  },
  {
    id: "SS-spirit-projectile-amulet",
    audience: "bow",
    name: "Spirit + projectile amulet (fractured spirit)",
    base: "Gold Amulet",
    itemLevel: 82,
    luck: "gamble",
    technique: "expert",
    materials: ["Fracturing Orb", "Perfect Exalted Orb", "Omen of Sinistral Annulment", "Omen of Abyssal Echoes", "Omen of Sinistral Crystallisation"],
    steps: [
      "Buy a magic Gold Amulet (ilvl 79+) with spirit and +projectile levels; fracture spirit (1 in 3 with 3 mods).",
      "Exalt the suffixes first (rarity, global defences); Sinistral/Dextral Annulment removes misses on one side only.",
      "Perfect Exalt + Sinistral Crystallisation (with a defence catalyst) for the ES prefix; flat vs % is about 50/50.",
      "Stop at T2–T3 defences: pushing T1 costs hundreds more for little value.",
    ],
    sell: "Creator: ~30 div per fractured base; similar amulets listed ~166 div. Gold base matters (rarity implicit).",
    source: "Spicysushi",
    sourceUrl: "https://www.youtube.com/watch?v=6ASYwBaEpIY",
    confidence: "low",
    targets: [
      { side: "prefix", shape: "+# to spirit", maxTier: 2, required: true, start: "fractured" },
      { side: "suffix", shape: "+# to level of all projectile skills", maxTier: 2, required: true },
      { side: "prefix", shape: "#% increased maximum energy shield", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased rarity of items found", maxTier: 3, required: false },
    ],
  },
  {
    id: "MT-life-res-belt",
    audience: "all",
    name: "Life + resist belt",
    base: "Heavy Belt",
    itemLevel: 82,
    luck: "low",
    technique: "easy",
    materials: ["Orb of Transmutation", "Orb of Augmentation", "Regal Orb", "Exalted Orb", "Omen of Dextral Exaltation"],
    steps: ["Plan it in the Plan tab; the route optimizer picks the cheapest orbs and omens."],
    sell: "Every build needs life and resistances: steady sales, low prices per item.",
    source: "Meta item",
    sourceUrl: "",
    confidence: "low",
    targets: [
      { side: "prefix", shape: "+# to maximum life", maxTier: 4, required: true },
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 4, required: true },
      { side: "suffix", shape: "+#% to cold resistance", maxTier: 4, required: true },
    ],
  },
  {
    id: "MT-life-res-amulet",
    audience: "all",
    name: "Life + all-res amulet",
    base: "Gold Amulet",
    itemLevel: 82,
    luck: "medium",
    technique: "easy",
    materials: ["Regal Orb", "Exalted Orb", "Omen of Sinistral Exaltation", "Omen of Dextral Exaltation"],
    steps: ["Plan it in the Plan tab; the route optimizer picks the cheapest orbs and omens."],
    sell: "Rarity implicit on Gold Amulet adds value for farming builds.",
    source: "Meta item",
    sourceUrl: "",
    confidence: "low",
    targets: [
      { side: "prefix", shape: "+# to maximum life", maxTier: 4, required: true },
      { side: "suffix", shape: "+#% to all elemental resistances", maxTier: 4, required: true },
    ],
  },
  {
    id: "MT-life-res-gloves",
    audience: "attack",
    name: "Life + resist armour gloves",
    base: "Massive Mitts",
    itemLevel: 82,
    luck: "low",
    technique: "easy",
    materials: ["Regal Orb", "Exalted Orb", "Omen of Dextral Exaltation"],
    steps: ["Plan it in the Plan tab; the route optimizer picks the cheapest orbs and omens."],
    sell: "Melee and warrior builds buy these all league.",
    source: "Meta item",
    sourceUrl: "",
    confidence: "low",
    targets: [
      { side: "prefix", shape: "+# to maximum life", maxTier: 4, required: true },
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 4, required: true },
      { side: "suffix", shape: "+#% to lightning resistance", maxTier: 4, required: true },
    ],
  },
  {
    id: "MT-projectile-quiver",
    audience: "bow",
    name: "Projectile levels quiver",
    base: "Visceral Quiver",
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
    materials: ["Regal Orb", "Exalted Orb", "Omen of Dextral Exaltation", "Omen of Sinistral Exaltation"],
    steps: ["Plan it in the Plan tab; the route optimizer picks the cheapest orbs and omens."],
    sell: "Bow builds pay well for +projectile levels with damage.",
    source: "Meta item",
    sourceUrl: "",
    confidence: "low",
    targets: [
      { side: "suffix", shape: "+# to level of all projectile skills", maxTier: 2, required: true },
      { side: "prefix", shape: "adds # to # physical damage to attacks", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased critical hit chance for attacks", maxTier: 3, required: false },
    ],
  },
];

/** Builds a target from a recipe; specs that match nothing on the base are skipped. */
export function recipeToTarget(data: GameData, recipe: Recipe): { target: Target | null; unmatched: string[] } {
  if (recipe.customTarget) return { target: { ...recipe.customTarget, recipeId: recipe.id }, unmatched: [] };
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
        found = {
          family: key,
          side: spec.side,
          maxTier: Math.min(spec.maxTier, tiers),
          required: spec.required,
          label: displayModText(top.text),
          ...(spec.start ? { start: spec.start } : {}),
        };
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

/** Which classes use which kind of item (rough, by ascendancy playstyle; unknown classes count as "attack"). */
export const AUDIENCE_CLASSES: Record<Exclude<Audience, "all">, string[]> = {
  caster: ["Oracle", "Disciple of Varashta", "Infernalist", "Stormweaver", "Blood Mage", "Chronomancer", "Lich", "Invoker", "Acolyte of Chayula", "Shaman"],
  attack: ["Gemling Legionnaire", "Martial Artist", "Spirit Walker", "Deadeye", "Titan", "Warbringer", "Witchhunter", "Amazon", "Pathfinder", "Tactician", "Smith of Kitava", "Ritualist"],
  bow: ["Deadeye", "Pathfinder"],
  monk: ["Martial Artist", "Invoker", "Acolyte of Chayula"],
};

/** Share of players (0–100) who may wear an item for this audience, from class popularity. */
export function audienceShare(audience: Audience | undefined, classes: Array<{ class: string; percentage: number }>): number | null {
  if (!audience || !classes.length) return null;
  if (audience === "all") return 100;
  const set = new Set(AUDIENCE_CLASSES[audience]);
  return classes.filter((c) => set.has(c.class)).reduce((s, c) => s + c.percentage, 0);
}
