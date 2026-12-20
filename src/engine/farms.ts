/**
 * Endgame farm strategies for PoE2 1.0 (Conquerors of Wraeclast), shown in the Farm tab.
 *
 * Only what the cited guides say: Maxroll's Endgame Farming Tier List (17 Dec 2026) and its
 * strategy pages, plus creator videos. Returns ("div/hour") are the creators' own claims, never
 * ours. `drops` are exact poe.ninja names, so the tab can show live prices next to each farm.
 */

export interface Bi {
  en: string;
  pt: string;
}

export interface FarmLink {
  label: string;
  url: string;
}

export interface FarmVideo {
  title: string;
  channel: string;
  url: string;
  /** Upload date as YYYY-MM-DD (approximate, from YouTube's "N days ago"). */
  date: string;
}

export type FarmTier = "S" | "A" | "B" | "C" | "D";
export type FarmBudget = "low" | "mid" | "high" | "extreme";
/** League mechanic a farm is built on (the Farm tab shows its Precursor Tablet icon). */
export type FarmMechanic = "expedition" | "abyss" | "boss" | "ritual" | "breach" | "sekhemas" | "delirium" | "generic" | "incursion" | "conquerors";

/** Day the farm data (tiers, notes, videos) was last checked. */
export const FARMS_UPDATED = "2026-12-20";

export interface Farm {
  id: string;
  name: string;
  /** Maxroll Endgame Farming Tier List (17 Dec 2026); when Maxroll doesn't rank it, `tierBy` names who did. */
  tier: FarmTier;
  tierBy?: string;
  budget: FarmBudget;
  mechanic: FarmMechanic;
  /** Atlas Master the guide uses (none for mechanics that don't need one). */
  master?: string;
  idea: Bi;
  /** Atlas nodes, tablets and Waystones. */
  setup: Bi[];
  /** What to do inside the map. */
  loop: Bi[];
  /** poe.ninja names of the drops that carry the profit. */
  drops: string[];
  notes?: Bi[];
  sources: FarmLink[];
  videos: FarmVideo[];
}

const MAXROLL = "https://maxroll.gg/poe2";

/** Rules that every strategy page repeats. */
export const FARM_BASICS: Bi[] = [
  {
    en: "Waystones: Tier 15, Exalted Orb up to 6 modifiers, then Vaal Orb. Never use Greater/Perfect Exalts on Waystones.",
    pt: "Waystones: Tier 15, Exalted Orb até 6 modificadores, depois Vaal Orb. Nunca use Greater/Perfect Exalt em Waystone.",
  },
  {
    en: "Returns assume about 100% Increased Rarity of Items Found on your gear; with less, expect fewer valuable drops.",
    pt: "Os ganhos supõem uns 100% de Increased Rarity of Items Found no equipamento; com menos, caem os drops valiosos.",
  },
  {
    en: "Jado's Partial Translations (0–40% tablet effect, reward from the Arbiter of Divinity) powers most tablet strategies.",
    pt: "Partial Translations do Jado (0–40% de efeito nas tablets, recompensa do Arbiter of Divinity) é a base da maioria das estratégias com tablet.",
  },
  {
    en: "Cultivate the Sea (Expedition tree) makes Ocean maps also count as Water or Mountain biomes, so the bottom-right of the Atlas gets that biome bonus.",
    pt: "Cultivate the Sea (árvore de Expedition) faz os mapas Ocean contarem também como bioma Water ou Mountain: o canto inferior direito do Atlas ganha esse bônus.",
  },
  {
    en: "1.0 removed the Chaotic map omens and the Waystone-crafting omens: buy good Waystones, or Alch + Exalt + Vaal and keep the best ones.",
    pt: "A 1.0 removeu os omens Chaotic de mapa e os omens de craft de Waystone: compre Waystones boas, ou Alch + Exalt + Vaal e fique com as melhores.",
  },
  {
    en: "Patch 1.0.0c reworked Desert Adept (no more doubled rare effectiveness). Guides from before ~16 Dec that use the Desert biome are outdated; gold farms moved to Water.",
    pt: "O patch 1.0.0c refez o Desert Adept (acabou o dobro de effectiveness nos raros). Guias de antes de ~16/12 que usam bioma Desert estão desatualizados; farm de gold foi para Water.",
  },
  {
    en: "No timed div/hour session for 1.0 existed as of 18 Dec: every div/hour in this tab is what the creator said, marked \"measured\" only when they showed a count over many maps.",
    pt: "Até 18/12 não havia sessão cronometrada de div/hora na 1.0: todo div/hora desta aba é o que o criador disse, marcado \"medido\" só quando ele mostrou a contagem em vários mapas.",
  },
  {
    en: "Unexpected Missions (Jado): corrupted Waystones get 1 extra random modifier and open a random map layout; the biome bonus of the original map stays.",
    pt: "Unexpected Missions (Jado): Waystone corrompida ganha 1 modificador aleatório extra e abre um layout aleatório; o bônus de bioma do mapa original continua.",
  },
];

/** The high-end chain the top strategies share (Maxroll). */
export const FARM_CHAIN: Bi[] = [
  {
    en: "1. Delirium Boss Rush: rush map bosses with the mirror on to reveal Grand Mirrors, and explore the Atlas fast (Citadels, Halls, Anomalies, Cities).",
    pt: "1. Delirium Boss Rush: corra até o boss com o espelho ativo para revelar Grand Mirrors e explorar o Atlas rápido (Citadels, Halls, Anomalies, Cities).",
  },
  {
    en: "2. At the Grand Mirror, spread the persistent fog onto City maps (Recurring Nightmares: +4 maps). Fog on Cities is the biggest juice multiplier in the game.",
    pt: "2. No Grand Mirror, espalhe a névoa persistente para mapas City (Recurring Nightmares: +4 mapas). Névoa em City é o maior multiplicador de loot do jogo.",
  },
  {
    en: "3. Build the fog from 0% to 200% on a non-City map full of rares (Buried Strongboxes: each rare killed adds 1%). Fog carries over between maps; kill the boss to lock it.",
    pt: "3. Suba a névoa de 0% para 200% num mapa não-City cheio de raros (Buried Strongboxes: cada raro morto dá 1%). A névoa passa de mapa para mapa; mate o boss para travar.",
  },
  {
    en: "4. Run the 200% City maps with a high-end strategy: 200% Delirium Abyss, Breach Rare Monsters or Expedition.",
    pt: "4. Rode os mapas City a 200% com uma estratégia de ponta: 200% Delirium Abyss, Breach Rare Monsters ou Expedition.",
  },
];

