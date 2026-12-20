import { RULES } from "./rules";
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
  /** 1.0 Bloodforged suffix (Bloodmark + Reforging). */
  bloodforged?: boolean;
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
  /** What the recipe relies on, in plain words (English, Brazilian Portuguese). */
  idea?: { en: string; pt: string };
  /** Who wears this item (for demand from class popularity). */
  audience?: Audience;
  /** Recipes made by the route optimizer keep their exact target. */
  customTarget?: Target;
  /** Game patches where this recipe no longer works (hidden there), with the reason. */
  retired?: { patch: string; why: { en: string; pt: string } }[];
}

export const RECIPES: Recipe[] = [
  {
    id: "AR-putrefaction-es-helmet",
    idea: { en: "A gamble on the Well of Souls. Putrefaction turns the helmet into 6 hidden mods; you reveal them one by one and pick the best of 3 each time. You win when the reveals give flat ES + % ES and good suffixes. Do it in bulk: most helmets end mediocre, a few sell for a lot.", pt: "Uma aposta no Poço das Almas. A Putrefaction transforma o elmo em 6 mods ocultos; você revela um por um e escolhe o melhor de 3 a cada vez. Você ganha quando as revelações dão ES fixo + % ES e bons sufixos. Faça em quantidade: a maioria sai mediana, algumas vendem muito." },
    audience: "caster",
    ...watchRecipes["AR-putrefaction-es-helmet"],
    mode: "putrefaction",
    itemLevel: 80,
    luck: "gamble",
    technique: "easy",
    steps: [
      "Buy Ancestral Tiara bases (any, ilvl 80+: every wanted tier unlocks by level 65) (not corrupted, no desecrated mod); make them rare.",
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
    idea: { en: "Low-risk and mostly guaranteed. The essence fixes flat physical damage, the bone + Necromancy puts attack speed on the suffix side, and a Greater Exaltation fills the rest. Little luck needed: a good league-start weapon to sell.", pt: "Pouco risco e quase garantido. A essência garante dano físico fixo, o osso + Necromancy coloca velocidade de ataque nos sufixos e a Greater Exaltation completa o resto. Pouca sorte: boa arma de início de liga para vender." },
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
      { side: "prefix", shape: "#% increased physical damage", maxTier: 3, required: true , start: "bought" },
      { side: "prefix", shape: "adds # to # physical damage", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased attack speed", maxTier: 3, required: true },
    ],
  },
  {
    id: "CW-wand-crit-cast",
    idea: { en: "Build the wand from guaranteed mods: an essence for spell crit, Astrid's Creativity to allow a second crafted mod, an alloy for cast speed. Only the last Exalt is luck. 1.0: the damage prefix is now '% more Spell Damage' (T1 52–57%).", pt: "Monta a varinha com mods garantidos: essência para crítico de feitiço, Astrid's Creativity para permitir um segundo mod craftado, liga para velocidade de conjuração. Só o último Exalt depende de sorte. 1.0: o prefixo de dano agora é '% more Spell Damage' (T1 52–57%)." },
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
      "Perfect Exalted Orb (Sinistral Exaltation) for % more spell damage / gain as extra.",
      "1.0 update by the app: same route, damage prefix renamed; not re-tested by the creator.",
    ],
    sell: "Budget ~30 div → 300–400 div; two-socket high end 600–800 div (creator figures).",
    source: "XTheFarmerX",
    sourceUrl: "https://www.youtube.com/watch?v=SlwiQGb5l4U",
    confidence: "medium",
    targets: [
      { side: "suffix", shape: "#% increased critical hit chance for spells", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased cast speed", maxTier: 3, required: true },
      { side: "prefix", shape: "#% more spell damage", maxTier: 3, required: true },
    ],
  },
  {
    id: "AR-ms-res-boots",
    idea: { en: "Start from boots that already have the hard part (30%+ movement speed), then add resistances with an essence and side-targeted Exalts. Cheap and steady: every build needs these boots.", pt: "Começa de botas que já têm a parte difícil (30%+ de velocidade de movimento) e adiciona resistências com essência e Exalts direcionados. Barato e estável: toda build precisa dessas botas." },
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
      { side: "prefix", shape: "#% increased movement speed", maxTier: 2, required: true , start: "bought" },
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 3, required: false },
      { side: "suffix", shape: "+#% to cold resistance", maxTier: 3, required: false },
      { side: "suffix", shape: "+#% to lightning resistance", maxTier: 3, required: false },
    ],
  },
  {
    id: "JW-life-res-ring",
    idea: { en: "Catalyst trick: Flesh catalysts raise the odds of life on the next Exalt (with Omen of Catalysing Exaltation). The essence guarantees a second resistance, so the only luck is the life slam.", pt: "Truque do catalisador: catalisadores Flesh aumentam a chance de vida no próximo Exalt (com Omen of Catalysing Exaltation). A essência garante a segunda resistência; a única sorte é o slam de vida." },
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
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 3, required: true , start: "bought" },
      { side: "suffix", shape: "+#% to lightning resistance", maxTier: 3, required: true },
    ],
  },
  {
    id: "JL-crit-jewel",
    retired: [{ patch: "1.0.0", why: { en: "1.0: Critical Hit Chance mods no longer roll on jewels.", pt: "1.0: mods de chance de crítico não aparecem mais em joias." } }],
    idea: { en: "Expert jewel craft using Liquid Contempt to allow an extra suffix, then desecration for attack speed. Several 50/50 steps: high value when it lands, expensive when it doesn't.", pt: "Craft avançado de joia: Liquid Contempt permite um sufixo extra, depois profanação para velocidade de ataque. Vários passos 50/50: vale muito quando acerta, caro quando não." },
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
    idea: { en: "Buy the helmet with a fractured resistance (it can never be removed), so you can Chaos the other suffixes freely. Then fill ES prefixes with side-targeted Exalts. The fracture removes most of the risk.", pt: "Compre o elmo com resistência fraturada (nunca sai), assim você pode usar Chaos nos outros sufixos à vontade. Depois complete os prefixos de ES com Exalts direcionados. A fratura tira boa parte do risco." },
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
    idea: { en: "Buy a ring with fractured cast speed, raise quality with Essence of the Breach and a mana catalyst, then Chaos for top mana mods. A long gamble for a very valuable ring: settle for T2 on a budget.", pt: "Compre um anel com velocidade de conjuração fraturada, suba qualidade com Essence of the Breach e catalisador de mana, depois Chaos por mods de mana top. Aposta longa por um anel muito valioso: aceite T2 se o orçamento for curto." },
    audience: "caster",
    name: "Caster mana ring (fractured cast speed)",
    base: "Gold Ring",
    itemLevel: 82,
    luck: "gamble",
    technique: "advanced",
    materials: ["Chaos Orb", "Greater Exalted Orb", "Essence of the Breach", "Omen of Sinistral Crystallisation"],
    steps: [
      "Buy a ring with fractured cast speed (MazBro failed 16 fractures doing it himself).",
      "Exalt the open slot, then Essence of the Breach for +20% quality (1.0: it lands as a Fractured prefix, so it stays for good).",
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
    idea: { en: "The expensive mod (+levels to spells, a prefix since 1.0) is bought on the base. Everything after is guaranteed or side-targeted: essence, Astrid's Creativity, an alloy, a side-omen Exalt and a desecration.", pt: "O mod caro (+níveis de feitiço, prefixo desde a 1.0) vem comprado na base. O resto é garantido ou direcionado: essência, Astrid's Creativity, liga, Exalt com omen de lado e profanação." },
    audience: "caster",
    name: "+levels spell wand under 100 div",
    base: "Dueling Wand",
    itemLevel: 80,
    luck: "medium",
    technique: "advanced",
    materials: ["Greater Essence of Sorcery", "Astrid's Creativity", "Transcendent Alloy", "Omen of Dextral Exaltation", "Preserved Jawbone"],
    steps: [
      "1.0: +levels are prefixes now. Buy an ilvl 80 magic wand with +3 to all spell skills (prefix) and no suffix.",
      "Greater Essence of Sorcery → rare with % more spell damage (prefix, 42–46%).",
      "Socket Astrid's Creativity (second crafted mod).",
      "Transcendent Alloy for cast speed (suffix); Dextral Exaltation + Exalt for a suffix.",
      "Preserved Jawbone desecration for the last suffix.",
      "1.0 update by the app (the creator's 0.5 route used +4 as a suffix); not re-tested by the creator.",
    ],
    sell: "Creator: base ~61 div, finished wand well above cost early league.",
    source: "Belton",
    sourceUrl: "https://www.youtube.com/watch?v=j0FeuX0NZQI",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "+# to level of all spell skills", maxTier: 1, required: true, start: "bought" },
      { side: "prefix", shape: "#% more spell damage", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased cast speed", maxTier: 3, required: true },
    ],
  },
  {
    id: "DZ-spirit-vile-robe",
    idea: { en: "Fracture spirit first so it is locked, then build energy shield prefixes and use a desecration for spirit reservation efficiency. High budget: big rewards, big swings.", pt: "Fratura o spirit primeiro para travar, depois monta prefixos de energy shield e usa profanação para eficiência de reserva de spirit. Orçamento alto: grandes ganhos, grandes variações." },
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
    retired: [{ patch: "1.0.0", why: { en: "1.0: crit chance and skill-type crit damage mods no longer roll on jewels.", pt: "1.0: chance de crítico e dano crítico por tipo de skill não aparecem mais em joias." } }],
    idea: { en: "Lock crit damage with a fracture, then annul and side-Exalt until the other spell mods line up. Done in batches of 5–10 jewels so good and bad luck average out.", pt: "Trava dano crítico com fratura, depois annul e Exalt direcionado até alinhar os outros mods de feitiço. Feito em lotes de 5–10 joias para equilibrar sorte e azar." },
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
    idea: { en: "Fracture spirit on a Gold Amulet that already has +projectile levels, then fill suffixes before prefixes, using side annulments to fix one side at a time. Stop at T2–T3 defences: T1 costs far more than it adds.", pt: "Fratura spirit num Gold Amulet que já tem +níveis de projétil, depois complete sufixos antes dos prefixos, usando annul de um lado para corrigir um lado por vez. Pare em defesa T2–T3: T1 custa muito mais do que vale." },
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
    idea: { en: "Volume craft: cheap orbs on cheap bases, keep the ones that hit life + 2 resistances, start over when a base goes wrong. Small profit each, sells all league.", pt: "Craft em volume: orbes baratos em bases baratas, fique com as que acertam vida + 2 resistências e recomece quando a base der errado. Lucro pequeno por item, vende a liga toda." },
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
    idea: { en: "Volume craft on Gold Amulets (rarity implicit adds value): slam for life and all resistances, start over when a base goes wrong.", pt: "Craft em volume em Gold Amulets (o implícito de raridade agrega valor): slam por vida e todas as resistências, recomece quando a base der errado." },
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
    id: "MA-spirit-life-str-amulet",
    idea: { en: "For two-handed melee (Master at Arms, Warrior): start from a cheap magic amulet with Spirit only (Spirit is under 4% per Exalt once life is on the item), let a Greater Essence of the Body guarantee the life, then fish Strength on the three open suffixes with Dextral Exaltation (Strength or All Attributes: about 15% each slam, about 39% in three). +melee levels is left out on purpose: under 1% per Exalt and bases that have it are very expensive; take +melee from gloves and weapons instead.", pt: "Para corpo a corpo de duas mãos (Master at Arms, Warrior): comece de um amuleto mágico barato só com Spirit (Spirit fica abaixo de 4% por Exalt depois que a vida está no item), deixe a Greater Essence of the Body garantir a vida e pesque Força nos três sufixos livres com Dextral Exaltation (Força ou Todos os Atributos: cerca de 15% por slam, cerca de 39% em três). +níveis de melee fica de fora de propósito: menos de 1% por Exalt e bases com ele são muito caras; pegue +melee nas luvas e armas." },
    audience: "attack",
    name: "Spirit + life + Strength amulet (melee builds)",
    base: "Gold Amulet",
    itemLevel: 75,
    luck: "medium",
    technique: "easy",
    materials: ["Greater Essence of the Body", "Exalted Orb", "Omen of Dextral Exaltation", "Omen of Sinistral Exaltation"],
    steps: [
      "Buy a magic Gold Amulet (ilvl 75+) with only +Spirit (prefix); an open suffix is better than a bad one.",
      "Greater Essence of the Body → rare with guaranteed +100–119 maximum Life (prefix).",
      "Omen of Dextral Exaltation + Exalted Orb on the open suffixes: Strength or All Attributes ~15% per slam; misses are mostly fire/cold/lightning resistance (~26%), which still help. Stop as soon as Strength lands.",
      "If all suffixes miss Strength: Ctrl+D the amulet in Improve; it targets the worst suffix (Forgemark or a side annul omen).",
      "Optional last prefix: Omen of Sinistral Exaltation + Exalted Orb (% armour ~10%), or desecrate for % maximum Life.",
    ],
    sell: "Spirit + life amulets are what melee players search for; Strength helps Giant's Blood builds.",
    source: "Mod pool math (app data) + P4wnyhof 1.0 crafting guide",
    sourceUrl: "https://www.youtube.com/watch?v=tZzZnRM63Fc",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "+# to spirit", maxTier: 3, required: true, start: "bought" },
      { side: "prefix", shape: "+# to maximum life", maxTier: 3, required: true },
      { side: "suffix", shape: "+# to strength", maxTier: 4, required: true },
    ],
  },
  {
    id: "MA-rare-melee-spirit-amulet",
    idea: { en: "Rare route when a magic Spirit + melee base is not on sale: buy a rare Gold Amulet that already has +melee levels and Spirit with open slots, then fill only what is missing with side omens: life on the prefix (~13% per Sinistral slam), Strength on the suffix (~16% per Dextral slam). Never use a plain Annulment: it can take the melee line.", pt: "Rota do raro quando não há base mágica com Spirit + melee à venda: compre um Gold Amulet raro que já tenha +níveis de melee e Spirit com espaços livres, e preencha só o que falta com omens de lado: vida no prefixo (~13% por slam Sinistral), Força no sufixo (~16% por slam Dextral). Nunca use Annulment puro: ele pode tirar a linha de melee." },
    audience: "attack",
    name: "Finish a rare melee + Spirit amulet (life + Strength)",
    base: "Gold Amulet",
    itemLevel: 75,
    luck: "medium",
    technique: "easy",
    materials: ["Exalted Orb", "Omen of Sinistral Exaltation", "Omen of Dextral Exaltation"],
    steps: [
      "Buy a rare amulet with +level of all Melee Skills and +Spirit and at least one open prefix and one open suffix (life already on it is a bonus). Trade filter: Spirit, +melee levels, empty prefix/suffix count ≥ 1.",
      "No life yet: Omen of Sinistral Exaltation + Exalted Orb until life lands (~13% per slam with Spirit on the item); a miss uses the slot, so check open prefixes first.",
      "Omen of Dextral Exaltation + Exalted Orb for Strength (Strength or All Attributes ~16% per slam).",
      "Ctrl+D the amulet in Improve after each slam: it lists the safe fixes (Forgemark, side annul omens) that keep melee and Spirit.",
    ],
    sell: "Spirit + melee + life amulets are endgame melee pieces.",
    source: "Mod pool math (app data)",
    sourceUrl: "",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "+# to spirit", maxTier: 4, required: true, start: "bought" },
      { side: "suffix", shape: "+# to level of all melee skills", maxTier: 2, required: true, start: "bought" },
      { side: "prefix", shape: "+# to maximum life", maxTier: 4, required: true },
      { side: "suffix", shape: "+# to strength", maxTier: 4, required: true },
    ],
  },
  {
    id: "UB-allres-skill-amulet",
    idea: {
      en: "Suffixes first, prefixes only if the suffixes are worth it. Start from a fractured Spirit + any +3 skills Gold Amulet; fish all-resistance with Xoph's quality, desecrate the last suffix (crit damage/crit chance/rarity), then build % energy shield on the prefixes.",
      pt: "Sufixos primeiro, prefixos só se os sufixos valerem a pena. Comece de um Gold Amulet com Spirit fraturado + qualquer +3 de skills; pesque all-res com qualidade de Xoph, desecrate o último sufixo (dano crítico/chance crítica/raridade) e depois monte % de escudo de energia nos prefixos.",
    },
    audience: "all",
    name: "+3 skills all-res amulet (fractured Spirit, suffixes first)",
    base: "Gold Amulet",
    itemLevel: 80,
    luck: "gamble",
    technique: "expert",
    materials: [
      "Xoph's Catalyst", "Omen of Catalysing Exaltation", "Omen of Dextral Exaltation", "Perfect Exalted Orb", "Omen of Whittling", "Greater Chaos Orb",
      "Ancient Collarbone", "Omen of Dextral Necromancy", "Omen of Abyssal Echoes", "Omen of Light", "Orb of Annulment",
      "Omen of Sinistral Crystallisation", "Perfect Essence of Enhancement", "Omen of Sinistral Annulment",
    ],
    steps: [
      "Buy a Gold Amulet, item level 80–81 (not 82: level-82 single resistances would outrank the +3 for Whittling), with fractured +47–50 Spirit and any +3 skill suffix. Spirit-only base: Chaos until the first +3 of any type.",
      "20% Xoph's Catalyst quality, then Omen of Catalysing Exaltation + Omen of Dextral Exaltation + Perfect Exalted Orb: fishing all elemental resistances (a fire-tagged mod).",
      "Junk suffix: Omen of Whittling + Greater Chaos Orb removes the lowest-level mod (not Perfect: its new mods can outrank the +3). If the junk is mod level 75+ Whittling would hit the +3: use Omen of Dextral Annulment instead (coin flip).",
      "Last suffix: Omen of Dextral Necromancy + Ancient Collarbone, reveal at the Well of Souls with Omen of Abyssal Echoes. Keep crit damage bonus, crit chance or rarity; else Omen of Light + Orb of Annulment and retry (creator: ~10 tries).",
      "Only now the prefixes: junk prefix → Omen of Sinistral Crystallisation + Perfect Essence of Enhancement; the last prefix with a Perfect Exalted Orb (Carapace quality helps), Omen of Sinistral Annulment on a miss. Goal: % maximum energy shield.",
      "1.0: Essence of the Breach (+20% max quality) now lands Fractured and keeps a prefix for good: only worth it if you want 40% quality over a second defence prefix.",
    ],
    sell: "Creator's sales (0.5): plain +3 projectile ~730 div, with a stuck single resistance ~500; a +5 after sanctify ~1,450. Fresh 1.0 economy: check trade.",
    source: "Unstoppablebtw (via Guides Factory, checked against 1.0 notes)",
    sourceUrl: "https://guides-factory.com/guides/poe2-amulet-crafting-guide",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "+# to spirit", maxTier: 1, required: true, start: "fractured" },
      { side: "suffix", shape: "+# to level of all projectile skills", maxTier: 1, required: true, start: "bought" },
      { side: "suffix", shape: "+#% to all elemental resistances", maxTier: 2, required: true },
      { side: "suffix", shape: "#% increased critical damage bonus", maxTier: 2, required: false },
      { side: "prefix", shape: "#% increased maximum energy shield", maxTier: 3, required: true },
    ],
  },
  {
    id: "CM-caster-mana-amulet",
    idea: {
      en: "Caster amulet for mana stackers: fractured +3 spell skills on a Gold Amulet, then mana prefixes with Neural quality and a cast speed suffix with Skittering quality. Each extra top mod multiplies the price.",
      pt: "Amuleto de caster para quem empilha mana: +3 spell fraturado num Gold Amulet, depois prefixos de mana com qualidade Neural e um sufixo de velocidade de conjuração com qualidade Skittering. Cada mod top a mais multiplica o preço.",
    },
    audience: "caster",
    name: "+3 spells mana caster amulet",
    base: "Gold Amulet",
    itemLevel: 82,
    luck: "gamble",
    technique: "advanced",
    materials: [
      "Perfect Orb of Augmentation", "Orb of Annulment", "Greater Essence of Opulence", "Fracturing Orb", "Neural Catalyst", "Omen of Catalysing Exaltation",
      "Omen of Sinistral Exaltation", "Perfect Exalted Orb", "Preserved Collarbone", "Omen of Sinistral Necromancy", "Omen of Abyssal Echoes",
      "Skittering Catalyst", "Omen of Dextral Exaltation",
    ],
    steps: [
      "Item level 82 Gold Amulet (82 is needed for the top flat mana tier). Buy one with fractured +3 to Level of all Spell Skills, or make it: magic base, Perfect Orb of Augmentation / Orb of Annulment until +3 spells, Greater Essence of Opulence (rare + top rarity suffix).",
      "1.0: the Fracturing Orb needs 4 mods that can be fractured (desecrated mods don't count): fill to 4 regular mods first; then it is a 1 in 4 to lock the +3.",
      "Prefixes: Omen of Sinistral Necromancy + Preserved Collarbone, reveal with Omen of Abyssal Echoes: take % maximum mana or spell damage.",
      "20% Neural Catalyst quality, Omen of Catalysing Exaltation + Omen of Sinistral Exaltation + Perfect Exalted Orb: flat maximum mana.",
      "Suffix: 20% Skittering Catalyst quality, Omen of Catalysing Exaltation + Omen of Dextral Exaltation + Perfect Exalted Orb for cast speed (1.0 top tier: 21–24%). Creator's lesson: do the cast speed suffix before the last prefix.",
      "Sell a half-finished one (+3, % mana, flat mana) rather than buying a 40-div omen to save it.",
    ],
    sell: "Creator's sales (0.4): +3/%mana/flat mana 50–60 div; + cast speed 100–150; all top mods 900–1,000+. Fresh 1.0 economy: check trade.",
    source: "Caster amulet crafter (Fate of the Vaal video), adapted to 1.0 fracture rule",
    sourceUrl: "https://www.youtube.com/watch?v=MLd2SsWAnnE",
    confidence: "low",
    targets: [
      { side: "suffix", shape: "+# to level of all spell skills", maxTier: 1, required: true, start: "fractured" },
      { side: "prefix", shape: "#% increased maximum mana", maxTier: 1, required: true },
      { side: "prefix", shape: "+# to maximum mana", maxTier: 2, required: true },
      { side: "suffix", shape: "#% increased cast speed", maxTier: 2, required: true },
      { side: "suffix", shape: "#% increased rarity of items found", maxTier: 1, required: false },
    ],
  },
  {
    id: "EL-rarity-res-es-amulet",
    idea: {
      en: "Cheap early-league amulet: the essence gives top rarity, catalyst quality steers one exalt to a resistance and another to energy shield. Sells to magic-find and early mapping characters; low cost per try.",
      pt: "Amuleto barato de início de liga: a essência dá a raridade máxima, a qualidade de catalisador direciona um exalt para resistência e outro para escudo de energia. Vende para personagens de magic find e de início de mapas; custo baixo por tentativa.",
    },
    audience: "all",
    name: "Rarity + resist + ES amulet (early league)",
    base: "Gold Amulet",
    itemLevel: 80,
    luck: "medium",
    technique: "moderate",
    materials: [
      "Greater Essence of Opulence", "Xoph's Catalyst", "Carapace Catalyst", "Omen of Catalysing Exaltation", "Omen of Dextral Exaltation",
      "Omen of Sinistral Exaltation", "Greater Exalted Orb", "Preserved Collarbone", "Omen of Abyssal Echoes",
    ],
    steps: [
      "Magic Gold Amulet, item level 80+ (found while mapping or a cheap trade buy). Greater Essence of Opulence: rare with top-tier rarity of items found.",
      "20% Xoph's Catalyst (fire) quality, Omen of Catalysing Exaltation + Omen of Dextral Exaltation + Greater Exalted Orb: a fire or all resistance suffix. Creators avoid Cold catalysts here (extra low cold tier).",
      "20% Carapace Catalyst quality, Omen of Catalysing Exaltation + Omen of Sinistral Exaltation + Greater Exalted Orb: an energy shield prefix.",
      "Last open slot: Preserved Collarbone, reveal at the Well of Souls (Omen of Abyssal Echoes on a good item). Stop and sell; don't chase perfection on this base.",
    ],
    sell: "Guides' estimates (0.5, week 1): 2–3 good mods 10–15 div, 4 good mods 20–25. Fresh 1.0 economy: check trade.",
    source: "Early-league amulet guides (MMOPixel; Lance)",
    sourceUrl: "https://www.youtube.com/watch?v=J7PxG6k6gts",
    confidence: "low",
    targets: [
      { side: "suffix", shape: "#% increased rarity of items found", maxTier: 1, required: true },
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 3, required: true },
      { side: "prefix", shape: "+# to maximum energy shield", maxTier: 4, required: true },
      { side: "prefix", shape: "+# to maximum life", maxTier: 3, required: false },
    ],
  },
  {
    id: "MT-life-res-gloves",
    idea: { en: "Volume craft for melee builds: life plus two resistances on armour gloves with cheap orbs; start over when a base goes wrong.", pt: "Craft em volume para builds corpo a corpo: vida mais duas resistências em luvas de armadura com orbes baratos; recomece quando a base der errado." },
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
    idea: { en: "Aim for +projectile levels first (the valuable part), then physical damage and crit with side-targeted Exalts. Harder than it looks: plan several bases.", pt: "Mire em +níveis de projétil primeiro (a parte valiosa), depois dano físico e crítico com Exalts direcionados. Mais difícil do que parece: planeje várias bases." },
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
  {
    id: "MT-phys-crit-dagger",
    idea: { en: "1.0 meta: dual daggers are the second most used weapon setup (Infiltrator, Assassin), and players buy two. Aim for % and flat physical damage first, then attack speed and crit with side-targeted Exalts.", pt: "Meta 1.0: adagas duplas são a segunda configuração de arma mais usada (Infiltrator, Assassin), e cada jogador compra duas. Mire em dano físico % e fixo primeiro, depois velocidade de ataque e crítico com Exalts direcionados." },
    audience: "attack",
    name: "Physical crit dagger",
    base: "Crescent Dagger",
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
    materials: ["Regal Orb", "Exalted Orb", "Omen of Sinistral Exaltation", "Omen of Dextral Exaltation"],
    steps: ["Buy a magic Crescent Dagger with high % physical damage (prefix) and no suffix.", "Plan it in the Plan tab; the route optimizer picks the cheapest orbs and omens."],
    sell: "Dual-dagger builds need two: steady demand all league (poe.ninja: rare dagger on 25% of characters).",
    source: "poe.ninja meta (Conquerors of Wraeclast)",
    sourceUrl: "https://poe.ninja/poe2/builds/conquerorsofwraeclast",
    confidence: "low",
    targets: [
      { side: "prefix", shape: "#% increased physical damage", maxTier: 4, required: true, start: "bought" },
      { side: "prefix", shape: "adds # to # physical damage", maxTier: 4, required: true },
      { side: "suffix", shape: "#% increased attack speed", maxTier: 4, required: true },
      { side: "suffix", shape: "#% increased critical hit chance", maxTier: 3, required: false },
    ],
  },
  {
    id: "MT-phys-2h-sword",
    idea: { en: "1.0 meta: Master at Arms is the most played class and two-handed swords are tied for the most used weapon (Charged Slash, Cyclone, Bloodied Blade). Physical damage prefixes plus attack speed sell; +melee levels is a bonus.", pt: "Meta 1.0: Master at Arms é a classe mais jogada e espadas de duas mãos empatam como a arma mais usada (Charged Slash, Cyclone, Bloodied Blade). Prefixos de dano físico mais velocidade de ataque vendem; +níveis corpo a corpo é bônus." },
    audience: "attack",
    name: "Physical two-handed sword",
    base: "Balanced Longsword",
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
    materials: ["Regal Orb", "Exalted Orb", "Omen of Sinistral Exaltation", "Omen of Dextral Exaltation"],
    steps: ["Plan it in the Plan tab; the route optimizer picks the cheapest orbs and omens."],
    sell: "Master at Arms is about 19% of the ladder; good physical swords sell fast.",
    source: "poe.ninja meta (Conquerors of Wraeclast)",
    sourceUrl: "https://poe.ninja/poe2/builds/conquerorsofwraeclast",
    confidence: "low",
    targets: [
      { side: "prefix", shape: "#% increased physical damage", maxTier: 4, required: true },
      { side: "prefix", shape: "adds # to # physical damage", maxTier: 4, required: true },
      { side: "suffix", shape: "#% increased attack speed", maxTier: 4, required: true },
      { side: "suffix", shape: "+# to level of all melee skills", maxTier: 2, required: false },
    ],
  },
  {
    id: "MT-phys-greatsword",
    idea: { en: "Greatsword has the highest base damage of any two-handed sword (81-190, 1.0 attacks per second, +25% melee strike range), so physical prefixes scale it the most; slow heavy hitters (Sunder, slams) want it. Route from a 1.0 video (700+ DPS for about 5 div on day 3): magic base with a good physical prefix, Perfect Regal, a Jawbone with Sinistral Necromancy for a physical prefix at the Well of Souls, Greater Exaltation for the rest, then Perfect Essence of Battle with Dextral Crystallisation for +3 attack skills.", pt: "A Greatsword tem o maior dano base das espadas de duas mãos (81-190, 1,0 ataque por segundo, +25% de alcance corpo a corpo), então prefixos físicos escalam ela mais que qualquer outra; golpes lentos e pesados (Sunder, slams) querem ela. Rota de um vídeo da 1.0 (mais de 700 DPS por cerca de 5 div no dia 3): base mágica com um bom prefixo físico, Perfect Regal, Jawbone com Sinistral Necromancy para um prefixo físico no Poço das Almas, Greater Exaltation para o resto, depois Perfect Essence of Battle com Dextral Crystallisation para +3 em skills de ataque." },
    audience: "attack",
    name: "Physical Greatsword with +3 attack skills",
    base: "Greatsword",
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
    materials: ["Perfect Regal Orb", "Preserved Jawbone", "Omen of Sinistral Necromancy", "Omen of Greater Exaltation", "Greater Exalted Orb", "Perfect Essence of Battle", "Omen of Dextral Crystallisation"],
    steps: [
      "Buy or roll magic Greatswords of item level 82+ (T1 % physical needs 82); keep the ones with high % physical damage or flat physical damage.",
      "Perfect Regal Orb the best one.",
      "Preserved Jawbone with Omen of Sinistral Necromancy: the hidden mod is a prefix; at the Well of Souls pick the physical one of the 3 options (regular mods can show up).",
      "Fill the rest with Greater Exalted Orbs and Omen of Greater Exaltation (two mods per click); side omens steer them.",
      "Perfect Essence of Battle with Omen of Dextral Crystallisation: +3 to all attack skills, replacing a random suffix (it can hit attack speed).",
      "Finish: 20% quality (Blacksmith's Whetstone), 2 sockets (Artificer's Orb), 2 Greater Iron Runes. Needs 114 Strength: keep 'reduced attribute requirements' if you are short.",
    ],
    sell: "Master at Arms is about 19% of the ladder and the Greatsword's 25% strike range suits heavy hitters; physical + attack speed + attack levels sells fast.",
    source: "YouTube: PoE2 Patch 1.0 | How To Craft Endgame Sword 700 DPS",
    sourceUrl: "https://www.youtube.com/watch?v=5FQFzJffOYE",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "#% increased physical damage", maxTier: 3, required: true, start: "bought" },
      { side: "prefix", shape: "adds # to # physical damage", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased attack speed", maxTier: 3, required: true },
      { side: "suffix", shape: "+# to level of all attack skills", maxTier: 1, required: true },
    ],
  },
  {
    id: "MT-plus5-melee-greatsword",
    idea: { en: "The weapon top Eviscerate Master at Arms players use (poe.ninja, 20 Dec: Ryu_CWW, JinK5): a Greatsword with +5 to all melee skills, high % and flat physical damage and attack speed. +5 melee is the top tier of a suffix, so buy it on a magic base and build the physical prefixes around it; attack speed takes the last suffix.", pt: "A arma que os melhores Eviscerate Master at Arms usam (poe.ninja, 20/12: Ryu_CWW, JinK5): Greatsword com +5 em todas as skills melee, muito dano físico % e fixo e attack speed. O +5 melee é o tier máximo de um sufixo, então compre ele numa base mágica e monte os prefixos físicos em volta; attack speed fica no último sufixo." },
    audience: "attack",
    name: "Greatsword +5 melee skills, physical, attack speed",
    base: "Greatsword",
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
    materials: ["Greater Essence of Abrasion", "Omen of Sinistral Exaltation", "Omen of Dextral Exaltation", "Greater Exalted Orb", "Perfect Exalted Orb", "Omen of Sinistral Annulment", "Orb of Annulment"],
    steps: [
      "Buy a magic Greatsword, item level 82+, with +5 to Level of all Melee Skills (suffix) and no prefix or a physical prefix. Not corrupted.",
      "Greater Essence of Abrasion → rare with guaranteed flat physical damage (prefix).",
      "Omen of Sinistral Exaltation + Exalt (Perfect Exalted Orb for top tiers) until % physical damage lands; Omen of Sinistral Annulment removes a bad prefix without touching the +5.",
      "Omen of Dextral Exaltation + Exalt for attack speed (or critical hit chance) on the suffixes.",
      "Finish: 20% quality, 2 sockets, 2 Perfect Iron Runes (both top players run them). Plan it in the Plan tab: the route optimizer prices each step live.",
    ],
    sell: "Top Eviscerate weapons show 200%+ physical, +5 melee and two Perfect Iron Runes; Master at Arms is the most played class, so these sell fast.",
    source: "poe.ninja: top Eviscerate characters (Ryu_CWW, JinK5)",
    sourceUrl: "https://poe.ninja/poe2/builds/conquerorsofwraeclast?skills=Eviscerate",
    confidence: "low",
    targets: [
      { side: "suffix", shape: "+# to level of all melee skills", maxTier: 1, required: true, start: "bought" },
      { side: "prefix", shape: "#% increased physical damage", maxTier: 2, required: true },
      { side: "prefix", shape: "adds # to # physical damage", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased attack speed", maxTier: 3, required: true },
      { side: "suffix", shape: "#% increased critical hit chance", maxTier: 3, required: false },
    ],
  },
  {
    id: "MT-phys-crossbow",
    idea: { en: "1.0 meta: crossbows are on about 7% of characters. +projectile levels is the valuable suffix; add % and flat physical damage around it.", pt: "Meta 1.0: bestas estão em cerca de 7% dos personagens. +níveis de projétil é o sufixo valioso; adicione dano físico % e fixo em volta." },
    audience: "attack",
    name: "Physical crossbow with projectile levels",
    base: "Siege Crossbow",
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
    materials: ["Regal Orb", "Exalted Orb", "Omen of Sinistral Exaltation", "Omen of Dextral Exaltation"],
    steps: ["Buy a magic crossbow with +projectile levels (suffix) and no prefix.", "Plan it in the Plan tab; the route optimizer picks the cheapest orbs and omens."],
    sell: "Crossbow builds pay for +projectile levels with physical damage.",
    source: "poe.ninja meta (Conquerors of Wraeclast)",
    sourceUrl: "https://poe.ninja/poe2/builds/conquerorsofwraeclast",
    confidence: "low",
    targets: [
      { side: "prefix", shape: "#% increased physical damage", maxTier: 4, required: true },
      { side: "prefix", shape: "adds # to # physical damage", maxTier: 4, required: true },
      { side: "suffix", shape: "+# to level of all projectile skills", maxTier: 2, required: true, start: "bought" },
      { side: "suffix", shape: "#% increased attack speed", maxTier: 3, required: false },
    ],
  },
  {
    id: "CH-rarity-fire-ring",
    idea: { en: "Rarity ring for attack builds (ChibaTTV, for Oil Grenade). The essence guarantees the rarity suffix; Xoph's (fire) quality with Omen of Catalysing Exaltation pushes the suffix Exalt towards fire resistance. A Gold Ring adds rarity on its implicit.", pt: "Anel de rarity para builds de ataque (ChibaTTV, para Oil Grenade). A essência garante o sufixo de rarity; a qualidade de Xoph (fogo) com Omen of Catalysing Exaltation puxa o Exalt de sufixo para resistência a fogo. O Gold Ring tem rarity no implícito." },
    audience: "attack",
    name: "Rarity + fire attack ring",
    base: "Gold Ring",
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
    materials: ["Greater Essence of Opulence", "Xoph's Catalyst", "Omen of Catalysing Exaltation", "Omen of Dextral Exaltation", "Perfect Exalted Orb", "Ancient Collarbone", "Omen of the Blessed", "Divine Orb"],
    steps: [
      "Buy a magic Gold Ring, item level 82, with Adds Fire Damage to Attacks (prefix) and a T1 resistance (suffix). The creator paid ~6 div.",
      "Greater Essence of Opulence → rare with guaranteed rarity suffix.",
      "20% quality with Xoph's Catalysts, then Omen of Catalysing Exaltation + Omen of Dextral Exaltation + Perfect Exalted Orb for a suffix (fire resistance is favoured).",
      "Fill the prefixes: Ancient Collarbone desecration (Omen of Abyssal Echoes if you can afford a re-roll), revealed at the Well of Souls; % rarity can roll as a prefix too.",
      "Optional: Omen of the Blessed + Divine Orb to re-roll only the rarity implicit.",
    ],
    sell: "Creator: ~18 div spent; similar rings listed at 65–150 div depending on tiers (his listing check, not a sale).",
    source: "ChibaTTV",
    sourceUrl: "https://www.youtube.com/watch?v=b5S_XVbwIco",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "adds # to # fire damage to attacks", maxTier: 2, required: true, start: "bought" },
      { side: "suffix", shape: "+#% to cold resistance", maxTier: 1, required: true, start: "bought" },
      { side: "suffix", shape: "#% increased rarity of items found", maxTier: 1, required: true },
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 2, required: false },
      { side: "prefix", shape: "#% increased rarity of items found", maxTier: 2, required: false },
    ],
  },
  {
    id: "CH-ms-rarity-boots",
    idea: { en: "35% movement speed boots with rarity (ChibaTTV). Buy the hard part (35% MS + T1 resistance), the essence gives rarity, a Rib desecration forced to the suffix gives another line, and Greater + Sinistral Exaltation adds two prefixes with one Perfect Exalt.", pt: "Botas de 35% de movimento com rarity (ChibaTTV). Compre a parte difícil (35% MS + resistência T1), a essência dá rarity, uma desecração de Rib forçada no sufixo dá outra linha, e Greater + Sinistral Exaltation põe dois prefixos com um Perfect Exalt." },
    audience: "all",
    name: "35% MS + rarity boots",
    base: "Daggerfoot Shoes",
    itemLevel: 82,
    luck: "low",
    technique: "easy",
    materials: ["Greater Essence of Opulence", "Omen of Dextral Necromancy", "Preserved Rib", "Omen of Greater Exaltation", "Omen of Sinistral Exaltation", "Perfect Exalted Orb", "Greater Iron Rune"],
    steps: [
      "Buy magic Daggerfoot Shoes, item level 82, with 35% movement speed and a T1 resistance (~40 chaos for the creator).",
      "Greater Essence of Opulence → rare with guaranteed rarity suffix.",
      "Omen of Dextral Necromancy + Preserved Rib → desecrated suffix (reveal later at the Well of Souls).",
      "Omen of Greater Exaltation + Omen of Sinistral Exaltation + Perfect Exalted Orb → two prefixes at once (life / defences).",
      "Reveal the desecrated suffix, socket a Greater Iron Rune. A bad mod can be swapped with Incurable Hide (Forgemark).",
      "Budget alternative from the same video: rare ilvl 82 boots, socket + 20% quality first, then Omen of Putrefaction + Preserved Rib (corrupts) and pick mods at the Well of Souls (~8 chaos a try, sells ~5–6 div with 35% MS).",
    ],
    sell: "Creator: ~4.6 div spent, worth 9–20 div depending on tiers.",
    source: "ChibaTTV",
    sourceUrl: "https://www.youtube.com/watch?v=suI64YlQ21g",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "#% increased movement speed", maxTier: 1, required: true, start: "bought" },
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 1, required: true, start: "bought" },
      { side: "suffix", shape: "#% increased rarity of items found", maxTier: 1, required: true },
      { side: "prefix", shape: "+# to maximum life", maxTier: 3, required: false },
      { side: "suffix", shape: "+#% to cold resistance", maxTier: 3, required: false },
    ],
  },
  {
    id: "CH-armour-attack-gloves",
    idea: { en: "Attack gloves for armour builds (ChibaTTV). Start from a magic Massive Mitts with two good mods, add rarity with an essence, a desecrated suffix with Dextral Necromancy, then two prefixes with Greater Exaltation. Fix one weak mod with Incurable Hide.", pt: "Luvas de ataque para builds de armadura (ChibaTTV). Comece de Massive Mitts mágica com dois mods bons, ponha rarity com essência, um sufixo desecrado com Dextral Necromancy e depois dois prefixos com Greater Exaltation. Conserte um mod fraco com Incurable Hide." },
    audience: "attack",
    name: "Armour + flat physical attack gloves",
    base: "Massive Mitts",
    itemLevel: 82,
    luck: "medium",
    technique: "moderate",
    materials: ["Greater Essence of Opulence", "Omen of Dextral Necromancy", "Ancient Rib", "Omen of Greater Exaltation", "Perfect Exalted Orb", "Incurable Hide"],
    steps: [
      "Buy magic Massive Mitts, item level 82, with flat physical (or fire) damage to attacks and a T1 resistance. Filter by Strength requirement 101+ to find the base.",
      "Greater Essence of Opulence → rare with guaranteed rarity suffix.",
      "Omen of Dextral Necromancy + Ancient Rib → desecrated suffix; reveal at the Well of Souls (Omen of Abyssal Echoes for a re-roll if it's worth it).",
      "Omen of Greater Exaltation + Perfect Exalted Orb → two more mods.",
      "Incurable Hide (Forgemark) on one weak mod (mana, accuracy): it is replaced by a random mod of level 35+ revealed at the Reforging Bench.",
    ],
    sell: "Creator: ~5–6 div per pair; good pairs sold around 35 div, near-perfect valued 40–50 div. Weak results still sell around 10 div.",
    source: "ChibaTTV",
    sourceUrl: "https://www.youtube.com/watch?v=eqeLASOATUE",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "adds # to # physical damage to attacks", maxTier: 2, required: true, start: "bought" },
      { side: "suffix", shape: "+#% to fire resistance", maxTier: 1, required: true, start: "bought" },
      { side: "suffix", shape: "#% increased rarity of items found", maxTier: 1, required: true },
      { side: "prefix", shape: "#% increased armour", maxTier: 2, required: false },
      { side: "suffix", shape: "+#% to cold resistance", maxTier: 2, required: false },
    ],
  },
  {
    id: "CH-budget-attack-crossbow",
    idea: { en: "Cheap league-start crossbow (ChibaTTV): buy % physical, the essence adds flat physical, Astrid's Creativity allows a second crafted mod, and Perfect Essence of Battle adds +attack skill levels. Small but steady profit even with bad rolls.", pt: "Besta barata de início de liga (ChibaTTV): compre % físico, a essência põe dano físico fixo, Astrid's Creativity permite um segundo mod craftado e Perfect Essence of Battle põe +níveis de ataque. Lucro pequeno mas estável mesmo com rolagem ruim." },
    audience: "attack",
    name: "Budget physical crossbow (+attack levels)",
    base: "Siege Crossbow",
    itemLevel: 80,
    luck: "low",
    technique: "easy",
    materials: ["Greater Essence of Abrasion", "Omen of Sinistral Necromancy", "Preserved Jawbone", "Astrid's Creativity", "Perfect Essence of Battle", "Omen of Dextral Crystallisation"],
    steps: [
      "Buy a magic Siege Crossbow, item level 80+, with T3+ % physical damage (135%+), not corrupted (~1 div).",
      "Greater Essence of Abrasion → rare with flat physical damage.",
      "Omen of Sinistral Necromancy + Preserved Jawbone → desecrated prefix, pick the best of 3 at the Well of Souls.",
      "Socket Astrid's Creativity (allows a second crafted mod).",
      "Perfect Essence of Battle for +attack skill levels (Omen of Dextral Crystallisation if the suffixes are full, so a suffix is removed instead of a prefix).",
    ],
    sell: "Creator: ~2–2.5 div spent, sold for ~3 div with bad rolls.",
    source: "ChibaTTV",
    sourceUrl: "https://www.youtube.com/watch?v=itnMHGtLW9Q",
    confidence: "medium",
    targets: [
      { side: "prefix", shape: "#% increased physical damage", maxTier: 3, required: true, start: "bought" },
      { side: "prefix", shape: "adds # to # physical damage", maxTier: 3, required: true },
      { side: "suffix", shape: "+# to level of all attack skills", maxTier: 1, required: true },
    ],
  },
];

