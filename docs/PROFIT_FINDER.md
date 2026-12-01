# Profit Finder — design

Status: The [hourly scanner](../scanner/README.md) and desktop Profit tab are live for currency conversions, watched craft input costs and estimates from recorded batch sales. The broader planner, comparable-listing search and risk simulations below remain design work. Part of `docs/PLAN.md` (phase 9). Baseline patch 0.5.5; re-check every assumption at 1.0 (Dec 11, 2026).

## 1. What it does

Answers one question for the current league: **"What can I craft right now that sells for more than it costs, and how sure is that?"**

It produces a ranked list of *opportunities*. Each row is a concrete item spec the player can craft with a known recipe:

| Opportunity | Craft cost (expected) | Sells for (est.) | Profit | P(loss) | Luck | Technique | Competition | Sell speed | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 450+ ES helmet, crit chance T1–T2 (Putrefaction) | 1.5 div (0.9–2.4) | 5 div | +3.5 div | 22% | Gamble | Easy | 140 listed, rising | ~6 h | Medium |
| Budget Ice Shot bow (essence → Jawbone → Greater Exalt) | 1.5 div (1.2–2.1) | 4.5 div | +3 div | 10% | Low luck | Easy | 60 listed | ~4 h | Medium |
| +5 lightning wand, spell crit + cast speed | 30 div (22–41) | 320 div | +290 div | 35% | Medium luck | Advanced | 18 listed | ~1 day | Low |

*(Example numbers.)* Clicking a row opens the planner with that target and recipe preloaded.

## 2. Inputs

### 2.1 Opportunity catalogue (what to evaluate)

An **opportunity** = item class + base(s) + item level + a target spec (mods with tier tolerance) + one or more recipes that can reach it.

Sources, combined:

1. **Recipe library** (`docs/reports/*recipes*`): every recipe with a sellable end state becomes a candidate (e.g. AR-7 Putrefaction helmets, V-CW1 wands, MP-1 waystones).
2. **Meta list** (hand-curated JSON, updated each league): the item specs popular builds want, e.g. "ES helmet 450+ with crit". XTheFarmerX's rule: target the 3rd–5th most popular builds, not the top one.
3. **Build usage data (optional):** poe.ninja shows which items and mods top builds wear. Its build data API is internal, not public, so use it only lightly, cached, and never as a required dependency. The meta list must work on its own.
4. **Player additions:** any target saved from the planner can be added to the watch list.

Each opportunity also records **value breakpoints** buyers filter on (ES 400 / 425 / 450, movement speed 30 / 35%, +skill levels), because prices jump at those thresholds.

### 2.2 Market data (what it sells for)

Official trade site, called **only from the player's own PC** (it rejects cloud servers):

- `POST /api/trade2/search/poe2/{league}` with a query (base type, item level, stat filters with min values, rarity, not corrupted/corrupted as needed), sorted by price ascending, status "securable"/"online".
- Response: total listing count and up to 100 result ids.
- `GET /api/trade2/fetch/{ids,max 10}?query={id}` returns each listing's price (amount + currency), `indexed` time (when listed), gold `fee`, and flags such as `in_demand` and `gone`.
- Stat ids for filters come from the trade site's own data endpoint (`/api/trade2/data/stats`), cached per league, matched to RePoE mods by stat text.

From each search we keep:

| Metric | How |
| --- | --- |
| Listing count | `total` from the search |
| Floor price | Lowest prices after removing outliers (cheapest 1–2 may be bait or price-fixing) |
| Typical price | Median of the cheapest 10–20 listings |
| Listing age | From `indexed`; many old listings at a price = that price is not selling |
| Fresh listings | Count indexed in the last 24 h = how many crafters are active |

Prices are converted to Divine using the same snapshot's Divine:Exalted rate.

### 2.3 Craft cost (what it costs)

From the engine (phases 4–6):

- Expected currency spent to reach the target spec with the chosen recipe, as a **distribution** (mean, 10th–90th percentile), using estimated weights perturbed ±30%.
- Base cost from a trade search for the base (or from price feeds for bulk bases).
- Currency, omen, essence and bone prices from poe.ninja / poe2scout, with source and age.
- **Salvage value of failures:** a missed craft is not worth zero. Each failure state gets a value (dump-tab ~2–5 Exalted, reforge 3-to-1, or its own trade price if it is a sellable lesser item). This lowers effective cost a lot for gamble-style crafts like Putrefaction.

## 3. Calculations

For each opportunity *o* and recipe *r*:

