# Build readiness check

Checked Nov 30, 2026 against `docs/PLAN.md`. Baseline patch 0.5.5 (RePoE data 0.5.5.10). PoE2 1.0 lands Dec 11, 2026.

Legend: ✅ ready · 🟡 have the source, needs converting during the build · 🔴 missing, needs action · 👤 needs you (or a friend) in game

## 1. Knowledge and design

| Item | Status | Where |
| --- | --- | --- |
| Crafting rules with status tags | ✅ | `docs/CRAFTING_RULES.md` (reviewed, PR #1 merged) |
| Recipes (~60, with reject list and checks C1–C13) | ✅ | `docs/reports/*recipes*`, `Video recipes addendum.md` |
| Architecture, data model, phases, risks | ✅ | `docs/PLAN.md` |
| Profit Finder design incl. difficulty/luck | ✅ | `docs/PROFIT_FINDER.md` |
| In-game design (answer card) | ✅ | `docs/design/overlay-mockups.html` option A |
| Overlay rules (GGG policy) | ✅ | `CRAFTING_RULES.md` §8 |
| Copied item text format | ✅ (format) / 👤 (samples) | `CRAFTING_RULES.md` §7 |

## 2. Data

| Item | Status | Notes |
| --- | --- | --- |
| Mods, bases, mods by base | ✅ | `data/repoe/` (0.5.5.10) |
| Tags, item classes, augments (runes, soul cores), uniques | ✅ | Added to `data/repoe/` in this check |
| Mod display text | ✅ | `text` field in `mods.min.json` (RePoE has no PoE2 stat-translation file) |
| **Mod weights per base** | 🔴 | Not in the repo yet. poe2db shows per-tier weights on each base page (CC BY-NC-SA, fine for a non-commercial friends tool with credit). Needs an extraction script in phase 1. Craft of Exile's file has no license, so it is only for cross-checking. |
| Essences per item class (19 types × 4 tiers + specials) | 🟡 | Raw poe2db page saved (`docs/research/.../raw/Essence.txt`); convert to JSON |
| Currencies, omens, alloys, liquid emotions, catalysts, bones | 🟡 | Rules in `CRAFTING_RULES.md` + raw pages; convert to a JSON rule pack |
| Recipes as machine-readable steps | 🟡 | Prose cards; convert to JSON in phase 6 |
| Currency and omen prices | ✅ (API shapes) | poe.ninja, poe2scout, GGG exchange tested from the cloud |
| Trade site stat ids (for rare pricing and Profit Finder) | 🟡 | Returns 403 to cloud servers; fetched on the player's PC at runtime |
| Meta list for the Profit Finder | 🔴 | Needs curating per league; best done right after 1.0 starts |
| Currency icons | 🔴 decision | Text and coloured dots work now; real icons from GGG's CDN are a licensing grey area |

## 3. Tools and environment

| Item | Status | Notes |
| --- | --- | --- |
| Node, npm, Git, GitHub push | ✅ | Working in this session |
| Electron + React + TypeScript toolchain | ✅ | Installs fine here |
| **Windows build** | 🟡 | Best done with a GitHub Actions Windows runner that builds the `.exe` on every update |
| **In-game testing** | 👤 | Only possible on a Windows PC with PoE2; this cloud session can't run the game |
| Gemini (video summaries) | 🟡 | Works, but the key lives only in this session; resend after a restart |

## 4. What I need from you

1. **Item samples (most important):** in game, hover items and press **Ctrl+Alt+C**, paste the text into a file or chat. Ideally:
   - a normal, magic and rare item;
   - a rare with a **fractured** mod;
   - an item with an **unrevealed desecrated** mod (before the Well of Souls);
   - an item with a **revealed desecrated** mod;
   - an item with an **essence/crafted** mod;
   - a **corrupted** item with an enchantment;
   - a **sanctified** item;
   - an item with a **rune or soul core** socketed.
2. **Decisions** (PLAN §10):
   - UI language: English, Portuguese or both?
   - Share Profit Finder scans between friends?
   - Which items or slots to support first?
   - Keep the GitHub repo public or make it private?
   - Currency icons: text only, or try real icons?
3. **A tester on Windows** for each build (you or a friend).

## 5. Known limits (cannot be fixed by us)

- Real mod weights, Vaal/Chance odds and Well of Souls option weights are not published; the app shows estimates and break-even odds.
- The trade site shows asking prices only.
- 1.0 (Dec 11) may change rules, mods and recipes; the data pipeline and rule pack are built to be refreshed.

## Verdict

**Ready to start building.** Nothing blocks phases 1–3 (data pipeline, parser, mod pool). The red items are handled inside those phases (weight extraction, rule pack) or need input that only you can give (item samples, decisions, Windows testing). Item samples are needed before the parser can be called finished.
