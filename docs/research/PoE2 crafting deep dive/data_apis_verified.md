# PoE2 machine-readable data and price APIs: verified by live requests (2026-11-30)

Method: every finding below comes from a live `curl` request made from this cloud session on 2026-11-30, unless it is marked otherwise. Requests used a generic User-Agent (`poe2-craft-research/0.1`). Payloads are trimmed. This file replaces the snippet-based claims in `economy_and_tools.md` where the two disagree. Limits of this check: the poe.ninja docs page sits behind a Cloudflare challenge, so its text could not be read. The official trade2 API returned 403 to this environment. GitHub's REST API was not enabled for this session, so the GitHub facts come from raw.githubusercontent.com files.

## 1. RePoE (repoe-fork.github.io/poe2): files, freshness, structure, weights, license

### Takeaway
RePoE-fork publishes a large, current PoE2 datamine as plain JSON: game version 0.5.5.10, files last modified 19 Nov 2026. It is very good for mod pools, tiers, ilvl requirements, groups (exclusivity), tags and stat ranges. **Its `spawn_weights` are only 0/1 eligibility flags, not real rarity weights.** Every one of the 17,182 spawn-weight entries across all mods is 0 or 1. The PoE2 client does not ship mod weights, so an app has to take real weights from the community recombinator dataset (see poe2db and Craft of Exile below). The PoE2 export has no `essences.json`, `crafting_bench_options.json`, `stats.json` or `fossils.json`. Those return 404 even though the PoE1-oriented README lists them. License: MIT.

