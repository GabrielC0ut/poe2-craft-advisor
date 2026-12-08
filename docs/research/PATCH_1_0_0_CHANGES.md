# 1.0.0 crafting changes

Source: official notes https://pathofexile2.com/community/post/683 (Dec 8 2026), checked against the earlier
leak (https://poe2db.tw/Version_1.0.0). Where they differ, the official notes win (listed below).
**Status: prepared, not active.** `GAME_PATCH` in `src/engine/rules.ts` is still `"0.5.5"`.

## Done in code (inactive until the switch)

| Change | Where |
|---|---|
| Fracturing Orb needs 4 mods that can be **Split**; desecrated mods can't be Split | `PATCH_1_0_0.limits.fractureCountsSplittableOnly`, `canFracture()` (guide + simulator) |
| Shields split into Tower Shields / Crest Shields / Targes (+ Bucklers) | `PATCH_1_0_0.bones.bone_rib` |
| Crit chance mods no longer roll on jewels | recipe `JL-crit-jewel` retired in 1.0 (`retired`, `activeRecipes()`) |
| Jewels lose crit chance and skill-type crit damage | `BT-spell-jewel` retired |
| Wand/staff/focus +levels become **prefixes** (wand +3 all / +4 tag, staff +4 / +5, focus +1); spell damage prefixes become "more damage" (values not final) | `BT-plus-levels-wand`, `CW-wand-crit-cast` retired until values are final |
| Essence of the Breach: +20% max quality is now a **Fractured** mod | `MB-caster-ring` retired until checked (ring already has fractured cast speed) |

## Impact: the desecrate-to-fracture trick dies in 1.0

0.5.5: 3 good mods + 1 desecrated mod (left unrevealed) = 4 mods, and the desecrated one can't be chosen,
so the Fracturing Orb always locks one of the 3 good mods. 1.0 needs 4 *splittable* mods, so the 4th mod
must be a normal one and can be the one locked. Fracture-based crafts get riskier and more expensive.
Code: `desecrateToFracture()` (advisor; guide's fracture tip says "desecrate with … first") and the simulator's
fracture strategy use it under 0.5.5 only.

## Only in the official notes (not in the leak)

- "Targe" (leak said Round Shield).
- Caster weapon +levels move to prefixes, lower caps; spell damage prefixes → more damage; new caster suffixes coming.
- Essence of the Breach quality is Fractured.
- New belt prefix: flasks +0.56–0.62 charges per second (T1).
- Jewels: crit damage bonus and crit ailment effect on all jewel types; most jewel ranges narrower.

## Handled by the data refresh (`npm run data`), nothing to edit

- Martial weapon crit mods become local "% increased Critical Hit Chance" (T1 57–66%).
- Crit Damage Bonus no longer on Gloves; Crit Chance now on Gloves.
- T1 values: Body Armour life 225–250; Amulet spell damage 39–45%; Ring fire/cold/lightning/chaos damage 35–40%;
  cast speed lower (jewellery 21–24%, wand/focus 28–30%, staff 43–48%); quiver projectile speed 36–40%, bow damage 41–45%.
- Quivers lose Cremating / Entombing / Electrocuting (added elemental damage to attacks).
- 18 new weapon suffixes; 16 new jewel mods; 14 new Time-Lost jewel mods.
- Jewels: no bleed / blind / daze / incision chance, no crit chance; attack speed applies to all weapons.
- Desecration: no bleed chance and no incision outcomes; Wand desecrated prefix "Magnitude of Bleeding" → "74–89% increased Damage over Time".
- 2H martial weapon phys/ele flat mods ~9% lower.
- Essence / alloy changes: Celestial Alloy on martial weapons → 5–8% crit chance (was attack speed); Swift Alloy on belts loses flask charges.
- Fluxes (Chilling / Blazing / Crackling / Void) convert 1 random mod (not modelled by the engine).
- Liquid Contempt (+1 prefix/suffix on jewels) now counts as a **Fractured** mod. Not modelled; the guide does not use Contempt.
- Omen of Sinistral/Dextral Crystallisation text now mentions Alloys (no behaviour change; already modelled that way).

## New, not modelled yet

- League: castle vaults drop a **reforging** material: replaces unwanted mods with random **Fractured** mods.
  Wait for the item name and exact rules.
- New classes Duelist / Shadow → new Swords, Daggers, Traps base types (40+ / 20+ / 20+).
  `scripts/build-engine-data.ts` and `scripts/fetch-weights.ts` list item classes and poe2db pages by name:
  add the new classes/pages once poe2db publishes them (and the new pages Tower_Shields / Crest_Shields / Targes instead of `Shields_str*`).
- 5-mod jewels: **not mentioned** in these notes, so unchanged.

## Release-day checklist

1. Official notes checked (done Dec 8). Wait for RePoE (`repoe-fork.github.io/poe2/version.txt`, still 0.5.5.1 on Dec 8) and poe2db to publish 1.0 data.
2. Update item classes/pages in the two data scripts (swords, daggers, traps, 3 shield classes).
3. `npm run data`.
4. In `src/engine/rules.ts` set `GAME_PATCH = "1.0.0"`.
5. `npm test` (rule-set checks now also verify the shield class names exist in the data).
6. Re-check each recipe's tiers; League in Settings → the new league.
7. Push → CI builds the release.
