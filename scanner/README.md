# Seasonal market and build scanner

The hourly GitHub Actions job runs independently of the desktop overlay. It prices currency downgrades (one higher-tier orb disenchants into three lower-tier orbs) and selected material baskets for helmets, bows and tablets. Exchange averages are indicative. A positive conversion margin can disappear after spreads and fees. Rare gear needs comparable sales before a profit estimate is meaningful.

The `profit-snapshots` branch stores latest.json and the last 720 successful hourly observations (30 days) in history.json; only the newest 24 keep the full build sample. The Profit tab refreshes when opened and hourly while open. The repository is public, so the app reads the snapshot directly with no sign-in. No token is bundled in the app. An external scheduler (cron-job.org) starts the scanner every hour through the workflow_dispatch API, because GitHub's own schedule often skips runs on quiet repositories.

## Recording sales

Add completed batches to [sales.json](sales.json). The hourly scanner ranks crafts with recent evidence by estimated profit per attempt. Each entry covers one recipe in one league. Use the exact recipe name from the snapshot. Enter all attempts, including failed and unsold items. Use net realised proceeds, zero for unsold items, and record each batch once. Use the actual quantity of the listed input basket consumed; include bases, extras and other costs separately in Divine Orbs. If the inputs cannot be expressed as whole baskets plus extras, use the common basket quantity and put the remaining materials in other costs.

Example format (illustrative numbers only):

```json
[{"league":"Forbidden Rites","recipe":"Putrefaction helmet","closedAt":"2026-11-30T18:00:00Z","attempts":10,"basketsUsed":10,"revenueDivine":12,"otherCostsDivine":4}]
```

The estimate is (total realised revenue − other costs − basket count × current basket cost) / total attempts. It uses batches closed within seven days. Missing market prices, a different pricing unit or missing recent sales suppress the estimate. Material cost changes compare against the preceding stored hour. Old snapshots remain readable in older builds. Use history.json for the full series.

## Seasonal build watch

Each scan takes the first temporary trade league from poe.ninja's PoE2 economy league list. The scanner reads the public [PoB Archives PoE2 rankings](https://pobarchives.com/meta?game=poe2) at most once per six hours after a successful check. It retries an unavailable source on the following hourly run. The desktop shows the source league and observation time. A different source league suppresses its rankings and recipe suggestions. History comparisons and sale batches use the active league.

Skill, ascendancy and unique-item counts describe published community builds. The scanner matches ranked main skills to plausible craft targets in [the shared recipe watchlist](../src/engine/build-watch.json). The first matches cover physical bows and crit/cast-speed wands. A match identifies a candidate for pricing. A skill match cannot establish the actual weapon or affix rolls. Unique usage is displayed for context. New builds can match existing recipes. New crafting methods and skill mappings require review after patch changes.

### Connecting a build and equipment sample

An opt-in community or data partner can publish an HTTPS JSON file and set the Actions repository variable `POE2_BUILD_USAGE_URL` to its URL. The scanner will poll it hourly. Publish only aggregate counts from a source you can redistribute. Each count refers to distinct sampled characters. In `rareBases`, count equipped **rare** items only, deduplicating a base per character. Use an exact PoE2 base name. All six recipes in the watchlist can match an observed rare base. Counts of popular uniques are contextual. The source must identify its league, sample size, and UTC observation time. Observations expire after 48 hours.

Example structure with illustrative counts:

```json
{"league":"Example league","observedAt":"2026-12-01T00:00:00Z","sampleSize":50,"builds":[{"name":"Ice Shot Deadeye","count":12}],"skills":[{"name":"Ice Shot","count":12}],"rareBases":[{"name":"Obliterator Bow","count":6}],"uniques":[],"ascendancies":[{"name":"Deadeye","count":18}]}
```

The archive can refuse GitHub-hosted requests. The Profit tab then reports unavailable, and the market snapshot still publishes. With the partner variable set, the scanner uses only that provider for the build sample.

Each candidate includes the matching skills, published build counts, price of one listed material basket, and any estimated margin from completed batches. Use the full recipe name for its sale batches. The older “Physical bow” basket uses different inputs and has a separate sales history. Production reads prices on GitHub even when the overlay is closed. The local scanner requires Python 3 for its standard-library HTML reader.

Run locally with Node 22: `node scanner/scan.mjs ./snapshots`. Actions can also run the scanner manually. Scheduled workflows run on the default branch.

[Market API](https://poe.ninja/docs/api) · [Vendor currency conversion](https://www.poe2wiki.net/wiki/Vendor)