```
E[profit] = Σ over end states s of  P(s) × (sale value(s) − fees)  −  E[craft cost]
```

- **End states** come from simulation: "hit target", "hit a lesser sellable version", "failure (salvage)".
- **Sale value** = typical price for that state, discounted by a liquidity factor (below).
- **Fees:** gold fee is ignored in Divine terms but shown; trade time is the main hidden cost.
- **P(loss)** = share of simulated runs where profit < 0.
- **Profit per hour** (optional): if the player records how long a craft takes, rank by div/hour.

### 3.1 Liquidity and competition

| Signal | Effect |
| --- | --- |
| Many listings with old `indexed` times at or below our sale price | Lower sale value toward the floor; lower confidence |
| Listing count rising fast between scans | **Saturation warning**: crafters are piling in |
| Listings disappearing between scans (without `gone` price drops) | Treated as likely sales → estimated sell speed |
| `in_demand` flags on listings | Positive demand signal (exact meaning unconfirmed; use lightly) |

**Sell-through estimate:** repeat the same search every few hours; listings present before and missing now are counted as probable sales. Price changes by the same seller are not sales. This turns asking prices into a rough "what actually sells" picture over time.

### 3.2 Confidence score

Combine: weight-estimate quality for the recipe's key mods, number of comparable listings, data age, and whether the recipe is creator-verified or inferred. Show as Low / Medium / High with the reason on hover.

### 3.3 Craft difficulty and luck

Most crafts are about luck, but some are nearly guaranteed with the right techniques. Every opportunity gets a **difficulty profile** so players can filter for crafts that suit their budget and nerves.

**Luck class** (from the simulated distribution of attempts and cost):

| Class | Meaning | Example |
| --- | --- | --- |
| **Deterministic** | Every step is guaranteed or nearly so (≥ 90% to finish within the expected cost) | Essence → side-forced desecration with a lord omen on an eligible base |
| **Low luck** | A few cheap retries; bad luck costs at most ~1.5× the average | Budget bow: Greater Essence → Jawbone + Necromancy + Echoes → Greater Exaltation |
| **Medium luck** | Many retries, but each miss is cheap or salvageable | Gold Ring catalyst slams; Putrefaction armour batches |
| **Gamble** | Most attempts fail; profit comes from occasional big hits; streaks of 5–10 misses are normal | Putrefaction helmets for crit + 450 ES; Vaal on finished items |
| **Lottery** | Hit rate well under 1%, or unknown odds; only worth it with spare currency | Chaos spam for a second T1 mod (~1/200); chancing chase uniques; mirror-tier finishes |

**Numbers shown for every opportunity:**

- **Median attempts** and **attempts for 90% success** ("bad-luck case").
- **Cost spread:** average cost vs 90th-percentile cost. A big gap means a luck-heavy craft.
- **Chance to finish within your budget** (player enters a budget).
- **Capital at risk per attempt:** what one failed attempt loses after salvage.
- **Longest likely losing streak** in a batch (helps with variance like XTheFarmerX's "5–8 low items, then a 20+ div hit").

**Technique difficulty** (how hard it is to execute, separate from luck):

| Factor | Scored by |
| --- | --- |
| Number of steps | Recipe length |
| Techniques needed | Blocker mods, Whittling management, catalyst re-quality between slams, fracture setup, Astrid's ordering, Echoes decisions — each adds a point |
| Rare or Standard-only inputs | Whittling, Hinekora's Lock, Fracturing Orbs, withdrawn omens (blocked in a fresh league) |
| Decision points | Steps where the player must choose (reveal picks, stop/sell calls); the advisor helps, but more choices = harder |
| Atlas or league requirements | e.g. tablet passives, Atlas specialisation for Fracturing Orbs |

Shown as **Easy / Moderate / Advanced / Expert**, with the reasons listed.

**How it is used:**

- Filters: "only Deterministic and Low luck", "Easy techniques only", "max capital at risk per attempt".
- Sort: profit per unit of risk (e.g. expected profit ÷ 90th-percentile cost), so a steady 3 div craft can outrank a 300 div lottery.
- Risk profile setting (cautious / balanced / gambler) changes the default sort and hides classes the player does not want.
- The planner shows the same difficulty profile for any target, including each rung of the "exact or close" ladder (e.g. exact = Lottery, T2 allowed = Medium luck).

## 4. Scanning strategy (rate limits)

The trade site enforces limits through `X-Rate-Limit-*` headers, and Exiled Exchange 2 starts conservatively at about 1 search and 1 fetch per 5 seconds until it reads the headers.

- **Budget:** read the headers every response and stay below 50% of every window; never let a scan disturb the player's own price checks (the overlay's interactive lookups always get priority).
- **Cost per opportunity:** 1 search + 1–2 fetches (10–20 cheapest listings) ≈ 3 requests.
- **Throughput:** at a cautious ~1 request per 5–10 s, about 10–20 opportunities per 5 minutes; a full watch list of ~60 refreshes in roughly 20–40 minutes.
- **Scheduling:** refresh high-profit, fast-moving opportunities more often; slow ones every few hours. Pause scanning on any 429 and back off using `Retry-After`.
- **Manual mode only by default:** the scan runs when the player presses "Scan" or leaves the Profit Finder open, never silently in the background while playing.
- Uses an identifying User-Agent as GGG asks; never logs in, never needs a session cookie.

