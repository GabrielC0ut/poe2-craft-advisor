# PoE2 Economy Data Sources and Crafting/Trading Tool Landscape (as of ~Nov 30, 2026)

Method note: direct fetches of poe.ninja, pathofexile.com and poe2scout.com were blocked by this research environment's network (DNS not resolvable). Findings for those sites come from search-engine snippets of the primary pages, plus GitHub, which was fetchable. Re-verify the exact endpoint paths against the live docs before building on them. Reddit threads did not surface in search, so community-demand evidence is thin.

## Price sources: poe.ninja, poe2scout, official trade2 API, Currency Exchange API, Divine/Exalted unit

### Takeaway
An app has three usable price feeds. poe.ninja offers documented PoE2 economy endpoints for exchange/currency and stash/item overviews. poe2scout runs an MIT-licensed public API at api.poe2scout.com with Swagger docs and per-item history. GGG's official Currency Exchange endpoint publishes hourly historical digests and is now publicly accessible: the OAuth scope service:cxapi exists but is optional. Rare items can only be priced live from the official trade2 search/fetch API, which is rate-limited through X-Rate-Limit-* headers. Prices are quoted in Exalted and Divine, and the Divine:Exalted ratio climbs steeply during a league, so the app must normalise to one unit using live rates.

### Cited Findings
**poe.ninja**
- The official poe.ninja API docs page lists PoE2 economy endpoints under `/poe2/api/economy/`: `GET /poe2/api/economy/leagues` (league ids), `GET /poe2/api/economy/exchange/current/overview?league={league}&type={type}` and `GET /poe2/api/economy/stash/current/item/overview?league={league}&type={type}` — [poe.ninja docs](https://poe.ninja/docs/api); [poe.ninja docs (de)](https://poe.ninja/de/docs/api)
- The docs say the economy overview endpoints are the supported public surface. Non-economy endpoints (e.g., builds) are internal. Clients that misbehave or make excessive use of the economy endpoints get blocked — [poe.ninja docs (de)](https://poe.ninja/de/docs/api)
- A 2025 community write-up documents an older/undocumented route, `/poe2/api/economy/currencyexchange/overview` with `leagueName`/`overviewName`, and calls it "undocumented but stable". It may be superseded by the official routes — [Davenads/poeninjaAPI-2025](https://github.com/Davenads/poeninjaAPI-2025)
- poe.ninja added PoE2 unique items to its economy section alongside the existing currency exchange data — [poe.ninja post](https://poe.ninja/posts/poe2-unique-items)
- Third-party MCP servers already wrap the `exchange/current/overview` route with `league` and `type` params — [sergeyklay/poe2-mcp-server tool](https://glama.ai/mcp/servers/sergeyklay/poe2-mcp-server/tools/poe2_exchange_top); [HivemindOverlord poe2-mcp](https://glama.ai/mcp/servers/@HivemindOverlord/poe2-mcp/blob/20a542602c458050a11aaf36584363dc53470d40/src/api/poe_ninja_api.py)

**poe2scout**
- The repo is open source under MIT. Its public API is at `api.poe2scout.com`, with Swagger at api.poe2scout.com/swagger. Legacy `poe2scout.com/api/*` works through a temporary compatibility proxy, and new clients should use `api.poe2scout.com/*`. It asks for a User-Agent with contact info for sustained use. No rate limits are published in the README. It has item sync, price fetch and currency-exchange workers that use `POEAPI_CLIENT_ID/SECRET` (an official GGG OAuth client). The README states it is not affiliated with GGG — [poe2scout GitHub](https://github.com/poe2scout/poe2scout)
- Community-documented endpoints include `GET /poe2/Leagues/{league}/Items/Categories` (CurrencyCategories + UniqueCategories), `GET /poe2/Leagues/{league}/Uniques/ByCategory?category=`, `/Items/{itemId}/DailyStatsHistory` and `/Items/{itemId}/History`. Item IDs are stable across leagues (291 = Divine, 287 = Chaos, 295 = Mirror). The OpenAPI spec is reportedly at `/openapi/v1.json`. Unique items have much lower volume than currencies — [FedericoUrbani/PoE2Economics](https://github.com/FedericoUrbani/PoE2Economics); [DeepWiki poe2scout price-history APIs](https://deepwiki.com/poe2scout/poe2scout/4.2-price-history-and-league-apis)
- One third-party table claims about 10 req/min with about 1 h cache for poe2scout unique endpoints. This is unverified — [search summary of circleofwizards/poe2-pricing](https://circleofwizards.pages.dev/poe2-pricing/)
- poe2scout is described as a price-history tool for PoE2 currency and unique items — [TheGamerCodex](https://thegamercodex.com/en/path-of-exile-2/tools/poe2-scout)

**Official Currency Exchange API**
- Endpoint: `GET https://web.poecdn.com/api/currency-exchange[/<realm>][/<id>]`. Realm can be xbox, sony or poe2; omitting it means PoE1 PC. `id` is a unix-timestamp cursor returned by the endpoint. The endpoint gives aggregate Currency Exchange trade history across all leagues, grouped into hourly digests. It is purely historical, with no data for the current hour — [PoE developer reference](https://www.pathofexile.com/developer/docs/reference)
- The authorization docs list the scope `service:cxapi` "for access to the Currency Exchange API. Note that this API can also be accessed publicly." — [PoE developer authorization](https://www.pathofexile.com/developer/docs/authorization)
- Changelog 3.29.0: the Currency Exchange endpoint "is now available publicly", and developers should use the CDN API for cached copies — [PoE developer changelog](https://www.pathofexile.com/developer/docs/changelog)
- Community projects consume it as an hourly digest of every market. Some older ones still say an OAuth service:cxapi token is required, which reflects pre-public behaviour — [2143-Labs/big_oil](https://github.com/2143-Labs/big_oil); [roastpiece/poe-charts](https://github.com/roastpiece/poe-charts)
- The developer docs say reverse-engineering endpoints outside the documentation is against the Terms of Use (section 7i) — [PoE developer docs (fr)](https://fr.pathofexile.com/developer/docs)
- The in-game Currency Exchange is not available in Standard leagues (PoE1 context) — [GamingBolt](https://gamingbolt.com/?p=594101); mechanics: [poe2wiki Currency exchange](https://www.poe2wiki.net/wiki/Currency_exchange)

**Official trade site (trade2) API and rate limits**
- trade2 uses a POST search then `GET /api/trade2/fetch/{hashes}?query={id}`, as referenced in third-party client code. It is not part of the officially documented developer API — [poe2-agent crate source](https://docs.rs/crate/poe2-agent/0.5.0/source/src/trade.rs)
- Rate-limit headers: each rule header holds three numbers, `max hits:period seconds:restriction seconds`. Rules are ip, account and client. `X-Rate-Limit-Policy` names the policy, and searches and exchange queries share a policy. There is a matching `-State` header, and `Retry-After` is sent on 429. One user saw `x-rate-limit-ip: 20:5:60`. Logged-in trade search is limited per account instead of per IP — [PoE forum: Trade API questions (staff replies)](https://pathofexile.com/forum/view-thread/2079853/filter-account-type/staff); [PoE developer docs](https://www.pathofexile.com/developer)
- A third-party analysis says GGG reserves the right to change limits based on load, and trade searches have stricter limits than other endpoints — [poe-aio API ecosystem analysis](https://poe-aio.pages.dev/research/poe-api-ecosystem-analysis)

**Divine/Exalted as the price unit**
- Reported Divine:Exalted ratios in the "Forbidden Rites" (0.5.5-era / 1.0-adjacent) softcore league were about 730 on Sep 30, 2026, about 740 on Oct 5, 2026 and about 807 on Oct 16, 2026. A launch figure of about 65:1 on Sep 4 is also cited; it looks implausibly low and should be verified. Hardcore has a separate order book. Standard was about 128 as of Sep 10. All of these figures come from a currency-selling site (timesaver.gg) that calls some of them community estimates — [timesaver 740:1](https://timesaver.gg/blog/poe2-divine-exalted-value-end-of-league-740-to-1); [timesaver Forbidden Rites rate](https://timesaver.gg/blog/poe2-divine-exalted-exchange-rate-forbidden-rites-0-5-5); [timesaver Standard vs league](https://timesaver.gg/blog/poe2-trade-prices-wrong-standard-vs-league-forbidden-rites-0-5-5)
- The same source says PoE2 1.0 league start / Forbidden Rites end is on December 11, 2026 — [timesaver 1.0 prep](https://timesaver.gg/blog/poe2-1-0-league-start-prep-currency-before-dec-11). This is unconfirmed against GGG announcements.

### Inferences
- The best architecture is poe.ninja and/or poe2scout for currency and unique reference prices (cheap, cached), the official CX hourly digest for an authoritative exchange history and Divine:Exalted ratio, and trade2 search/fetch only for on-demand rare-outcome pricing, throttled by parsing X-Rate-Limit headers dynamically.
- Because the Divine:Exalted ratio moves by an order of magnitude over a league, profit math must store prices in a base unit and convert at query time.
- poe2scout's own reliance on a GGG OAuth client suggests that registering an official OAuth app is the ToS-safe route for production use.

### Gaps
- Exact poe.ninja update frequency and the full list of PoE2 `type` values could not be read (site blocked). poe.ninja historically refreshes about hourly, but this is unverified for PoE2.
- Current numeric trade2 rate limits are undocumented, and only forum examples exist.
- The CX response schema (fields per market, volume, high/low) was not visible in snippets.
- Whether the official trade site allows third-party apps to call trade2 under the ToS for a commercial product was not confirmed.
- The league names and timeline (e.g., "Forbidden Rites", "Runes of Aldur", PoE2 1.0 on Dec 11, 2026) come from secondary sources and need confirmation.

## How tools estimate rare item value; challenges

### Takeaway
No source showed poeprices.info-style ML pricing confirmed for PoE2. Rares are priced by building a trade2 query from the item's mods (Exiled Exchange 2) and reading the lowest live listings, or by ML in a few newer tools such as StashSage. Each rare is unique, so value depends on picking the 2–3 mods that drive demand.

### Cited Findings
- Exiled Exchange 2 parses the item text that Ctrl+C copies to the clipboard, runs a trade search and shows the price distribution. It is the unofficial PoE2 successor to Awakened PoE Trade and adds OCR support — [Exiled Exchange 2 quick start](https://kvan7.github.io/Exiled-Exchange-2/quick-start); [Mobalytics PoE2 price check](https://mobalytics.gg/poe-2/guides/poe2-price-check)
- The EE2 README credits poe.ninja and poeprices.info for price data and RePoE for data. It showcases Gem, Rare, Unique and Currency checks. The installer badge references v0.16.3 (date not shown) — [Kvan7/Exiled-Exchange-2](https://github.com/Kvan7/Exiled-Exchange-2)
- Guides call rares the hardest items to price. They advise focusing on the stats that matter to popular builds and checking the 2–3 value mods on trade2 against the lowest live listings — [mmogah guide](https://www.mmogah.com/news/path-of-exile-2/the-ultimate-guide-to-price-checking-and-selling-items-in-path-of-exile-2); [timesaver selling guide](https://timesaver.gg/blog/poe2-how-to-sell-items-guide)
- poeprices.info forum posts show "ML prediction error" failures and connection errors. No source confirmed PoE2 ML coverage — [PoE forum poeprices thread](https://www.pathofexile.com/forum/view-thread/1216141/page/212)
- StashSage, a PoE2 trading app, uses ML to "predict relative values". Its 0.3 update gives every item two ML predictions — [StashSage forum thread](https://webcdn.pathofexile.com/forum/view-thread/3783270)
- Alternatives include Sidekick (fast single-hotkey checks) and PoE Overlay II (Overwolf) — [boostmatch tools guide](https://boostmatch.gg/blog/poe-2/articles/poe2-third-party-tools-guide); [Overwolf PoE Overlay II](https://www.overwolf.com/app/kyusung4698-poe_overlay_ii)

### Inferences
- A crafting-profit app needs an outcome-valuation model, a function from the mod set to a price. A practical approach is to price "target outcome classes" (e.g., T1 life + 2 res) through trade2 queries cached per league-day, rather than true per-item ML.
- Thin markets, price-fixing listings, stale listings and the gap between listed and sold prices are the core challenges. Trade2 shows asking prices only, not sales.

### Gaps
- No public sold-price data exists for rares (inferred from the absence of any such source).
- poeprices.info's PoE2 status is unknown.

## Existing tools: features and gaps

### Takeaway
Crafting tools are fragmenting. Craft of Exile has a PoE2 mode with an emulator and cost estimation, and newer PoE2-native calculators (POE2HTC, Craftgaz, Poeindex, PoE2DAT, Path of Crafting, PoE2 TradeCraft) add live-price expected cost, Monte Carlo profit or EV tools. Their claims are mostly vendor self-descriptions. None of the sources found describes a live, in-game advisor that combines the current item state, live prices and a stop/continue rule.

### Cited Findings
- **Craft of Exile (PoE2 mode):** a browser emulator and calculator. It simulates crafts, imports items, tests strategies, estimates costs and totals expected cost using user-set currency prices — [Mobalytics crafting guide](https://mobalytics.gg/poe-2/profile/perra/guides/poe2-crafting-guide); [poe.how](https://poe.how/addons/craft-of-exile). An older snapshot of the PoE2 page said the dataset was still PoE1's until PoE2 data could be parsed, which is likely stale — [craftofexile.com ?game=poe2](https://craftofexile.com/?game=poe2). A beta version is recommended for "full functionality including Allflame crafting" — [TheGamerCodex CoE](https://thegamercodex.com/en/path-of-exile-2/tools/craft-of-exile). No source confirmed accurate Desecration/Omen modelling.
- **Path of Crafting:** a PoE2-native simulator built from scratch for PoE2 mechanics. Craft of Exile is preferred by PoE1 veterans — [TheGamerCodex comparison](https://thegamercodex.com/en/path-of-exile-2/compare/craft-of-exile-vs-path-of-crafting); [pathofcraft.net](https://pathofcraft.net/)
- **POE2HTC:** finds the cheapest and surest routes with odds, prices them from live poe.ninja data, and reports a "true expected cost" that assumes recovery from bad rolls. It claims exact probabilities from real mod weight pools rather than simulation — [poe2htc.com](https://poe2htc.com/)
- **Poeindex:** profitability calculators. It includes a Sanctify EV tool (Divine + Omen of Sanctification, expected sale value across up to 6 affixes) and a gem profit calculator — [poeindex.com](https://www.poeindex.com/)
- **Craftgaz:** a graph model of branching crafts, Monte Carlo simulation, expected attempts and expected profit. It says the results are "estimates, not guarantees" — [craftgaz.com](https://craftgaz.com/)
- **PoE2DAT:** builds craft paths from target mods and shows expected materials — [poe2dat.com](https://poe2dat.com/)
- **PoE2 TradeCraft:** claims accurate simulation of all mechanics including essences, desecration and omens (vendor claim) — per search summary; the URL was not captured
- **pyoe2-craftpath:** a Rust/Python crate for PoE2 craft-path computation — [docs.rs pyoe2-craftpath](https://docs.rs/crate/pyoe2-craftpath/0.5.0/source/README.md)
- **Generic calculators** (everycalculators) give only an average attempts/cost estimate, with no prefix/suffix or multi-mod targeting — [everycalculators](https://everycalculators.com/poe2-crafting-calculator.html)
- **Exiled Exchange 2:** a price-check overlay (see above) with no crafting features mentioned in the README — [GitHub](https://github.com/Kvan7/Exiled-Exchange-2)
- **Path of Building (PoE2):** an offline build planner with skill tree simulation and no economy features — [Sportskeeda tools list](https://www.sportskeeda.com/mmo/path-exile-2-best-external-community-tools-poe2)
- **poe2db:** a community wiki/database with mod pools and tiers, and a Tools listing — [poe2db Tools](https://poe2db.tw/kr/Tools)
- **Mobalytics** hosts crafting guides (omen, desecration/abyss, 0.3 changes) rather than an interactive calculator — [Mobalytics omen crafting](https://mobalytics.gg/poe-2/profile/lolcohol/guides/omen-crafting-path-of-exile-2); [abyss/desecration](https://mobalytics.gg/poe-2/profile/lolcohol/guides/abyss-and-desecration-crafting-poe-2-0-3)
- Mechanics context: Desecration (Abyss) uses Omens such as Sinistral/Dexter Necromancy to target a side, and Omen of Light. A 0.5.5 method keeps one side at exactly 2 mods with one fractured — [ezg 0.5.5 desecration guide](https://www.ezg.com/blog/poe-2-0-5-5-desecration-guide-omen-of-light-bad-mods); [vulkk desecration guide](https://vulkk.com/2025/09/05/path-of-exile-2-desecration-crafting-guide/); [poe2wiki Omen](https://www.poe2wiki.net/wiki/Omen)
- Many MCP/AI wrappers already expose poe.ninja and poe2scout to LLM agents — [sergeyklay/poe2-mcp-server](https://github.com/sergeyklay/poe2-mcp-server)

### Inferences
- **Gaps a new app could fill:**
  1. A live advisor that reads the current item (via clipboard, like EE2) and recommends the next action, with EV and a stop/sell/continue threshold. Calculators found are pre-planning tools, and the overlays only price-check.
  2. Outcome valuation driven by trade2 for intermediate states, not just final targets, since most tools price only inputs (currency).
  3. Desecration/Omen-aware odds with verified accuracy.
  4. Fast data refresh after patches; Craft of Exile's PoE1-dataset lag is the cautionary example.
  5. Risk/variance display (bankroll, probability of loss), not just the mean.
- POE2HTC and Craftgaz are the nearest competitors on EV/profit, so differentiation should come from live in-game integration and sell-side valuation.

### Gaps
- No feature confirmations were found for Sidekick PoE2, poe.ninja PoE2 builds, or Maxroll PoE2 planners/crafting tools.
- The current Craft of Exile PoE2 dataset status (late 2026) is not verified.
- Claims of competitors (POE2HTC, Craftgaz, TradeCraft) are self-reported, and their user base and adoption are unknown.

## Community demand

### Takeaway
Direct Reddit evidence could not be retrieved. Steam discussions show sustained frustration that PoE2 crafting is RNG "gambling" with little control, and the influx of PoE2 EV/profit calculator sites in 2025–26 is indirect evidence of demand.

### Cited Findings
- Steam threads complain that PoE2 crafting is essentially gambling, that rerolling is expensive, that material drops are scarce and push players to trade, and that crafting is "dead". Defenders say RNG preserves trade value — [Steam discussion 1](https://steamcommunity.com/app/2694490/discussions/0/598525613283785828); [Steam discussion 2](https://steamcommunity.com/app/2694490/discussions/0/598523169276521271); [Steam discussion 3](https://steamcommunity.com/app/2694490/discussions/0/594008890765590160)
- Sellers and guides publish "is it worth crafting/farming" content tied to economy shifts (e.g., "economy cooked" in 0.5.5) — [timesaver economy 0.5.5](https://timesaver.gg/blog/poe2-economy-cooked-what-currency-worth-farming-maps-0-5-5)

### Inferences
- The number of new calculators (POE2HTC, Craftgaz, Poeindex, PoE2DAT, Path of Crafting, TradeCraft) points to an unsettled market with real demand and no dominant PoE2 crafting-profit tool.

### Gaps
- No r/PathOfExile2 threads were retrieved, because search did not index Reddit and direct fetch was not attempted or blocked. Upvote counts, specific feature requests and complaints about Craft of Exile's accuracy remain unverified.
