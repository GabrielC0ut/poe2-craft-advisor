# Which mods buyers pay for (Improve tab value model)

`src/engine/modValue.ts` holds the per-class values the Improve tab uses (1 = chase, ~0.8 good,
~0.5 secondary, ≤0.2 filler). Families it doesn't list fall back to the class-group heuristics in
`src/engine/improve.ts`. A mod an app recipe aims for on that class counts at least 0.8.

## Why guides and not market data
- The official trade site blocks cloud servers; the app only queries it from the player's PC, on a button.
- poe.ninja says its builds/profiles API is internal and not for third-party use
  (https://poe.ninja/docs/api), and its aggregates don't expose rare item mods anyway.
- poe.ninja economy data (allowed) has no rare items.

## Sources
- S1 "What Modifiers Are Actually Good? Guide for Path of Exile 2", https://www.youtube.com/watch?v=ov8aPVAb5XA (1.0-era: Spirit, desecrated, Genesis mods). Extracted with Gemini, timestamps kept in modValue.ts.
- S2 "How to Determine 'Good' Items in Path of Exile 2", https://www.youtube.com/watch?v=Ei8LHjIGL9Q (older; used for general rules).
- S3 Mobalytics, "A Pro's Guide to Gearing, Pricing & Making Mirrors" (Dec 2026).
- S4 Maxroll, "How to Craft in Path of Exile 2" (1.0), boots-without-movement-speed example.

## Summary per slot
| Slot | Chase / key | Good | Filler |
|---|---|---|---|
| Boots | **Movement Speed (required to sell)**, resistances (chaos > elemental), life, defences | Spirit (essence), mana on ES boots | life regen, stun threshold, ailment durations, attribute req. |
| Gloves | added attack damage, +melee/projectile levels | attack speed, crit, leech | resistances & defences (players drop them on gloves) |
| Helmet | ES/defences, crit chance, +2 minion | resistances, life | accuracy, life regen |
| Body armour | Spirit (T1 skyrockets price), defences, resistances, life | — | regen, stun, thorns, durations |
| Belt | life, resistances | mana, flask/charm | stun threshold, thorns |
| Ring | added attack damage (lightning first), resistances, life, cast speed | leech, attributes | — |
| Amulet | +skill levels, Spirit, life / % life, spell damage | resistances, attributes, crit, mana (spell) | — |
| Wand / staff | +spell levels, cast speed, spell crit, more spell damage / gain as extra | mana regen | max mana |
| Martial weapons | flat & % physical, +levels, crit | attack speed, flat elemental (bows: elemental + attack speed are top) | attributes, accuracy, light radius |

## Rules of thumb (not modelled as numbers)
- Mods must complement each other (matching damage type; minion with minion) (S1 26:58, S2 03:09).
- Two average damage or two average defence mods together are worth more than either (S3).
- Rare body armours compete with uniques; they need top mods to sell (S1 21:01).
- Values are general demand, not your build: the price check still decides.
