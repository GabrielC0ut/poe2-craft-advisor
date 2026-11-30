# PoE2 Affix/Modifier System and Machine-Readable Game Data (as of 2026-11-30)

**Research method and caveats (read first).** In this session, WebFetch could not reach poe2wiki.net, pathofexile.com, poe2db.tw, repoe-fork.github.io or mobalytics.gg (DNS blocked by the sandbox network policy). Web *search* summaries were available, and the GitHub repos could be cloned with `git`. So:
- Claims tagged **[VERIFIED-DATA]** come from my own direct inspection of the cloned repos and the current RePoE PoE2 export (`repoe-fork/poe2`, commit 2026-11-29, game version **0.5.5.10**). These are the strongest evidence in these notes.
- Claims from web search come from search-engine summaries of the cited pages, not from full-page reads. Where it matters, they are flagged so they can be re-checked.
- Current PoE2 client version, according to the RePoE export's `version.txt`: **0.5.5.10** (pulled from `ggpk.exposed/version?poe=2`). PoE1 is at 3.30.0.4.3.

Local evidence paths (scratchpad, may be cleared): `/tmp/claude-0/-home-user/1d153d4e-6dfd-5bf9-877b-8535ed8221fe/scratchpad/dl/mods.json` (13.6 MB, the PoE2 mods export) and `.../dl/base_items.json` (8.2 MB).

---

## 1. How affixes work in PoE2 (limits, tiers, ilvl, groups, tags, mod types)

### Takeaway
PoE2 uses PoE1's affix model. Magic items get 1 prefix and 1 suffix, rares get 3 and 3. Each mod belongs to a "group"/family that allows only one mod from that family on an item. Tiers are gated by item level through each mod's `required_level`. Mods carry descriptive tags, which show up in the advanced tooltip and are what omens like Homogenising key off. On top of the normal explicits there are mod classes for implicit, corrupted ("Corruption Enhancement"), desecrated (own domain and pool), fractured, rune/augment and essence-only. Hybrid mods are single mods that have several stats.

