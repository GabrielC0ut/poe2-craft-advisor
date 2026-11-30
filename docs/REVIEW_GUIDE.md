# Review guide

For anyone (person or AI) reviewing this project's crafting knowledge before the app is built.

## What to read, in order
1. `docs/CRAFTING_RULES.md` — the consolidated rule set the engine will implement, with a status tag on every rule.
2. `docs/reports/PoE2 crafting deep dive.md` — mechanics, affix system, data sources, prices, tools, app design implications.
3. `docs/reports/PoE2 crafting recipes by item.md` — about 50 recipes, profit loops, engine rules (M-1 to M-15), reject list and checklist (C1–C13).
4. `docs/reports/App idea spec.md` — what the app will do.
5. `docs/PLAN.md` — the build plan (architecture, phases, Profit Finder). Feedback welcome.
6. `docs/reports/Video recipes addendum.md` — recipes from XTheFarmerX and Fubgun videos.
7. `docs/research/` — raw notes behind the reports, saved poe2db/maxroll pages, transcripts.

## What we want checked
- **Missing rules or mechanics** for patch 0.5.5 (and anything announced for 1.0 on Dec 11, 2026).
- **Wrong rules**: anything tagged [V] or [C] that you believe is incorrect, with a source.
- **Answers to the open questions** in section 9 of `CRAFTING_RULES.md`.
- **Missing item classes or crafts** in the recipe report (e.g. quivers, talismans, belts, charms, flasks, one-handed melee).
- **Better sources** for mod weights or gambling odds.

## How to report
For each finding give: the rule or recipe ID, what is wrong or missing, the correct version, a source URL, and the patch it applies to. Mark guesses as guesses.

## Known name pitfalls
Video transcripts often mishear item names. Correct names: Omen of **Putrefaction** (not "Future Faction"), Omen of **Abyssal Echoes** (not "Echo"), **Astrid's** Creativity (not "Asteroid's"). Check names against poe2db.tw.