## 5. Sharing between friends (decided: yes)

Every player's scans are useful to the others. Optional shared store:

- Each client uploads anonymised scan results (opportunity id, league, time, listing count, price percentiles). No account names.
- Clients merge recent shared results with their own, so the group covers more opportunities without anyone hitting limits.
- Needs a small shared database (e.g. a claude.ai artifact data store, or a tiny free-tier backend). Sharing was approved on Nov 30, 2026; the store choice is made when phase 9 starts.

## 6. Screens

1. **Opportunities table** (above): sortable by profit, profit/hour, profit per unit of risk, P(loss), confidence; filters for budget (max craft cost), item class, luck class, technique difficulty, capital at risk per attempt, risk profile.
2. **Opportunity detail:** difficulty profile (luck class, attempts histogram, average vs bad-luck cost, techniques needed), price distribution chart of current listings, listing count over time, craft cost distribution, end-state breakdown (hit / lesser / fail with salvage), the recipe steps, and "Open in planner".
3. **Watch list:** opportunities the player follows; alerts when profit crosses a threshold or saturation is detected.
4. **Batch tracker:** log what you actually spent and sold (like XTheFarmerX's 12 → 72 helmet batches) to compare real vs predicted profit. Feeds back into confidence.

## 7. Data model additions

| Record | Fields |
| --- | --- |
| Opportunity | id, class, bases, ilvl, target spec (mods + tolerance), breakpoints, recipe ids, source (meta list / recipe / player) |
| TradeQuery | opportunity id, league, query JSON, stat id map version |
| MarketSnapshot | query id, time, total, prices[] (Divine), indexed[], listing ids (hashed) |
| CostEstimate | opportunity id, recipe id, mean, p10, p90, P(states), price snapshot id |
| Evaluation | opportunity id, time, E[profit], P(loss), sell-speed estimate, saturation flag, confidence |
| DifficultyProfile | opportunity id, recipe id, luck class, median attempts, attempts at 90%, avg cost, p90 cost, capital at risk per attempt, technique score + reasons |
| BatchLog | opportunity id, items crafted, spent, sold, dates |

## 8. Build order inside phase 9

1. Meta list format + opportunity catalogue from recipes.
2. Trade query builder (target spec → trade2 query) with stat id mapping; unit-tested on saved queries.
3. Rate-limited trade client (header-driven, priority queue, back-off).
4. Market snapshot storage + price/liquidity metrics.
5. Evaluation and difficulty profiles (need engine cost and attempt distributions).
6. Opportunities table + detail screen.
7. Repeat-scan sell-through and saturation.
8. Batch tracker.
9. Optional friend sharing.

## 9. Risks and limits

| Risk | Mitigation |
| --- | --- |
| trade2 is undocumented; GGG's terms discourage reverse-engineered endpoints | Same pattern as Exiled Exchange 2; low volume, player-initiated, user's own PC; easy to disable; recheck policy at 1.0 |
| Asking prices ≠ sale prices | Listing age, repeat-scan sell-through, batch tracker feedback |
| Price-fixing / bait listings | Outlier trimming, median of cheapest N, ignore listings far below the rest |
| Thin markets for expensive items | Low confidence label; require ≥ N comparable listings before ranking |
| Weights are estimates → cost wrong | Cost shown as a range; confidence reflects weight quality |
| Saturation after a popular video | Listing growth detection and warnings |
| 1.0 changes stats, ids and recipes | Stat map and meta list versioned per league; opportunities linked to rule-pack version |

## 10. Open questions

1. Exact meaning of the `in_demand` listing flag.
2. Whether poe.ninja build data can be used at all without breaking its terms (otherwise rely on the meta list).
3. Shared store choice for friends (sharing itself is approved).
4. Default risk profile (cautious vs aggressive) for ranking.
