# PoE2 Craft Advisor

A desktop overlay for Path of Exile 2 that tells you how to craft the item you want:
which currencies and omens to use, in what order, what each step costs, and when to
stop, sell or gamble. Built for me and my friends (non-commercial).

**Status:** idea and research phase. Rules baseline: patch 0.5.5. PoE2 1.0 lands Dec 11, 2026.

## Planned features
- **Planner**: optimal route to a target item, with odds, expected cost and risk.
- **Live advisor**: one hotkey reads the hovered item and suggests the next step (continue / sell / stop / gamble).
- **Exact or close**: tier tolerance per mod (T1 ideal, T2 OK) with a cost-vs-quality ladder.
- **Affix browser**: every mod a base can roll, tiers, estimated weights, and what blocks what.
- **Profit calculator**: craft cost vs market value from live price feeds.
- **Recipe library**: best methods from creators and guides, encoded as runnable steps.

## Repository layout
| Path | Contents |
| --- | --- |
| `docs/READINESS.md` | Build readiness check: what is ready, what is missing, what we need from players |
| `docs/PLAN.md` | Build plan: architecture, data model, screens, Profit Finder, phases, risks (nothing built yet) |
| `docs/PROFIT_FINDER.md` | Design of the Profit Finder (profitable crafts this league) |
| `docs/CRAFTING_RULES.md` | Consolidated crafting rules the engine will implement (with verified/unknown tags) |
| `docs/REVIEW_GUIDE.md` | How to review this project's crafting knowledge |
| `docs/reports/` | Research reports (crafting deep dive, app spec, recipes) |
| `docs/reports/Video recipes addendum.md` | Recipes from XTheFarmerX and Fubgun videos (Gemini summaries, names checked) |
| `docs/research/` | Raw research notes, saved poe2db/maxroll pages, transcripts |
| `docs/app-page/` | Source of the app status page |
| `data/repoe/` | RePoE PoE2 export (game 0.5.5.10): mods, mods by base, base items, tags, item classes, augments, uniques |

## Data credits
- Mod structure: [RePoE](https://github.com/repoe-fork/poe2) (MIT; game data belongs to Grinding Gear Games).
- Weights and references: [poe2db.tw](https://poe2db.tw) (CC BY-NC-SA), community estimates by Krakenbul.
- Guides: [maxroll.gg](https://maxroll.gg/poe2) and the creators credited in the recipe notes.

This product isn't affiliated with or endorsed by Grinding Gear Games in any way.
