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

export interface Farm {
  id: string;
  name: string;
  /** Maxroll Endgame Farming Tier List, 17 Dec 2026. */
  tier: FarmTier;
  budget: FarmBudget;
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
    idea: {
      en: "Top of the tier list. Grand Expeditions (jagged edges on the Atlas, Tier 6+ Waystone) are one huge Expedition with no normal monsters and 15 explosives: route through the best Remnants and leave.",
      pt: "Topo do tier list. Grand Expeditions (borda serrilhada no Atlas, Waystone Tier 6+) são uma Expedition gigante sem monstros normais e com 15 explosivos: passe pelos melhores Remnants e saia.",
    },
    setup: [
      { en: "Expedition Tablets; the Expedition tree's small nodes give +60% Logbooks from Runic Monsters.", pt: "Expedition Tablets; os nós pequenos da árvore de Expedition dão +60% de Logbooks dos Runic Monsters." },
      { en: "Steady Development: Explosives gives one more explosive.", pt: "Steady Development: Explosives dá um explosivo a mais." },
      { en: "An active Saga (Medved's, Vorana's, Uhtred's, Olroth's) in your inventory upgrades the Logbook when you expand the Ocean.", pt: "Uma Saga ativa (Medved's, Vorana's, Uhtred's, Olroth's) no inventário melhora o Logbook ao expandir o Ocean." },
    ],
    loop: [
      { en: "Click each Remnant to see its loot options and pick the best. Remnants have 3–10 runes; more runes and purple pre-sockets mean better loot (and more monster waves).", pt: "Clique em cada Remnant para ver as opções e escolha a melhor. Remnants têm 3–10 runas; mais runas e pré-socket roxo = loot melhor (e mais ondas de monstros)." },
      { en: "Chain the explosives so your best Remnant detonates last (buff objects in the chain boost it). No good Remnant? Detonate one explosive by the start and move on.", pt: "Encadeie os explosivos para o melhor Remnant explodir por último (objetos de buff na corrente o fortalecem). Sem Remnant bom? Exploda um perto do início e siga." },
      { en: "Mysterious Chests drop a large pile of one reward type, often currency.", pt: "Mysterious Chests dropam uma pilha grande de um tipo de recompensa, muitas vezes currency." },
      { en: "Remnant rewards include up to 10 Divines at once, and one-time picks of +1 passive point, +10 Spirit or +5% elemental resistances.", pt: "Remnants podem dar até 10 Divines de uma vez, e escolhas únicas de +1 ponto de passiva, +10 Spirit ou +5% de resistências elementais." },
    ],
    drops: ["Divine Orb", "Expedition Logbook", "Uhtred's Saga", "Celestial Alloy", "The Runefather's Alloy", "Sovereign Alloy", "Perfect Flux"],
    notes: [
      { en: "Fubgun reported 20+ raw Divines in 3–4 hours on day 2 of 1.0 (his estimate, not a tracked session).", pt: "Fubgun relatou 20+ Divines em 3–4 horas no dia 2 da 1.0 (estimativa dele, não sessão medida)." },
      { en: "Expedition monsters hit hard: don't detonate everything at once if your build is weak against big packs.", pt: "Monstros de Expedition batem forte: não detone tudo de uma vez se sua build sofre com packs grandes." },
    ],
    sources: [
      { label: "Maxroll: Expedition", url: `${MAXROLL}/resources/expedition` },
      { label: "Maxroll: Endgame Farming Tier List", url: `${MAXROLL}/tierlists/endgame-farming-tier-list` },
      { label: "ConquestCapped: Expedition Farming (1.0)", url: "https://conquestcapped.com/guides/path-of-exile-2/expedition-farming-atlas/" },
    ],
    videos: [
      { title: "How I Farmed a Mageblood in 24 hours – Grand / Encased Expedition", channel: "BawLoch", url: "https://www.youtube.com/watch?v=dZs5KQBRPo4", date: "2026-12-15" },
      { title: "How I farmed over 1,000 Divines, Full Expedition Juicing Guide for 1.0", channel: "Fubgun", url: "https://www.youtube.com/watch?v=dhq32DLp5wM", date: "2026-12-17" },
      { title: "The Best Early Divines Farm, Expedition Alch & Go", channel: "Fubgun", url: "https://www.youtube.com/watch?v=HwzXFKAIh_g", date: "2026-12-13" },
      { title: "My #1 Currency Farm in POE2 1.0 – Expedition Guide", channel: "DEADRABB1T", url: "https://www.youtube.com/watch?v=XgC_zWCdiWc", date: "2026-12-14" },
      { title: "How to Make Your First 50 Divines! Ultimate Expedition Guide", channel: "Moxsy", url: "https://www.youtube.com/watch?v=rhr1NCbrztQ", date: "2026-12-16" },
      { title: "Why You Should Farm Expedition! – PoE 2 1.0", channel: "Path of Evening", url: "https://www.youtube.com/watch?v=UruLD2zed9c", date: "2026-12-18" },
      { title: "Best 1.0 Starter Farm! Grand Expedition Complete Guide", channel: "KiraSaveTheWorld", url: "https://www.youtube.com/watch?v=ilXvC559VdA", date: "2026-12-14" },
    ],
  },
  {
    id: "deli-abyss",
    name: "200% Delirium Abyss (Omens)",
    tier: "A",
    budget: "extreme",
    master: "Hilda",
    idea: {
      en: "Hilda's Ancient Inscriptions (+8% tablet effect per different tablet type) with the unique tablet Unforeseen Consequences adds about two dozen Abysses per map. Omens and raw currency.",
      pt: "Ancient Inscriptions da Hilda (+8% de efeito por tipo diferente de tablet) com a tablet única Unforeseen Consequences coloca umas duas dúzias de Abysses por mapa. Omens e currency bruta.",
    },
    setup: [
      { en: "Abyss tree: Vile Treasures (Omens) and Balance of Power (Ulaman). Atlas: History of the Ezomytes/Vaal/Faridun (Grass, Forest, Desert) and History of the Precursors (4th tablet on Cities, −25% tablet effect).", pt: "Árvore de Abyss: Vile Treasures (Omens) e Balance of Power (Ulaman). Atlas: History of the Ezomytes/Vaal/Faridun (Grass, Forest, Desert) e History of the Precursors (4ª tablet em City, −25% de efeito)." },
      { en: "Hilda: Ancient Inscriptions and Breeding Season (15% more rares, 25% more chance of monster modifiers).", pt: "Hilda: Ancient Inscriptions e Breeding Season (15% mais raros, 25% mais chance de modificadores nos monstros)." },
      { en: "Tablets: Unforeseen Consequences (roll doesn't matter) + 3 different non-Abyss tablets with \"1 additional random modifier\" and \"increased number of Rare Monsters\". Duplicate tablet types lose Hilda's 8%.", pt: "Tablets: Unforeseen Consequences (o roll não importa) + 3 tablets de tipos diferentes (não Abyss) com \"1 additional random modifier\" e \"increased number of Rare Monsters\". Tipo repetido perde os 8% da Hilda." },
      { en: "Waystone: T15 with high Monster Rarity; Maxroll's regex: r rar.*(5[5-9]|[6-9].|\\d..)%", pt: "Waystone: T15 com Monster Rarity alta; regex da Maxroll: r rar.*(5[5-9]|[6-9].|\\d..)%" },
    ],
    loop: [
      { en: "Only on City maps with Delirium fog built to 200% (see the chain above).", pt: "Só em mapas City com névoa de Delirium em 200% (veja a sequência acima)." },
      { en: "Full clear; kill Amanamu's Void monsters.", pt: "Limpe o mapa todo; mate os monstros Void de Amanamu." },
    ],
    drops: ["Omen of Light", "Omen of Abyssal Echoes", "Omen of Sinistral Necromancy", "Omen of Dextral Necromancy", "Omen of Putrefaction", "Divine Orb"],
    notes: [
      { en: "Maxroll rates difficulty and investment as extreme. Players also say Abyss was nerfed hard in 1.0, so don't start here.", pt: "A Maxroll classifica dificuldade e investimento como extremos. Jogadores também dizem que Abyss levou nerf forte na 1.0: não comece por aqui." },
    ],
    sources: [{ label: "Maxroll: 200% Delirium Abyss", url: `${MAXROLL}/currency/200-delirium-abyss-farming-strategy` }],
    videos: [
      { title: "Abyss is PRINTING Out Divines! – PoE 2 1.0", channel: "Path of Evening", url: "https://www.youtube.com/watch?v=3hZmDkiFF2A", date: "2026-12-17" },
      { title: "Printing divines with abyss – POE2 1.0 league start farm", channel: "DropGrifter", url: "https://www.youtube.com/watch?v=I1qG0_UDn-o", date: "2026-12-14" },
    ],
  },
  {
    id: "citadels",
    name: "Citadel & Matriarch/Patriarch Halls",
    tier: "A",
    budget: "low",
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
      { en: "Each map inside the Halls' walls grants 1 Atlas passive point; after the boss, pull the lever toward the side with most unfinished maps.", pt: "Cada mapa dentro das muralhas dos Halls dá 1 ponto de passiva do Atlas; depois do boss, puxe a alavanca para o lado com mais mapas por fazer." },
    ],
    drops: ["Weathered Crisis Fragment", "Ancient Crisis Fragment", "Faded Crisis Fragment", "Origin Spark", "Origin Cradle", "Origin Core"],
    sources: [{ label: "Maxroll: Citadel Farming", url: `${MAXROLL}/resources/citadel-farming` }],
    videos: [{ title: "How I FARM My Divines! – Full Atlas Farming Strategy (boss rush)", channel: "ronarray", url: "https://www.youtube.com/watch?v=fyya0-rJvsE", date: "2026-12-15" }],
  },
  {
    id: "ritual",
    name: "Ritual",
    tier: "A",
    budget: "low",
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
    drops: ["Omen of Dextral Annulment", "Omen of Sinistral Annulment", "Omen of Dextral Erasure", "Omen of Sinistral Erasure", "Omen of Whittling", "Omen of Light", "An Audience with the King", "Call of the Shadows"],
    sources: [{ label: "Maxroll: Ritual", url: `${MAXROLL}/resources/ritual` }],
    videos: [{ title: "Ritual Currency Farming Made EASY! Beginner's Guide – PoE 2 1.0", channel: "Warlug", url: "https://www.youtube.com/watch?v=DQFTTmivoJA", date: "2026-12-18" }],
  },
  {
    id: "breach-gold",
    name: "Breach Gold Farming",
    tier: "A",
    budget: "mid",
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
      { en: "3 Breaches per map, 50–100k gold each (80–130k with gold gear). Spend the gold on gambling/reforging for profit.", pt: "3 Breaches por mapa, 50–100k de gold cada (80–130k com equipamento de gold). Gaste o gold em gamble/reforge para lucrar." },
    ],
    drops: ["Breach Splinter", "Breachstone", "Reaver Catalyst", "Sibilant Catalyst"],
    sources: [{ label: "Maxroll: Gold Farming", url: `${MAXROLL}/currency/gold-farming-strategy` }],
    videos: [{ title: "Turn GOLD Into DIVINES With This Insane Method! (profit craft)", channel: "AdoniasHope", url: "https://www.youtube.com/watch?v=Ln6LiKxHdh8", date: "2026-12-15" }],
  },
  {
    id: "sekhemas",
    name: "Trial of the Sekhemas",
    tier: "A",
    budget: "low",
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
    master: "Jado",
    idea: {
      en: "Wraeclast Besieged + Breach Tablets give 20+ rares per Unstable Breach on 200% Delirium Cities. Spend Hiveblood on Lavish Wombgifts to craft Catalysts in the Genesis Tree.",
      pt: "Wraeclast Besieged + Breach Tablets dão 20+ raros por Unstable Breach em City com Delirium a 200%. Gaste Hiveblood em Lavish Wombgifts para fazer Catalysts na Genesis Tree.",
    },
    setup: [
      { en: "Shape the Chains; History of the Ezomytes/Vaal/Faridun; Desert Adept is the best node for rare-monster rewards.", pt: "Shape the Chains; History of the Ezomytes/Vaal/Faridun; Desert Adept é o melhor nó para recompensa de raros." },
      { en: "Wraeclast Besieged (\"5 additional Rare Monsters\") + 2 Breach Tablets with \"2 additional Rare Monsters when Stabilised\".", pt: "Wraeclast Besieged (\"5 additional Rare Monsters\") + 2 Breach Tablets com \"2 additional Rare Monsters when Stabilised\"." },
      { en: "Waystone T15 with 40%+ Item Rarity + Monster Effectiveness combined, corrupted.", pt: "Waystone T15 com 40%+ de Item Rarity + Monster Effectiveness somados, corrompida." },
    ],
    loop: [
      { en: "Circle the edge of the Breach until it stabilises, then kill the rares in the centre. Full clear: the juice affects the whole map.", pt: "Circule a borda do Breach até estabilizar e mate os raros no centro. Limpe tudo: o juice vale para o mapa inteiro." },
    ],
    drops: ["Refined Reaver Catalyst", "Reaver Catalyst", "Refined Sibilant Catalyst", "Sibilant Catalyst", "Refined Necrotic Catalyst", "Divine Orb"],
    sources: [{ label: "Maxroll: Breach Rare Monster", url: `${MAXROLL}/currency/breach-rare-monster-farming-strategy` }],
    videos: [
      { title: "1.0 How I farmed Over 300 Divs in one day with Breach", channel: "SaVeQ", url: "https://www.youtube.com/watch?v=vey9jK_x7FQ", date: "2026-12-17" },
      { title: "My Favorite Breach Currency Farm", channel: "RHYME", url: "https://www.youtube.com/watch?v=tm1Z-HddObg", date: "2026-12-16" },
    ],
  },
  {
    id: "tablets",
    name: "Tablet Farming",
    tier: "B",
    budget: "low",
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
    sources: [{ label: "Maxroll: Tablet Farming", url: `${MAXROLL}/currency/tablet-farming-strategy` }],
    videos: [],
  },
  {
    id: "atziri",
    name: "Vaal Temple Atziri",
    tier: "B",
    budget: "mid",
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
    id: "abyssal-chests",
    name: "Abyssal Chest Farming",
    tier: "C",
    budget: "low",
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
      { en: "Kill every Abyss monster to activate the pit, finish the pit to spawn the coffer. Lichborn Rogue Exiles (exile on top of an Abyss) drop Heart of the Well.", pt: "Mate todos os monstros do Abyss para ativar o pit e complete o pit para gerar o coffer. Lichborn Rogue Exiles (exile em cima de um Abyss) dropam Heart of the Well." },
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
  { title: "The New Mechanic Funded My Headhunter in 1 Day (Conquerors)", channel: "Kowa", url: "https://www.youtube.com/watch?v=sYDEcDuOl4A", date: "2026-12-16" },
  { title: "HOW I MADE 150+ DIVINES DAY 1 ON POE2 LAUNCH (profit crafting)", channel: "ElektroPOE", url: "https://www.youtube.com/watch?v=1XaflUScR3k", date: "2026-12-13" },
];

/** Live value in divines of the drops of a farm that poe.ninja prices, most valuable first. */
export function farmDropValues(farm: Farm, items: Record<string, { divine: number } | undefined>): Array<{ name: string; divine: number | null }> {
  return farm.drops
    .map((name) => ({ name, divine: items[name]?.divine ?? null }))
    .sort((a, b) => (b.divine ?? -1) - (a.divine ?? -1));
}