export const FARMS: Farm[] = [
  {
    id: "grand-expedition",
    name: "Expedition / Grand Expedition",
    tier: "S",
    budget: "low",
    mechanic: "expedition",
    master: "Doryani",
    idea: {
      en: "Top of every 1.0 tier list (Maxroll, ConquestCapped, Divine Exile). Grand Expeditions (jagged edges on the Atlas, Tier 6+ Waystone) are one huge Expedition with no normal monsters and 15 explosives: route through the best Remnants and leave.",
      pt: "Topo de todos os tier lists da 1.0 (Maxroll, ConquestCapped, Divine Exile). Grand Expeditions (borda serrilhada no Atlas, Waystone Tier 6+) são uma Expedition gigante sem monstros normais e com 15 explosivos: passe pelos melhores Remnants e saia.",
    },
    setup: [
      { en: "Master: Doryani (every creator). Evolutionary Pressure scales with each explicit Waystone mod, so 8-mod T15 Waystones; plus Improved Calibration, Stitch the Flesh, and the extra revive. Jado (Partial Translations) is the easier alternative.", pt: "Master: Doryani (todos os criadores). Evolutionary Pressure escala com cada mod explícito da Waystone, então Waystone T15 com 8 mods; mais Improved Calibration, Stitch the Flesh e o revive extra. Jado (Partial Translations) é a alternativa mais fácil." },
      { en: "Grand Expeditions only take Irradiated Tablets. Best: \"+1 random map modifier\" plus Monster Effectiveness / Monster Rarity / Item Rarity. Fubgun: pay 1–3 div for a 3-mod tablet, never ~10.", pt: "Grand Expedition só aceita Irradiated Tablet. Melhor: \"+1 random map modifier\" com Monster Effectiveness / Monster Rarity / Item Rarity. Fubgun: pague 1–3 div numa tablet de 3 mods, nunca ~10." },
      { en: "Waystones: Monster Effectiveness, Monster Rarity, Item Rarity; Fubgun avoids pack size. Atlas: Nemesis Rising / The Journey Ahead on Effectiveness (Item Rarity if your build is weak).", pt: "Waystones: Monster Effectiveness, Monster Rarity, Item Rarity; Fubgun evita pack size. Atlas: Nemesis Rising / The Journey Ahead em Effectiveness (Item Rarity se a build for fraca)." },
      { en: "Expedition tree (juiced): extra runic modifiers, additional Remnant, extra Verisium encounter, increased quantity per runic modifier. Budget: 1 Remnant node and Water biome (chests +currency). Skip Double or Nothing until your build is strong.", pt: "Árvore de Expedition (juiced): runic modifiers extras, Remnant adicional, encontro de Verisium extra, increased quantity per runic modifier. Barato: 1 nó de Remnant e bioma Water (baús com mais currency). Pule Double or Nothing até a build ficar forte." },
      { en: "The Expedition tree's small nodes give +60% Logbooks from Runic Monsters.", pt: "Os nós pequenos da árvore de Expedition dão +60% de Logbooks dos Runic Monsters." },
      { en: "Steady Development: Explosives gives one more explosive.", pt: "Steady Development: Explosives dá um explosivo a mais." },
      { en: "An active Saga (Medved's, Vorana's, Uhtred's, Olroth's) in your inventory upgrades the Logbook when you expand the Ocean.", pt: "Uma Saga ativa (Medved's, Vorana's, Uhtred's, Olroth's) no inventário melhora o Logbook ao expandir o Ocean." },
    ],
    loop: [
      { en: "Use Logbooks on islands with 3+ rumours and only path to clusters of 2–4 Grand Expeditions. DEADRABB1T: self-sustain Logbooks by blowing up red flags in normal maps (2 Expedition Tablets on travel maps).", pt: "Use Logbooks em ilhas com 3+ rumores e só siga para grupos de 2–4 Grand Expeditions. DEADRABB1T: sustente Logbooks explodindo as bandeiras vermelhas nos mapas normais (2 Expedition Tablets nos mapas de passagem)." },
      { en: "Early league (Fubgun \"alch & go\"): alch T15, no tablets, open every currency chest, only do Remnants worth ≥1 div.", pt: "Começo de liga (Fubgun \"alch & go\"): alch T15, sem tablet, abra todo baú de currency, só faça Remnant que valha ≥1 div." },
      { en: "Always do Mirror of the Fallen Skies (the \"Fallen Stars\" rumour): guaranteed Perfect Flux. Juiced: take Opulent runes and 7+ rune Remnants, reroll with Liquid Verisium.", pt: "Sempre faça Mirror of the Fallen Skies (rumor \"Fallen Stars\"): Perfect Flux garantido. Juiced: pegue runa Opulent e Remnants de 7+ runas, rerrole com Liquid Verisium." },
      { en: "The 4 questline bosses (Medved, Vorana, Uhtred, Olroth) give 6 Atlas points each, 24 in total; Sagas force them. Expedition kept 6 points in 1.0 (other pinnacles dropped to 3). Vorana's invulnerability bug was fixed in 1.0.0c.", pt: "Os 4 bosses da questline (Medved, Vorana, Uhtred, Olroth) dão 6 pontos de Atlas cada, 24 no total; as Sagas forçam o boss. Expedition manteve 6 pontos na 1.0 (os outros pinnacles caíram para 3). O bug do Vorana invulnerável foi corrigido no 1.0.0c." },
      { en: "Click each Remnant to see its loot options and pick the best. Remnants have 3–10 runes; more runes and purple pre-sockets mean better loot (and more monster waves).", pt: "Clique em cada Remnant para ver as opções e escolha a melhor. Remnants têm 3–10 runas; mais runas e pré-socket roxo = loot melhor (e mais ondas de monstros)." },
      { en: "Chain the explosives so your best Remnant detonates last (buff objects in the chain boost it). No good Remnant? Detonate one explosive by the start and move on.", pt: "Encadeie os explosivos para o melhor Remnant explodir por último (objetos de buff na corrente o fortalecem). Sem Remnant bom? Exploda um perto do início e siga." },
      { en: "Mysterious Chests drop a large pile of one reward type, often currency.", pt: "Mysterious Chests dropam uma pilha grande de um tipo de recompensa, muitas vezes currency." },
      { en: "Remnant rewards include up to 10 Divines at once, and one-time picks of +1 passive point, +10 Spirit or +5% elemental resistances.", pt: "Remnants podem dar até 10 Divines de uma vez, e escolhas únicas de +1 ponto de passiva, +10 Spirit ou +5% de resistências elementais." },
    ],
    drops: ["Divine Orb", "Perfect Flux", "Expedition Logbook", "Liquid Verisium", "Uhtred's Saga", "Celestial Alloy", "The Runefather's Alloy", "Sovereign Alloy"],
    notes: [
      { en: "Claims (none timed): Fubgun 20+ raw div in 3–4 h of alch & go; BawLoch ~250 div in one day; Moxsy one map worth 50+ div and says that's not typical.", pt: "O que dizem (nada cronometrado): Fubgun 20+ div em 3–4 h de alch & go; BawLoch ~250 div num dia; Moxsy um mapa de 50+ div e diz que não é normal." },
      { en: "Fubgun: the Star Drinker map spawns Uhtred, who drops a once-per-character quest item worth ~100 div (only he says it).", pt: "Fubgun: o mapa Star Drinker gera o Uhtred, que dropa um item de quest (1 por personagem) de ~100 div (só ele diz isso)." },
      { en: "Expedition monsters hit hard: don't detonate everything at once if your build is weak against big packs.", pt: "Monstros de Expedition batem forte: não detone tudo de uma vez se sua build sofre com packs grandes." },
    ],
    sources: [
      { label: "Maxroll: Expedition", url: `${MAXROLL}/resources/expedition` },
      { label: "Maxroll: Endgame Farming Tier List", url: `${MAXROLL}/tierlists/endgame-farming-tier-list` },
      { label: "ConquestCapped: Expedition Farming (1.0)", url: "https://conquestcapped.com/guides/path-of-exile-2/expedition-farming-atlas/" },
    ],
    videos: [
      { title: "Ultimate PoE2 Expedition Guide for Patch 1.0", channel: "Palsteron", url: "https://www.youtube.com/watch?v=LWTuJyAirXg", date: "2026-12-19" },
      { title: "How I Farmed a Mageblood in 24 hours – Grand / Encased Expedition", channel: "BawLoch", url: "https://www.youtube.com/watch?v=dZs5KQBRPo4", date: "2026-12-15" },
      { title: "How I farmed over 1,000 Divines, Full Expedition Juicing Guide for 1.0", channel: "Fubgun", url: "https://www.youtube.com/watch?v=dhq32DLp5wM", date: "2026-12-17" },
      { title: "The Best Early Divines Farm, Expedition Alch & Go", channel: "Fubgun", url: "https://www.youtube.com/watch?v=HwzXFKAIh_g", date: "2026-12-13" },
      { title: "My #1 Currency Farm in POE2 1.0 – Expedition Guide", channel: "DEADRABB1T", url: "https://www.youtube.com/watch?v=XgC_zWCdiWc", date: "2026-12-14" },
      { title: "How to Make Your First 50 Divines! Ultimate Expedition Guide", channel: "Moxsy", url: "https://www.youtube.com/watch?v=rhr1NCbrztQ", date: "2026-12-16" },
      { title: "Why You Should Farm Expedition! – PoE 2 1.0", channel: "Path of Evening", url: "https://www.youtube.com/watch?v=UruLD2zed9c", date: "2026-12-18" },
      { title: "Best 1.0 Starter Farm! Grand Expedition Complete Guide", channel: "KiraSaveTheWorld", url: "https://www.youtube.com/watch?v=ilXvC559VdA", date: "2026-12-14" },
      { title: "Updated Atlas & Tree Guide for 1.0", channel: "Fubgun", url: "https://www.youtube.com/watch?v=bWgTECplAQQ", date: "2026-12-15" },
    ],
  },
  {
    id: "deli-abyss",
    name: "Abyss (Omens) – Ulaman",
    tier: "A",
    budget: "extreme",
    mechanic: "abyss",
    master: "Hilda",
    idea: {
      en: "Nerfed in 1.0 (official): Amanamu's omens are only a chance now and all Abyss omens have a lower base chance (they scale with quantity). Omens now come mainly from the final rare of Abyssal Depths; with Ulaman it splits into 1–3 copies, each rolling the omen.",
      pt: "Nerfado na 1.0 (oficial): os omens de Amanamu agora são só chance e todos os omens de Abyss têm chance base menor (escalam com quantity). Os omens agora vêm principalmente do raro final das Abyssal Depths; com Ulaman ele se divide em 1–3 cópias, cada uma rolando o omen.",
    },
    setup: [
      { en: "Budget (Sheepishly, Redviles): speed-run Abyssal Depths with cheap 1–2 mod tablets (\"10–20% chance to lead to Abyssal Depths\", \"pits twice as likely to have rewards\"), Doryani, 6-mod Waystones. Save 3–4 mod tablets for the Abyssal Fissures on the Atlas.", pt: "Barato (Sheepishly, Redviles): rode Abyssal Depths rápido com tablets baratas de 1–2 mods (\"10–20% chance to lead to Abyssal Depths\", \"pits twice as likely to have rewards\"), Doryani, Waystone de 6 mods. Guarde tablets de 3–4 mods para as Abyssal Fissures do Atlas." },
      { en: "High budget (Maxroll, Redviles): City maps, Hilda's Ancient Inscriptions (+8% tablet effect per different tablet type) with the unique Unforeseen Consequences (~20 Abysses per map) + 3 different non-Abyss tablets.", pt: "Caro (Maxroll, Redviles): mapas City, Ancient Inscriptions da Hilda (+8% de efeito por tipo diferente de tablet) com a única Unforeseen Consequences (~20 Abysses por mapa) + 3 tablets de tipos diferentes, sem ser Abyss." },
      { en: "Abyss tree: Vile Treasures (Omens) and Balance of Power (Ulaman). Atlas: History of the Ezomytes/Vaal/Faridun (Grass, Forest, Desert) and History of the Precursors (4th tablet on Cities, −25% tablet effect).", pt: "Árvore de Abyss: Vile Treasures (Omens) e Balance of Power (Ulaman). Atlas: History of the Ezomytes/Vaal/Faridun (Grass, Forest, Desert) e History of the Precursors (4ª tablet em City, −25% de efeito)." },
      { en: "Hilda: Ancient Inscriptions and Breeding Season (15% more rares, 25% more chance of monster modifiers).", pt: "Hilda: Ancient Inscriptions e Breeding Season (15% mais raros, 25% mais chance de modificadores nos monstros)." },
      { en: "Tablets: Unforeseen Consequences (roll doesn't matter) + 3 different non-Abyss tablets with \"1 additional random modifier\" and \"increased number of Rare Monsters\". Duplicate tablet types lose Hilda's 8%.", pt: "Tablets: Unforeseen Consequences (o roll não importa) + 3 tablets de tipos diferentes (não Abyss) com \"1 additional random modifier\" e \"increased number of Rare Monsters\". Tipo repetido perde os 8% da Hilda." },
      { en: "Waystone: T15 with high Monster Rarity; Maxroll's regex: r rar.*(5[5-9]|[6-9].|\\d..)%", pt: "Waystone: T15 com Monster Rarity alta; regex da Maxroll: r rar.*(5[5-9]|[6-9].|\\d..)%" },
    ],
    loop: [
      { en: "Kill every Abyss monster, open the pits, enter as many Abyssal Depths as possible; the Depths' final rare is where the omens are.", pt: "Mate todos os monstros do Abyss, abra os pits e entre no máximo de Abyssal Depths; o raro final da Depth é onde estão os omens." },
      { en: "Maxroll's top version runs it on City maps with Delirium fog at 200% (see the chain above).", pt: "A versão máxima da Maxroll roda em mapas City com névoa de Delirium a 200% (veja a sequência acima)." },
    ],
    drops: ["Omen of Light", "Omen of Abyssal Echoes", "Kulemak's Invitation", "Fracturing Orb", "Omen of Sinistral Necromancy", "Omen of Dextral Necromancy", "Omen of Putrefaction", "Divine Orb"],
    notes: [
      { en: "Redviles, measured over 30 maps (high budget): ~2 raw div per map, one Light/Echoes omen every ~10 maps. His \"20–30 div/h\" title is not timed.", pt: "Redviles, medido em 30 mapas (versão cara): ~2 div por mapa, um omen Light/Echoes a cada ~10 mapas. O \"20–30 div/h\" do título não foi cronometrado." },
      { en: "Rogue Exiles near an Abyss no longer always become Lichborn (official 1.0), so Heart of the Well farming is much weaker.", pt: "Rogue Exile perto de Abyss não vira mais sempre Lichborn (oficial 1.0), então farmar Heart of the Well ficou bem mais fraco." },
      { en: "MisoxShiru, measured over 20 maps (Amanamu/Depths after the nerf): ~22–23 div/h. Only the number of Abyss tablets changes the Depths, not their mods. Drops included Kulemak's Invitation.", pt: "MisoxShiru, medido em 20 mapas (Amanamu/Depths depois do nerf): ~22–23 div/h. Só a quantidade de tablets de Abyss muda as Depths, não os mods delas. Dropou até Kulemak's Invitation." },
      { en: "Most streamers moved from Amanamu to Ulaman after the nerf (Exile Desk, 20 Dec).", pt: "A maioria dos streamers trocou Amanamu por Ulaman depois do nerf (Exile Desk, 20/12)." },
    ],
    sources: [{ label: "Maxroll: 200% Delirium Abyss", url: `${MAXROLL}/currency/200-delirium-abyss-farming-strategy` }],
    videos: [
      { title: "'The Most Cancer Thing in the Game': Did PoE2's Nerf Kill Abyss?", channel: "Exile Desk", url: "https://www.youtube.com/watch?v=A55_KmuFq58", date: "2026-12-20" },
      { title: "PoE 2 Abyss Farming in 1.0 – What Happened to Omens?", channel: "MisoxShiru", url: "https://www.youtube.com/watch?v=3OgR3Zv0zYw", date: "2026-12-19" },
      { title: "How to PROPERLY farm ABYSS 20-30+d/hr", channel: "Redviles", url: "https://www.youtube.com/watch?v=WFi_nNA63wE", date: "2026-12-18" },
      { title: "Ulaman is the best Abyss Faction for Omen Farming", channel: "Sheepishly", url: "https://www.youtube.com/watch?v=N6JVFDjMFWQ", date: "2026-12-17" },
      { title: "'Abyss Is Completely Cooked': Did GGG Kill PoE2's Abyss?", channel: "Exile Desk", url: "https://www.youtube.com/watch?v=3YSYTgJrjNk", date: "2026-12-18" },
      { title: "Abyss is PRINTING Out Divines! – PoE 2 1.0", channel: "Path of Evening", url: "https://www.youtube.com/watch?v=3hZmDkiFF2A", date: "2026-12-17" },
      { title: "Printing divines with abyss – POE2 1.0 league start farm", channel: "DropGrifter", url: "https://www.youtube.com/watch?v=I1qG0_UDn-o", date: "2026-12-14" },
    ],
  },
  {
    id: "citadels",
    name: "Citadel & Matriarch/Patriarch Halls",
    tier: "A",
    budget: "low",
    mechanic: "boss",
    idea: {
      en: "Cover as much of the Atlas as possible to find Citadels (Crisis Fragments for the Arbiter of Ash) and Matriarch/Patriarch Halls (Origin Spark + Cradle = Origin Core). Works alongside any other strategy.",
      pt: "Cubra o máximo do Atlas para achar Citadels (Crisis Fragments para o Arbiter of Ash) e Matriarch/Patriarch Halls (Origin Spark + Cradle = Origin Core). Combina com qualquer outra estratégia.",
    },
    setup: [
      { en: "You must kill Tier 15 Waystone bosses (or pay a flat fee for a carry; don't split loot).", pt: "Precisa matar bosses de Waystone Tier 15 (ou pague uma taxa fixa por carry; não divida o loot)." },
      { en: "Waystone with as much Waystone Drop Chance as possible: it scales Weathered Crisis Fragments. In 1.0 tablet Waystone chance no longer affects fragments; only \"1 additional random modifier\" on tablets helps.", pt: "Waystone com o máximo de Waystone Drop Chance: aumenta os Weathered Crisis Fragments. Na 1.0 a chance de Waystone das tablets não afeta mais fragmentos; só \"1 additional random modifier\" nas tablets ajuda." },
    ],
    loop: [
      { en: "Path outward along coastlines and don't backtrack. Beams in the fog: blue = Iron Citadel, orange = Copper, red = Stone, smooth orange = Halls.", pt: "Avance para fora seguindo o litoral, sem voltar. Feixes na névoa: azul = Iron Citadel, laranja = Copper, vermelho = Stone, laranja liso = Halls." },
      { en: "ronarray's boss rush: carry An Audience with the King and a Breachstone in your inventory (not the stash) so the Atlas reveals boss nodes; go straight to the boss, under a minute per map.", pt: "Boss rush do ronarray: carregue An Audience with the King e um Breachstone no inventário (não no baú) para o Atlas revelar os bosses; vá direto ao boss, menos de um minuto por mapa." },
      { en: "Repeat Arbiter kills give 3 Atlas points each in 1.0 (was 6).", pt: "Matar os Arbiters de novo dá 3 pontos de Atlas cada na 1.0 (era 6)." },
      { en: "Each map inside the Halls' walls grants 1 Atlas passive point; after the boss, pull the lever toward the side with most unfinished maps.", pt: "Cada mapa dentro das muralhas dos Halls dá 1 ponto de passiva do Atlas; depois do boss, puxe a alavanca para o lado com mais mapas por fazer." },
    ],
    drops: ["Weathered Crisis Fragment", "Ancient Crisis Fragment", "Faded Crisis Fragment", "Origin Spark", "Origin Cradle", "Origin Core", "An Audience with the King", "Breachstone"],
    sources: [{ label: "Maxroll: Citadel Farming", url: `${MAXROLL}/resources/citadel-farming` }],
    videos: [{ title: "How I FARM My Divines! – Full Atlas Farming Strategy (boss rush)", channel: "ronarray", url: "https://www.youtube.com/watch?v=fyya0-rJvsE", date: "2026-12-15" }],
  },
  {
    id: "ritual",
    name: "Ritual",
    tier: "A",
    budget: "low",
    mechanic: "ritual",
    idea: {
      en: "Kill monsters inside Ritual sites twice to earn Tribute, then spend it on Omens and Uniques from the Ritual pages. Scales with pack size and Delirium (Delirium bosses respawn too).",
      pt: "Mate os monstros dentro dos círculos de Ritual duas vezes para ganhar Tribute e gaste em Omens e Uniques nas páginas do Ritual. Escala com pack size e Delirium (bosses de Delirium também renascem).",
    },
    setup: [
      { en: "Ritual Precursor Tablet guarantees Ritual. Traveller's Woe: choose the Ritual type (Tainted is good for Headhunter / Mageblood hunting).", pt: "Ritual Precursor Tablet garante Ritual. Traveller's Woe: escolha o tipo de Ritual (Tainted é bom para caçar Headhunter / Mageblood)." },
      { en: "More pack size from Waystones, tablets and Distilled Emotions.", pt: "Mais pack size por Waystone, tablets e Distilled Emotions." },
    ],
    loop: [
      { en: "Skip small items on the first pages; reroll to see more pages. Keep 1000–1500 Tribute after your last reroll so you can defer a rare item.", pt: "Ignore itens pequenos nas primeiras páginas; reroll para ver mais páginas. Guarde 1000–1500 de Tribute depois do último reroll para conseguir deferir um item raro." },
      { en: "Defer expensive items you can't afford: they come back later at a lower price.", pt: "Defira itens caros que não dá para pegar: voltam depois mais baratos." },
      { en: "Offer what's left to the King for An Audience with the King. Tribute does not carry over between maps.", pt: "Ofereça o resto ao King para ganhar An Audience with the King. Tribute não passa para o próximo mapa." },
    ],
    drops: ["Omen of Dextral Annulment", "Omen of Sinistral Annulment", "Omen of Dextral Erasure", "Omen of Sinistral Erasure", "Omen of Whittling", "Omen of Chance", "An Audience with the King", "Call of the Shadows"],
    notes: [
      { en: "Best version: Rite of the Nameless (Head of the King) chains. Freedom of Faith (unique tablet: twice the rerolls, 5 uses) only on those chains (Bording, PT-BR: 200+ div in 4 days, self-reported).", pt: "Melhor versão: correntes do Rite of the Nameless (Head of the King). Freedom of Faith (tablet única: dobro de rerolls, 5 usos) só nessas correntes (Bording, PT-BR: 200+ div em 4 dias, relato dele)." },
      { en: "Rare Ritual tablet priority (Warlug): extra rerolls, monster effectiveness, cheaper reroll/defer, \"rerolling favours … chance to be Omens\", more tribute. A newly taken Ritual Atlas passive doesn't apply to the map you're already in.", pt: "Prioridade na tablet rara de Ritual (Warlug): rerolls extras, monster effectiveness, reroll/defer mais barato, \"rerolling favours … chance to be Omens\", mais tribute. Passiva de Ritual recém-pega não vale no mapa em que você já está." },
      { en: "Players report Headhunter and Mageblood from Ritual pages; it's a lottery on top of the omen income.", pt: "Jogadores relatam Headhunter e Mageblood nas páginas do Ritual; é loteria em cima da renda de omens." },
    ],
    sources: [{ label: "Maxroll: Ritual", url: `${MAXROLL}/resources/ritual` }],
    videos: [
      { title: "[PoE 2] How to FARM Divines in RITUAL - Farming Guide + Atlas Tree Strategy", channel: "ronarray", url: "https://www.youtube.com/watch?v=mj7NNNy13Y8", date: "2026-12-20" },
      { title: "Ritual Currency Farming Made EASY! Advanced Guide – PoE 2 1.0", channel: "Warlug", url: "https://www.youtube.com/watch?v=nQlQF7X13AI", date: "2026-12-20" },
      { title: "Ritual Currency Farming Made EASY! Beginner's Guide – PoE 2 1.0", channel: "Warlug", url: "https://www.youtube.com/watch?v=DQFTTmivoJA", date: "2026-12-18" },
      { title: "How I farmed my Headhunter with Ritual! (PT-BR)", channel: "Bording", url: "https://www.youtube.com/watch?v=siS-YNaWt3M", date: "2026-12-17" },
      { title: "How to Get Ritual Atlas Points in PoE 2 1.0 – Caer Tarth and the +2 Book", channel: "Recoil Mojo", url: "https://www.youtube.com/watch?v=uOlAuiLwkLY", date: "2026-12-15" },
    ],
  },
  {
    id: "breach-gold",
    name: "Breach Gold Farming",
    tier: "A",
    budget: "mid",
    mechanic: "breach",
    master: "Jado",
    idea: {
      en: "Rare Breach monsters on Water/Ocean maps drop a lot of gold: 250–350k per map, 400–600k with gold gear (Maxroll).",
      pt: "Monstros raros de Breach em mapas Water/Ocean dropam muito gold: 250–350k por mapa, 400–600k com equipamento de gold (Maxroll).",
    },
    setup: [
      { en: "Water Mastery (60% increased Gold), Nemesis Rising + The Journey Ahead (Effectiveness), Matriarch's Power (15% tablet effect).", pt: "Water Mastery (60% increased Gold), Nemesis Rising + The Journey Ahead (Effectiveness), Matriarch's Power (15% de efeito nas tablets)." },
      { en: "Breach: Shape the Chains (30% Effectiveness of Rare Breach Monsters). Expedition: Cultivate the Sea (Water).", pt: "Breach: Shape the Chains (30% Effectiveness dos raros de Breach). Expedition: Cultivate the Sea (Water)." },
      { en: "Tablets: Wraeclast Besieged (\"5 additional Rare Monsters when Stabilised\") + 2 Breach Tablets with 25–35% increased Gold.", pt: "Tablets: Wraeclast Besieged (\"5 additional Rare Monsters when Stabilised\") + 2 Breach Tablets com 25–35% increased Gold." },
      { en: "Waystone T15 with 30%+ Monster Effectiveness, corrupted (Unexpected Missions).", pt: "Waystone T15 com 30%+ de Monster Effectiveness, corrompida (Unexpected Missions)." },
      { en: "Optional gear: Atziri's Splendour with 6 Soul Core of Azcapa (+60–72% gold quantity); gloves with Essence of Horror + Azcapa cores.", pt: "Equipamento opcional: Atziri's Splendour com 6 Soul Core of Azcapa (+60–72% de gold); luvas com Essence of Horror + cores de Azcapa." },
    ],
    loop: [
      { en: "3 Breaches per map, 50–100k gold each (80–130k with gold gear). Skip strongbox monsters (no gold).", pt: "3 Breaches por mapa, 50–100k de gold cada (80–130k com equipamento de gold). Pule monstros de strongbox (não dão gold)." },
    ],
    notes: [
      { en: "BawLoch, measured over 10 maps: ~560k gold/map with gold gear, ~350k without, for ~1 div of tablets and Waystones in total. He moved from Desert to Water after the 1.0.0c Desert Adept rework.", pt: "BawLoch, medido em 10 mapas: ~560k de gold/mapa com equipamento de gold, ~350k sem, gastando ~1 div no total em tablets e Waystones. Ele trocou Desert por Water depois do rework do Desert Adept no 1.0.0c." },
      { en: "Since 1.0.0c, Unstable Breaches can spawn alongside Breach Hives (BawLoch's Unstable Breach version: 2 Breach tablets with gold found + Wraeclast Besieged, Water, Jado; 500k/map is his claim).", pt: "Desde o 1.0.0c, Unstable Breaches podem aparecer junto com Breach Hives (versão Unstable Breach do BawLoch: 2 tablets de Breach com gold found + Wraeclast Besieged, Water, Jado; 500k/mapa é o que ele diz)." },
      { en: "Gold matters this league: Conquerors troops, Reforging and trading all cost gold (1.0.0c halved troop costs).", pt: "Gold importa nesta liga: tropas do Conquerors, Reforging e trade gastam gold (o 1.0.0c cortou pela metade o custo das tropas)." },
    ],
    drops: ["Breach Splinter", "Breachstone", "Reaver Catalyst", "Sibilant Catalyst"],
    sources: [{ label: "Maxroll: Gold Farming", url: `${MAXROLL}/currency/gold-farming-strategy` }],
    videos: [
      { title: "One of the Best Gold Farms – Unstable Breach Gold Farming – 500k+ Gold/Map", channel: "BawLoch", url: "https://www.youtube.com/watch?v=4-IBQ6n9IGI", date: "2026-12-17" },
      { title: "Turn GOLD Into DIVINES With This Insane Method! (profit craft)", channel: "AdoniasHope", url: "https://www.youtube.com/watch?v=Ln6LiKxHdh8", date: "2026-12-15" },
    ],
  },
  {
    id: "sekhemas",
    name: "Trial of the Sekhemas",
    tier: "A",
    budget: "low",
    mechanic: "sekhemas",
    idea: {
      en: "Area level 75+ Djinn Baryas open 4-floor Trials. Rewards: Time-Lost Jewels and chest loot; Zarokh drops Unique Relics for challenge runs.",
      pt: "Djinn Barya de nível de área 75+ abre Trial de 4 andares. Recompensas: Time-Lost Jewels e loot dos baús; Zarokh dropa Unique Relics para runs de desafio.",
    },
    setup: [
      { en: "Honour scales with Life + Energy Shield; get 75% Honour Resistance on your Relics if you lose too much.", pt: "Honour escala com Life + Energy Shield; pegue 75% de Honour Resistance nas Relics se estiver perdendo muito." },
    ],
    loop: [
      { en: "Prioritise Key rooms; avoid Gauntlet rooms. Best Boons: Hare Foot, Ornate Dagger, Sanguine Vial, Silver Tongue.", pt: "Priorize salas de Key; evite Gauntlet. Melhores Boons: Hare Foot, Ornate Dagger, Sanguine Vial, Silver Tongue." },
      { en: "Floor 2: kill Hadi and Rafiq at the same time to skip their second phase.", pt: "Andar 2: mate Hadi e Rafiq ao mesmo tempo para pular a segunda fase." },
    ],
    drops: [],
    sources: [{ label: "Maxroll: Trial of the Sekhemas", url: `${MAXROLL}/resources/trial-of-the-sekhemas` }],
    videos: [],
  },
  {
    id: "deli-boss-rush",
    name: "Delirium Boss Rush",
    tier: "B",
    budget: "low",
    mechanic: "delirium",
    master: "Doryani",
    idea: {
      en: "Budget start of the high-end chain: rush the map boss under Delirium for Simulacrum Splinters, reveal Grand Mirrors and explore the Atlas faster than any other strategy.",
      pt: "Começo barato da sequência de ponta: corra até o boss com Delirium por Simulacrum Splinters, revele Grand Mirrors e explore o Atlas mais rápido que qualquer outra estratégia.",
    },
    setup: [
      { en: "Nemesis Rising (rare packs: 75% more chance of an extra rare). Delirium tree: Recurring Nightmares (fog spreads to +4 maps).", pt: "Nemesis Rising (packs raros: 75% mais chance de um raro extra). Árvore de Delirium: Recurring Nightmares (névoa vai para +4 mapas)." },
      { en: "Doryani: Hidden Patterns (10% chance on completion to open nearby maps).", pt: "Doryani: Hidden Patterns (10% de chance ao completar de abrir mapas próximos)." },
      { en: "3 Delirium Tablets, each with one of: more Unique Bosses, more Mirror Shards, or bigger Splinter stacks.", pt: "3 Delirium Tablets, cada uma com um destes: mais Unique Bosses, mais Mirror Shards ou stacks maiores de Splinter." },
    ],
    loop: [
      { en: "Start the mirror, go straight to the boss clearing Fracturing Mirrors on the way, end the encounter for Splinters.", pt: "Ative o espelho, vá direto ao boss limpando os Fracturing Mirrors no caminho e encerre o encontro para pegar os Splinters." },
      { en: "Save 200% City maps for Abyss/Breach/Expedition; don't burn them here.", pt: "Guarde os mapas City a 200% para Abyss/Breach/Expedition; não gaste aqui." },
    ],
    drops: ["Simulacrum Splinter", "Simulacrum", "Potent Liquid Ferocity", "Potent Liquid Contempt", "Concentrated Liquid Isolation", "Concentrated Liquid Suffering"],
    sources: [{ label: "Maxroll: Delirium Boss Rush", url: `${MAXROLL}/currency/delirium-boss-rush` }],
    videos: [{ title: "My 1.0 ATLAS Tree & Tips to PROGRESS FASTER", channel: "ronarray", url: "https://www.youtube.com/watch?v=Pn2Xbouuyz4", date: "2026-12-17" }],
  },
  {
    id: "breach-rares",
    name: "Breach Rare Monsters",
    tier: "B",
    budget: "high",
    mechanic: "breach",
    master: "Jado",
    idea: {
      en: "Wraeclast Besieged + Breach Tablets give 20+ rares per Unstable Breach on 200% Delirium Cities. Spend Hiveblood on Lavish Wombgifts to craft Catalysts in the Genesis Tree.",
      pt: "Wraeclast Besieged + Breach Tablets dão 20+ raros por Unstable Breach em City com Delirium a 200%. Gaste Hiveblood em Lavish Wombgifts para fazer Catalysts na Genesis Tree.",
    },
    setup: [
      { en: "Shape the Chains; History of the Ezomytes/Vaal/Faridun. Maxroll's page (11 Dec) calls Desert Adept the best node, but 1.0.0c reworked it: check the guide's date.", pt: "Shape the Chains; History of the Ezomytes/Vaal/Faridun. A página da Maxroll (11/12) chama o Desert Adept de melhor nó, mas o 1.0.0c o refez: confira a data do guia." },
      { en: "Wraeclast Besieged (\"5 additional Rare Monsters\") + 2 Breach Tablets with \"2 additional Rare Monsters when Stabilised\".", pt: "Wraeclast Besieged (\"5 additional Rare Monsters\") + 2 Breach Tablets com \"2 additional Rare Monsters when Stabilised\"." },
      { en: "Waystone T15 with 40%+ Item Rarity + Monster Effectiveness combined, corrupted.", pt: "Waystone T15 com 40%+ de Item Rarity + Monster Effectiveness somados, corrompida." },
    ],
    loop: [
      { en: "Circle the edge of the Breach until it stabilises, then kill the rares in the centre. Full clear: the juice affects the whole map.", pt: "Circule a borda do Breach até estabilizar e mate os raros no centro. Limpe tudo: o juice vale para o mapa inteiro." },
      { en: "Genesis Tree: Lavish Wombgifts → Catalysts is the steady option. SaVeQ sold minion belts for 85–90 div and some Absent Amulets (ilvl 75+ Ornate gifts) for ~100 div, but his odds are from 0.5. Avoid the node that spawns a Hive in nearby maps.", pt: "Genesis Tree: Lavish Wombgifts → Catalysts é a opção estável. SaVeQ vendeu cintos de minion por 85–90 div e alguns Absent Amulets (Ornate ilvl 75+) por ~100 div, mas as chances dele são da 0.5. Evite o nó que gera Hive em mapas próximos." },
    ],
    notes: [
      { en: "Allie: about 1 div every 2–3 maps with Wraeclast Besieged + two \"+2 rare monsters\" tablets; runs it in Conquerors league maps first (small layouts, gold-positive). 1.0.0c lets Unstable Breaches spawn together with Breach Hives.", pt: "Allie: ~1 div a cada 2–3 mapas com Wraeclast Besieged + duas tablets \"+2 rare monsters\"; roda primeiro nos mapas da liga Conquerors (layout pequeno, dá gold). O 1.0.0c deixa Unstable Breach aparecer junto com Breach Hive." },
    ],
    drops: ["Refined Reaver Catalyst", "Reaver Catalyst", "Refined Sibilant Catalyst", "Sibilant Catalyst", "Refined Necrotic Catalyst", "Divine Orb"],
    sources: [{ label: "Maxroll: Breach Rare Monster", url: `${MAXROLL}/currency/breach-rare-monster-farming-strategy` }],
    videos: [
      { title: "1.0 How I farmed Over 300 Divs in one day with Breach", channel: "SaVeQ", url: "https://www.youtube.com/watch?v=vey9jK_x7FQ", date: "2026-12-17" },
      { title: "My Favorite Breach Currency Farm", channel: "RHYME", url: "https://www.youtube.com/watch?v=tm1Z-HddObg", date: "2026-12-16" },
      { title: "How I Make 100+ Divs A Day Doing Breach – 1.0 New Player Endgame Guide", channel: "Allie", url: "https://www.youtube.com/watch?v=SZzI6LFl0_w", date: "2026-12-18" },
    ],
  },
  {
    id: "tablets",
    name: "Tablet Farming",
    tier: "B",
    budget: "low",
    mechanic: "generic",
    master: "Jado",
    idea: {
      en: "Irradiated Tablets add random league mechanics without lowering that mechanic's own tablet drop, so you farm every tablet type to use or sell (e.g. Temple tablets for Atziri, Ritual tablets).",
      pt: "Irradiated Tablets adicionam mecânicas aleatórias sem reduzir o drop da tablet daquela mecânica: você farma todos os tipos de tablet para usar ou vender (ex.: Temple para Atziri, Ritual).",
    },
    setup: [
      { en: "Mountain Mastery (+50% tablets) and Nemesis Rising (25% Effectiveness of rares). Cultivate the Sea (Mountain).", pt: "Mountain Mastery (+50% de tablets) e Nemesis Rising (25% Effectiveness dos raros). Cultivate the Sea (Mountain)." },
      { en: "3 Irradiated Tablets with 30–40% Waystone quantity and 10–15% Monster Effectiveness. Waystone T15 with 90%+ Waystone Drop Chance.", pt: "3 Irradiated Tablets com 30–40% de quantidade de Waystone e 10–15% de Monster Effectiveness. Waystone T15 com 90%+ de Waystone Drop Chance." },
      { en: "Avoid Grand Expedition maps in the Ocean: they spawn no league mechanics.", pt: "Evite Grand Expedition no Ocean: não geram mecânicas de liga." },
    ],
    loop: [
      { en: "Craft tablets: Wisdom + Transmute + Aug; keep the good ones. Alchemy the bad ones (rerolls all 4 mods). Using 3 tablets of one mechanic gives almost none of that tablet back.", pt: "Craft das tablets: Wisdom + Transmute + Aug; guarde as boas. Alchemy nas ruins (rerrola os 4 mods). Usar 3 tablets da mesma mecânica quase não devolve essa tablet." },
    ],
    drops: [],
    notes: [
      { en: "ChibaTTV, measured (20 Dec): 1 Irradiated + 2 Overseer Tablets on T16 Waystones with max Waystone Drop Chance, Mountain Mastery and Jado: 50 maps in ~5 h for 130–150 div, spending 1.5–2 div per 10 maps.", pt: "ChibaTTV, medido (20/12): 1 Irradiated + 2 Overseer Tablets em Waystone T16 com Waystone Drop Chance no máximo, Mountain Mastery e Jado: 50 mapas em ~5 h, 130–150 div, gastando 1,5–2 div a cada 10 mapas." },
      { en: "ChibaTTV's Jado passives: Partial Translations, Unexpected Missions (corrupted Waystones), Long Days (20% more extra content) and Keen Appraisal (50% more Exceptional items). Tablets cost 2–3 chaos each. Part of his profit was ilvl 82 multi-socket Exceptional bases, which come from Keen Appraisal: with Doryani you lose that share.", pt: "Passivas do Jado no ChibaTTV: Partial Translations, Unexpected Missions (Waystone corrompida), Long Days (20% mais conteúdo extra) e Keen Appraisal (50% mais itens Exceptional). Tablets custam 2–3 chaos cada. Parte do lucro dele veio de bases Exceptional ilvl 82 com vários sockets, que vêm do Keen Appraisal: com Doryani você perde essa parte." },
      { en: "BawLoch claims 500+ div from farming and crafting every tablet (no sample shown).", pt: "BawLoch diz 500+ div farmando e craftando todas as tablets (sem amostra)." },
    ],
    sources: [{ label: "Maxroll: Tablet Farming", url: `${MAXROLL}/currency/tablet-farming-strategy` }],
    videos: [
      { title: "FARM DE TABLETS no PoE2: 130+ DIVINES em 5 horas gastando pouco", channel: "ChibaTTV", url: "https://www.youtube.com/watch?v=cZX5fBEzcg0", date: "2026-12-20" },
      { title: "PoE2 1.0 - How I made 500+ Divines Farming/Crafting Every Single Tablet - Irradiated Tablet Farm", channel: "BawLoch", url: "https://www.youtube.com/watch?v=QBpjmvO_3sw", date: "2026-12-19" },
    ],
  },
  {
    id: "atziri",
    name: "Vaal Temple Atziri",
    tier: "B",
    budget: "mid",
    mechanic: "incursion",
    master: "Jado",
    idea: {
      en: "Two Temple runs minimum: one to beat the Architect (Temple area level 75+) and unlock the Royal Access Chamber, one to connect to Atziri. Jackpot: Atziri's Communion.",
      pt: "Mínimo de duas runs de Temple: uma para matar o Architect (Temple nível de área 75+) e liberar a Royal Access Chamber, outra para conectar até Atziri. Jackpot: Atziri's Communion.",
    },
    setup: [
      { en: "Forest Mastery (50% more Lineage Supports), Industrial Improvements (extra Temple Tablet). Jado: Partial Translations, Untold Histories (50% more Lineage gems from pinnacles).", pt: "Forest Mastery (50% mais Lineage Supports), Industrial Improvements (Temple Tablet extra). Jado: Partial Translations, Untold Histories (50% mais Lineage dos pinnacles)." },
      { en: "6 Energized Crystals open a Temple; Temple Tablets with \"5–10% chance for an additional Crystal\".", pt: "6 Energized Crystals abrem um Temple; Temple Tablets com \"5–10% de chance de Crystal adicional\"." },
    ],
    loop: [
      { en: "Build a central path of Path tiles to Atziri; put extra rooms at the end and along the path as bait for destabilisation (closing ~10%, beating Architect/Atziri ~30%).", pt: "Monte um caminho central de tiles Path até Atziri; ponha salas extras no fim e ao lado como isca para a desestabilização (fechar ~10%, matar Architect/Atziri ~30%)." },
      { en: "Don't fight the Architect while building the path unless he's in the way.", pt: "Não lute com o Architect enquanto monta o caminho, a menos que ele esteja no caminho." },
    ],
    drops: ["Crystallised Corruption", "Divine Orb"],
    sources: [{ label: "Maxroll: Vaal Temple Atziri", url: `${MAXROLL}/currency/vaal-temple-atziri-farming` }],
    videos: [],
  },
  {
    id: "conquerors",
    name: "Conquerors of Wraeclast (league)",
    tier: "B",
    tierBy: "Divine Exile",
    budget: "mid",
    mechanic: "conquerors",
    idea: {
      en: "The 1.0 league mechanic: Supplies from maps build your army, gold hires troops, and battles reopen faction castles whose bosses drop Sevira's Signets, Bloodvials and Perfect Forgemarks. Also a big gold source.",
      pt: "A mecânica da liga 1.0: Supplies dos mapas constroem o exército, gold contrata tropas, e as batalhas reabrem castelos das facções cujos bosses dropam Sevira's Signets, Bloodvials e Perfect Forgemarks. Também rende muito gold.",
    },
    setup: [
      { en: "Go east on the Atlas to the Last Bastion and pick a faction (Ezomyte, Maraketh or Karui). Buildings cost Supplies, troops cost gold (1.0.0c halved troop costs and added Veteran/Elite troops).", pt: "Vá para o leste do Atlas até o Last Bastion e escolha uma facção (Ezomyte, Maraketh ou Karui). Construções custam Supplies, tropas custam gold (o 1.0.0c cortou pela metade o custo das tropas e adicionou tropas Veteran/Elite)." },
      { en: "A 6-mod T15 map gives ~3,500 Supplies; one battle and one castle cost ~3,500 each (Kowa). The Conquerors questline adds 1% faction rarity per castle (Fubgun).", pt: "Um mapa T15 de 6 mods dá ~3.500 Supplies; uma batalha e um castelo custam ~3.500 cada (Kowa). A questline do Conquerors dá 1% de raridade da facção por castelo (Fubgun)." },
    ],
    loop: [
      { en: "Kowa: run 3 battles, then the 3 castles they reopen. Battles with flaming swords end in a Beacon Warlord orb that reopens a castle. The castle boss drops a Sevira's Signet and a treasury key (gold, rares, Forgemarks, a Bloodvial that depends on the castle).", pt: "Kowa: faça 3 batalhas e depois os 3 castelos que elas reabrem. Batalhas com espadas em chamas terminam num orb Beacon Warlord que reabre um castelo. O boss do castelo dropa um Sevira's Signet e uma chave do tesouro (gold, raros, Forgemarks, um Bloodvial que depende do castelo)." },
      { en: "Castle reset (Bording, GhazzyTV): run 3 war battles in a row and click Beckon Warlord at the end of each, then the 3 castles; re-killing Sevira can drop Pale Sovereign's Demand (unique Diamond jewel), her Bloodvial and vault. Bording's 30+ div/h is a claim.", pt: "Reset dos castelos (Bording, GhazzyTV): faça 3 batalhas seguidas clicando em Beckon Warlord no fim de cada uma, depois os 3 castelos; matar Sevira de novo pode dropar Pale Sovereign's Demand (jewel Diamond único), o Bloodvial dela e o cofre. Os 30+ div/h do Bording são o que ele diz." },
      { en: "Don't use Generals yet (Kowa: broken timers, performance bugs, lost him 50k army power in one map).", pt: "Não use Generals por enquanto (Kowa: timers quebrados, bugs de desempenho, perdeu 50k de army power num mapa)." },
    ],
    drops: ["Sevira's Second Signet", "Sevira's Third Signet", "Sevira's First Signet", "Eternal Gold", "Undying Hide", "Sovereign Iron", "Bloodvial of Komaki", "Bloodvial of Sevira", "Bloodvial of Eldra"],
    notes: [
      { en: "Kowa, measured: 12 maps in under an hour, ~25 div/h (35–40 with jackpots) plus ~1.5M gold. Kondyss: Signets ~2–2.5 div, Sevira is high variance.", pt: "Kowa, medido: 12 mapas em menos de uma hora, ~25 div/h (35–40 com jackpots) mais ~1,5M de gold. Kondyss: Signets ~2–2,5 div, Sevira tem muita variância." },
      { en: "No patch since Hotfix 5 (checked 20 Dec). GGG announced (not live yet): the Sevira castle army stops growing, a Retreat button, better Hunting Ground modifiers.", pt: "Nenhum patch depois do Hotfix 5 (conferido em 20/12). A GGG anunciou (ainda não está no jogo): o exército do castelo da Sevira para de crescer, botão de Retreat, modificadores de Hunting Ground melhores." },
      { en: "Hotfix 5 (18 Dec): invading Citadel bosses no longer respawn after you die, and enemy army power has a floor of 1,800, so the \"keep enemy power low\" trick is likely gone.", pt: "Hotfix 5 (18/12): bosses de Citadel invasores não renascem mais quando você morre, e o army power inimigo tem piso de 1.800, então o truque de \"manter o poder inimigo baixo\" provavelmente acabou." },
    ],
    sources: [
      { label: "Maxroll: Conquerors of Wraeclast", url: `${MAXROLL}/resources/conquerors-of-wraeclast-overview` },
      { label: "ConquestCapped: Conquerors of Wraeclast", url: "https://conquestcapped.com/guides/path-of-exile-2/conquerors-of-wraeclast/" },
    ],
    videos: [
      { title: "How to FARM the NEW Castles in PoE2", channel: "GhazzyTV", url: "https://www.youtube.com/watch?v=jROFFM1aAGs", date: "2026-12-19" },
      { title: "PoE2: Parece BUG, mas não é: o reset dos castelos pra farmar 30+ Div/h!", channel: "Bording", url: "https://www.youtube.com/watch?v=I2jrNaE6L6Q", date: "2026-12-18" },
      { title: "How to Fix Enemy Power in PoE 2 1.0 (20 Maps Tested)", channel: "Kowa", url: "https://www.youtube.com/watch?v=9E7sNTHhQFM", date: "2026-12-18" },
      { title: "Castle League Mechanic in Path of Exile 2 - FULLY EXPLAINED!", channel: "GhazzyTV", url: "https://www.youtube.com/watch?v=F5t722lnsGU", date: "2026-12-18" },
      { title: "The New Mechanic Funded My Headhunter in 1 Day (Conquerors)", channel: "Kowa", url: "https://www.youtube.com/watch?v=sYDEcDuOl4A", date: "2026-12-16" },
      { title: "Why Your Conquerors Loot & Gold Sucks in Path of Exile 2 1.0", channel: "Kowa", url: "https://www.youtube.com/watch?v=JbQ_ZwpWA0s", date: "2026-12-17" },
      { title: "Conquerors of Wraeclast krok po kroku! (Polish)", channel: "Kondyss", url: "https://www.youtube.com/watch?v=BQuq7S2UA0I", date: "2026-12-18" },
      { title: "One Million Gold, All Dead: PoE2's League Mechanic in Maps", channel: "Exile Desk", url: "https://www.youtube.com/watch?v=UMgwfFEDAJQ", date: "2026-12-14" },
    ],
  },
  {
    id: "abyssal-chests",
    name: "Abyssal Chest Farming",
    tier: "C",
    budget: "low",
    mechanic: "abyss",
    master: "Jado",
    idea: {
      en: "Budget Abyss: Strange Aversions + Balance of Power (Ulaman) spawn Abyssal coffers that can drop Chaos and Divine Orbs.",
      pt: "Abyss barato: Strange Aversions + Balance of Power (Ulaman) geram Abyssal coffers que podem dropar Chaos e Divine Orbs.",
    },
    setup: [
      { en: "Water Mastery (chests: 15% more currency); Lord of the Pit (pits spread through the map).", pt: "Water Mastery (baús: 15% mais currency); Lord of the Pit (pits espalhados pelo mapa)." },
      { en: "3 Abyss Tablets: one \"30–40% chance for Four additional Abysses\" and two \"Abyss Pits twice as likely to have rewards\" (two of these = always rewards).", pt: "3 Abyss Tablets: uma \"30–40% de chance de Four additional Abysses\" e duas \"Abyss Pits twice as likely to have rewards\" (duas = sempre com recompensa)." },
    ],
    loop: [
      { en: "Kill every Abyss monster to activate the pit, finish the pit to spawn the coffer. Lichborn Rogue Exiles drop Heart of the Well, but since 1.0 exiles near an Abyss no longer always become Lichborn.", pt: "Mate todos os monstros do Abyss para ativar o pit e complete o pit para gerar o coffer. Lichborn Rogue Exiles dropam Heart of the Well, mas desde a 1.0 exile perto de Abyss não vira mais sempre Lichborn." },
    ],
    drops: ["Divine Orb"],
    sources: [{ label: "Maxroll: Abyssal Chest Farming", url: `${MAXROLL}/currency/abyssal-chest-farming` }],
    videos: [],
  },
  {
    id: "buried-strongbox",
    name: "Buried Strongboxes",
    tier: "D",
    budget: "low",
    mechanic: "expedition",
    master: "Jado",
    idea: {
      en: "Low tier on its own, but the best way to build Delirium fog 0→200% in one map (100+ rares) and to farm Cryptic Keys.",
      pt: "Fraco sozinho, mas é o melhor jeito de subir a névoa de Delirium 0→200% num mapa (100+ raros) e farmar Cryptic Keys.",
    },
    setup: [
      { en: "3 Expedition Tablets with \"2 buried Strongboxes\" and Monster Rarity: 12 extra Strongboxes, 18 at 50% tablet effect. Waystone T15 with 37%+ Monster Rarity.", pt: "3 Expedition Tablets com \"2 buried Strongboxes\" e Monster Rarity: 12 Strongboxes extras, 18 com 50% de efeito. Waystone T15 com 37%+ de Monster Rarity." },
      { en: "Jado: Partial Translations and Mysterious Gifts (rare Strongbox monsters: 5% chance for a Cryptic Key).", pt: "Jado: Partial Translations e Mysterious Gifts (raros de Strongbox: 5% de chance de Cryptic Key)." },
    ],
    loop: [
      { en: "Hit as many buried Strongboxes as possible with the explosives, Alchemy + Exalt each to 6 mods, then detonate. Kill the map boss to lock the fog %.", pt: "Acerte o máximo de Strongboxes enterrados com os explosivos, Alchemy + Exalt cada um até 6 mods e detone. Mate o boss para travar a % de névoa." },
    ],
    drops: ["Cryptic Key", "Simulacrum Splinter"],
    sources: [{ label: "Maxroll: Buried Strongbox", url: `${MAXROLL}/currency/buried-strongbox-farming-strategy` }],
    videos: [],
  },
];

