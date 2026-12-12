# 1.0.0 crafting changes

Source: official patch notes, https://pathofexile2.com/community/post/683 (Dec 8 2026). Only this source is used.
**Status: on 1.0 game data.** RePoE 1.0.0.2.4 (Dec 12) + poe2db 1.0 weights. The interim patch and the poe2db bridge
switch themselves off on 1.0 data. Settings shows the game data as `1.0.0.2.4`.
Gaps: poe2db has no mod table yet for Tower Shields / Crest Shields / Targes (their odds use equal weights), and no
str_dex_int armour pages (Grand / Golden bases). poe2db's gloves/armour/jewellery pages wrongly list the wand/staff
ignite/freeze/shock suffixes; RePoE (game data) is followed.

## Done in code (turns on with the switch)

| Change | Where |
|---|---|
| Fracturing Orb: Rare with at least 4 **Fracturable** mods (was 4 mods); desecrated mods can't be Fractured | `PATCH_1_0_0.limits.fractureCountsSplittableOnly`, `canFracture()` |
| Shields split into Tower Shields / Crest Shields / Targes (+ Bucklers) | `PATCH_1_0_0.bones.bone_rib` |
| Crit Hit Chance mods no longer roll on jewels | `JL-crit-jewel` retired |
| Weapon/skill-type crit damage bonus no longer on jewels | `BT-spell-jewel` retired |
| Staff/wand/focus +levels become **prefixes** (staff +4 all / +5 tag, wand +3 / +4, focus +1); spell damage prefixes become "more damage" (values not final); more caster suffixes coming | `BT-plus-levels-wand`, `CW-wand-crit-cast` retired until values are final |
| Essence of the Breach: +20% max quality is now a **Fractured** mod | `MB-caster-ring` retired until checked (ring already has fractured cast speed) |
| League crafting: **Forgemarks** replace a mod of your choice; Reforging turns every mark into a random **Fractured** mod of that side (Greater min level 35, Perfect 50). Any number per item, not on an item that already has a Fractured mod | `PATCH_1_0_0.forgemark`, `forgemarkItem()`, `canForgemark()`; advisor option in `bestRemoval` (miss priced as losing the base); simulator steps `mark:<item>` + `reforge`; target check allows several fractured mods |
| Forgemark prices: poe.ninja category "Conquerors" | `src/main/priceFetch.ts`, `scanner/scan.mjs` (empty on Dec 12: counted at the unknown-item estimate) |

## Handled by the data refresh (`npm run data`)

- Martial weapon crit mods → local "% increased Critical Hit Chance" (T1 57–66%); "of Unmaking" 35–40%.
- Gloves: Crit Damage Bonus removed, Crit Hit Chance added; "of Amanamu" daze mod removed.
- T1 values: Body Armour life 225–250; Amulet spell damage 39–45%; Ring fire/cold/lightning/chaos damage 35–40%;
  cast speed jewellery 21–24%, wand/focus 28–30%, staff 43–48%; quiver projectile speed 36–40%, bow damage 41–45%.
- Quivers lose Cremating / Entombing / Electrocuting.
- New belt prefix: flasks +0.56–0.62 charges per second (T1).
- Jewels: narrower ranges; crit damage bonus and crit ailment effect on all jewel types; no bleed / blind / daze /
  incision; attack speed only the all-weapons version; 16 new jewel mods, 14 new Time-Lost mods.
- Desecration: no bleed chance, no incision; wand desecrated "Magnitude of Bleeding" → "74–89% increased Damage over Time".
- Alloys: Celestial on martial weapons → 5–8% crit chance; Swift on belts loses flask charges.

## Not modelled

- Fluxes (Chilling / Blazing / Crackling / Void) transform 1 random mod.
- Ancient (Potent) Liquid Contempt +1 prefix/suffix on jewels now count as Fractured.
- Forgemark items: weapon/quiver Crimson Iron / Sanguine Iron / Sovereign Iron; armour/belt Scarlet Hide / Incurable Hide /
  Undying Hide; amulet/ring Vermilion Gold / Auric Gold / Eternal Gold. Not modelled: jewels (Raw Bloodstone),
  **Bloodmarks** (Bloodvials: one per item, replace a suffix, reveal into exclusive "Bloodforged" mods),
  **Upgrading Forgemarks** (Crimson Copper / Leather / Silver: tier +1, item level ≤ 35).
- Quality cap 50% (was 40%): the engine only plans 20% quality, unaffected.
- New classes (Duelist, Shadow): add their weapon classes/pages to the data scripts when the data is out.

## Release-day checklist

1. Wait for 1.0 data: RePoE (`repoe-fork.github.io/poe2/version.txt`, 0.5.5.1 on Dec 8) and poe2db.
2. Data scripts: new weapon classes; Tower_Shields / Crest_Shields / Targes instead of `Shields_str*`.
3. `npm run data`.
4. Check Settings shows a 1.0 game version (the interim patch switches itself off on 1.0 data).
5. `npm test`; full recipe simulation; re-check retired recipes once caster values are final.
6. Settings → new league. Push → CI release.
