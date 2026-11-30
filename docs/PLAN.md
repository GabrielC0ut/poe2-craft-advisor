# PoE2 Craft Advisor — build plan

Status: **plan only, nothing built yet.** Outside review (ChatGPT, PR #1) merged on Nov 30, 2026; phase 0 done.
Last updated: Nov 30, 2026. Game baseline: patch 0.5.5c. PoE2 1.0 launches Dec 11, 2026.

Related: `docs/reports/App idea spec.md` (what the app does), `docs/CRAFTING_RULES.md` (rules the engine implements), `docs/reports/` (research and recipes).

---

## 1. Goals

- A Windows overlay that a small group of friends can install and use while playing.
- Tells the player the best route to the item they want, how much it costs, and when to stop, sell or gamble.
- Honest about uncertainty: every probability, price and rule shows where it came from.
- Survives game patches: rules and data are files, not code.

Non-goals: automating clicks or currency use, reading game memory, selling the tool.

## 2. Architecture

```
┌────────────────────── Electron app (each player's PC) ──────────────────────┐
│ Overlay UI (React)                                                          │
│  Planner · Live advisor · Affix browser · Profit calculator · Profit Finder │
│  Recipe library · Settings                                                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ Engine (TypeScript, pure, unit-tested)                                       │
│  Item parser → Item state → Mod pool → Actions (currency + omens)           │
│  → Simulator (Monte Carlo + exact where possible) → Planner / Advisor       │
├──────────────────────────────────────────────────────────────────────────────┤
│ Data layer                                                                   │
│  Rule pack (versioned JSON) · RePoE game data · Weight estimates · Recipes  │
│  Price service (poe.ninja, poe2scout, GGG Currency Exchange)                 │
│  Trade service (official trade search, rate-limited, user's PC only)         │
└──────────────────────────────────────────────────────────────────────────────┘
Optional later: small shared store so friends share Profit Finder scans.
```

- **Stack:** Electron + TypeScript + React + Vite; Vitest for tests. Hotkey and key-sending via `uiohook-napi` (as in Exiled Exchange 2, MIT).
- **Engine has no UI or network code**, so it can be tested on its own and reused.

## 3. Data model

| Record | Fields | Source |
| --- | --- | --- |
| DataVersion | game version, league, fetch times | RePoE `version`, price APIs |
| BaseItem | id, class, tags, drop level, implicits | RePoE `base_items` |
| Mod | id, side, domain, groups, required level, tags, stats, text, spawn tag list | RePoE `mods` |
| WeightEstimate | mod × base group, weight, source, date, confidence (incl. "placeholder") | poe2db (Krakenbul), creator figures |
| Currency | preconditions, operation, side/level limits, guaranteed-mod tables | `CRAFTING_RULES.md` → rule pack |
| Omen | target currency, effect, availability | rule pack |
| Recipe | id, base, target mods, steps, stop/sell points, source, confidence | recipe reports |
| ItemState | base, ilvl, rarity, quality + catalyst, mods with flags (fractured, crafted, desecrated, unrevealed), corrupted, sanctified, sockets | parser / simulator |
| Target | mods with side, tier tolerance (ideal / acceptable), must-have or nice-to-have | user |
| Price | item, value, unit, source, time | price service |

Every rule and weight carries a status: verified, community, assumed or unknown.

## 4. Engine pieces

1. **Parser:** Ctrl+Alt+C text → ItemState (mod headers, tiers, tags, fractured/desecrated/crafted flags, unrevealed lines, sockets, corruption).
2. **Mod pool:** for an item and an action, list every mod that can roll. Order of checks: (a) is the action legal at all (item level ≥ the currency's Minimum Modifier Level, rarity allowed for this base, corrupted/sanctified/mirrored state, Atlas passives for tablets); (b) prefix/suffix capacity from the base and active mods (e.g. Absent Amulet 2+2, Contempt or Astrid's over-cap); (c) side, tags, item level, per-family floor, group blocking, crafted/desecrated limits, omen filters. Shows *why* a mod or action is excluded.
3. **Actions:** each currency + omen combination as a function ItemState → distribution of ItemStates.
4. **Simulator:** Monte Carlo over action sequences; exact probabilities for single steps; weight perturbation (e.g. ±30%) so results are ranges.
5. **Planner:** search over recipe templates and generic routes; rank by expected cost, chance of success and risk; "exact vs close" ladder from tier tolerance. Every route gets a **difficulty profile**: luck class (Deterministic / Low luck / Medium luck / Gamble / Lottery), median and bad-luck (90%) attempts and cost, capital at risk per attempt, and technique difficulty (Easy → Expert). See `PROFIT_FINDER.md` §3.3.
6. **Advisor:** one-step lookahead from the current item: E[value after step] − step cost vs sell now (no sunk cost); break-even odds where odds are unknown.
7. **Recipe checker:** run checklist C1–C13 to reject rule-breaking routes.

## 5. Features and screens

| Screen | What the player does | Depends on |
| --- | --- | --- |
| Live advisor | Hotkey on an item → **answer card** (chosen design, `docs/design/overlay-mockups.html` option A): coloured verdict (Keep going / Sell it / Stop / Gamble?), one-line reason, the exact items to use, target mod, odds in plain words with a bar, sell-now vs average-if-you-keep-going. Ranges, sources and alternatives behind "Why?" | Parser, pool, simulator, prices |
| Planner | Choose base and target (with tolerance) → ranked routes and cost ladder | Simulator, recipes, prices |
| Affix browser | Pick base + ilvl → all mods, tiers, weights, blockers | Pool |
| Profit calculator | Cost to craft vs market value, chance of loss | Simulator, prices, trade |
| Recipe library | Browse recipes, start one on an item | Recipes, planner |
| **Profit Finder** | See the most profitable crafts this league | All of the above |
| Settings | Hotkey, league, price source, risk profile, language | — |

## 6. Profit Finder

Finds profitable crafts in the current league. Full design: **`docs/PROFIT_FINDER.md`**.

In short (now also ranked by craft difficulty and luck): an opportunity catalogue (recipes + a per-league meta list + player targets) → gentle, header-driven trade searches from the player's PC → craft cost distributions from the engine, including salvage value of failures → expected profit, chance of loss, competition, sell speed and confidence → a ranked table, watch list and batch tracker. Repeat scans turn asking prices into a rough sell-through estimate and warn when a craft is getting saturated. Friend sharing is optional and later.

## 7. Build phases

| # | Phase | Output | Done when |
| --- | --- | --- | --- |
| 0 | Review ✅ | Fixes from ChatGPT review merged into rules and recipes | Done: PR #1 checked against poe2db and merged |
| 1 | Data pipeline | Download RePoE on version change, diff mods, build rule pack, load weights | Runs on a new game version with no code change |
| 2 | Item parser | ItemState from copied text | Passes real item samples (collect from players) |
| 3 | Mod pool + affix browser | "What can roll and why not" | Matches poe2db for test bases |
| 4 | Actions + simulator | All currencies and omens in `CRAFTING_RULES.md` | Unit tests per rule; known recipe odds reproduced |
| 5 | Prices | Currency prices with source and age | Divine/Exalted rate shown with source |
| 6 | Planner + advisor | Routes, cost ladder, stop/sell advice | Advice on test items matches hand calculations |
| 7 | Overlay app | Hotkey, windows, settings, Windows installer | Friends install and use it in game |
| 8 | Profit calculator + trade | Rare price lookups | Respects rate limits; prices labelled as asking |
| 9 | Profit Finder | Ranked profitable crafts | Scans run without hitting limits |
| 10 | 1.0 update | Data and rules refreshed after Dec 11 | Changed rules flagged, stale recipes marked |

Phases 1–3 come first because they keep working after game patches.

## 8. Testing

- Unit tests for every rule in `CRAFTING_RULES.md`, named by rule.
- Parser tests from real copied items (we need samples: unrevealed mod, sanctified, runes, corrupted enchant).
- Simulator checked against hand-computed odds and creator-reported odds.
- In-game checks for the open questions (section 9 of `CRAFTING_RULES.md`).

## 9. Risks

| Risk | Impact | Plan |
| --- | --- | --- |
| 1.0 changes crafting (Dec 11) | Rules and recipes wrong | Rule pack versioning; re-verify first week of 1.0 |
| Weights are estimates | Odds off | Show ranges; let players report real outcomes |
| Trade search blocked or changed | No rare pricing | Degrade to currency-only pricing |
| Overlay policy changes | App not allowed | One read per key press; recheck GGG docs at 1.0 |
| AI-sourced info is wrong | Bad advice | Check every rule against poe2db or patch notes before merging |

## 10. Decisions

Made on Nov 30, 2026:

| Decision | Choice | What it means for the build |
| --- | --- | --- |
| UI language | **English and Portuguese (pt-BR)** | All UI text goes through translation files (`en`, `pt-BR`) from day one; language switch in Settings; item and mod names stay in English (they match the game client and trade site) unless a Portuguese game client is detected later |
| Profit Finder sharing | **Shared between friends** | Plan a small shared store (scan results only, no account names); clients merge friends' recent scans with their own |
| Repository | **Public** | Never commit keys or personal data; keys stay on each PC |
| Currency icons | **Real icons** | Load official icons at runtime from GGG's image server (`web.poecdn.com`) using the icon paths that poe.ninja / poe2scout return; cache them on the player's PC; fall back to a coloured dot; do not store GGG images in the repo |
| Windows testing | **The owner tests on Windows** | Each build is produced by a GitHub Actions Windows job and tested in game by the owner |

Still open:

1. Which items or slots to support first (proposal: the ones with the most recipes — ES armour with Putrefaction, bows, wands/staves, rings/amulets, jewels).