/** Recipes that still work on the current game patch. */
export function activeRecipes(list: Recipe[] = RECIPES): Recipe[] {
  return list.filter((r) => !r.retired?.some((x) => x.patch === RULES.patch));
}

/** Builds a target from a recipe; specs that match nothing on the base are skipped. */
const ASTRID = "Astrid's Creativity";
/** Rune text the advisor reads to allow a second crafted mod (craftedAllowance). */
const ASTRID_LINE = "Allows an additional Crafted Modifier";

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
      if ((top.domain === "conquerors") !== !!spec.bloodforged) continue;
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
    // Essence/alloy-only mods (e.g. Perfect Essence of Battle's +3 attack skills) have no ladder.
    if (!found && !spec.desecrated && !spec.bloodforged) {
      const craft = data.craftOnlyModsForBase(base).find(
        (m) => m.side === spec.side && m.level <= recipe.itemLevel && displayModText(m.text).split("\n").length === 1 && statShape(displayModText(m.text)) === spec.shape,
      );
      if (craft) found = { family: ladderKey(craft), side: spec.side, maxTier: 1, required: spec.required, label: displayModText(craft.text) };
    }
    if (found && !mods.some((m) => m.family === found!.family)) mods.push(found);
    else if (!found) unmatched.push(spec.shape);
  }
  return {
    target: mods.length
      ? {
          name: recipe.name, baseId: base.id, itemLevel: recipe.itemLevel, mods, recipeId: recipe.id,
          ...(recipe.mode ? { mode: recipe.mode } : {}),
          // Recipes that socket Astrid's Creativity plan for a second crafted mod.
          ...(recipe.materials?.includes(ASTRID) || recipe.steps.some((x) => x.includes(ASTRID)) ? { runeLines: [ASTRID_LINE] } : {}),
        }
      : null,
    unmatched,
  };
}