### Cited Findings
- Magic items have at most 2 explicit mods (1 prefix + 1 suffix). Rares have at most 6 (3 prefixes + 3 suffixes). — [mobalytics crafting basics (via search)](https://mobalytics.gg/poe-2/guides/crafting-basics-part-1); [poe2wiki Magic](https://poe2wiki.net/wiki/Magic); [poe2wiki Rarity](https://poe2wiki.net/wiki/Rarity)
- **[VERIFIED-DATA]** Every mod record in the PoE2 export has these fields: `required_level` (the minimum item level for that tier), `domain` (item, desecrated, area, monster, ...), `generation_type` (prefix, suffix, unique, corrupted, ...), `groups` (the mod families, which drive exclusivity), `type` (ModType), `spawn_weights` (list of tag/weight pairs), `generation_weights`, `implicit_tags` (descriptive tags such as `["elemental_resistance","fire_resistance","elemental","fire","resistance"]`), `adds_tags`, `is_essence_only`, `stats` (id/min/max) and `text`. — [repoe-fork mods parser (RePoE/parser/poe2/mods.py)](https://github.com/repoe-fork/repoe-fork/blob/master/RePoE/parser/poe2/mods.py)
- **[VERIFIED-DATA]** Tier ladder example, item-domain `IncreasedLife` prefix family. There are 13 tiers (IDs `IncreasedLife1`..`IncreasedLife13`) with required levels 1, 6, 16, 24, 33, 38, 46, 54, 60, 65, 70, 75, 80. `IncreasedLife1` "Hale" gives +(10-19) life at level 1 and can roll on body armour, shield, helmet, gloves, boots, belt, amulet and ring. `IncreasedLife10` "Fecund" (level 65, +150-174) is limited to body armour, shield, helmet and belt. `IncreasedLife13` "Prime" (level 80, +200-214) is body armour only. **The number of tiers a mod has therefore depends on the base type**, because higher tiers drop base tags from their spawn list. — [repoe-fork/poe2 data/mods.json](https://github.com/repoe-fork/poe2)
- **[VERIFIED-DATA]** Fire resistance suffix family `FireResistance`: 8 tiers. `FireResist1` "of the Whelpling" (level 1, 6-10%) through `FireResist8` "of Tzteosh" (level 82, 41-45%), spawning on armour, ring, amulet and belt. — [repoe-fork/poe2](https://github.com/repoe-fork/poe2)
- **Tier numbering:** internal mod IDs count *upward* (suffix 1 = lowest tier). The in-game tooltip tier numbers appear to count the *other* way, with Tier 1 = best tier available on that base. Evidence: Exiled Exchange 2's parser test fixtures, which are real copied item text, show `{ Suffix Modifier "of the Brute" (Tier: 8) }`. That is `Strength1`, the level-1 lowest tier of 8 Strength tiers. The same fixtures show `"Icy" (Tier: 8)` = `LocalAddedColdDamage3`, `"Shocking" (Tier: 4)` = `…LightningDamage7`, `"Scorching" (Tier: 5)` = `…FireDamage6`, and `"of Radiance" (Tier: 1)` = `LocalLightRadiusAndAccuracy3`, the top of that family. Each case fits `display_tier = (max tier index available on that base) − index + 1`. — [Exiled-Exchange-2 renderer/specs/Parser/items.ts](https://github.com/Kvan7/Exiled-Exchange-2/blob/master/renderer/specs/Parser/items.ts), cross-checked against the RePoE mods.json. **Caveat:** the fixture's roll ranges, for example Crackling 46-66, differ from current 0.5.5 data (53-76), so the fixtures date from an earlier patch.
- The sources conflict on tier direction. Mobalytics says "Tier 1 is always the highest possible tier". A PoE forum thread says PoE2 counts tiers upward, e.g. "Tier 13 best Life on body armour, Tier 9 on gloves". poe2wiki (search summary) gives the example "a tier 1 increased life prefix granting +10-19 maximum life", which matches the internal ID numbering. — [mobalytics item modifiers (via search)](https://mobalytics.gg/poe-2/guides/item-modifiers); [PoE forum "Better clarity in the item modifier tier options"](https://www.pathofexile.com/forum/view-thread/3665378); [poe2wiki Tier](https://poe2wiki.net/wiki/Tier)
- Higher item level unlocks higher-tier mods. Low-ilvl items can never roll high-tier mods. — [mobalytics crafting basics (via search)](https://mobalytics.gg/poe-2/guides/crafting-basics-part-1)
- poe2wiki's Rarity page lists unidentified-item tier thresholds, e.g. "Unid Tier 2 at ilvl 66, Unid Tier 5 at ilvl 79". It also says identifying an item removes lower-level modifiers from the pool. — [poe2wiki Rarity (via search)](https://poe2wiki.net/wiki/Rarity) (search-summary only, not read in full)
- **[VERIFIED-DATA] Hybrid mods** are single mods with more than one stat. For example `LocalBaseArmourAndEvasionRating1` gives "+(9-16) to Armour / +(6-10) to Evasion Rating", and `LightRadiusAndAccuracy3` "of Radiance" gives "15% increased Light Radius / +(41-60) Accuracy". A hybrid takes one affix slot and belongs to its own family. — [repoe-fork/poe2](https://github.com/repoe-fork/poe2)
- **[VERIFIED-DATA] Mod counts in the 0.5.5.10 export:** 16,911 mods in total. The item domain has 1,407 prefixes, 1,179 suffixes, 108 `corrupted` and 5,457 `unique`. The `desecrated` domain has 147 prefixes, 175 suffixes and 93 uniques. There are 44 mods flagged `is_essence_only`. — [repoe-fork/poe2](https://github.com/repoe-fork/poe2)
- **[VERIFIED-DATA] Spawn-tag gating:** each mod's `spawn_weights` is an ordered list of base tags ending in `default: 0`. The **first tag that matches** one of the base's tags decides whether the mod can spawn. That is how base type restricts the pool: for example `FireResist*` lists `armour`, `ring`, `amulet`, `belt`, and `Strength1` lists `str_armour`, `mace`, `sceptre`, .... RePoE's `mods_by_base.py` uses exactly this first-match rule and also handles `adds_tags`, the conditional tags a mod adds to the item. — [repoe-fork mods_by_base.py](https://github.com/repoe-fork/repoe-fork/blob/master/RePoE/parser/poe2/mods_by_base.py)
- Desecrated mods are added with "preserved bone" currency (Abyss mechanic). They take a prefix or suffix slot even while still unrevealed. You can't desecrate an item that already has a desecrated mod. They do not count as crafted mods, and they have their own pool, including item-class-exclusive desecrated mods. — [poe2wiki Desecrated modifier (via search)](https://www.poe2wiki.net/wiki/Desecrated_mod); [poe2db Desecrated Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
- **[VERIFIED-DATA] Advanced tooltip mod classes**, per Exiled Exchange 2's English client strings: `Prefix Modifier`, `Suffix Modifier`, `Implicit Modifier`, `Enhancement` (enchant), `Corruption Enhancement` (corrupted implicit/enchant), and the prefixes `Crafted`, `Fractured` and `Desecrated` (e.g. "Fractured Prefix Modifier"). The item header can also carry `Fractured Item`, `Sanctified`, `Mirrored`, `Unmodifiable`, `Corrupted`. Simple-copy line suffixes are ` (implicit)`, ` (enchant)`, ` (rune)`, ` (added rune)`, ` (desecrated)`, ` (fractured)`, ` (crafted)`. — [EE2 client_strings.js](https://github.com/Kvan7/Exiled-Exchange-2/blob/master/renderer/public/data/en/client_strings.js); [EE2 advanced-mod-desc.ts](https://github.com/Kvan7/Exiled-Exchange-2/blob/master/renderer/src/parser/advanced-mod-desc.ts)
- Omen of Homogenising Exaltation restricts the next Exalted Orb to mods that share a tag with a mod already on the item. Sinistral/Dextral omens restrict the result to prefix or suffix. Game8 reported Homogenising Exaltation/Coronation were disabled from dropping (0.4.0-era info, may be outdated). — [mobalytics omen crafting (via search)](https://mobalytics.gg/poe-2/guides/omen-crafting); [Game8 (via search)](https://game8.co/games/Path-of-Exile-2/archives/550303)
- **[VERIFIED-DATA] Essences:** PoB's `Essence.lua` maps each essence to a specific mod ID per item class. For example "Lesser Essence of the Body" (tierLevel 12) maps to `IncreasedLife3` on Helmet, Body Armour, Gloves, Boots, Shield and Belt. — [PathOfBuilding-PoE2 src/Data/Essence.lua](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/dev/src/Data/Essence.lua)

### Inferences
- A crafting app can build the candidate mod pool for any (base, ilvl, existing mods) like this: filter by domain, then generation_type prefix/suffix, then first-match spawn tag, then `required_level <= ilvl`, then exclude families (`groups`) already present, then respect the open prefix/suffix slots. Desecrated mods use a separate pool (domain `desecrated`).
- The tags that omens like Homogenising use are most likely the mod's `implicit_tags`. These match the tag list printed in the advanced tooltip, e.g. "— Damage, Elemental, Lightning, Attack". This mapping is inferred, not confirmed by GGG.
- Show tiers in the app using the in-game convention, computed per base, rather than the internal suffix number. Re-verify the direction against a current 0.5.x in-game tooltip before shipping.

### Gaps
- I could not read poe2wiki or the GGG patch notes directly, so the exact current rules for fractured items (how many mods, which currency), corruption outcomes in 0.5, and Vaal/"Sanctified" are not confirmed here.
- I found no authoritative full list of omens and how each uses tags in 0.5.x.
- The tier-direction conflict is unresolved in public sources. The evidence above favours "Tier 1 = best on that base" for the tooltip, but it comes from older fixtures.

---

## 2. Spawn weights: are they exposed or datamined? Where do poe2db and Craft of Exile get them?

### Takeaway
**In PoE2 the client game files do not contain real spawn weights.** I confirmed this directly: in the 0.5.5.10 export, every nonzero `spawn_weights` value on an item prefix or suffix is exactly **1**, and the same is true for desecrated and corrupted mods. Client weights are therefore only a yes/no "can spawn on this tag" flag. The real relative weights are server-side. poe2db and Craft of Exile publish *estimated* weights, built from trade-site listing statistics and community recombinator testing, and these are known to be approximate.

### Cited Findings
- **[VERIFIED-DATA]** Across all 2,586 item-domain prefix/suffix mods, 1,662 have at least one nonzero spawn weight. The only nonzero value anywhere is `1` (3,329 occurrences). Desecrated prefixes/suffixes: weights are only 0 or 1. Corrupted: only 0 or 1. — analysis of [repoe-fork/poe2 data/mods.json](https://github.com/repoe-fork/poe2) at 0.5.5.10
- **[VERIFIED-DATA]** Path of Building PoE2's generated `ModItem.lua` shows the same thing, e.g. `["Strength1"] = { ..., weightKey = {"ring","amulet",...,"default"}, weightVal = {1,1,...,1,0} }`. The file header says "Item data (c) Grinding Gear Games". — [PathOfBuilding-PoE2 src/Data/ModItem.lua](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/dev/src/Data/ModItem.lua)
- The dat schema still defines `SpawnWeight_TagsKeys: [Tags]` and `SpawnWeight_Values: [i32]` on the `Mods` table. The columns exist, but GGG ships flattened values for PoE2. — [poe-tool-dev/dat-schema _Core.gql](https://github.com/poe-tool-dev/dat-schema/blob/main/dat-schema/_Core.gql)
- poe2db's weightings page says weight information "cannot be obtained from game file". It credits Krakenbul (author of the Prohibited Library Discord mod-weight spreadsheets, built from recombinator testing) as a basis. For bases that can't be recombined (charms, jewels, tablets, waystones) it says the data comes from parsing trade-site listings. — [poe2db weightings (via search summary)](https://poe2db.tw/us/weightings); [poe2db jp weightings](https://poe2db.tw/jp/weightings)
- Craft of Exile's PoE2 weightings also come from trade listings: listings are consolidated, each item's mods are matched to the real game mods, and the distribution is estimated from that. — [craftofexile weightings?game=poe2 (via search summary)](https://craftofexile.com/weightings?game=poe2)
- Accuracy issue, desecrated mods: an issue on a third-party crafting helper says poe2db and Craft of Exile list every desecrated-only mod at weight 1 as a placeholder. Another source cited there doubts equal weights and reports very uneven observed shares, so those odds are labelled "not established". — [ExilePact2 issue #50](https://github.com/S-Borkowski/ExilePact2/issues/50) (secondary, unverified)
- For context: in PoE1 most rollable mods have mineable weights in `Mods.dat` (`spawnweight_tagskeys`/`spawnweight_values`). The exceptions are drop-only or special mods. — [r/pathofexiledev "Where do mod weights for crafting come from" (Jan 2024)](https://reddit.rtrace.io/r/pathofexiledev/comments/191e3h8/where_do_mod_weights_for_crafting_come_from)

### Inferences
- A PoE2 crafting probability engine **can't be exact from game files alone**. It needs an external estimated-weight table (poe2db or CoE style, or its own estimates from trade statistics) and should show confidence/"estimated" labels in the UI.
- The 0/1 client weights are still very valuable, because they give the exact *eligibility* pool per base.
- If you estimate weights yourself from trade listings, expect bias: listed items are survivor-selected (good items get listed). Recombinator-based estimates (Krakenbul) are more controlled, but they only exist for some item classes.

### Gaps
- I couldn't fetch the poe2db or CoE weighting pages in full, so I don't know their update dates, sample sizes or per-patch refresh cadence.
- I found no GGG statement confirming that weights are hidden on purpose, or whether GGG ever published PoE2 weights.
- Whether CoE or poe2db weight tables can legally be reused (licensing) is unknown. Neither appears to publish an open data license; ask the owners.

---

## 3. Item level / base type effects, and Greater/Perfect orb minimum modifier level

### Takeaway
Item level caps the tier through each mod's `required_level`. Base type decides eligibility through spawn tags, and higher tiers are often restricted to fewer bases. Greater and Perfect currency add a *minimum modifier level* floor: Greater Chaos = 35, Perfect Exalted/Perfect Chaos = 50. If a family's top eligible tier is below the floor, that family still stays in the pool and rolls at its highest tier.

### Cited Findings
- Perfect Exalted Orb adds a modifier with **minimum modifier level 50** to a rare. Greater Chaos Orb has **minimum modifier level 35** (stack size 20). Perfect Chaos Orb uses 50. — [poe2wiki Perfect Exalted Orb (via search)](https://www.poe2wiki.net/wiki/Perfect_Exalted_Orb); [poe2wiki Chaos Orb (via search)](https://www.poe2wiki.net/wiki/Chaos_Orb); [poe2wiki Greater Exalted Orb](https://www.poe2wiki.net/wiki/Greater_Exalted_Orb)
- The floor isn't a strict filter. A forum thread quoting the official explanation says a mod whose top tier is below the floor can still be picked and is applied at its highest tier, e.g. a tier requiring level 48 from a Perfect Exalt. Players had reported this as a bug, and it was described as expected behaviour. — [PoE forum "Bugged Perfect Exalted Orb minimum level modifier"](https://ru.pathofexile.com/forum/view-thread/3863566); [PoE forum "Perfect exalt gave me mods that shouldn't be possible?"](https://www.pathofexile.com/forum/view-thread/3851605); [PoE forum "Omen of Greater Exaltation with Perfect Exalted Orb…"](https://de.pathofexile.com/forum/view-thread/3851632)
- Greater/Perfect currency tiers were part of the 0.3 crafting changes. — [mobalytics 0.3 crafting changes (via search)](https://mobalytics.gg/poe-2/guides/0-3-crafting-changes)
- **[VERIFIED-DATA]** Base-type restriction of high tiers: `IncreasedLife13` (level 80) spawns only on `body_armour`, while `IncreasedLife10` covers body armour, shield, helmet and belt. — [repoe-fork/poe2](https://github.com/repoe-fork/poe2)

### Inferences
- A suggested model for Greater/Perfect orbs: for each eligible family, pick the tiers with `required_level` between `min_mod_level` and `ilvl`. If none exist, use that family's highest eligible tier ≤ ilvl. Then choose by weight. How the weight is distributed across tiers in this case (is the floor applied per tier or per family?) is **not confirmed**.
- Greater Exalted (adds 2 mods?), Greater/Perfect Transmutation/Augmentation/Regal floors should be pulled from poe2db/poe2wiki currency pages once those sites are reachable.

### Gaps
- I didn't verify the exact floors for Greater/Perfect Transmutation, Augmentation, Regal and Exalted beyond the values above.
- I couldn't confirm whether the floor compares against the mod's `required_level` or some other "mod level" field (the dat schema also has a `MaxLevel` column on `Mods`).

---

## 4. Data sources for mods, tiers, weights and bases

### Takeaway
The best open, machine-readable source is the **RePoE fork PoE2 export** (MIT tooling, JSON, rebuilt automatically from the game CDN about 4-hourly when the version changes). Underneath it sits the **poe-tool-dev dat-schema** plus **pathofexile-dat** (Node) or **PyPoE**, which read `.datc64` tables from the game bundles, downloaded from the patch CDN or a Steam install. **PoB-PoE2** ships Lua data (also from game files) and an essence mapping. **poe2db.tw** is the main human-readable site and the source of the (estimated) weights, but it has no documented API or license. **Exiled Exchange 2** builds its own NDJSON from game files plus the official trade2 data endpoints. In every case the *data content* belongs to GGG; the MIT licenses only cover the tools.

### Cited Findings
**RePoE fork (repoe-fork)**
- Tool repo `repoe-fork/repoe-fork`: MIT (Copyright 2016 brather1ng). It uses PyPoE with the poe-tool-dev schema. The README says "The contents of all `data` files obviously belong to [GGG]" and "file formats are not final, they may change at any time". Last commit 2026-11-19. — [repoe-fork README](https://github.com/repoe-fork/repoe-fork)
- **[VERIFIED-DATA]** The PoE2 export lives in the repo `repoe-fork/poe2`, served at `https://repoe-fork.github.io/poe2/`. Its JSON files under `data/` are: active_skill_types, ascendancies, audio, augments, **base_items**, buff_visuals, buffs, characters, cost_types, default_monster_stats, flavour, gem_tags, **item_classes**, keywords, **mods**, **mods_by_base**, skill_gems, skills, stat_value_handlers, stats_by_file, tag_details, **tags**, uniques, world_areas. There are also `.min.json` variants per the README, per-language subfolders, and art as PNG/WebP. mods.json is about 13.6 MB, base_items.json about 8.2 MB. — [repoe-fork/poe2](https://github.com/repoe-fork/poe2)
- **[VERIFIED-DATA]** Update cadence: GitHub Actions cron `40 */4 * * *` (every 4 h) checks `https://ggpk.exposed/version?poe=2`. When the version changes it re-runs the export with PyPoE and RePoE and commits `[skip ci] Version <ver>`. The latest is `Version 0.5.5.10` on 2026-11-29. — [repoe-fork/poe2 .github/workflows/export.yml](https://github.com/repoe-fork/poe2/blob/master/.github/workflows/export.yml)
- JSON schemas for the formats are under `repoe-fork.github.io/data-formats` (quicktype-friendly). There is also a separate PoB data export at `repoe-fork.github.io/pob-data/poe2`, whose Uniques are hand-maintained by the PoB team. Assets are viewable through `image.ggpk.exposed/{game}/{path}`. — [repoe-fork.github.io README](https://github.com/repoe-fork/repoe-fork.github.io)
- **[VERIFIED-DATA]** PoE2 essences are **not** in the RePoE PoE2 export: there is no essences.json in poe2/data, although PoE1 has one. Use PoB `Essence.lua` or poe2db instead.

**poe-tool-dev dat-schema / pathofexile-dat / poe-dat-viewer (SnosMe)**
- dat-schema: MIT. A GraphQL-syntax "source of truth" for dat tables. CI publishes JSON at `github.com/poe-tool-dev/dat-schema/releases/download/latest/schema.min.json`. Last commit 2026-11-29. — [poe-tool-dev/dat-schema](https://github.com/poe-tool-dev/dat-schema)
- poe-dat-viewer (snosme.github.io/poe-dat-viewer) "supports .datc64 files from PoE1 & PoE2" and can import from the PoE patch server. Last commit 2026-10-20 ("fix poe2 version for viewer"). The root repo has no LICENSE file; the `pathofexile-dat` npm package (v16.0.1) in `lib/` is MIT. — [SnosMe/poe-dat-viewer](https://github.com/SnosMe/poe-dat-viewer)
- pathofexile-dat CLI: `npm install --global pathofexile-dat`, then a `config.json` with either `"patch"` (download from the PoE update servers; latest version at `raw.githubusercontent.com/poe-tool-dev/latest-patch-version/main/latest.txt`) or `"steam"` (local install path), plus `"tables"` and `"columns"` to export and `"translations"`. Output is JSON. — [pathofexile-dat README](https://github.com/SnosMe/poe-dat-viewer/blob/master/lib/README.md)

**PyPoE**
- RePoE uses the `repoe-fork/pypoe` fork of PyPoE (originally OmegaK2, later Project-Path-of-Exile-Wiki). It can load from a CDN URL or a local Content.ggpk/bundles. — [repoe-fork run_parser.py / util.py](https://github.com/repoe-fork/repoe-fork/blob/master/RePoE/parser/util.py)

**Path of Building PoE2**
- **[VERIFIED-DATA]** `PathOfBuildingCommunity/PathOfBuilding-PoE2`: the code is MIT (Copyright 2016 David Gowor). The generated data files say "Item data (c) Grinding Gear Games". Data files include `src/Data/ModItem.lua` (about 2,550 mods with `type`, `affix`, stat text, `level`, `group`, `weightKey`/`weightVal`, `modTags`), plus ModCorrupted, ModItemExclusive, ModJewel, ModCharm, ModFlask, ModRunes, ModMap, Essence.lua and Bases/. Last commit 2026-11-10. The format is Lua tables, not JSON; repoe-fork's pob-data export converts it to JSON. — [PathOfBuilding-PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2)

**Exiled Exchange 2 (Kvan7)**
- **[VERIFIED-DATA]** MIT (inherits from Awakened PoE Trade, Copyright 2020 Alexander Drozdov). Last commit 2026-09-06. Its `dataParser` (Python) runs the `pathofexile-dat` CLI against a Steam install and fetches the official trade2 endpoints `/api/trade2/data/{filters,stats,items,static}` for 9 languages. It outputs `renderer/public/data/<lang>/stats.ndjson` and `items.ndjson` plus `client_strings.js`. The author notes development happens in a private repo and the public one may lag. — [Exiled-Exchange-2 dataParser](https://github.com/Kvan7/Exiled-Exchange-2/tree/master/dataParser)

**poe2db.tw**
- Main reference site for PoE2 mods, tiers and estimated weights (pages such as `/us/Desecrated_Modifiers`, `/us/weightings`, per-base mod pages). I found no documented public API or data license. Treat scraping as unsupported and ask the owner. — [poe2db weightings](https://poe2db.tw/us/weightings)

### Inferences
- Recommended pipeline: RePoE `poe2/data/mods.json` + `base_items.json` + `tags.json` + `item_classes.json` (+ `mods_by_base.json` as a precomputed pool) for structure; `stat_translations` for display; PoB `Essence.lua` for essences; an external, clearly labelled estimated weight table. Pin to a game version via `version.txt` and re-sync when it changes.
- If you need full control, run `pathofexile-dat` against the CDN patch with the dat-schema. This avoids depending on RePoE's output format, which may change at any time.

### Gaps
- I didn't confirm the exact URL layout of the hosted `repoe-fork.github.io/poe2/` index (the site was blocked); file paths are inferred from the repo tree.
- I didn't fetch PyPoE's current license, though it is historically MIT.
- poe2db's terms of use and any API were not checked.

---

## 5. GGG developer policy, ToS, third-party tools, trade API, User-Agent

### Takeaway
GGG's developer docs (pathofexile.com/developer/docs) require an identifiable User-Agent that includes your OAuth client ID, version and a contact address. Apps must follow the dynamic `X-Rate-Limit-*` headers and `Retry-After` on 429. Credentials must not be shipped in binaries, and a tool must not present itself as official or authorised by GGG. The macro rule is one action per invocation, and modifying the client or its data is forbidden. GGG does not endorse third-party tools and won't guarantee any tool is allowed. Reading game files is common practice (PoB, RePoE, EE2) but I found **no explicit GGG statement** permitting it.

### Cited Findings
- Developer docs: every app hitting the API must set an identifiable User-Agent prefixed in a specified format with client ID, version and contact. Don't include application keys or credentials in code or distributed binaries. Each registered application should cover a single product. Public apps must show a third-party notice, and "You may not present your project or tool in a way that could be construed as it being developed or officially authorised by Grinding Gear Games." — [pathofexile.com/developer/docs (via search summary)](https://www.pathofexile.com/developer); [mirror fr.pathofexile.com/developer/docs](https://fr.pathofexile.com/developer/docs); [authorization docs](https://www.pathofexile.com/developer/docs/authorization)
- Rate limits: responses carry `X-Rate-Limit-*` headers that apps must parse and respect, and a 429 response includes `Retry-After` (seconds). The community reports server-level blacklisting for ignoring limits or using an unidentifiable User-Agent. — [developer docs (via search)](https://www.pathofexile.com/developer); [r/pathofexiledev (2024)](https://lr.in.psf.lt/r/pathofexiledev/comments/1djjt5y/do_i_need_authorization_to_use_apipathofexilecom)
- The trade site endpoints (`/api/trade2/...` for PoE2) are not part of the documented OAuth API. Third-party tools use them with a POESESSID cookie or anonymously, so they follow different, undocumented rules. — [developer docs search summary](https://www.pathofexile.com/developer); [EE2 urls.py](https://github.com/Kvan7/Exiled-Exchange-2/blob/master/dataParser/src/constants/urls.py)
- Registering an OAuth app is done by request to GGG; see the forum question about registering an application. — [PoE forum "Question about register an application"](https://www.pathofexile.com/forum/view-thread/3683605)
- Policy (developer docs #policy): each macro invocation must have one set function and perform only one action that interacts with the game; a chat message or command counts as one action. Modifying or adapting the game client or its data outside normal gameplay, including through third-party tools, is prohibited. Running more than two game instances is forbidden. — [developer docs policy (via search)](https://www.pathofexile.com/developer/docs); [PoE forum macro guide](https://www.pathofexile.com/forum/view-thread/2077975/page/16)
- GGG staff: they "do not encourage the creation or use of any third-party tools", "are unable to guarantee if a tool is allowed or would remain allowed", and suggest emailing Support about a specific tool. — [PoE forum "Is Awakened Poe Trade allowed?"](https://www.pathofexile.com/forum/view-thread/3474232); [PoE forum "Autohotkey -- What is legal?"](https://www.pathofexile.com/forum/view-thread/836778)

### Inferences
- A crafting simulator that only reads exported data and pasted item text (no client injection, no automation) carries little policy risk. A clipboard overlay that sends Ctrl+Alt+C on a single keypress follows the same pattern as Awakened PoE Trade and EE2 (one action per keypress), but GGG offers no guarantee.
- Redistributing GGG-derived data inside your app is common practice (PoB, RePoE, EE2 all do it, with "(c) GGG" notices), but it rests on tolerance, not a license. Credit GGG and avoid implying endorsement.
- If you use the trade API for weight estimation or pricing: identify yourself in the User-Agent with contact details, follow the rate-limit headers strictly, and cache aggressively.

### Gaps
- I couldn't read the full developer docs or Terms of Use text (pathofexile.com blocked), so exact rate-limit numbers, the exact User-Agent prefix string (historically `OAuth {clientId}/{version} (contact: {email})`, unverified here), and any clause on datamining or game-file reading are not quoted.
- I found no official GGG statement specifically allowing or banning overlays that read game files.

---

## 6. Ctrl+C / Ctrl+Alt+C item text format (for parsing)

### Takeaway
Ctrl+Alt+C, with "Advanced mod descriptions" enabled in the UI options, copies item text in which every mod is preceded by a brace header: `{ <Prefix|Suffix|Implicit> Modifier "<affix name>" (Tier: N) — Tag1, Tag2 }`, optionally followed by ` — NN% Increased`. Stat lines show the rolled value followed by the range, e.g. `+8(5-8) to Strength`. Plain Ctrl+C gives only stat lines, with ` (implicit)`, ` (rune)`, ` (desecrated)` etc. suffixes.

### Cited Findings
- Craft of Exile's FAQ says import needs Alt+Ctrl+C ("plain CTRL+C will not work") and the "Advanced mod descriptions" UI option enabled. If the advanced-mod key is rebound, the copy shortcut becomes that key + Ctrl+C. — [craftofexile FAQ (via search)](https://craftofexile.com/faq)
- **[VERIFIED-DATA]** Real sample (EE2 test fixture, older patch):
```
Item Class: Bows
Rarity: Rare
Oblivion Strike
Rider Bow
--------
...
Item Level: 80
--------
{ Prefix Modifier "Shocking" (Tier: 4) — Damage, Elemental, Lightning, Attack }
Adds 5(1-5) to 82(62-89) Lightning Damage
{ Suffix Modifier "of Radiance" (Tier: 1) — Attack }
+57(41-60) to Accuracy Rating
15% increased Light Radius
```
— [EE2 renderer/specs/Parser/items.ts](https://github.com/Kvan7/Exiled-Exchange-2/blob/master/renderer/specs/Parser/items.ts)
- **[VERIFIED-DATA]** EE2 parses the header line with `MODIFIER_LINE: /^(?<type>[^"]+)(?:\s+"(?<name>[^"]*)")?(?:\s*\(Tier: (?<tier>\d+)\))?(?:\s*\(Rank: (?<rank>\d+)\))?$/`. It splits the brace content on the em dash `—` into [modText, tags, "NN% Increased"], with `MODIFIER_INCREASED: /^(.*)% Increased$/`. The type may be prefixed by `Fractured `, `Desecrated ` or `Crafted `. Other recognised types are `Implicit Modifier`, `Enhancement`, `Corruption Enhancement`, and a ` — Unscalable Value` marker. Sections are separated by `--------`. Hybrid mods show one header followed by multiple stat lines. — [EE2 advanced-mod-desc.ts](https://github.com/Kvan7/Exiled-Exchange-2/blob/master/renderer/src/parser/advanced-mod-desc.ts); [EE2 client_strings.js](https://github.com/Kvan7/Exiled-Exchange-2/blob/master/renderer/public/data/en/client_strings.js)
- Localised clients change all of these strings. EE2 keeps per-language `client_strings.js` for de, es, fr, ja, ko, pt, ru, th and cmn-Hant. — [EE2 renderer/public/data](https://github.com/Kvan7/Exiled-Exchange-2/tree/master/renderer/public/data)

### Inferences
- Map the affix name together with the item class or base (e.g. "Shocking" plus a bow) to a RePoE mod ID. The same affix name exists across several families (attack, local weapon, two-hand, spell, sceptre ally, handwraps), so disambiguate by base tags and stat text. For hybrid or matching-name cases, use the stat ranges.
- Desecrated mods that haven't been revealed yet probably appear differently in copied text; this needs testing.

### Gaps
- I didn't capture a fresh 0.5.5 sample showing desecrated, unrevealed or fractured headers, or rune/augment socket lines. Get real samples from the game or EE2's newer fixtures (`renderer/specs/Parser/mods.ts`).
