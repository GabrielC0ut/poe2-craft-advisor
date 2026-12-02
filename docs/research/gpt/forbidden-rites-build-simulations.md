# Forbidden Rites 0.5.5 · seven rare gear targets

## Selection

The 21 November [season overview](https://lfcarry.com/guides/poe2-builds) identifies Twister Gemling, Ice Shot Deadeye and Varashta minions among prominent builds. The specific slot priorities come from the [Twister guide](https://mobalytics.gg/poe-2/builds/best-0-5-twister-gemling-very-broken), [Fubgun's Ice Shot guide, 24 November](https://mobalytics.gg/poe-2/builds/ice-shot-deadeye), [ds_lily's Djinn guide](https://mobalytics.gg/poe-2/profile/ds_lily/builds/varashta-djinn-sorceress-leveling-guide) and [Blazeworks' endgame Djinn guide](https://mobalytics.gg/poe-2/profile/blazeworkstv/builds/0-5-ssf-minion2win-varashta-campaign-build-guide). Season-wide equip frequencies for these exact bases and rolls are unconfirmed. These are custom rare targets, including mapping gear that players may replace with uniques. Base selection, tiers and individual resistance elements are experiment choices.

## Results

Each count is the number of sessions out of 100 that reached all three required mods. Each action mean includes failed sessions. Left-to-right order in both comparisons is normal base, then a magic base purchased with the **first listed affix**. All targets are ilvl 82. T3 means T3 or better.

| Build | Base | Three required affixes, in order | Completions | Mean actions | First suggested action on the purchased base |
|---|---|---|---|---|---|
| Twister Gemling | Soaring Spear | Local % physical T3, added physical T3, attack speed T3 | 80 → 100 | 71.99 → 21.03 | Greater Essence of Abrasion |
| Ice Shot Deadeye, crit swap | Obliterator Bow | Local crit chance T3, local % physical T3, added physical T3 | 84 → 87 | 71.89 → 55.06 | Greater Essence of Abrasion |
| Ice Shot Deadeye, crit swap | Visceral Quiver | Attack crit chance T3, attack crit damage bonus T3, added physical to attacks T3 | 97 → 92 | 38.21 → 55.43 | Perfect Orb of Augmentation |
| Twister / Ice Shot rare ring | Gold Ring | Added physical to attacks T3, life T3, fire resistance T3 | 97 → 100 | 44.21 → 11.11 | Essence of the Body |
| Twister / Ice Shot rare gloves | Opulent Gloves | Added physical to attacks T3, life T3, cold resistance T3 | 99 → 100 | 36.62 → 15.05 | Greater Essence of the Body |
| Djinn Varashta | Rattling Sceptre | All minion skill levels T1 (+4), increased damage of allies in your Presence T3, % Spirit T3 | 81 → 98 | 75.34 → 37.09 | Greater Essence of Command |
| Djinn Varashta | Sandsworn Sandals | Movement speed T2 (30%+), flat ES T3, lightning resistance T3 | 100 → 100 | 17.15 → 11.45 | Greater Essence of Grounding |

Abrasion guarantees a flat physical prefix on these weapons and Command gives 75–89% increased ally damage on the sceptre. After the opener the advisor chooses the next action from the actual item state. [Abrasion](https://poe2db.tw/us/Greater_Essence_of_Abrasion) · [Command](https://poe2db.tw/us/Greater_Essence_of_Command) · [engine and tier data](https://github.com/GabrielC0ut/poe2-craft-advisor/tree/507808b0e7931d62d29ca33b6dfb3adb64bec1c0/src/engine)

## Reproduction and limits

Use the [PR 4 simulator](https://github.com/GabrielC0ut/poe2-craft-advisor/blob/507808b0e7931d62d29ca33b6dfb3adb64bec1c0/src/engine/simulate.ts) and its 0.5.5.10 data. Resolve each of the three single-line natural mod families against the named base, mark each required, validate the target, and run simulateRoute with strategy best, no price feed, 100 runs, maxActions 150 and seed 5505 + zero-based table row. Repeat with first mod marked start=bought. The model initializes that mod at the lowest acceptable tier on every fresh purchased base. All 14 targets passed validation and no run stopped on an unsupported action.

A session can restart on another base. The limit is 150 loop iterations and the reported mean counts advisor action groups. One group can include multiple currencies or omens. The probabilities depend on the simulator's pool weights, assumed mechanics and restart policy. 100/100 observations do not guarantee the next craft. No sale prices, expenditure in divines or profit estimates were measured. The lower observed success on the pre-rolled quiver does not establish a general disadvantage for buying a crit base.
