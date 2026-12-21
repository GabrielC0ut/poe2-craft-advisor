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
| Forgemarks are **Rare-only**; jewels use **Raw Bloodstone** (normal Forgemark only) | `canForgemark()`, `PATCH_1_0_0.forgemark.items` |
| Fluxes (Blazing / Chilling / Crackling / Void) transform **one random** fire/cold/lightning resistance mod into the equivalent tier of their element (before 1.0: every matching mod) | `src/engine/flux.ts`, `fluxTransformsAll`; advisor `fluxCandidates`, simulator steps `flux_*` |
| Forgemark prices: poe.ninja category "Forgemarks"; Fluxes are under "Expedition" | `src/main/priceFetch.ts`, `scanner/scan.mjs` (priced since Dec 12 evening) |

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

## Sources checked for the league crafting (Dec 12)

- poe2db item pages (game text): Crimson/Sanguine/Sovereign Iron, Undying Hide, Raw Bloodstone, Crimson Copper,
  Bloodvials, the four Fluxes; poe2db Keywords (Forgemark, Bloodmark, Upgrading Forgemark).
- poe2wiki.net (Forgemark, Bloodvial of Komaki): "Fractured items cannot gain Forgemarks or Bloodmarks"; Bloodvials go on
  Rare items, Minimum Modifier Level 65, drop from the Sanguar boss.
- Fextralife Reforging Bench: rare items, mark several mods then reforge once; the item can't be reforged again.
  Its "max ilvl 64" for normal Forgemarks is not in the game text and is ignored.
- maxroll Conquerors overview: "replace one chosen modifier with a new random Fractured one … you can Reforge multiple";
  Bloodvials replace a chosen mod with a specific mod (e.g. Rithva: ring/amulet storm resistance mod).
- Official 1.0 notes: "Fluxes now transform a single random modifier … can no longer create multiple modifiers of the same type".
- RePoE 1.0: 70 "of Blood" (domain `conquerors`, level 65, suffix) Bloodforged mods with per-class spawn tags.
- Open: equivalent tier for Void Flux (chaos has 6 tiers, elemental 8): relative position is an estimate.
  Bloodvial of Sevira's text says "Amulet or Belt" but its usage line says "amulet or ring".

## Hotfixes checked (Dec 13)

- 1.0.0 Hotfix 1–5 (posts 1956, 2301, 2591, 2895, 2941): no crafting changes.
- Hotfix 6 (post 4349): Breach, Atlas UI, login and crash fixes only.
- Hotfix 7 (post 4505): Gemling Mage Lightning Slam nerf; higher tier mods on Prospero's Coin (Assassin item,
  not gear the app crafts) can now generate. No change for the app.
- RePoE still 1.0.0.2.8.
- Dec 13: poe2db added 1.0 mod tables for Tower_Shields and Targes (weights + essence crafts) and more Trap
  mods (67 -> 167). Crest_Shields still has an empty table.

## Bloodmarks (modelled Dec 13)

- Bloodvials replace a suffix of your choice on a Rare item (min mod level 65); one Bloodmark per item, none on an
  item with a Fractured mod. The Reforge reveals it as a fractured **Bloodforged** suffix (RePoE domain
  `conquerors`, 67 spawnable mods, equal weights). Komaki: weapons/quivers; Eldra: armour pieces, shields, foci;
  Rithva: rings; Sevira: amulets and belts.
- Target builder: "Bloodforged" origin; at most one per target. Bloodforged mods never come from orbs.
- Advisor: Bloodmark + Reforge on the worst suffix; Forgemarks are held back while a Bloodforged target is pending
  (a fractured mod would lock the Bloodmark out). Multi-mark (prefix + suffix Forgemarks, one Reforge) is offered too.
