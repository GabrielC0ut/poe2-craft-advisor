# PoE2 Crafting Currencies: Verified Reference for Simulator Rules (live patch 0.5.5c, checked 2026-11-30)

> **Method.** poe2db.tw pages were downloaded in full and parsed. poe2db's latest patch-notes page is 0.5.5c, so the data reflects the live 0.5.x client. Patch-note text was read from poe2db's mirrors of the official notes (Version_0.5.0, Version_0.5.5, 0.5.5b, 0.5.5c). maxroll.gg was read in full for the corruption page. poe2wiki.net was not used.
>
> **Tags.**
> - **VERIFIED** means the exact text was read on the cited page this session.
> - **UNVERIFIED** means it rests only on secondary sources or search snippets, or on nothing at all.
> - Tooltip text is quoted exactly as poe2db shows it, including GGG's typo "modifer" on Liquid Emotions.
>
> **Corrections to the earlier notes** (`currencies_and_mechanics.md`):
> 1. Orb of Alchemy works on **Normal *or* Magic** items.
> 2. Orb of Annulment works on Magic or Rare items.
> 3. Fracturing Orb needs ≥4 mods and **cannot be used on an already-Fractured item**.
> 4. Orb of Chance still destroys on failure. Omen of Chance prevents this.
> 5. Sinistral = prefix and Dextral = suffix for *every* omen family, Erasure included. The codex that said Erasure was swapped is wrong.
> 6. Abyssal Echoes = "reroll the options once". It does not show 6 options.
> 7. The Sovereign, Liege and Blackblooded omens work only on **Weapon or Jewellery** desecration.
> 8. Omen of Corruption can no longer be obtained (0.5.0).
> 9. Patch 0.5.0 says "All crafted modifiers are now guaranteed, but items can only have 1 crafted modifier at a time … items are limited to 1 Desecrated modifier".
> 10. Every corrupted essence now has a confirmed item class and mod.
> 11. **No "Forgemark" item exists** in poe2db's currency list or in the 0.5.5/b/c patch notes.

## 1. Exact tooltip text and effects of every crafting currency

### Takeaway
All basic orbs, their Greater/Perfect variants and their minimum modifier levels are verified from poe2db's Stackable Currency page:

| Orb family | Greater min mod level | Perfect min mod level |
|---|---|---|
| Chaos, Exalted, Regal | 35 | 50 |
| Transmutation, Augmentation | 44 | 70 |