/** General 1.0 farming / Atlas videos that are not tied to one strategy. */
export const FARM_VIDEOS: FarmVideo[] = [
  { title: "Don't Farm the Wrong Way in PoE 2 1.0: Every Currency Farm Ranked for New Players", channel: "Divine Exile", url: "https://www.youtube.com/watch?v=NAre23gxMz0", date: "2026-12-17" },
  { title: "BEST POE 2 1.0 WEEK 1 Divine Farming Strategy Explained!", channel: "Mattjestic Life", url: "https://www.youtube.com/watch?v=FgQUBayXh7s", date: "2026-12-18" },
  { title: "What To Do After the Campaign in PoE2 1.0 – Quick Endgame Atlas Guide", channel: "GhazzyTV", url: "https://www.youtube.com/watch?v=J8eQQMGDiXo", date: "2026-12-14" },
  { title: "How to Progress Your Atlas FAST in PoE 2 1.0", channel: "rhino9192", url: "https://www.youtube.com/watch?v=ncinDTrbOh0", date: "2026-12-13" },
  { title: "1 Exalt Into 10+ Mirrors Every League (Zero to Mirror) | Currency Farm Tier List", channel: "MazBro", url: "https://www.youtube.com/watch?v=Sf1sf1_5ImY", date: "2026-12-15" },
  { title: "HOW I MADE 150+ DIVINES DAY 1 ON POE2 LAUNCH (profit crafting)", channel: "ElektroPOE", url: "https://www.youtube.com/watch?v=1XaflUScR3k", date: "2026-12-13" },
];

/** Live value in divines of the drops of a farm that poe.ninja prices, most valuable first. */
export function farmDropValues(farm: Farm, items: Record<string, { divine: number } | undefined>): Array<{ name: string; divine: number | null }> {
  return farm.drops
    .map((name) => ({ name, divine: items[name]?.divine ?? null }))
    .sort((a, b) => (b.divine ?? -1) - (a.divine ?? -1));
}