- **Confirmed in game (Dec 21, a player's Greatsword):** a Forgemark on a prefix and a Bloodvial of Komaki on a
  suffix, revealed by one Reforge, both came out (Fractured "Adds 52 to 97 Fire Damage" and "Your Sand Disks are
  Vampiric / Trigger Blood Pool"). The advisor's "Bloodmark + Forgemarks in one Reforge" route matches the game.
- **Three marks, one Reforge (Dec 21, second Greatsword):** Forgemark on a prefix (accuracy), Forgemark on a suffix
  (reduced attribute requirements) and Bloodvial of Komaki on another suffix (mana leech) all revealed together:
  Fractured "+299 to Accuracy Rating", Fractured "18% increased Attack Speed", and the Komaki Sand Disks mod.

## Single tries and miss recovery (advisor, Dec 21)

- An Augmentation on a magic item, an Exalt on a side's last open slot, and any Forgemark/Bloodmark are single
  tries: a miss stays in the slot. The advisor prices the fix into the expected cost and compares orb tiers with
  it, so a Perfect Augmentation (fewer, higher-level outcomes) beats a plain one when a miss would block a
  needed slot. Live example: magic Greatsword with +5 melee, plain Augmentation 7% vs Perfect 23% for the
  target prefixes; with the 5 div side-Annulment fix priced in, Perfect wins and the Essence wins over both.
- The fix while the junk is the only mod on its side is a side Annulment (sure); on a rare it is 1 in n. The
  guide card now says so, warns to activate the side omen before the orb, and names the mod Whittling removes.
- Magic items: a plain Annulment that could take a bought mod is priced as losing the base, and the side
  Annulment is offered next to it.
- Steps that only chase optional mods rank behind required ones (x3 on the expected cost).
- **Desecrate, then Forgemark (Dec 21):** for the last open slot on a side, a bone + side Necromancy shows 3 options;
  if none is a target, the least bad one is Forgemarked at the end (same Reforge as other marks). The advisor scores
  it as 1 - (1 - p_bone)(1 - p_mark), paying the mark only on a bad reveal, and prices a plain bone or Exalt miss on
  the last slot as junk to remove. Assumes a Forgemark can go on a desecrated mod ("a modifier of your choice";
  not yet seen in game). Greatsword example: 9% bone alone, ~15% with the Sanguine Iron fallback.
- Route planner strategies: no league mechanic, cheap (normal) Forgemarks only, Bloodmark last. Bloodforged
  targets get 400 actions per run.
- **Normal Forgemarks have "Maximum Item Level: 64"** (keyword: "You cannot use this currency on items
  above this level"). Read from Vermilion Gold and Scarlet Hide tooltips in Exile Desk's Dec 13 video
  ("So I Just Bricked Everything", via Gemini at high resolution, 3 reads agree); Crimson Iron assumed equal.
  So endgame (ilvl 65+) items need Greater (min ilvl 35) or Perfect (min ilvl 50). Bloodvials need ilvl 65.
  Upgrading Forgemarks: "Maximum Item Level: 35" (tooltips, "Item level is too high" on ilvl 38).
- Simulation (40 runs, live prices, Dec 13), with the cap: Greater Forgemarks lower the cost on most
  recipes (bow 4.2 → 2.6 div vs no league, boots 3.9 → 2.3, ring 6.9 → 3.8, belt 7.0 → 5.5,
  gloves 14.8 → 6.3); worse on the CW wand and the quiver (the route planner then picks "no league").
  Bloodmark first is cheaper with Rithva (ring, 0.25 div); Bloodmark last is cheaper with Sevira (2.33 div).

## Bloodvial pools (Dec 13, evening)

- poe2db mod tables list, per Bloodforged mod, the Bloodvials that can reveal it (`fossil_no`, same as the
  RePoE tags): conquerors_karui_mod = Komaki (weapons), conquerors_ezomyte_mod = Eldra (body armour,
  helmet, gloves, boots), conquerors_maraketh_mod = Rithva, conquerors_vampire_mod = Sevira.
- Rings: Rithva only (5 mods). Belts: Sevira only (8). Amulets: Rithva 6 mods, Sevira 5 (Unleash and
  Impurity from both). Quivers, foci and shields: none.
- The engine now reveals only the vial's own mods and picks the vial per target mod. Warcry-levels amulet:
  Rithva (0.25 div, 1/6) instead of Sevira (2.33 div, 1/9): 195 -> 17 div per finished item (40 runs).
- Calibration check: the advisor's shown chance matches the simulator within ~2 points for every step type.

## Engine fixes from the invariant fuzz (Dec 13)

- Guaranteed crafts never add a mod whose group the item already has (the simulator added a second
  Strength mod with Essence of the Infinite).
- Essence of the Infinite gives "+ to Strength, Dexterity or Intelligence" (poe2db) at random, and
  Essence of the Abyss a prefix or a suffix: the simulator draws among the outcomes that fit, and the
  advisor's chance is 1 / number of fitting outcomes (was: always the first, chance 1).

## Not modelled

- Ancient (Potent) Liquid Contempt +1 prefix/suffix on jewels now count as Fractured.
- Forgemark items: weapon/quiver Crimson Iron / Sanguine Iron / Sovereign Iron; armour/belt Scarlet Hide / Incurable Hide /
  Undying Hide; amulet/ring Vermilion Gold / Auric Gold / Eternal Gold; jewel Raw Bloodstone. Not modelled:
  **Upgrading Forgemarks** (Crimson Copper / Leather / Silver: tier +1, item level ≤ 35, campaign only).
- Quality cap 50% (was 40%): the engine only plans 20% quality, unaffected.
- New classes (Duelist, Shadow): add their weapon classes/pages to the data scripts when the data is out.

## Release-day checklist

1. Wait for 1.0 data: RePoE (`repoe-fork.github.io/poe2/version.txt`, 0.5.5.1 on Dec 8) and poe2db.
2. Data scripts: new weapon classes; Tower_Shields / Crest_Shields / Targes instead of `Shields_str*`.
3. `npm run data`.
4. Check Settings shows a 1.0 game version (the interim patch switches itself off on 1.0 data).
5. `npm test`; full recipe simulation; re-check retired recipes once caster values are final.
6. Settings → new league. Push → CI release.

## Meta update from poe.ninja (Dec 14)

Source: poe.ninja builds, Conquerors of Wraeclast, about 122k characters.

- **Classes:** Master at Arms 19%, Infiltrator 12%, Acolyte of Chayula 10%, Infernalist 7%, Deadeye 7%, Assassin 7%, Knight 4%.
- **Weapon setups:** Bow/Quiver 15%, Dual Dagger 13%, Two Handed Sword 13%, Staff 10%, Trap 8%, Crossbow 7%.
- **Rare items worn:** ring 98%, amulet 90%, gloves 85%, helmet 84%, belt 82%, body 82%, boots 81%, jewel 47%, dagger 25%.
- **Main skills:** Shroud, Charged Slash, Ice Shot, Snipe, Bloodied Blade, Dart Traps, Cyclone, Freezing Mark, Shrapnel Trap.

Changes in the app:

- **Demand fix.** `audienceShare` did not count the new 1.0 ascendancies (Master at Arms, Infiltrator, Assassin, Knight: about 42% of the ladder), so attack items looked far less wanted than they are. Every class not listed as a caster now counts as an attack user. Abyssal Lich counts as a caster.
- **New meta recipes,** simulated with 30 runs and live prices:

  | Recipe | Cost (no league) | Cost (best league) |
  |---|---|---|
  | MT-phys-crit-dagger (Crescent Dagger, bought with % phys) | about 10 div, 57% within the action cap | league routes are worse here |
  | MT-phys-2h-sword (Balanced Longsword) | about 7 div | |
  | MT-phys-crossbow (Siege Crossbow, bought with +projectile levels) | | about 8 div with Sanguine Iron |

  The first version with T3 tiers and no bought mod cost 30–90 div per item, so the recipes now use T4 tiers and a bought mod.

Not modelled yet:

- **Influence runes.** These unlock extra mods while socketed. Katla's Gloom unlocks Decay mods on gloves, including Damaging Ailments deal damage 8–20% faster. Kolr's Hunt, Vorana's Carnage, Thrud's Might, Medved's Tending and Uhtred's Sidereus work the same way.
- **Why not.** RePoE has these mods with the spawn tags `decay`, `marksman`, `berserking`, `destruction`, `soul` and `chronomancy`, but poe2db shows every weight as 1, so the real weights are unknown. Adding them with guessed weights would give wrong odds.

## Bone reveals offer regular mods; Greatsword recipe (Dec 15)

- **Desecrated reveals include the base's regular mods.**
  - Sources:
    - poe2db Desecrated_Modifiers: "Reveal desecrated modifiers may include base modifiers".
    - Mobalytics Abyss guide.
    - 1.0 ladder Greatswords (poe.ninja Xenohoy-5458) carry desecrated "Adds # to # Cold Damage" and "% increased Physical Damage + Accuracy".
  - The pool for bones now holds Abyss mods plus regular mods (`RULES.desecratedIncludesBase`).
  - Offer weights are unknown, so every eligible tier is drawn equally.
  - The simulated reveal keeps the option that meets a target's tier, best tier first.
  - The advisor offers Jawbone + side Necromancy (with or without Abyssal Echoes) for missing regular mods on a side with room. It does this only when prices are loaded, so the bone competes on cost.
- **Essence-only targets.**
  - Recipes can target craft-only mods, e.g. Perfect Essence of Battle's +3 to all attack skills.
  - The advisor keeps the last crafted slot for such a target.
  - It applies the removing essence only after the other required mods are on the item, so later rerolls don't remove it.
- **New recipe: MT-phys-greatsword.**
  - Source: YouTube "PoE2 Patch 1.0 | How To Craft Endgame Sword 700 DPS".
  - Greatsword has the highest two-handed sword base damage (81-190 at 1.0 APS).
  - Targets: % physical T3+ (bought), flat physical T3+, attack speed T3+, +3 attack skills.
  - Two-handed sword mod weights on poe2db are placeholders, so its odds are estimates.
- **Bone grades in the planner.**
  - Source: poe2db item pages.
    - Gnawed Rib, Jawbone and Collarbone: "Maximum Item Level: 64".
    - Ancient Rib, Jawbone and Collarbone: "Minimum Modifier Level: 40".
    - Preserved bones have no limit. Cranium exists only as Preserved.
  - The advisor offers every grade that fits the item and lets prices decide.
  - Without prices it offers Preserved only, because ranking by chance alone would always pick the dearer Ancient.
  - The simulator refuses a Gnawed bone above item level 64 and applies the Ancient mod-level floor.