### Cited Findings
- The index page title is "RePoE - PoE2 version 0.5.5.10". The root lists these files, each in pretty and `.min.json` form: `mods.json`, `mods_by_base.json`, `base_items.json` (+ `base_items/` dir), `item_classes.json`, `tags.json`, `tag_details.json`, `stat_translations/` (dir of per-file translations, e.g. `advanced_mod_stat_descriptions.json`), `stats_by_file.json`, `stat_value_handlers.json`, `uniques.json`, `skill_gems.json`, `skills.json`, `gem_tags.json`, `augments.json`, `ascendancies.json`, `passive_skill_trees/`, `characters.json`, `cost_types.json`, `keywords.json`, `world_areas.json`, `buffs.json`, `flavour.json`, `default_monster_stats.json`, `index.json`, plus `Art/` and `Metadata/` dirs — [repoe-fork poe2 index](https://repoe-fork.github.io/poe2/)
- Sizes and dates from HEAD requests. Every file has `last-modified: Thu, 19 Nov 2026 02:14:59–02:15:01 GMT`. `mods.json` is 13,579,690 B, `mods.min.json` 9,168,111 B, `mods_by_base.json` 5,615,572 B, `base_items.json` 8,229,009 B, `uniques.json` 171,109 B, `tags.json` 29,102 B, `item_classes.json` 15,998 B, `index.json` 1,201,868 B. `stats.json`, `stat_translations.json`, `essences.json`, `crafting_bench_options.json` and `fossils.json` all return **404** — [repoe-fork poe2 mods.json](https://repoe-fork.github.io/poe2/mods.json)
- `mods.min.json` is a dict of 16,911 mods keyed by mod id. Fields: `adds_tags, domain, generation_type, generation_weights, grants_effects, grants_skill_gems, groups, implicit_tags, is_essence_only, name, required_level, spawn_weights, stats, text, type` — [mods.min.json](https://repoe-fork.github.io/poe2/mods.min.json)
- Domains: item 8151, monster 2382, area 2269, misc 889, **desecrated 415**, flask 181, tablet 135, crafted 45, among others. generation_type: unique 10574, prefix 2767, suffix 2458, corrupted 126, essence 117, among others. 2,586 item-domain prefixes and suffixes exist, and 1,662 of them have a non-zero spawn weight on at least one tag. 44 mods have `is_essence_only: true` — [mods.min.json](https://repoe-fork.github.io/poe2/mods.min.json)
- **Weights are binary.** Across all mods the spawn_weights values are {0: 9249, 1: 7933}. `generation_weights` is empty everywhere — [mods.min.json](https://repoe-fork.github.io/poe2/mods.min.json)
- Sample entry (wand/focus spell-damage T1) — [mods.min.json](https://repoe-fork.github.io/poe2/mods.min.json):
  ```json
  "SpellDamageOnWeapon1": {"domain":"item","generation_type":"prefix","groups":["WeaponCasterDamagePrefix"],
   "implicit_tags":["caster_damage","damage","caster"],"is_essence_only":false,"name":"Apprentice's",
   "required_level":1,"spawn_weights":[{"tag":"focus","weight":1},{"tag":"wand","weight":1},{"tag":"default","weight":0}],
   "stats":[{"id":"spell_damage_+%","min":25,"max":34}],"text":"(25-34)% increased [Spell] Damage",
   "type":"WeaponSpellDamage","adds_tags":[],"generation_weights":[],"grants_effects":[],"grants_skill_gems":[]}
  ```
  Another example: `IncreasedLife8` ("Virile", required_level 54, `base_maximum_life` 100–119, spawn tags body_armour/shield/helmet/gloves/boots/belt/amulet/ring = 1, default = 0).
- `mods_by_base.min.json` is keyed by item-class group (82 groups, e.g. "Wands", "Rings"). Under each group is a tag-set string (e.g. `"no_fire_spell_mods,...,chaos_implicit_skill,wand,onehand,default"`) holding `{bases:[...], mods:{prefix|suffix:{group:{modId: required_level}}}}`. The numbers there are ilvl requirements, not weights. Example: `"Intelligence":{"Intelligence1":1,...,"Intelligence8":74}` — [mods_by_base.min.json](https://repoe-fork.github.io/poe2/mods_by_base.min.json)
- `base_items.json` has 5,496 entries. Example: `Metadata/Items/Weapons/OneHandWeapons/Wands/FourWand1` = "Withered Wand", item_class "Wand", drop_level 1, release_state "released", tags `[no_fire_spell_mods, no_cold_spell_mods, no_lightning_spell_mods, no_physical_spell_mods, chaos_implicit_skill, wand, onehand, default]`, requirements and properties — [base_items.json](https://repoe-fork.github.io/poe2/base_items.json)
- The README says it is a fork of brather1ng/RePoE, parses the GGPK with PyPoE using the poe-tool-dev dat-schema, and that "the file formats are not final, they may change at any time" — [repoe-fork README](https://raw.githubusercontent.com/repoe-fork/repoe-fork/master/README.md)
- License: `LICENSE.md` is the MIT License, "Copyright (c) 2016 brather1ng" — [repoe-fork LICENSE.md](https://raw.githubusercontent.com/repoe-fork/repoe-fork/master/LICENSE.md)

### Inferences
- Use RePoE for the structural model: which mods can roll on which base, tier ladder by ilvl, mod group exclusivity, tags for Omen/Essence targeting, stat ids to join with trade2 stat ids. It cannot be the source of probabilities.
- Essence → mod mapping must come from elsewhere: Craft of Exile's `essences` table, or mods with `generation_type: essence` / `is_essence_only` plus manual mapping.
- RePoE was 0.5.5.10 on 19 Nov 2026. poe2db's homepage advertises "Release 1.0 Patch Notes" and a "Conquerors of Wraeclast League Version 1.0.0" page, so the app needs a data-refresh pipeline ready for the 1.0 launch.

### Gaps
- No official changelog or update cadence for the RePoE-fork PoE2 export. The GitHub commits feed was not reachable here.
- Desecrated-mod mapping (415 `desecrated` domain mods) to Omen behaviour was not examined in detail.

## 2. poe2db.tw: per-base mod weights and their provenance

### Takeaway
poe2db shows a numeric weight (`DropChance`) for every mod on every base page. The values are **not datamined**. A banner on each page says "Modifier weight information cannot be obtained from game files." The numbers come from Krakenbul's (Prohibited Library Discord) recombinator experiments. For bases that cannot be recombined (charms, jewels, tablets, waystones), they come from parsing trade-site listings.

### Cited Findings
- The Wands page embeds JSON per mod, for example `{"Name":"of the Pupil","Level":"1","ModGenerationTypeID":"2","ModFamilyList":["Intelligence"],"DropChance":"1000","str":" +(5 — 8) to Intelligence "...}`. Spell-damage prefix tiers on wands (Apprentice's → Runic, ilvl 1/8/16/33/46/60/70/80) have DropChance 1000/1000/1000/600/400/200/100/50. The DropChance values across the page are 1000 (64 mods), 500 (47), 750 (21), 100 (13), 250, 200, 50, 400, 300, 600 — [poe2db Wands](https://poe2db.tw/us/Wands)
- Page banner: "Modifier weight information cannot be obtained from game files", linking to a weightings page — [poe2db Wands](https://poe2db.tw/us/Wands)
- Weightings page: "Weight information cannot be obtained from game file. Following weight information compiled by Krakenbul, the author of Prohibited Library Discord Mods Weight SpreadSheets using recombinators… For bases that cannot be recombined, such as Charms, Jewels, Tablets and Waystones is obtained from parsing trade-site listings. Desecrated Mods on different Item Class was queried from Trade." Wiki content is under CC BY-NC-SA 3.0 — [poe2db weightings](https://poe2db.tw/us/weightings)
- Homepage nav lists 0.5.5 Forbidden Rites versions up to 0.5.5e and a "Release 1.0 Patch Notes / Starts in" countdown — [poe2db home](https://poe2db.tw/us/)

### Inferences
- The weights are empirical estimates with round-number "breakpoint" normalisation (1000/750/500…). An EV engine should treat them as priors with uncertainty and maybe expose a confidence flag. Scraping poe2db HTML is fragile, and CC BY-NC-SA limits commercial reuse.

### Gaps
- No published error bars or sample counts for the recombinator weights were found.

## 3. poe.ninja PoE2 economy API

### Takeaway
`/poe2/api/economy/leagues` and `/poe2/api/economy/exchange/current/overview` both work without auth. They return JSON cached at Cloudflare for 30 min (`max-age=1800`). Overview values are in **Divine Orbs** (`core.primary: "divine"`, secondary "chaos"), and `core.rates` gives exalted- and chaos-per-divine. On 30 Nov 2026 that was **402.3 ex/div** and **13.11 chaos/div** in Forbidden Rites. The documented `stash/current/item/overview` route returned 404 for the type names tried. The docs page could not be read because it sits behind a Cloudflare challenge.

### Cited Findings
- `GET https://poe.ninja/poe2/api/economy/leagues` →
  `[{"id":"Forbidden Rites","name":"Forbidden Rites"},{"id":"Runes of Aldur","name":"Runes of Aldur"},{"id":"HC Forbidden Rites",...},{"id":"HC Runes of Aldur",...},{"id":"Standard",...},{"id":"Hardcore",...}]` — [poe.ninja leagues](https://poe.ninja/poe2/api/economy/leagues)
- `GET /poe2/api/economy/exchange/current/overview?league=Forbidden%20Rites&type=Currency` (24.9 KB) has the shape `{core:{items:[...], rates:{"exalted":402.3,"chaos":13.11}, primary:"divine", secondary:"chaos"}, lines:[...49], items:[...49]}`. Line example: `{"id":"exalted","primaryValue":0.002486,"volumePrimaryValue":219.8,"maxVolumeCurrency":"divine","maxVolumeRate":402.3,"sparkline":{"totalChange":9.75,"data":[-4.21,2.78,...]}}`. Item example: `{"id":"alch","name":"Orb of Alchemy","image":"/gen/image/...png","category":"Currency","detailsId":"orb-of-alchemy"}`. Sample primaryValues in divines: chaos 0.07629, annul 0.2327, alch 0.009366, architects-orb 16.0. Response headers: `cache-control: public, max-age=1800, stale-while-revalidate=300, stale-if-error=86400`, `cf-cache-status: HIT` — [poe.ninja Currency overview](https://poe.ninja/poe2/api/economy/exchange/current/overview?league=Forbidden%20Rites&type=Currency)
- `type` values that returned data: `Currency, Fragments, Runes, Essences, Abyss, Ritual (includes Omens, e.g. Omen of Light, Omen of Dextral/Sinistral Annulment, Omen of Greater Exaltation), Expedition, Delirium, Breach, SoulCores, UncutGems, LineageSupportGems, Idols, Verisium`. Types that returned an empty `{"core":{"items":[],"rates":{},"primary":"chaos",...},"lines":[],"items":[]}`: `Omens, Talismans, Catalysts, Distilled, Waystones, Uniques, Desecrated, AbyssalBones`. An unknown type does not error; it just comes back empty — [poe.ninja Ritual overview](https://poe.ninja/poe2/api/economy/exchange/current/overview?league=Forbidden%20Rites&type=Ritual)
- `GET /poe2/api/economy/stash/current/item/overview?league=Forbidden%20Rites&type=UniqueWeapon` (and UniqueArmour/Accessory/Jewel/Flask/Weapon) → HTTP 404 problem+json `{"title":"Not Found","status":404}` — [poe.ninja stash overview](https://poe.ninja/poe2/api/economy/stash/current/item/overview?league=Forbidden%20Rites&type=UniqueWeapon)
- `https://poe.ninja/docs/api` returned a Cloudflare "Just a moment..." managed-challenge page to curl, so the terms text could not be checked. The snippet-based claim in `economy_and_tools.md` (economy endpoints are the supported public surface, and abusive clients get blocked) remains unverified — [poe.ninja docs](https://poe.ninja/docs/api)

### Inferences
- Normalise prices with `core.rates` from the same response. The `primary` unit can vary: empty responses report "chaos", so read `core.primary` and do not assume it.
- Fetch at most every 30 min per type. More often is pointless given the CDN cache.

### Gaps
- Valid `type` names for unique items on poe.ninja PoE2 were not found. poe2scout covers uniques (below).
- poe.ninja terms and attribution requirements were not read (Cloudflare challenge).

## 4. poe2scout API (api.poe2scout.com)

### Takeaway
poe2scout publishes a working OpenAPI 3 spec at `https://api.poe2scout.com/openapi/v1.json` (title "Poe2scout.Api | v1"). No auth is needed. Paths are realm-scoped (`/poe2/...`). Prices are quoted in **Exalted Orbs** (the league's `BaseCurrencyApiId: "exalted"`), with daily price logs and quantities. It reports `DivinePrice` 464.8 ex for Forbidden Rites, which differs from poe.ninja's 402.3 at the same moment. The README asks sustained users to send a User-Agent with contact info. License: MIT.

### Cited Findings
- OpenAPI paths (all GET): `/Realms`, `/Realms/{realm}/Filters`, `/{realm}/Leagues`, `/{realm}/Leagues/{leagueName}/Items/Categories`, `.../Items`, `.../Items/{itemId}`, `.../Items/{itemId}/History?logCount&endTime&referenceCurrency`, `.../Items/{itemId}/DailyStatsHistory?dayCount&endDate`, `.../Items/PriceHistory`, `.../Currencies/ByCategory?category&page&perPage&dataPoints&frequencyHours&referenceCurrency&search`, `.../Currencies/{apiId}`, `.../Currencies/Pairs/{id1}/{id2}/History?limit&endEpoch`, `.../Uniques/ByCategory?...`, `.../ExchangeSnapshot`, `.../SnapshotHistory`, `.../SnapshotPairs`, `.../ReferenceCurrencies`, `/health/ready`, `/health/live`. The servers entry is `https://api.poe2scout.com/` — [poe2scout OpenAPI](https://api.poe2scout.com/openapi/v1.json); [Swagger UI](https://api.poe2scout.com/swagger)
- `GET /Realms` → `[{"Value":"poe2/poe2","GameApiId":"poe2","RealmApiId":"poe2","TradeApiPath":"trade2","DefaultLeagueValue":"Fate of the Vaal"}, ...poe1 realms]`. The poe1 realms now share the API — [poe2scout Realms](https://api.poe2scout.com/Realms)
- `GET /poe2/Leagues` → for each league: `{"Value":"Forbidden Rites","ShortName":"forbiddenrites","IsCurrent":true,"DivinePrice":464.80,"ChaosDivinePrice":13.06,"BaseCurrencyApiId":"exalted",...}`. Leagues listed with DivinePrice in ex: Forbidden Rites (current) 464.8, HC Forbidden Rites (current) 171.2, Runes of Aldur (current) 500.0, HC Runes of Aldur 120, Standard 145.8, Hardcore 90, and past leagues Dawn of the Hunt 1828.4, Rise of the Abyssal 1000, Fate of the Vaal 187 — [poe2scout Leagues](https://api.poe2scout.com/poe2/Leagues)
- `GET /poe2/Leagues/Forbidden%20Rites/Items/Categories` → CurrencyCategories: `currency, fragments, runes, essences, ultimatum, expedition, ritual, vaultkeys, breach, abyss, uncutgems, lineagesupportgems, delirium, incursion, idol, verisium, vaal`. UniqueCategories: `accessory, armour, flask, jewel, map, weapon, sanctum` — [poe2scout Categories](https://api.poe2scout.com/poe2/Leagues/Forbidden%20Rites/Items/Categories)
- `GET .../Currencies/ByCategory?category=currency&perPage=2&dataPoints=7` → `{"CurrentPage":1,"Pages":19,"Total":38,"Items":[{"ItemId":295,"ApiId":"mirror","BaseItemTypeId":"Metadata/Items/Currency/CurrencyDuplicate","Text":"Mirror of Kalandra","PriceLogs":[{"Price":2812515.2,"Time":"2026-11-30T00:00:00Z","Quantity":52},...],"CurrentPrice":2929876.5,"CurrentQuantity":4}, ...]}`. `dataPoints` must be 7 or 8 (otherwise the error is `"DataPoints must be 7 or 8."`) — [poe2scout Currencies](https://api.poe2scout.com/poe2/Leagues/Forbidden%20Rites/Currencies/ByCategory?category=currency&perPage=2&dataPoints=7)
- `GET .../Currencies/divine` → `{"CurrencyItemId":14,"ItemId":291,"ApiId":"divine","BaseItemTypeId":"Metadata/Items/Currency/CurrencyModValues",...}`. `GET .../ReferenceCurrencies` → exalted (RelativePrice 1), chaos, and others. `GET .../ExchangeSnapshot` → `{"Epoch":1796040000,"Volume":57499867.9,"MarketCap":798533865.8,"BaseCurrencyApiId":"exalted"}` — [poe2scout divine](https://api.poe2scout.com/poe2/Leagues/Forbidden%20Rites/Currencies/divine)
- No rate-limit headers were returned on the calls made. README: "Please include a `User-Agent` with contact information if you are making sustained use of the API." Legacy `poe2scout.com/api/*` is a temporary proxy, and new clients should use `api.poe2scout.com`. Workers use `POEAPI_CLIENT_ID/SECRET`. License badge is MIT — [poe2scout README](https://raw.githubusercontent.com/poe2scout/poe2scout/main/README.md)

### Inferences
- poe2scout uses `BaseItemTypeId` (`Metadata/Items/Currency/...`), the same key as RePoE `base_items` and the official CX API, which makes joins easy. poe.ninja uses short ids ("exalted", "alch").
- The Divine:Exalted gap between sources (402 vs 465 vs CX's 354–450 range) shows that an app should pick one source per league and display it, or average them.

### Gaps
- Published rate limits for poe2scout: none found.

## 5. Official GGG API: docs, Currency Exchange, trade2, overlay/macro policy, User-Agent

### Takeaway
The official public Currency Exchange endpoint works without auth for PoE2 and returns hourly digests keyed by `Metadata/Items/...` ids, with volume, stock and ratio ranges. The docs require an identifiable User-Agent (`OAuth {clientId}/{version} (contact: ...)`) and dynamic rate-limit handling through `X-Rate-Limit-*` headers. Desktop apps are "permitted but not encouraged" and must use a public OAuth client. Overlays may read the screen or clipboard **only once per manual key press**. Macros must do one action per manual invocation. The docs currently say "We are currently unable to process new applications." trade2 is not part of the documented API, and the docs say reverse-engineering undocumented endpoints violates ToU 7i. From this cloud IP, trade2 returned HTTP 403 `{"error":{"code":6,"message":"Forbidden"}}`.

### Cited Findings
- Third-party policy, quoted from the live docs: "Executable apps that run independently from the game — While not encouraged, these are permitted. They must use a public OAuth client if interacting with our APIs. Automation of key-strokes (or other inputs) that affect the game in any way must follow our macro rules: Macros must be invoked manually by the user (automated invocations such as but not limited to: timers, reacting to file changes, or from reading the screen are not allowed). Each macro invocation must have one set function (it cannot cycle between actions). The resulting function may only perform one action that interacts with the game (sending a single chat message or command counts as one action). Apps that use information sourced from the screen, the clipboard, or the game's logs must follow our overlay rules: You may only read this information as long as the user is aware of what you are doing with that data. Reading from the screen or clipboard may only be performed once per manual key press." Apps that "interact with the game or game files" are "strictly against our Terms of Use (sections 7b, 7c, 7i)" — [PoE Developer Docs](https://www.pathofexile.com/developer/docs)
- "Registering your Application — We are currently unable to process new applications." "We can only support resources defined in our API Reference or listed in our Data Exports… It is against our Terms of Use (section 7i) to reverse-engineer endpoints outside of this documentation." — [PoE Developer Docs](https://www.pathofexile.com/developer/docs)
- User-Agent: "Any application that interacts with our API must set an identifiable User Agent header prefixed using the following format: `User-Agent: OAuth {$clientId}/{$version} (contact: {$contact}) ...`". Other rules: don't embed credentials in a distributed binary; one product per registered application; don't present the tool as official — [PoE Developer Docs](https://www.pathofexile.com/developer/docs)
- Rate limits: "dynamic and can change at any time". The headers are `X-Rate-Limit-Policy`, `X-Rate-Limit-Rules` (ip/account/client), `X-Rate-Limit-{rule}` = `hits:period:restriction`, `X-Rate-Limit-{rule}-State`, and `Retry-After`. Example: `X-Rate-Limit-Client: 10:5:10`. Too many 4xx responses (including 429) also trigger restriction — [PoE Developer Docs](https://www.pathofexile.com/developer/docs)
- OAuth: public clients must use Authorization Code + PKCE with a local redirect (`http://127.0.0.1:...`), cannot use `service:*` scopes, get 10 h access / 7 d refresh tokens, share rate limits with all public clients, and show an "unverifiable" warning. Confidential clients get 28 d / 90 d tokens. `service:cxapi` exists, and "this API can also be accessed publicly" — [PoE Developer Docs: Authorization](https://www.pathofexile.com/developer/docs/authorization)
- The reference says "There are currently limited APIs that return PoE2 game information". Public Stashes is PoE1 only. Leagues and ladder accept `realm=poe2` (PoE2 ladder has top 1000). The changelog notes 3.30.0 "Updated the Policy wording around macros and overlays", dated 12/11/2026 — [PoE Developer Docs: Reference](https://www.pathofexile.com/developer/docs/reference); [Changelog](https://www.pathofexile.com/developer/docs/changelog)
- Currency Exchange: `GET https://web.poecdn.com/api/currency-exchange[/<realm>][/<id>]`. With no id the endpoint starts from the first hour of history. Live calls:
  - `/poe2` → `{"next_change_id":1733515200,"markets":[]}` (1733515200 = 2024-12-06 20:00 UTC, the start of PoE2 history), `cache-control: max-age=30252361`.
  - `/poe2/1796036400` (2026-11-30 11:00 UTC) → 1.42 MB, `next_change_id: 1796040000`, 1,727 markets across leagues (Forbidden Rites 1069, Runes of Aldur 397, Standard 203, HC Forbidden Rites 33, private leagues…). Divine/Exalted market:
  ```json
  {"league":"Forbidden Rites","market_id":"Metadata/Items/Currency/CurrencyModValues|Metadata/Items/Currency/CurrencyAddModToRare",
   "volume_traded":{"...CurrencyModValues":267,"...CurrencyAddModToRare":111367},
   "lowest_stock":{"...CurrencyModValues":2690,"...CurrencyAddModToRare":272383},
   "highest_stock":{"...CurrencyModValues":2889,"...CurrencyAddModToRare":304560},
   "lowest_ratio":{"...CurrencyModValues":1,"...CurrencyAddModToRare":450},
   "highest_ratio":{"...CurrencyModValues":1,"...CurrencyAddModToRare":354}}
  ```
  — [PoE Developer Docs: Reference](https://www.pathofexile.com/developer/docs/reference); [CX poe2 endpoint](https://web.poecdn.com/api/currency-exchange/poe2/1796036400)
- trade2: `GET https://www.pathofexile.com/api/trade2/data/leagues`, `/data/stats` and `POST /api/trade2/search/poe2/Forbidden%20Rites` all returned **HTTP 403** `{"error":{"code":6,"message":"Forbidden"}}` with no `X-Rate-Limit` headers, using a non-browser User-Agent from this cloud environment. A retry with a different User-Agent was deliberately not attempted. trade2 does not appear in the official API reference — [trade2 data/stats](https://www.pathofexile.com/api/trade2/data/stats); [PoE Developer Docs](https://www.pathofexile.com/developer/docs)

### Inferences
- Implied CX rate for that hour: 111,367 / 267 ≈ 417 ex/div, which sits between poe.ninja (402) and poe2scout (465). CX is the most authoritative of the three, but it lags by an hour or more, and finding the current `id` means walking `next_change_id` (each hour is about 1.4 MB). Seed a recent timestamp directly (`floor(now/3600)*3600 - 3600`).
- For a desktop overlay: one Ctrl+C (or Ctrl+Alt+C) read per user hotkey press is compliant. Auto-polling the clipboard or screen and auto-crafting are not. Showing "next recommended action" is fine; executing it is not.
- trade2 use in a desktop app behaves like EE2's: requests go from the user's own IP, usually with the user's session. Its ToS status is grey (an undocumented endpoint), so it should be optional and throttled through the header-driven limiter. Expect 403s from cloud or server IPs, so price rares client-side and not from a backend.

### Gaps
- Actual trade2 rate-limit numbers and payloads could not be observed (403 here).
- Whether GGG has resumed accepting OAuth app registrations is unknown. The docs currently say they have not.

## 6. Craft of Exile (PoE2 mode): data currency, weights, public data file

### Takeaway
Craft of Exile's PoE2 mode loads a public, unauthenticated JSON bundle (`json/poe2/main/poec_data.json`, 3.08 MB, last-modified 16 Jun 2026) with real non-binary **estimated** weights per mod tier per base. These weights match poe2db's exactly (both use Krakenbul's recombinator data). The legacy site's data is from June 2026 (pre-Forbidden Rites). The site itself says the new beta (beta.craftofexile.com) is "up to date for the Forbidden Rites patch". The old claim that "the PoE2 dataset is PoE1's" is stale.

### Cited Findings
- The page loads `json/poe2/main/poec_data.json?v=1781640702` (2026-06-16), `json/poe2/prices/poec_prices.json?v=1783967583` (2026-07-13), `json/poe2/lang/poec_lang.us.json` and `js/poe2.js`. On-page text: "Current weightings values have been extrapolated using a special methods" and "Everything missing in the current iteration of craftofexile for poe2 is available in that new version (up to date for the Forbidden Rites patch)" — [Craft of Exile PoE2](https://www.craftofexile.com/?game=poe2)
- `poec_data.json` is a JS assignment (`poecd={...}`, so strip the prefix). It is 3,075,741 B with `last-modified: Tue, 16 Jun 2026 20:11:42 GMT`. Top-level keys: `bitems, bases, bgroups, modifiers, mgroups (incl. "Desecrated"), mtypes, fossils (empty), catalysts, essences, maeven, aliases, tiers, basemods, modbases, mdefs, clngs, socketables` — [poec_data.json](https://www.craftofexile.com/json/poe2/main/poec_data.json)
- `tiers[modId][baseId]` = `[{"ilvl":"1","weighting":"1000","nvalues":"[[25,34]]",...}]`. There are 38 distinct weight values (1: 10,705, 1000: 4,137, 500: 1,271, 0: 615, 800: 578, 750: 516…). For base "Wand" (id 18), "#% increased Spell Damage" tiers are ilvl 1/8/16/33/46/60/70/80 with weights 1000/1000/1000/600/400/200/100/50, identical to poe2db. Note that weighting "1" shows up on many special or unknown mods, which looks like a placeholder — [poec_data.json](https://www.craftofexile.com/json/poe2/main/poec_data.json)
- Weightings page: "the information regarding modifier weightings is not part of the game client's for Path of Exile 2. However thanks to Krakenbul and the people at the Prohibited Library Discord have devised a way of finding them out using recombinators." Non-recombinable bases use trade-listing parsing plus normalisation scripts, with acknowledged bias toward desirable mods — [Craft of Exile weightings](https://www.craftofexile.com/weightings?game=poe2)
- `beta.craftofexile.com/?game=poe2` responds with HTTP 200 (91 KB) — [CoE beta](https://beta.craftofexile.com/?game=poe2)

### Inferences
- The CoE JSON is the most convenient machine-readable weight table, but no license was found for it, so redistributing it is risky. Use it as a reference or for validation, or source weights from Krakenbul's spreadsheet with permission.
- A placeholder weight of "1" must not be read as "very rare". Treat it as unknown.

### Gaps
- The beta site's data endpoints were not examined. Whether they are newer than June 2026 was not verified.
- Terms of use for CoE data were not found.

## 7. Exiled Exchange 2 (Kvan7/Exiled-Exchange-2): overlay reference architecture

### Takeaway
EE2 is an MIT-licensed Electron + Vue 3 overlay, a fork of Awakened PoE Trade, at version 0.16.3. A global hotkey makes it synthesise the copy keystroke with `uiohook-napi`: Ctrl+C merged with the game's "show mods" key, which by default yields Ctrl+Alt+C for advanced mod text. It then polls the clipboard until the text changes. That is one clipboard read per keypress, which fits GGG's overlay rule.

### Cited Findings
- README: "Path of Exile 2 overlay program for price checking items… Fork of Awakened PoE Trade". Acknowledgements: awakened-poe-trade, libuiohook, RePoE, poeprices.info, poe.ninja. Installer badge: `Exiled-Exchange-2-Setup-0.16.3.exe` — [EE2 README](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/README.md)
- Architecture: "renderer: … UI rendered within the Electron container. This runs Vue.js"; "main: … Electron. Handles keyboard shortcuts, brings up the UI and overlays." — [EE2 DEVELOPING.md](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/DEVELOPING.md)
- `main/package.json`: name exiled-exchange-2, version 0.16.3, electron ^40.9.1, electron-builder ^26.8.1, uiohook-napi 1.5.x. `renderer/package.json`: vue 3.2.37, vite ^5, tailwindcss 3, typescript 5.6 — [EE2 main/package.json](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/main/package.json); [renderer/package.json](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/package.json)
- Copy mechanism in `main/src/shortcuts/Shortcuts.ts`: `pressKeysToCopyItemText()` does `mergeTwoHotkeys("Ctrl + C", showModsKey)`, holds the modifiers via `uIOhook.keyToggle(..., "down")`, `uIOhook.keyTap(UiohookKey.C)`, then releases after a 10 ms timeout ("Game was dropping the release inputs"). `HostClipboard.readItemText()` polls `clipboard.readText()` until the text differs from before and can restore the previous clipboard. A separate Windows-only OCR path screenshots the game window for heist gems — [EE2 Shortcuts.ts](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/main/src/shortcuts/Shortcuts.ts)
- License: MIT, "Copyright (c) 2020 Alexander Drozdov" (the original APT author) — [EE2 LICENSE](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/LICENSE)

### Inferences
- A crafting advisor overlay can reuse this pattern: a user hotkey triggers one synthesised Ctrl+Alt+C, then one clipboard read, a parse and an advice display. The MIT license allows forking or borrowing the item-text parser and the trade2 query builder, with attribution.

### Gaps
- The EE2 release date for 0.16.3 and any PoE2 1.0 compatibility status could not be fetched (GitHub API and HTML were not available to this session).
