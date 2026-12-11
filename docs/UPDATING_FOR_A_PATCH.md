# Updating the app for a new patch (e.g. 1.0)

> 1.0.0 is already prepared: see `docs/research/PATCH_1_0_0_CHANGES.md` (release-day checklist).

The crafting engine is split so a patch changes data and one rules file, not code.

| Layer | Where | What a patch changes |
|---|---|---|
| Game data (mods, tiers, weights, bases, essences, alloys) | `npm run data` → `data/generated/engine-data.json` | Re-run the scripts. Nothing to edit by hand. |
| Game rules (orb tiers and their minimum mod level, omen names, catalysts, bones, limits) | `src/engine/rules.ts` | Copy `PATCH_0_5_5` to a new rule set, change only what the patch notes change, add it to `RULE_SETS`. |
| Engine logic (pool, guide, simulator, prices) | `src/engine/*.ts` | Only when a patch adds a new *kind* of mechanic (a new currency type with new behaviour). |
| Recipes | `src/engine/recipes.ts` | Re-check each recipe; the tests fail when a recipe's mods no longer exist. |

## Step by step

1. `npm run data` (downloads the new game export and weights, rebuilds engine data).
2. In `src/engine/rules.ts`: `export const PATCH_1_0: RuleSet = { ...PATCH_0_5_5, patch: "1.0", /* changes */ };` then `RULE_SETS = [PATCH_0_5_5, PATCH_1_0]`.
   Examples: an orb's minimum mod level changes → edit `orbs`; an omen is renamed → `omens` / `sideOmenWords`;
   catalyst rules change → `catalysts`; a limit changes (crafted mods, fracture) → `limits`.
3. `npm test`. `tests/rules.test.ts` checks every rule set (tiers rising, names unique, catalyst tags exist on real mods,
   bone classes exist). Recipe tests show which recipes broke.
4. Update `docs/CRAFTING_RULES.md` with the patch-note links, then recipes and their `idea` text.

## 1.0 bridge (poe2db first, RePoE later)

On launch day poe2db had the 1.0 mod lists before RePoE had 1.0 game data. `npm run data:build && npm run data:poe2db-1.0`
rebuilds the 0.5.5 engine data and makes every poe2db page's pool match 1.0 (removed mods off, new tiers and
values in, 1.0 weights). The raw rows are saved in `data/weights/poe2db-1_0.json` (`-- --offline` re-applies them).
Not covered yet: new 1.0 bases (they come from RePoE) and the new shield classes (no poe2db mod table yet).
When RePoE publishes 1.0, add the new classes to the scripts and run `npm run data`: the bridge switches itself off.