export { ladderKey };

/** Which classes use which kind of item (rough, by ascendancy playstyle; unknown classes count as "attack"). */
export const AUDIENCE_CLASSES: Record<Exclude<Audience, "all">, string[]> = {
  caster: ["Oracle", "Disciple of Varashta", "Infernalist", "Stormweaver", "Blood Mage", "Chronomancer", "Lich", "Abyssal Lich", "Invoker", "Acolyte of Chayula", "Shaman", "Witch", "Sorceress", "Druid"],
  // 1.0 added Master at Arms, Infiltrator, Assassin, Knight (about 42% of the ladder); any class not listed as a caster counts here too.
  attack: ["Gemling Legionnaire", "Martial Artist", "Spirit Walker", "Deadeye", "Titan", "Warbringer", "Witchhunter", "Amazon", "Pathfinder", "Tactician", "Smith of Kitava", "Ritualist", "Master at Arms", "Infiltrator", "Assassin", "Knight", "Mercenary", "Duelist", "Shadow", "Warrior", "Ranger", "Huntress", "Monk"],
  bow: ["Deadeye", "Pathfinder"],
  monk: ["Martial Artist", "Invoker", "Acolyte of Chayula"],
};

/** Share of players (0–100) who may wear an item for this audience, from class popularity. */
export function audienceShare(audience: Audience | undefined, classes: Array<{ class: string; percentage: number }>): number | null {
  if (!audience || !classes.length) return null;
  if (audience === "all") return 100;
  const set = new Set(AUDIENCE_CLASSES[audience]);
  const casters = new Set(AUDIENCE_CLASSES.caster);
  const counts = (c: string) => set.has(c) || (audience === "attack" && !casters.has(c));
  return classes.filter((c) => counts(c.class)).reduce((s, c) => s + c.percentage, 0);
}