Annulment, Alchemy, Divine, Vaal, Fracturing and Chance have no Greater/Perfect variants. 0.4 added a large family of Vaal/Temple currencies (Architect's, Crystallised Corruption, Core Destabiliser, Ancient Infuser, Vaal Cultivation, four Orbs of Sacrifice, four Vaal Infusers). 0.5 added Alloys, Fluxes and Verisium.

### Cited Findings

**Basic orbs.** Every row is VERIFIED from [poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency).

| Item | Stack | Min Mod Lvl | Exact tooltip |
|---|---|---|---|
| Orb of Transmutation | 40 | – | "Upgrades a Normal item to a Magic item with 1 modifier" |
| Greater Orb of Transmutation | 40 | **44** | same text |
| Perfect Orb of Transmutation | 40 | **70** | same text |
| Orb of Augmentation | 30 | – | "Augments a Magic item with a new random modifier" |
| Greater Orb of Augmentation | 30 | **44** | same |
| Perfect Orb of Augmentation | 30 | **70** | same |
| Regal Orb | 20 | – | "Upgrades a Magic item to a Rare item, adding 1 modifier" |
| Greater Regal Orb | 20 | **35** | same |
| Perfect Regal Orb | 20 | **50** | same |
| Exalted Orb | 20 | – | "Augments a Rare item with a new random modifier" |
| Greater Exalted Orb | 20 | **35** | same |
| Perfect Exalted Orb | 20 | **50** | same |
| Chaos Orb | 20 | – | "Removes a random modifier and augments a Rare item with a new random modifier" |
| Greater Chaos Orb | 20 | **35** | same |
| Perfect Chaos Orb | 20 | **50** | same |
| Orb of Alchemy | 20 | – | "Upgrades a Normal or Magic item to a Rare item with 4 random modifiers" |
| Orb of Annulment | 20 | – | "Removes a random modifier from an item"; usage line: "left click on a magic or rare item" ([item page](https://poe2db.tw/us/Orb_of_Annulment)) |
| Divine Orb | 10 | – | "Randomises the numeric values of modifiers on an item" ([item page](https://poe2db.tw/us/Divine_Orb)) |
| Vaal Orb | 20 | – | "Modifies an item unpredictably and Corrupts it"; usage: "Corrupted items cannot be modified again." Drop level 35 ([item page](https://poe2db.tw/us/Vaal_Orb)) |
| Orb of Chance | 10 | – | "Unpredictably either upgrades a Normal item to Unique rarity or destroys it" |
| Fracturing Orb | 20 | – | "Fracture a random modifier on a rare item with at least 4 modifiers, locking it in place."; usage: "Cannot be used on Fractured items." ([item page](https://poe2db.tw/us/Fracturing_Orb)) |
| Hinekora's Lock | 10 | – | "Allows an item to foresee the result of the next Currency item used on it / Modifying the item in any way removes the ability to foresee". Drop level 46 ([item page](https://poe2db.tw/us/Hinekoras_Lock)) |
| Mirror of Kalandra | 10 | – | "Creates a Mirrored copy of an item" |
| Artificer's Orb | 20 | – | "Adds an Augment Socket to a Martial Weapon, wand, staff or Armour" |
| Scroll of Wisdom | 40 | – | "Identifies an item" |
| Shards | 10 | – | Transmutation Shard, Chance Shard, Regal Shard and Artificer's Shard exist. Their combine ratio was not shown. |

**Quality and socket currencies.** VERIFIED from [poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency).
- Blacksmith's Whetstone: "Improves the quality of a martial weapon"
- Arcanist's Etcher: "Improves the quality of a wand, staff or sceptre"
- Armourer's Scrap: "Improves the quality of an armour"
- Glassblower's Bauble: "Improves the quality of a flask"
- Gemcutter's Prism: "Improves the quality of a Skill Gem"
- Jeweller's Orbs: Lesser "Sets a Skill Gem to have 3 Support Gem Sockets", Greater "…4…", Perfect "…5…"
- 0.5.0: Jeweller's Orbs can now be used on items that grant skills, and they affect all skills on that item — [poe2db Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)

**0.4 Vaal/Temple currencies.** Text VERIFIED from [poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency).
- Architect's Orb: "Modifies a Corrupted Equipment or Jewel item unpredictably or destroys it". Its internal ID is `CurrencyIncursionDoubleCorrupt` ([item page](https://poe2db.tw/us/Architects_Orb)). maxroll: "The Architect's Orb has a 50/50 chance to add a second Enchantment to an item… a failure results in the item being destroyed… This orb can only add an enchantment" — [maxroll corruption outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes)
- Crystallised Corruption: "Modifies a Corrupted Skill Gem unpredictably or destroys it". maxroll adds that it gives a second corruption outcome, cannot pick the same outcome twice, and has a 50/50 chance to destroy the gem — [maxroll](https://maxroll.gg/poe2/resources/corruption-outcomes)
- Core Destabiliser: "Modifies a Soul Core unpredictably, with a chance to destroy it"
- Ancient Infuser: "Modifies a Tablet unpredictably and Corrupts it". Outcomes:
  - add a tablet mod beyond the limit
  - add up to 10 uses
  - transform the tablet to a random type with rerolled mods
  - destroy the tablet
  - Source: [maxroll](https://maxroll.gg/poe2/resources/corruption-outcomes)
- Vaal Cultivation Orb: "Replaces up to 2 modifiers on a Corrupted Vaal Unique / Replaces other Uniques with a Corrupted Unique of the same Item Class"
- Orbs of Sacrifice. Each one "Upgrades a Corruption Enchantment on a Rare … and removes a random Modifier":
  - Yaomac's: on a Rare Weapon or Quiver
  - Kopec's: on a Rare Armour
  - Kamasa's: on a Rare Amulet, Ring or Belt
  - Yugul's: on a Rare Jewel
- Vaal Infusers. Each one "Improves the quality of … exceeding maximum quality by up to 10% with a chance of Corrupting it":
  - Vaal Armourer's: Armour
  - Vaal Blacksmith's: Martial Weapon
  - Vaal Arcanist's: wand, staff or sceptre
  - Vaal Catalysing: ring or amulet
  - 0.5.0 split the single Infuser into these 4 — [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)
- Orb of Extraction: "Destroys an Equipment item, returning any non Socket-Bound Augments socketed in it"

**0.5 Runes of Aldur items.** VERIFIED from [poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency).
- **Verisium** (stack 1000), **Exceptional Verisium** (stack 50), **Liquid Verisium**: "Immediately start a Runic Remnant Encounter with a random Runic Inscription"
- **Fluxes:**
  - Blazing Flux: "Transforms all Cold and Lightning Resistance modifiers on an item to equivalent Fire Resistance modifiers"
  - Chilling Flux: same, to Cold
  - Crackling Flux: same, to Lightning
  - Void Flux: Fire, Cold and Lightning → Chaos
  - Perfect Flux: "Upgrades the Skills on an item to Level 20"
  - Thaumaturgic Flux (Level 5–20): "Upgrades a Kalguuran Skill Gem to level N"
- **Crests and ores:** Medved's, Vorana's, Uhtred's and Olroth's Crests, plus Starlit Ores. Their crafting use was not described on the page.
- **Alloys:** see section 5.

**Vaal Orb outcomes.** Per [maxroll corruption outcomes, updated May 2026](https://maxroll.gg/poe2/resources/corruption-outcomes). Odds are not published.

| Item type | Outcomes |
|---|---|
| Magic/Rare gear | (a) nothing; (b) 1–3 affixes randomized; (c) add a Corrupted enchantment; (d) special: Helmet/Gloves/Boots/Chest/Shield/Focus/Martial weapon get +1 Socket ignoring the limit, Wand/Staff get quality up to 23% |
| Unique | nothing; affixes divined to 0.78–1.22× the current roll; enchant; the same socket/quality special |
| Magic/Rare Jewel | nothing; 1–3 affixes randomized; enchant; add or remove an affix ignoring the limits (3P/2S possible) |
| Unique Jewel | no change (50%); enchant; 0.78–1.22× multiplier |
| Waystone | nothing; ±1 tier (1–16); convert all affixes to prefixes or suffixes; add affixes (up to 5P/5S) |
| Skill Gem | nothing; ±1 level; ±1 socket; −7% to +3% quality |

- 0.5.0 change: "The Corruption outcome that randomises the numeric values … now multiplies each modifier based on the current value" — [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)

**0.5.0 economy and rule changes.** VERIFIED from [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0).
- "Greater and Perfect currencies have been made somewhat rarer, with Transmutation and Augmentation being made significantly rarer"
- Greater Transmutation/Augmentation minimum mod level went from 55 to 44
- "Divine Orbs are now more common"
- "Omen of Corruption can no longer be obtained"
- Fracturing Orbs now require Atlas specialisation
- Orb of Chance can be used on Tablets
- Recombinator disabled and Omen of Recombination removed

### Inferences
- Simulator min-level rule: a Greater or Perfect orb filters the candidate pool for the *added* mod to mods with mod level ≥ N. If no candidate qualifies for the item level or base, behaviour is unknown; it most likely cannot be applied.
- Orb of Alchemy on a Magic item means "Magic→Rare with 4 mods". Whether it keeps the existing mods is not stated; the wording "with 4 random modifiers" suggests a full reroll. UNVERIFIED.
- Chaos Orb works on Rares only, per the tooltip "augments a Rare item". Annulment works on Magic or Rare.

### Gaps
- Odds for Vaal outcome buckets and the Divine Orb behaviour of Sanctify are unpublished. The Omen of Sanctification range of 80–120% from the earlier notes is UNVERIFIED.
- Shard combine counts were not shown on the page.
- **Forgemark is UNVERIFIED and likely nonexistent.** It is absent from the poe2db currency list of 145 stackables, and absent from the 0.5.5, 0.5.5b and 0.5.5c notes ([0.5.5](https://poe2db.tw/us/Version_0.5.5)). The only source was poecurrency.com.

## 2. Complete omen list with exact text

### Takeaway
poe2db lists 50 omens. Each one acts on the **next** matching use while "active in your inventory". The crafting-relevant omens are listed below. Every row is VERIFIED from [poe2db Omen](https://poe2db.tw/us/Omen), and each tooltip begins "While this item is active in your inventory your next …".

### Cited Findings

| Omen | Affects | Exact effect |
|---|---|---|
| Whittling | Chaos Orb | "will remove the lowest level modifier" |
| Sinistral Erasure | Chaos Orb | "will remove only prefix modifiers" |
| Dextral Erasure | Chaos Orb | "will remove only suffix modifiers" |
| Sinistral Alchemy | Orb of Alchemy | "will result in the maximum number of prefix modifiers" |
| Dextral Alchemy | Orb of Alchemy | "will result in the maximum number of suffix modifiers" |
| Sinistral Coronation | Regal | "will add only prefix modifiers" |
| Dextral Coronation | Regal | "will add only suffix modifiers" |
| Homogenising Coronation | Regal | "will add a Modifier of the same type as an existing Modifier on the Item" |
| Greater Exaltation | Exalted | "will add two random modifiers" |
| Sinistral Exaltation | Exalted | "will add only prefix modifiers" |
| Dextral Exaltation | Exalted | "will add only suffix modifiers" |
| Homogenising Exaltation | Exalted | "will add a Modifier of the same type as an existing Modifier on the Item" |
| Catalysing Exaltation | Exalted | "will consume all Catalyst Quality to increase the chance of the corresponding type of Modifier" |
| Greater Annulment | Annulment | "will remove two modifiers" |
| Sinistral Annulment | Annulment | "will remove only prefix modifiers" |
| Dextral Annulment | Annulment | "will remove only suffix modifiers" |
| Light | Annulment | "will remove only Desecrated modifiers" |
| Corruption | Vaal | "will always result in change" (no longer obtainable since 0.5.0) |
| Blessed | Divine | "will only reroll Implicit Modifiers" |
| Sanctification | Divine | "used on a Rare item will Sanctify it" |
| Chance | Orb of Chance | "will not destroy the Item" |
| the Ancients | Orb of Chance | "will upgrade the Item to a random Unique of the same Item Class" |
| Sinistral Crystallisation | Perfect/Corrupted Essence | "will remove only Prefix modifiers" |
| Dextral Crystallisation | Perfect/Corrupted Essence | "will remove only Suffix modifiers" |
| Abyssal Echoes | Well of Souls reveal | "the next time you reveal Desecrated modifiers you can reroll the options once" |
| the Sovereign | Desecration | "Weapon or Jewellery Desecration attempt will guarantee a random Ulaman modifier" |
| the Liege | Desecration | "… guarantee a random Amanamu modifier" (Weapon or Jewellery only) |
| the Blackblooded | Desecration | "… guarantee a random Kurgal modifier" (Weapon or Jewellery only) |
| Putrefaction | Desecration | "will replace all modifiers on the item creating an item with up to 6 Unrevealed modifiers and Corrupting the item" |
| Sinistral Necromancy | Desecration | "will add only prefix modifiers" |
| Dextral Necromancy | Desecration | "will add only suffix modifiers" |
| Chaotic Rarity / Quantity / Monsters / Effectiveness | Chaos on a Waystone | "will replace all Modifiers on a Waystone with Modifiers that do not grant Item Rarity / Pack Size / Monster Rarity / Monster Effectiveness" |

- 0.5.0 inverted the Chaotic Rarity, Quantity and Monsters omens and added Chaotic Effectiveness. "Up to 3 of the above Omens may be used simultaneously" — [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)
- Non-crafting omens on the same list:
  - Aldur's, Medved's, Vorana's, Uhtred's and Olroth's Saga (Logbooks)
  - Refreshment, Resurgence, Amelioration
  - Answered Prayers, Secret Compartments, the Hunt, Reinforcements
  - Gambling, Bartering
  - Omen of Recombination is listed with no tooltip, because it was removed
  - Source: [poe2db Omen](https://poe2db.tw/us/Omen)
- Availability, from [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0):
  - Omen of Corruption, Homogenising Coronation and Homogenising Exaltation "only appear on the Currency Exchange in Standard Leagues"
  - "Abyss Omens no longer drop in areas below level 65"
  - Endgame Ritual rewards are "either Uniques or Omens"
- The Abyssal Depths end chests "can rarely drop additional exclusive Omens" — [poe2db Omen](https://poe2db.tw/us/Omen)

### Inferences
- Sinistral = prefix and Dextral = suffix in every family.
- Simulator: a Greater Exaltation plus Sinistral/Dextral combination is plausible, adding 2 mods of one side, but the stacking rules are not stated on poe2db (UNVERIFIED). Erasure and Whittling stacking is also unstated.

### Gaps
- No official text covers how multiple same-currency omens combine, except the Chaotic Waystone omens (up to 3).
- Exact Sanctify math is not on poe2db.

## 3. Essences: types, tiers, guaranteed mod per item class

### Takeaway
There are 19 regular essence types × 4 tiers = 76 essences:

| Tier | Tooltip | Effect |
|---|---|---|
| Lesser, Normal, Greater | "Upgrades a Magic item to a Rare item, adding a guaranteed modifier" | Magic → Rare |
| Perfect | "Removes a random modifier and augments a Rare item with a new guaranteed modifier" | Works on a Rare |

There are also 6 special essences (Hysteria, Delirium, Horror, Insanity, Abyss, Breach), all using the Perfect-style text. poe2db's "Essence /95" count also includes the 13 Alloys.

### Cited Findings
All rows below are VERIFIED from [poe2db Essence](https://poe2db.tw/us/Essence) and [poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency). Lesser / Normal / Greater values are given as L / N / G, and P is the Perfect mod.

- **Body:**
  - L: Armour or Belt +30–39 life; Jewellery +20–29
  - N: Belt/Body/Helmet/Shield +85–99; Amulet/Boots/Gloves/Ring +70–84
  - G: Belt/Body/Helmet/Shield +100–119; Amulet/Boots/Gloves +85–99
  - P: Body Armour 8–10% increased maximum Life
- **Mind:**
  - L: Belt/Boots/Gloves/Helmet/Jewellery +25–34 mana
  - N: Belt/Boots/Gloves/Helmet +65–79; Jewellery +80–89
  - G: +80–89 / +90–104
  - P: Ring 4–6% increased maximum Mana
- **Enhancement:**
  - Armour % increased Armour/Evasion/ES: L 27–42, N 56–67, G 68–79
  - P: Amulet 20–30% increased Global Armour/Evasion/ES
- **Abrasion / Flames / Ice / Electricity** (flat added damage; 1H melee or Bow vs 2H melee or Crossbow):
  - Abrasion G: 1H 16–24 to 28–42 Phys; 2H 23–35 to 39–59
  - Flames G: 35–44 to 56–71 / 56–70 to 84–107
  - Ice G: 31–38 to 47–59 / 46–57 to 70–88
  - Electricity G: 1–6 to 85–107 / 1–8 to 128–162
  - Perfect versions: "Gain (15–20)% [1H/Bow] or (25–33)% [2H/Crossbow] of Damage as Extra Physical/Fire/Cold/Lightning Damage"
- **Ruin:**
  - Armour/Belt/Jewellery Chaos Resistance: L +4–7, N +8–11, G +16–19
  - P: Body Armour 10–15% of Physical Damage from Hits taken as Chaos
- **Battle:**
  - Accuracy: L Martial +61–84; N +124–167; G Martial/Gloves/Quiver +237–346
  - P: 1H/Bow +2 Level of all Attack Skills; 2H/Crossbow +3. 0.5.0 reduced these from +3/+5 ([Version_0.5.0](https://poe2db.tw/us/Version_0.5.0))
- **Sorcery:**
  - Spell Damage: Focus/Wand L 35–44, N 55–64, G 75–89; Staff L 69–88, N 109–128, G 149–188
  - P: Wand +3 Level of all Spell Skills; Staff +5
- **Haste:**
  - Attack Speed: Melee L 11–13, N 17–19, G 23–25; Bow/Crossbow L 8–10, N 11–13, G 14–16
  - P: Martial Weapon 20–25% chance to gain Onslaught on Killing Hits
- **Infinite:**
  - Equipment +Str/Dex/Int: L 9–12, N 17–20, G 25–27
  - P: Amulet 7–10% increased Str/Dex/Int
- **Seeking:**
  - Martial +% Crit Chance: L 1.51–2.1, N 2.11–2.7, G 3.11–3.8
  - Focus/Wand Spell Crit: L 34–39, N 40–46, G 47–53
  - Staff Spell Crit: L 50–59, N 60–69, G 70–79
  - P: Body Armour "Hits against you have (40–50)% reduced Critical Damage Bonus"
- **Insulation / Thawing / Grounding:**
  - Armour/Belt/Jewellery Fire / Cold / Lightning Resistance: L +11–15, N +21–25, G +31–35
  - P: Belt 26–30% of Fire Damage taken Recouped as Life (Insulation); Helmet, Cold (Thawing); Gloves, Lightning (Grounding)
- **Alacrity:**
  - Cast Speed: Focus/Wand L 13–16, N 17–20, G 25–28; Staff 20–25 / 26–31 / 38–43
  - P: Focus/Wand 18–20% Mana Cost Efficiency; Staff 28–32%
- **Opulence:**
  - Boots/Gloves/Helmet/Jewellery Rarity: L 6–10, N 11–14, G 15–18
  - P: Gloves 10–15% increased Quantity of Gold Dropped
- **Command:**
  - Sceptre "Allies in your Presence deal % increased Damage": L 35–44, N 55–64, G 75–89
  - P: Sceptre "Aura Skills have (15–20)% increased Magnitudes"
- **Corrupted and special essences** (all "Removes a random modifier and augments a Rare item…"):
  - **Hysteria**, by item class:

    | Slot | Mod |
    |---|---|
    | Helmet | +1 Level of all Minion Skills |
    | Body | 64–97 to 98–145 Physical Thorns |
    | Gloves | 25–29% Critical Damage Bonus |
    | Boots | 30% Movement Speed |
    | Ring | 50–59% Mana Regeneration |
    | Amulet | 19–21% of Damage taken Recouped as Life |
    | Belt | +254–304 Stun Threshold |
    | Shield | 20–24% Block chance |
    | Quiver | 43–50% Bow Skill damage |
    | Focus | 20–23% ES Recharge Rate (reduced from 41–45% in 0.5.0) |

  - **Delirium:** Body Armour "Allocates a random Notable Passive Skill"
  - **Horror:** Gloves or Boots "60% increased effect of Socketed Augment Items"
  - **Insanity:** Belt "On Corruption, Item gains two Enchantments"
  - **Abyss:** Equipment "Mark of the Abyssal Lord". Desecrating an item with this mark "always removes that modifier, replacing it with an Unrevealed Desecrated modifier of a higher tier" ([Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers))
  - **Breach:** Jewellery "+20% to Maximum Quality"
- **How to get corrupted essences:** using a Vaal Orb on an imprisoned essence monster can change the number of essences, reroll all of them to one type, or upgrade them. Normal essences go to Greater, and Greater essences go to the corrupted ones (Hysteria, Delirium, Horror, Insanity) — [maxroll](https://maxroll.gg/poe2/resources/corruption-outcomes)
- Atlas nodes:
  - "Inexplicable Alchemy": Exalted Orbs can add up to 1 extra essence to Essence Monsters
  - "Corrupted Lattices": select a bonus when corrupting
  - Essence of the Breach comes from essences near Breaches (20%)
  - Source: [poe2db Essence](https://poe2db.tw/us/Essence)

### Inferences
- Simulator:
  - L/N/G essence = Regal with a forced mod, with the class-specific mod given above.
  - P and special essences = remove a random mod, then add the forced mod. Removal can be steered by the Crystallisation omens.
  - An essence cannot be used if the item class is not listed for that essence.
- The flat-damage ranges for Lesser and Normal Abrasion, Flames, Ice and Electricity are also on the page. Encode them from the Essence page directly. Values not reproduced here: Lesser Flames 1H 4–6 to 7–10; Normal Flames 1H 20–24 to 32–37; and so on.

### Gaps
- Whether a regular essence's forced mod is itself counted as "crafted", and so subject to the 1-crafted-mod limit, is not stated. Perfect essences are compared to Alloys, which are "crafted", in the 0.5.0 notes; see section 5.

## 4. Abyssal bones, desecrated mod pools, Well of Souls

### Takeaway
There are 11 bone items. Gnawed bones are capped at item level ≤64, Ancient bones floor the mod level at ≥40, and Preserved bones have no restriction. The families are:
- Jawbone: weapon or quiver
- Rib: armour
- Collarbone: amulet, ring or belt
- Cranium: jewel
- Vertebrae: waystone

Desecration adds one Unrevealed mod, removing a random mod if the item is full. An item can hold only one desecrated mod and cannot be desecrated again. Lord-exclusive mods are all mod level 65.

### Cited Findings
- Bones (VERIFIED, [Stackable_Currency](https://poe2db.tw/us/Stackable_Currency)):

  | Bone | Restriction | Tooltip |
  |---|---|---|
  | Gnawed Jawbone | "Maximum Item Level: 64" | "Desecrates a Rare Weapon or Quiver" |
  | Preserved Jawbone | none | same |
  | Ancient Jawbone | "Minimum Modifier Level: 40" | same |
  | Gnawed / Preserved / Ancient Rib | same pattern | "Desecrates a Rare Armour" |
  | Gnawed / Preserved / Ancient Collarbone | same pattern | "Desecrates a Rare Amulet, Ring or Belt" |
  | Preserved Cranium | none | "Desecrates a Rare Jewel" |
  | Preserved Vertebrae | none | "Desecrates a Rare Waystone" |
  | Altered Collarbone | none | "Desecrates a Rare Amulet, Ring or Belt with a chance for otherworldly modifiers" |

- Rules (VERIFIED, [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)):
  - "Desecrating an item adds an Unrevealed Desecrated modifier. If modifiers are full then a random modifier is also removed. These modifiers can be revealed at the Well of Souls."
  - "Items with Desecrated Modifiers cannot be Desecrated again."
  - Unique "Unstable Desecration" items can be desecrated with a Preserved Cranium, with "an increasing chance for it to be destroyed each time"
- 0.5.0: "Desecrated modifiers no longer count as crafted modifiers, but items are limited to 1 Desecrated modifier"; and "Desecrated Modifiers granting Instant Leech can no longer roll" — [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)
- poe2db community notes (wiki-edited, so medium confidence) — [Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers):
  - "Reveal desecrated modifiers may include base modifiers. Unless you use Omen to guarantee named modifiers."
  - "Body Armour, Gloves, Boots and Helmet do not have Prefix desecrated modifiers."
  - "Sceptres do not have exclusive desecrated modifiers."
  - "Jewel exclusive modifiers only roll on regular jewels, not Time-Lost jewels."
- Mod pool size: 32 jewel desecrated mods (prefixed "Lightless", level 1); 198 equipment desecrated mods; 19 waystone mods — [Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
  - Equipment counts by name: Ulaman's 22 prefixes + "of Ulaman" 44 suffixes; Amanamu's 26 + 44; Kurgal's 23 + 39; plus 11 "Abyssal" and 3 "of the Abyss" generic mods.
  - All lord mods are **level 65**.
  - Representative lord mods:
    - Ulaman: "+1 to Level of all Skills", "Gain (21–25)% of Damage as Extra Physical Damage", "Attacks Chain 1 additional times", "+(13–17)% to Lightning and Chaos Resistances"
    - Amanamu: "+1% to all maximum Resistances", "+(35–50) to Spirit", "Gain (40–50)% of Damage as Extra Chaos Damage", "+(1–2) to Level of all Minion Skills"
    - Kurgal: "+(1–2) to maximum number of Elemental Infusions", "(110–154)% increased Physical Damage, 15% reduced Attack Speed", "+(3–5)% to Quality of all Skills", "+(13–17)% to Cold and Chaos Resistances"
  - The full per-row list is on the page.
- Well of Souls: "reveal the Desecrated modifier and choose to transform it by selecting one of three different options. During the campaign this allows you to more easily craft additional regular mods onto your items. During the endgame, new and powerful mods that were not previously possible to craft will be unlocked." This is official league text mirrored on [poe2db Abyss](https://poe2db.tw/us/Abyss). It is discovered in Act 2.
- Secondary claim: at least one of the 3 options is an exclusive desecrated mod if the item is ilvl ~65+. UNVERIFIED, from search summaries of [mobalytics abyss crafting](https://mobalytics.gg/poe-2/guides/abyss-crafting) and [sportskeeda](https://www.sportskeeda.com/mmo/path-exile-2-well-of-souls-desecrated-items-poe2).
- Atlas nodes:
  - "Armaments of Evil": Tier 5 rare equipment from Abyssal monsters has a Desecrated mod
  - "Rotting Bones": 25% increased chance to find Ancient Desecrated Currency
  - Preserved bones come from Abyssal Troves and Abyssal Depths chests
  - Source: [Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)

### Inferences
- Simulator:
  - Desecrate = add a hidden mod in an open slot, choosing the side with the Necromancy omens; if the item is full, remove a random mod first.
  - Reveal = choose 1 of 3 options drawn from the lord and generic desecrated pool filtered by the item class, item level and the bone's min level.
  - Lord omens force a lord mod, but on weapons and jewellery only.
  - The lord mods' level of 65 implies Gnawed bones (ilvl ≤64) can never roll lord mods.

### Gaps
- The per-item-class mapping of each lord mod is not in the text dump. The poe2db table lists the mods but not the class tags; consult the per-class tabs on poe2db's mod pages.
- The rules for choosing among the 3 options (weights, no duplicate tiers) are not officially documented.

## 5. Catalysts, Alloys, Liquid Emotions, Runes and Soul Cores

### Takeaway
- **Catalysts:** 13 jewellery catalysts plus 13 "Refined" jewel catalysts. Since 0.5.0 they come only from the Genesis Tree.
- **Alloys:** 13, from 0.5.0. Each one "Removes a random modifier and augments a Rare item with a new guaranteed modifier", like a Perfect Essence.
- **Liquid Emotions:** Since 0.5.0 these craft on Jewels. Each "Removes a random modifer and Augments a Rare Basic [or Time-Lost] Jewel with a new guaranteed Crafted modifier", and the mod depends on the jewel type (Ruby, Sapphire, Emerald, Diamond).
- **The 0.5.0 rule:** "All crafted modifiers are now guaranteed, but items can only have 1 crafted modifier at a time."

### Cited Findings
- Catalysts (VERIFIED, [poe2db Catalysts](https://poe2db.tw/us/Catalysts)):
  - Each "Adds quality that enhances X modifiers on a ring or amulet / Replaces other quality types". Values of X:
    - Flesh: Life
    - Neural: Mana
    - Carapace: Armour/Evasion/ES
    - Uul-Netol's: Physical
    - Xoph's: Fire
    - Tul's: Cold
    - Esh's: Lightning
    - Chayula's: Chaos
    - Reaver: Attack
    - Sibilant: Caster
    - Skittering: Speed
    - Adaptive: Attribute
    - Necrotic: Minion
  - "Refined" versions do the same "on a jewel".
  - 0.5.0 changes:
    - Catalysts no longer drop from monsters and come only from the Genesis Tree
    - 12 new jewel catalysts were added
    - alternate-quality items can be salvaged for a portion of the catalysts back
    - Source: [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)
- Alloys (VERIFIED, [Stackable_Currency](https://poe2db.tw/us/Stackable_Currency)). Each is "Removes a random modifier and augments a Rare item with a new guaranteed modifier":
  - **Runic:**
    - Ring: +37–49 maximum Runic Ward
    - Amulet: 6–10% increased maximum Runic Ward
    - Belt: 15–20% Runic Ward Regeneration Rate
  - **Adaptive:**
    - Staff: Gain 42–52% of Damage as Extra Fire while missing Runic Ward
    - Wand: Gain 21–26% of Damage as Extra Fire while missing Runic Ward
    - Sceptre: 30–50% Surpassing chance to gain a Puppet Master stack
    - Gloves: 10–15% Attack Speed while missing Runic Ward
  - **Protective:**
    - Belt: Recover 32–45 Runic Ward when a Charm is used
    - Weapons: +51–74 maximum Runic Ward
    - Shield: Recover 10–15 Runic Ward on Block
  - **Expansive:**
    - Gloves: Remnants collected from 35–50% further away
    - Body: 35–50% Presence AoE
    - Helmet: 18–29% Mana Cost Efficiency
    - Boots: Temporary Minion Skills +1–2 Limit
  - **Swift:**
    - Gloves: 9–12% Cast Speed
    - Ring: 7–9% Attack Speed
    - Belt: Flasks gain 0.75–1 charges/s
    - Shield/Focus: 30–49% Totem Placement speed
  - **Cyclonic:**
    - Body: 15–30% reduced Slowing Potency
    - Boots: 15–19% Skill Effect Duration
    - Gloves: 20–25% Damaging Ailment Duration
    - Helmet: 35–42% Archon Buff duration
  - **Prismatic:**
    - Gloves: Penetrate 9–15% Elemental Resistances
    - Martial: 20–30% Ailment Magnitude
    - Focus/Staff/Wand: 40–50% Exposure Effect
    - Sceptre: Minions 40–49% Damaging Ailment Magnitude
  - **Mystic:**
    - Helmet: Spell AoE 10–15%
    - Gloves: Attack AoE 10–15%
    - Boots: +10–15 Spirit
    - Quiver: 25–35% chance to Chain
    - Caster Weapon: +1 max Elemental Infusions
  - **Sovereign:**
    - Weapons: 20–30% effect of Socketed Augments
    - Armour: 24–30% increased Runic Ward
    - Jewellery/Belt: 20–30% increased Explicit Resistance Modifier magnitudes
  - **Celestial:**
    - Staff/Wand: +142–188 Mana and +1 Level of all Spell Skills
    - Martial: +327–427 Accuracy and 5–8% Attack Speed
  - **Transcendent:**
    - Staff: 39–47% Cast Speed and 11–16% of Elemental as Extra Cold
    - Focus/Wand: 26–31% Cast Speed and 7–11% of Elemental as Extra Cold
    - Martial: 15–20% Physical Damage and +7–10 all Attributes
  - **The Runebinder's:**
    - Staff: 25–50% Nature's Archon on Overgrow
    - Wand: +1 Limit for Elemental Skills
    - Sceptre: +4–5 Puppet Master stacks
    - Crossbow: +2 Ballista Totems
    - Bow: 40–50% Mark effect
  - **The Runefather's:**
    - Mace: 60–75% chance to retain 40% Glory
    - Quarterstaff: Tempest Bells +4–5 Hits
    - Spear: +8–10 Weapon Range
    - Talisman: Lightning contributes to Flammability/Ignite
  - 0.5.0 wording: "Added 13 new Alloy currency items, which can be unlocked through Remnant encounters after completing Farrow's quest in Act 2. These items add various new crafted modifiers to items by replacing an existing modifier, similar to Perfect Essences." — [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)
- Liquid Emotions (VERIFIED, [Stackable_Currency](https://poe2db.tw/us/Stackable_Currency)).
  - Basic-jewel emotions give: Ruby / Sapphire / Emerald mods.

    | Emotion | Ruby | Sapphire | Emerald |
    |---|---|---|---|
    | Diluted Ire | 10–20% Armour | 10–20% max ES | 10–20% Evasion |
    | Diluted Guilt | 5–15% Fire | 5–15% Cold | 5–15% Lightning |
    | Diluted Greed | 5–15% Global Phys | 7–13% Chaos | 5–15% Elemental |
    | Paranoia | 5–15% Attack Dmg | 2–4% Cast Speed (suffix) | 2–4% Attack Speed (suffix) |
    | Envy | 4–6% Mana→Life cost | 5–15% Spell Dmg | 3–5% CDR |
    | Disgust | 5–10% Life Regen | Recover 1–2% Mana on Kill | Recover 1–2% Life on Kill |
    | Despair | Gain 1 Rage on Melee Hit | 5–15% Spell Crit | 6–16% Attack Crit |
    | Concentrated Fear | 10–20% Warcry Speed | 10–20% Crit Spell Dmg Bonus | 10–20% Attack Crit Dmg Bonus |
    | Concentrated Suffering | +1–2 Max Rage | 4–6% AoE | 1–2% Movement Speed |
    | Concentrated Isolation | +1% Max Fire Res | +1% Max Cold Res | +1% Max Lightning Res |

    Concentrated Isolation also gives Diamond: +1% Max Chaos Res.

  - Potent emotions:
    - Melancholy: conditional Debilitate / Exposure / Blind
    - Ferocity: 40–60% increased Effect of Suffixes (as a prefix) or Prefixes (as a suffix)
    - Contempt: "+1 Suffix Modifier allowed" (as a prefix) or "+1 Prefix Modifier allowed" (as a suffix)
  - "Ancient" versions target **Time-Lost Jewels** with "Small/Notable Passive Skills in Radius also grant…" mods. Ancient Potent Melancholy gives "Upgrades Radius to Very Large".
  - 0.5.0: "Liquid Emotions can now be used to craft additional mods on Jewels. These work similarly to greater essences, each having a set of specific mods that will replace a random existing mod on the item." Potent emotions can also instill 16 new notables — [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)
- Crafted-mod rule (0.5.0 patch update): "All crafted modifiers are now guaranteed, but items can only have 1 crafted modifier at a time." — [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)
- Augments (Runes, Soul Cores, Talismans and others; 313 items) — [poe2db Augment](https://poe2db.tw/us/Augment):
  - "Augments are items which can be placed into Augment sockets, usually on Equipment items. Once socketed, they can be replaced by other Augments, but cannot be removed by normal means."
  - Example: Desert Rune (Level 15) gives Martial "Adds 7 to 11 Fire Damage", Wand/Staff "Gain 8% of Damage as Extra Fire", Armour "+14% Fire Resistance", plus "Bonded:" secondary effects.
  - Some augments are "Socket-bound", and Orb of Extraction does not return them.
  - 0.5.0 added: 13 Ancient Runes (weapon-specific, unlocked in Act 4), 13 Mythical early runes, 15 Meta crafting runes, 60+ runes made by destroying a unique, and 15+ Runic Ward runes — [Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)
- Runeforging (VERIFIED, [poe2db Runeforging](https://poe2db.tw/us/Runeforging)):
  - Base armours are converted to "Runeforged X" for a Verisium cost, from 20 for a Rusted Cuirass up to 220 for a Chieftain Cuirass.
  - Armours below level 55 gain Runic Ward with no downside; those above trade base defences for Runic Ward.
  - Unique runeforging upgrades the base of Uniques below level 55.
  - 0.5.5: outside Runes of Aldur, "The Verisium Anvil is now unlocked by completing The Runeseeker quest in Act 4", and Farrow can be placed in the hideout in all leagues — [Version_0.5.5](https://poe2db.tw/us/Version_0.5.5)

### Inferences
- Simulator: Alloys, Perfect and corrupted essences, and Liquid Emotions all share one operation: remove a random mod, then add a guaranteed (crafted) mod. Respect the limit of 1 crafted mod per item, and use the item-class lookup tables above.
- Whether the Crystallisation omens also steer removal for Alloys or Emotions is unknown. Their text says only "Perfect or Corrupted Essence".

### Gaps
- Catalyst maximum quality (believed to be 20%) is not stated on the page. Essence of the Breach "+20% to Maximum Quality" implies a normal cap.
- The full rune and soul-core tables (313 augments) were not transcribed.

## 6. 1.0 announcement and crafting changes

### Takeaway
1.0 releases **December 11, 2026 (PST)**. It is free-to-play and adds the Duelist and the final two Acts. No specific crafting changes were found in primary or reliable secondary sources, so all 1.0 crafting details are UNVERIFIED.

### Cited Findings
- GGG announced at gamescom ONL that 1.0 Full Release launches December 11 on PS5, Xbox Series X|S and PC. It is free-to-play and adds the remaining two Acts and the Duelist — [RPG Site](https://www.rpgsite.net/news/21188-path-exile-2-reaches-its-10-full-release-on-december-11); [GamesRadar](https://www.gamesradar.com/games/action-rpg/path-of-exile-2-is-getting-its-1-0-update-after-2-years-in-early-access-and-swords-are-coming/)
- The current patch is 0.5.5c, after the Forbidden Rites event league. 0.5.5 itself made no crafting-currency rule changes. It did add a Runeshape recipe giving 10 Chaos Orbs, and Trial of Chaos rewards became currency and Soul Cores only — [Version_0.5.5](https://poe2db.tw/us/Version_0.5.5)

### Inferences
- Expect the rules to change on Dec 11, 2026. Keep the simulator data-driven and versioned. These 0.5.5c tables are the baseline.

### Gaps
- No 1.0 patch notes or crafting preview were found. The earlier "new reforging material from treasury rooms" claim (joinkult/poetrades) remains UNVERIFIED.
- An Epic Games Store news page returned 403.
