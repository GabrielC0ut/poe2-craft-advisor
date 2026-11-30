# Desecration, fracture and item-text details for a PoE2 0.5.x crafting simulator and item parser

Confidence labels:
- **HIGH:** game data, in-game text or patch notes.
- **MED:** consistent across several community sources, or one strong source.
- **LOW:** a single community claim or an inference.

Access limits:
- poe2wiki.net, mobalytics.gg, vulkk.com, ezg.com and isayi9999.github.io were blocked from this session (DNS failure or HTTP 403). Claims from them come from search-engine snippets only.
- github.com HTML and the GitHub API were blocked. raw.githubusercontent.com worked.

## Q1. Well of Souls reveal: how the 3 options are generated, the ilvl 65+ guarantee, regular mods, duplicates, Abyssal Echoes

### Takeaway
- The reveal offers 3 options, all on the side (prefix or suffix) the unrevealed mod already occupies.
- Options can be ordinary item mods as well as desecrated-only (lord) mods. Regular mods show up as "Desecrated" mods once revealed.
- A wiki rule (reported only through search snippets) says at least one option is an exclusive desecrated mod when the item is high enough level (about ilvl 65+) and an exclusive mod exists for that class and side.
- Exact weighting, and whether duplicate mod families can appear, are not documented anywhere I could reach.
- Omen of Abyssal Echoes rerolls all 3 options once, effectively giving 6 options. It must be active before the reveal and cannot be used after the reveal.

### Cited Findings
- Official 0.3.0 text (HIGH): you "reveal the Desecrated modifier and choose to transform it by selecting one of three different options. During the campaign this allows you to more easily craft additional regular mods onto your items. During the endgame, new and powerful mods that were not previously possible to craft will be unlocked." — [poe2db Version_0.3.0](https://poe2db.tw/us/Version_0.3.0)
- Maxroll (HIGH): "These options can be normal item modifiers, but also special Desecrated modifiers." Its boots example desecrated a full 6-mod item. The bone removed a prefix (Life), and one of the three options was Movement Speed, which rolled 25%. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- poe2db community note (MED): "Reveal desecrated modifiers may include base modifiers. Unless you use Omen to guarantee named modifiers." — [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
- Real item text confirms that regular mods appear as desecrated after a reveal (HIGH). Exiled Exchange 2 test fixtures contain:
  - `{ Desecrated Suffix Modifier "of Siphoning" (Tier: 3) — Mana }` / `Gain 21(21-27) Mana per enemy killed`. This is a regular tiered mod.
  - "Flaring" Adds Physical Damage marked `(desecrated)`.
  - "Unmoving" +256 to Armour marked `(desecrated)`. This is a regular prefix sitting in a desecrated slot.
  - Source: [EE2 renderer/specs/Parser/items.ts](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/specs/Parser/items.ts)
- poe2wiki, via search snippet only (MED):
  - "When revealing a desecrated modifier, at least one of the options provided will be an *exclusive* desecrated modifier."
  - "It is possible to have more than one option to offer an exclusive desecrated modifier."
  - Desecrated mods "take up either a prefix or suffix modifier slot even while unrevealed, and can only roll options for that type of modifier once revealed."
  - An earlier snippet adds the condition "if the item is high enough level, typically ilvl 65+ for non-jewels, and an exclusive option exists for that item type."
  - Source: [poe2wiki Desecrated modifier](https://www.poe2wiki.net/wiki/Desecrated_modifier)
- Data (HIGH): every lord (Ulaman, Amanamu, Kurgal) equipment mod has `required_level` 65. The generic, non-lord desecrated mods are level 1. These are jewel "Lightless" and "of the Abyss" mods, Genesis-tree "breach_desecration" mods, Kulemak/Watcher unique-only mods and waystone mods. Source: RePoE `mods.min.json`, domain "desecrated", 415 mods analysed locally. The level-65 floor is also on [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers).
- Third-party claim (LOW-MED): lord mods "only roll on item level 65+ gear using Preserved-tier bones or higher. Gnawed bones and sub-65 campaign gear cannot roll them." — [mmoso](https://www.mmoso.com/news/path-of-exile-2-well-of-souls-and-desecrated-modifiers-explained)
  - Gnawed bones carry "Maximum Item Level: 64" ([poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency)), which is consistent with this.
- Abyssal Echoes:
  - In-game text (HIGH): "the next time you reveal Desecrated modifiers you can reroll the options once". Internal id `OmenOnAbyssRerollOptions`. — [poe2db Omen_of_Abyssal_Echoes](https://poe2db.tw/us/Omen_of_Abyssal_Echoes)
  - Maxroll (HIGH): "gives you one chance to reroll the three Desecrated modifiers you reveal ... effectively giving you 6 options instead of three ... Make sure it's toggled active before you reveal!" — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
  - 0.3.0b fix (HIGH): "Fixed a bug where the Omen of Abyssal Echoes was able to be used after already revealing Desecrated modifiers on an item." — [poe2db Version_0.3.0b](https://poe2db.tw/us/Version_0.3.0b)
- Mark of the Abyssal Lord reveal (LOW-MED):
  - poe2fun says a Mark-derived unrevealed mod is "of a higher tier". Their testing "suggests a minimum modifier level of 33: levels below 33 are filtered, while level 33 remains eligible."
  - Rerolled Echoes options "still receive the Mark's higher-tier treatment."
  - Source: [poe2fun Essence of the Abyss](https://poe2fun.com/guides/secret-in-essence-of-the-abyssal)
- Practical observation (MED): the Well does not show tiers. One creator's helmet reveal offered rarity, max life, or a hybrid ES% + life mod. — [guides-factory ES helmet](https://guides-factory.com/guides/poe2-es-helmet-crafting-guide)
- Lord omens (HIGH): "Weapon or Jewellery Desecration attempt will guarantee a random Ulaman / Amanamu / Kurgal modifier" (Sovereign, Liege and Blackblooded). They are restricted to weapons and jewellery. — [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)

### Inferences
- Simulator model, MED overall:
  - The option pool is the union of normal item mods and the desecrated (lord) mods for the item's class.
  - Filter the pool by the slot's side, item level, the bone's min/max level, and families already on the item (as for any added mod).
  - Draw 3 options. If the ilvl is 65 or higher and at least one lord mod is eligible for this class and side, force at least one lord option.
  - Use spawn weight to draw within each pool. This is an assumption: no source confirms weighting, but every lord mod in the data has weight 1, versus regular mods at 1000-ish. So unless lord mods are drawn from a separate pool, they would almost never appear. The "at least one exclusive" rule suggests a separate draw.
- Where the class and side has no lord mods (any armour prefix, all sceptre slots), the guarantee cannot apply, and all 3 options are presumably regular mods.
- Echoes regenerates all 3 options under the same rules, after which the player picks from the second set only. Whether the first set stays selectable is unclear. "Effectively 6 options" suggests no, because you choose to reroll before seeing the second set.
- The poe2fun observation suggests a Mark-derived reveal applies a minimum modifier level of about 33, much like Ancient bones apply 40.

### Gaps
- No official or datamined statement on weighting, i.e. whether options are drawn by normal spawn weights and how the lord/generic split works.
- No source says whether two options can share a mod family or duplicate the same mod at different tiers.
- The "at least one exclusive" rule and its exact ilvl threshold come from a wiki snippet. Behaviour when the lord pool for that side is empty is not documented.
- After an Echoes reroll, it is unclear whether the original 3 can still be chosen.

## Q2. Desecrated mod pools per item class (lord mods by class and side, armour prefixes, sceptres)

### Takeaway
RePoE data confirms the poe2db notes (HIGH):
- Body Armour, Helmets, Gloves, Boots and Shields/Bucklers have **no desecrated (lord) prefixes**. Their lord mods are suffix-only.
- **Sceptres have no lord mods at all.** The Sceptre base tags lack both `weapon` and `mace`.
- Generic all-weapon lord mods use the `weapon` tag, so they skip wands, staves and sceptres.
- Focus carries the `armour` tag, so it gets the shared armour/jewellery resistance and attribute suffixes as well as focus-specific mods.

Regular mods can still be revealed in a desecrated prefix slot on armour, e.g. the "Unmoving" +Armour fixture. So "no desecrated prefixes" means **no exclusive** prefixes.

### Cited Findings
- poe2db notes (MED; confirmed by data, so HIGH): "Body Armour, Gloves, Boots and Helmet do not have Prefix desecrated modifiers." "Sceptres do not have exclusive desecrated modifiers." "Jewel exclusive modifiers only roll on regular jewels, not Time-Lost jewels." — [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
- Mod counts on poe2db (HIGH): "Desecrated Mods /198", "Jewels Desecrated Mods /32", "Desecrated Waystone Mods /19" — [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
- RePoE domain "desecrated" (HIGH, local analysis of `/home/user/research_notes/PoE2 crafting deep dive/data/mods.min.json`):
  - 415 mods: 147 prefix, 175 suffix, 93 "unique".
  - Lord mods (id prefix `AbyssMod*`, level 65) by lord:

    | Lord | Prefixes | Suffixes |
    |---|---|---|
    | Ulaman | 22 | 44 |
    | Amanamu | 26 | 44 |
    | Kurgal | 23 | 40 |

  - Other groups:
    - Jewel "Lightless" (35 prefix + 6 suffix) and "of the Abyss" (strjewel/intjewel/dexjewel, plus `*_radius_jewel` variants)
    - `breach_desecration` Genesis-tree mods (17 prefix + 19 suffix)
    - `kulemak_abyss_prefix` / `kulemak_abyss_special_prefix` and `watcher_abyss_suffix`, which are custom desecrated mods for uniques such as Grip of Kulemak
    - Map mods (11 prefix + 6 suffix)
- Lord identity (HIGH): the lord is stored in `implicit_tags` (`ulaman_mod`, `amanamu_mod`, `kurgal_mod`). The trailing spawn-weight lord tag sometimes disagrees with it. For example, `AbyssMod1HMaceAmanamuPrefixDamageAgainstFullyArmourBrokenEnemies` has the spawn tag `ulaman_mod` but the implicit tag `amanamu_mod`.
  - These trailing lord tags come after `default:0`, so they never affect a normal first-match spawn evaluation.
  - Use `implicit_tags` (or the mod name) to decide which lord omen can force a mod.
  - Some IDs are misleading. `AbyssModStaffKurgalSuffixCastSpeedWhileFullMana` actually spawns on `wand`.
- Class tags from RePoE `base_items.json` (HIGH):
  - Sceptre: `['physical_implicit_skill','sceptre','onehand','default']`. There is no `weapon` tag, and no desecrated mod spawns on `sceptre`.
  - Focus: includes `armour`.
  - Wand and Staff lack `weapon`.
  - Talisman has `weapon` and `two_hand_weapon`.

#### Lord-mod counts per class (first-matching-spawn-tag evaluation; counts are Ulaman/Amanamu/Kurgal)

| Class | Prefix U/A/K | Suffix U/A/K |
|---|---|---|
| Amulet | 4/4/3 | 6/6/8 |
| Ring | 2/3/2 | 4/5/6 |
| Belt | 3/3/3 | 4/4/4 |
| Body Armour | 0/0/0 | 5/4/4 |
| Helmet | 0/0/0 | 5/6/6 |
| Gloves | 0/0/0 | 7/5/5 |
| Boots | 0/0/0 | 5/5/5 |
| Shield | 0/0/0 | 7/7/7 |
| Buckler | 0/0/0 | 6/4/4 |
| Focus | 2/2/2 | 4/4/4 |
| Quiver | 1/1/1 | 2/1/2 |
| Wand | 2/3/1 | 3/3/3 |
| Staff | 2/3/2 | 2/3/2 |
| Sceptre | 0/0/0 | 0/0/0 |
| One/Two Hand Mace | 3/2/3 | 2/4/3 |
| Talisman | 3/3/3 | 2/3/4 |
| Warstaff | 2/2/2 | 2/2/2 |
| Spear | 2/3/3 | 3/3/3 |
| Bow | 2/3/3 | 3/3/3 |
| Crossbow | 2/3/2 | 3/2/3 |
| Sword, Axe, Dagger, Claw, Flail | 1/1/1 | 1/1/1 |

Swords, axes, daggers, claws and flails only get the 3 generic `weapon` mods:
- Prefixes: Fire/Cold/Lightning penetration
- Suffixes: Spirit reservation efficiency, Attack cost efficiency, and mana cost converted to life

The 1H and 2H mace mods are separate mods with different ranges, gated by `one_hand_weapon:0` / `two_hand_weapon:0`.

Armour, focus and jewellery share six lord suffixes (tag list `armour/belt/ring/amulet`):
- Fire+Chaos res, Str+Int (Amanamu)
- Cold+Chaos res, Dex+Int (Kurgal)
- Lightning+Chaos res, Str+Dex (Ulaman)

Each rolls +(13–17)% or +(9–15).

#### Full lord-mod text per class (generated from RePoE; U=Ulaman, A=Amanamu, K=Kurgal)
```
## Amulet: P(U/A/K)=4/4/3 S(U/A/K)=6/6/8
## Belt: P 3/3/3 S 4/4/4
## Body Armour: P 0/0/0 S 5/4/4
  suffix: A:(35-25)% reduced effect of Curses on you ; A:(6-12)% increased Spirit Reservation Efficiency of Skills ; A:+(13-17)% to Fire and Chaos Resistances ; A:+(9-15) to Strength and Intelligence ; K:(10-20)% of Damage is taken from Mana before Life ; K:(10-20)% of Damage taken Recouped as Mana ; K:+(13-17)% to Cold and Chaos Resistances ; K:+(9-15) to Dexterity and Intelligence ; U:(12-18)% increased Reservation Efficiency of Companion Skills ; U:+(13-17)% to Lightning and Chaos Resistances ; U:+(9-15) to Strength and Dexterity ; U:Hits have (25-17)% reduced Critical Hit Chance against you ; U:Prevent +(3-5)% of Damage from Deflected Hits
## Boots: P 0/0/0 S 5/5/5
  suffix: A:(20-12)% reduced Slowing Potency of Debuffs on You ; A:(20-30)% reduced Ignite Duration on you ; A:+(0.1-0.2) metres to Dodge Roll distance ; A:Fire+Chaos res ; A:Str+Int ; K:(30-20)% reduced Duration of Bleeding on You ; K:(40-50)% increased Mana Regeneration Rate while stationary ; K:(8-12)% increased Mana Cost Efficiency if you have Dodge Rolled Recently ; K:Cold+Chaos res ; K:Dex+Int ; U:(30-20)% reduced Poison Duration on you ; U:(40-50)% increased Life Regeneration Rate while moving ; U:Lightning+Chaos res ; U:Str+Dex ; U:Corrupted Blood cannot be inflicted on you
## Focus: P 2/2/2 S 4/4/4
  prefix: A:(8-16)% increased Curse Magnitudes ; A:Offering Skills have (12-20)% increased Buff effect ; K:Invocated Spells deal (61-79)% increased Damage ; K:Spell Skills have (10-20)% increased Area of Effect ; U:(61-79)% increased Spell Damage while wielding a Melee Weapon ; U:Spell Skills have +1 to maximum number of Summoned Totems
  suffix: A:(20-10)% faster Curse Activation ; A:+(1-2) to Level of all Minion Skills ; A/K/U hybrid res + attribute pairs ; K:(15-25)% chance when collecting an Elemental Infusion to gain an additional Elemental Infusion of the same type ; K:(6-10)% increased Mana Cost Efficiency ; U:(10-16)% chance for Spell Skills to fire 2 additional Projectiles ; U:(10-20)% of Spell Mana Cost Converted to Life Cost
## Wand: P 2/3/1 S 3/3/3
  prefix: A:(74-89)% increased Elemental Damage ; A:(74-89)% increased Spell Damage with Spells that cost Life ; A:Minions deal (55-64)% increased Damage / (55-64)% increased Spell Damage ; K:Invocated Spells deal (75-89)% increased Damage ; U:(27-38)% increased Magnitude of Bleeding you inflict ; U:Gain (21-25)% of Damage as Extra Physical Damage
  suffix: A:(15-25)% of Spell Mana Cost Converted to Life Cost / (5-10)% increased Cost Efficiency ; A:Enemies Hindered by you take (4-7)% increased Elemental Damage ; A:Spell Skills have (8-16)% increased Area of Effect ; K:(26-36)% increased Cast Speed while on Full Mana ; K:(3-5)% increased Cast Speed for each different Non-Instant Spell you've Cast Recently ; K:Enemies Hindered by you take (4-7)% increased Chaos Damage ; U:Break (31-39)% increased Armour ; U:Break Armour on Critical Hit with Spells equal to (11-18)% of Physical Damage dealt ; U:Enemies Hindered by you take (4-7)% increased Physical Damage
## Sceptre: none
```
The full per-class list for every class was generated by a script that applies first-match spawn weights to `mods.min.json` and `base_items.json`. Regenerate it from the data rather than hand-copying.

- 0.5.3 change (HIGH): "Many of the Desecrated Modifiers have been combined into a single Modifier, increased numerically, or disabled ... new Modifiers will only generate on new versions of the item." Simulators should use post-0.5.3 data. Legacy mods can exist on old items. — [poe2db Version_0.5.3](https://poe2db.tw/us/Version_0.5.3)
- 0.5.0 (HIGH): "Desecrated Modifiers granting Instant Leech can no longer roll." — [poe2db Version_0.5.0](https://poe2db.tw/us/Version_0.5.0)

### Inferences
- Lord omens are worded "Weapon or Jewellery Desecration attempt". On armour they presumably do nothing, or cannot be used. Armour lord mods are suffix-only anyway.
- Revealing on a sceptre can only offer regular mods. The same holds for an armour prefix slot, a sword, an axe, and similar.

### Gaps
- Whether a lord omen on a wand or staff (both "weapons" by omen wording) includes all class mods: presumably yes.
- Whether the RePoE file reflects exactly 0.5.5 data. Counts match poe2db, which lists 198 equipment mods versus 202 `AbyssMod*` in RePoE; the difference is probably 1H/2H duplicates or legacy mods.

## Q3. Fracturing Orb with an unrevealed desecrated mod ("1 in 3" trick); Essence of the Abyss Mark interactions

### Takeaway
- Community consensus (MED): an **Unrevealed** desecrated mod counts toward the Fracturing Orb's 4-mod minimum, but **cannot be selected** by the fracture. So 3 regular mods plus 1 unrevealed gives a 1-in-3 chance at the target.
- A visible **Mark of the Abyssal Lord** CAN be fractured, which bricks the Mark route.
- Fractured mods are never removed by a bone on a full item.
- No official GGG statement was found.

### Cited Findings
- Fracturing Orb text (HIGH): "Fracture a random modifier on a rare item with at least 4 modifiers, locking it in place ... Cannot be used on Fractured items." — [poe2db Fracturing_Orb](https://poe2db.tw/us/Fracturing_Orb)
- timesaver (0.5.4) (MED): "desecrated modifier can't be fractured but still counts toward the 4-mod minimum." — [timesaver Fracturing Orb guide](https://timesaver.gg/blog/poe2-fracturing-orb-guide)
- poe2fun (MED):
  - "The Mark itself can be fractured. A fractured Mark cannot be converted and can brick the intended craft."
  - "The Unrevealed Desecrated modifier is the safe placeholder: it counts toward the four-mod requirement, but it cannot be selected by the Fracturing Orb. With three normal modifiers plus one Unrevealed Desecrated modifier, the target fracture is one chance in three instead of one chance in four."
  - Also: "Count explicit modifiers only. An amulet's implicit base modifier does not help meet the Fracturing Orb requirement."
  - Source: [poe2fun Essence of the Abyss](https://poe2fun.com/guides/secret-in-essence-of-the-abyssal)
- Search summaries of other guides repeat the same rule: "an unrevealed Desecrated Modifier will count towards the required 4 modifiers needed for Fracturing, but not actually be able to be fractured itself". Attributed to [vulkk desecration guide](https://vulkk.com/2025/09/05/path-of-exile-2-desecration-crafting-guide/) and [mmoexp](https://www.mmoexp.com/News/path-of-exile-2-crafting-guide-how-to-use-fracturing-orbs-and-abyss-crafting-to-make-powerful-gear.html); the pages themselves were not fetched.
- Essence of the Abyss (HIGH): "Removes a random modifier and augments a Rare item with a new guaranteed modifier — Equipment: Mark of the Abyssal Lord". poe2db lists Prefix and Suffix Mark variants per class. — [poe2db Essence_of_the_Abyss](https://poe2db.tw/us/Essence_of_the_Abyss)
- Mark rule (HIGH): "Desecrating an item with the Mark of the Abyssal Lord modifier always removes that modifier, replacing it with an Unrevealed Desecrated modifier of a higher tier." — [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
- poe2fun (MED):
  - The Mark "can appear as either a prefix or a suffix".
  - A Crystallisation omen "controls the removed side only".
  - The Mark lands where there is room.
- ExileDesk (LOW-MED): Necromancy omens "aren't used when a Mark of the Abyssal Lord is on the item". The bone replaces the Mark, and Necromancy omens are not consumed. — [ExileDesk bone sides](https://exiledesk.com/en/blog/desecration-bone-sides/)
- A revealed desecrated mod can apparently be fractured (LOW, inference from parser code). EE2's mod-header parser explicitly handles a header that starts with "Fractured" followed by "Desecrated", keeping the type as Fractured. — [EE2 advanced-mod-desc.ts](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/src/parser/advanced-mod-desc.ts)

### Inferences
- Simulator:
  - Fracture candidates are explicit mods that are not unrevealed, not already fractured, and not implicit or rune.
  - The ≥4 count includes unrevealed mods (and presumably a visible Mark).
  - Bones never remove fractured mods.
  - The Mark is a normal fracturable mod.
- Behaviour that follows:
  - Fracture first, then reveal. Fracturing after a reveal could hit the revealed desecrated mod.
  - A fractured Mark can never be converted.

### Gaps
- No GGG or patch-note confirmation that unrevealed mods are excluded from fracture selection. This is community testing only.
- Not verified whether a *revealed* desecrated mod can be fractured, or how that header reads.

## Q4. Omen of Putrefaction exact behaviour

### Takeaway
- The in-game text says the next Desecration "will replace all modifiers on the item creating an item with **up to 6** Unrevealed modifiers and Corrupting the item".
- The wiki, via search snippet, says it always rolls the maximum possible: 6, or 5 if the item is fractured, since the fractured mod is kept.
- Bones require Rare items, so the input is a rare of the bone's class.
- The output is corrupted. Its unrevealed mods are still revealed at the Well one by one, and Echoes can be used during those reveals.
- Omen of Light + Annulment cannot be used afterwards, because Annulment cannot be applied to a corrupted item.
- It cannot be used on an item that already has a desecrated mod.

### Cited Findings
- In-game text (HIGH): "While this item is active in your inventory your next Desecration attempt will replace all modifiers on the item creating an item with up to 6 Unrevealed modifiers and Corrupting the item". Internal id `OmenOnAbyssVeilAllAndCorrupt`. Price about 2 Exalted (397 traded in 24h). — [poe2db Omen_of_Putrefaction](https://poe2db.tw/us/Omen_of_Putrefaction)
- poe2wiki snippet (MED): it "will always attempt to roll the maximum number of desecrated modifiers that is possible on the item's base type, typically 6 (or 5 if the item is fractured)". — [poe2wiki Omen of Putrefaction](https://www.poe2wiki.net/wiki/Omen_of_Putrefaction)
- Maxroll (HIGH): "Items are (normally) limited to one Desecrated Modifier ... The exception to this rule is the Omen of Putrefaction." It "allows you to completely reroll an item with 6 Desecrated modifiers to reveal — one-by-one." — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Already-desecrated items (MED):
  - The guides-factory creator notes that on a helmet "he had already desecrated: Putrefaction is off the table unless you first remove that modifier (Omen of Light + Orb of Annulment)". — [guides-factory ES helmet](https://guides-factory.com/guides/poe2-es-helmet-crafting-guide)
  - This is consistent with the HIGH rule "Items with Desecrated Modifiers cannot be Desecrated again" ([poe2db](https://poe2db.tw/us/Desecrated_Modifiers)).
  - mmoso claims the opposite ("can't be Desecrated again unless you use an Omen of Putrefaction"). That contradicts the other two and is LOW.
- After corruption (MED): guides-factory advises "Reveal them one by one at the Well. Use Omen of Abyssal Echoes while the prefix line-up can still work." It also says to add quality and rune sockets before using Putrefaction, because the item is corrupted afterwards. — [guides-factory ES helmet](https://guides-factory.com/guides/poe2-es-helmet-crafting-guide)
- 0.5.4 (HIGH): certain Augments "can no longer be socketed into Augment Sockets on Corrupted or Sanctified items". — [poe2db Version_0.5.4](https://poe2db.tw/us/Version_0.5.4)
- Acquisition sources conflict (LOW): poe2wiki says drops from Lichborn rares; game8 says it can be bought at the Currency Exchange. — [game8 Putrefaction](https://game8.co/games/Path-of-Exile-2/archives/550319)

### Inferences
- Simulator:
  - Requires a Rare that matches the bone class and has no existing desecrated mod (revealed or not).
  - Removes all non-fractured explicit mods and adds N unrevealed mods, where N = 6 − (fractured count). Prefix/suffix limits are presumably filled 3/3, or around the fractured mod.
  - Sets corrupted. Implicits, enchants, runes and quality are presumably kept.
  - Each reveal is a separate Well interaction. Echoes applies to one reveal.
  - Light + Annulment and Necromancy omens cannot follow, because corrupted items can't be annulled or desecrated.
- Whether Necromancy or lord omens combine with Putrefaction (Putrefaction takes the single "next Desecration") is untested. Lord omens with Putrefaction are a plausible high-end combination, but no source covers them.

### Gaps
- Exact prefix/suffix split of the 6 mods, and whether "up to 6" can produce fewer on some bases (e.g. jewels are limited to 4 mods), are not confirmed.
- Whether Echoes is consumed on the first of the six reveals is not stated. It probably is ("the next time you reveal").
- Whether Putrefaction works on Magic items: bones say "Rare", so presumably no.

## Q5. Ctrl+C / Ctrl+Alt+C item text: unrevealed, fractured, crafted/essence, desecrated, Sanctified, runes/augments, corrupted enchantments

### Takeaway
Exiled Exchange 2 (current master) gives the de-facto spec (HIGH for the format EE2 parses).

Advanced copy (Ctrl+Alt+C) uses a `{ ... }` header per mod:
- `{ Fractured Prefix Modifier "Name" (Tier: N) — tags }`
- `{ Desecrated Suffix Modifier "of Amanamu" (Tier: 1) — ... }`
- `{ Crafted Prefix Modifier "Gentian" (Tier: 6) — Mana }`

Simple Ctrl+C instead appends a line suffix: ` (fractured)`, ` (desecrated)`, ` (crafted)`, ` (rune)`, ` (added rune)`, ` (enchant)`, ` (implicit)`.

Other lines:
- Unrevealed mods appear as a bare line `Desecrated Prefix` or `Desecrated Suffix`, which EE2 calls a "Veiled" type.
- Item-level flags are single-line sections: `Corrupted`, `Twice Corrupted`, `Sanctified`, `Fractured Item`, `Mirrored`, `Unidentified`, `Unmodifiable`.
- Sockets read `Sockets: S S`.
- Corrupted implicits and enchants use the header `Corruption Enhancement`. Plain enchants use `Enhancement`.

### Cited Findings
- EE2 English client strings (HIGH) — [EE2 client_strings.js](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/public/data/en/client_strings.js):
  - `VEILED_PREFIX: 'Desecrated Prefix'`, `VEILED_SUFFIX: 'Desecrated Suffix'`
  - `PREFIX_MODIFIER: 'Prefix Modifier'`, `SUFFIX_MODIFIER: 'Suffix Modifier'`, `IMPLICIT_MODIFIER: 'Implicit Modifier'`
  - `ENCHANT_MODIFIER: 'Enhancement'`, `CORRUPTED_MODIFIER: 'Corruption Enhancement'`, `CORRUPTED_IMPLICIT: 'Corruption Enhancement'`
  - `CRAFTED_MODIFIER: 'Crafted'`, `FRACTURED_MODIFIER: 'Fractured'`, `DESECRATED_MODIFIER: 'Desecrated'`
  - `FRACTURED_ITEM: 'Fractured Item'`, `SANCTIFIED: 'Sanctified'`, `CORRUPTED: 'Corrupted'`, `DOUBLE_CORRUPTED: 'Twice Corrupted'`, `MIRRORED: 'Mirrored'`, `UNMODIFIABLE: 'Unmodifiable'`
  - `SOCKETS: 'Sockets: '`
  - `UNIDENTIFIED: /^Unidentified(?:\s*\(Tier\s*(?<tier>\d+)\))?$/`
  - `VAAL_UNIQUE_MODIFIER: 'Vaal Unique Modifier'`, `UNIQUE_MODIFIER: 'Unique Modifier'`
  - ` — Unscalable Value`
- EE2 line-suffix constants (HIGH): `" (rune)"`, `" (added rune)"`, `" (enchant)"`, `" (implicit)"`, `" (desecrated)"`, `" (crafted)"`, `" (fractured)"`, `" (scourge)"`. In `parseModType`, the first line equal to `VEILED_PREFIX` or `VEILED_SUFFIX` marks the mod as Veiled, and the parser records `item.isVeiled = true`. Veiled mods carry no stats. — [EE2 advanced-mod-desc.ts](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/src/parser/advanced-mod-desc.ts); [EE2 Parser.ts](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/src/parser/Parser.ts)
- `ModifierType` enum (HIGH): `explicit, implicit, crafted, enchant, scourge, necropolis, veiled, fractured, rune (Augment), added-rune (AddedAugment), sanctum, desecrated, skill`. `EXPLICIT_MOD_TYPES` = Explicit, Fractured, Veiled, Desecrated, Crafted, Sanctum. — [EE2 modifiers.ts](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/src/parser/modifiers.ts)
- Sanctified (HIGH): `parseSanctified` treats a section consisting of exactly one line `Sanctified` as the flag. Corruption is a section whose first line is `Corrupted` or `Twice Corrupted`. — [EE2 Parser.ts](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/src/parser/Parser.ts)
- Real advanced-copy fixture, a corrupted, fractured Gemini Crossbow (HIGH). Excerpt from [EE2 items.ts](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/specs/Parser/items.ts):
  ```
  Sockets: S S
  --------
  Item Level: 80
  --------
  45% increased Elemental Damage with Attacks (enchant)
  --------
  18% increased Physical Damage (rune)
  Gain 30 Mana per enemy killed (rune)
  --------
  { Implicit Modifier — Attack }
  Loads an additional bolt
  --------
  Grants Skill: Level 18 Cackling Companions
  --------
  { Fractured Prefix Modifier "Electrocuting" (Tier: 2) — Damage, Elemental, Lightning, Attack }
  Adds 10(1-16) to 273(239-300) Lightning Damage
  ...
  { Desecrated Suffix Modifier "of Siphoning" (Tier: 3) — Mana }
  Gain 21(21-27) Mana per enemy killed
  ...
  --------
  Corrupted
  --------
  Fractured Item
  ```
- Amulet fixture (HIGH):
  ```
  Allocates Cooked (enchant)
  --------
  { Implicit Modifier }
  ...
  { Fractured Suffix Modifier "of the Ice" (Tier: 2) — Elemental, Cold, Resistance }
  +37(36-40)% to Cold Resistance
  { Desecrated Suffix Modifier "of Amanamu" (Tier: 1) — Elemental, Fire, Chaos, Resistance }
  +17(13-17)% to Fire and Chaos Resistances
  { Crafted Prefix Modifier "Gentian" (Tier: 6) — Mana }
  --------
  Fractured Item
  ```
  The crafted (essence) mod reads `Crafted Prefix Modifier`.
- An older or mixed-format fixture, a Siege Crossbow (MED), has a header without a type word but a line suffix:
  ```
  { Prefix Modifier "Flaring" (Tier: 1) — ... }
  Adds 54(37-55) to 94(63-94) Physical Damage (desecrated)
  { Suffix Modifier "of Infamy" — Attack, Speed }
  25(23-25)% increased Attack Speed (fractured)
  ```
  The parser supports both forms. — [EE2 items.ts](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/specs/Parser/items.ts)
- Rune lines (HIGH): a socketed rune or soul core's stat is a separate section where every line ends with ` (rune)`, e.g. `36% increased Physical Damage (rune)`, `Bow Attacks fire an additional Arrow (rune)`. ` (added rune)` is a distinct type (AddedAugment). — [EE2 items.ts](https://raw.githubusercontent.com/Kvan7/Exiled-Exchange-2/master/renderer/specs/Parser/items.ts)
- Quality and augmented properties (HIGH): `Quality: +29% (augmented)`, `Physical Damage: 414-1,043 (augmented)`. — same fixture.
- Unrevealed mods in the UI (MED): "While unrevealed, desecrated modifiers appear as a line of green abyssal symbols." This is a search summary of the poe2wiki and playerauctions guides. timesaver also says the mod is "shown as green abyssal symbols, not a readable stat yet". — [timesaver desecrated currency](https://timesaver.gg/blog/poe2-desecrated-currency-guide)

### Inferences
- An unrevealed mod in copied text is most likely a mod block whose stat line is literally `Desecrated Prefix` or `Desecrated Suffix`, with no numbers. In advanced mode it probably sits under a `{ Desecrated Prefix Modifier }`-style header. Parsers should count it toward the affix total and the Fracturing Orb's ≥4.
- Fractured items also carry a trailing `Fractured Item` section, so a parser can flag them even without the header.
- Corrupted enchantments come in two forms. Corrupted implicits use a `{ Corruption Enhancement }` header (EE2 maps them to Enchant with generation "corrupted"). Enchant lines like `Allocates X (enchant)` use the line suffix.

### Gaps
- I found **no real copied-text sample** for an unrevealed desecrated mod, a Sanctified item, `(added rune)`, or a `Corruption Enhancement` block. EE2's GitHub issues and commit history were unreachable because github.com was blocked.
- The exact advanced-header text above an unrevealed line, and the header for a fractured revealed desecrated mod, are unverified.
- Next steps: capture these in-game, or read EE2 issues and `renderer/specs` history from a session that can reach github.com.

## Q6. Desecrating a full item: random mod from either side, or respecting the Necromancy side?

### Takeaway
- Without an omen (HIGH/MED): one random **non-fractured** explicit mod is removed from all mods (either side), and the unrevealed mod takes the side that opened. The selection is "pick what to remove, and that sets the side". With both sides open, the side is 50/50 (community/Craft of Exile convention).
- With a Necromancy omen on a full item, the removal is presumably restricted to the omen's side. This is reported by one guide (mobalytics, via snippet), but no source tests or confirms it. LOW-MED.

### Cited Findings
- poe2db rule (HIGH): "Desecrating an item adds an Unrevealed Desecrated modifier. If modifiers are full then a random modifier is also removed." — [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
- Maxroll (HIGH): "A Rare item with the maximum-allowed six modifiers instead has one modifier randomly removed and replaced with the Desecrated modifier." In the boots example, "With three Prefixes and three Suffixes there is a 50/50 chance ... If Desecration successfully removes and replaces a Prefix, one of the three options revealed needs to be Movement Speed." So the side follows the removed mod. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- ExileDesk (MED; mirrors Craft of Exile's code):
  - "With both sides open, a bone lands on either side 50/50. With both full, one non-Fractured mod is removed at random and the bone goes on that side."
  - "It isn't 'pick a side, then remove.' It's 'pick what to remove, and that sets the side.'"
  - A fractured mod "is never removed by a bone, even when both sides are full".
  - "Craft of Exile (CoE) builds its desecration with a random 0 or 1 for the side."
  - Source: [ExileDesk bone sides](https://exiledesk.com/en/blog/desecration-bone-sides/)
- Necromancy text (HIGH): "your next Desecration attempt will add only prefix modifiers" (Sinistral) and "... only suffix modifiers" (Dextral). "The Omen is taken from your inventory once it alters a Desecration attempt" (search snippet). — [game8 omens list](https://game8.co/games/Path-of-Exile-2/archives/547417)
- Mobalytics, search snippet only (LOW-MED): removal "follows the side of the desecration, so if it removes a Prefix, it will add a Prefix". — [mobalytics abyss crafting](https://mobalytics.gg/poe-2/guides/abyss-crafting)
- Usage with an open side (MED): creators use bone + Sinistral Necromancy to "store a desecrated prefix". — [guides-factory ES helmet](https://guides-factory.com/guides/poe2-es-helmet-crafting-guide)

### Inferences
- Simulator:
  - No omen: if the item is full, remove a uniform random non-fractured explicit mod, then place the unrevealed mod on that side. Otherwise choose uniformly among sides with room (50/50 if both are open).
  - With Necromancy: if the forced side has room, add there. If the forced side is full, the most plausible behaviour is to remove a random non-fractured mod from that side. This is unverified; flag it as an assumption.
  - If the forced side is full and entirely fractured, or full while the other side is open, behaviour is unknown.
- A Mark of the Abyssal Lord overrides all of this: the bone replaces the Mark, and Necromancy is not consumed (ExileDesk, LOW-MED).

### Gaps
- No primary source for Necromancy on a full item, i.e. whether it restricts removal to that side, or whether the omen fails or isn't consumed when that side has no removable mods.
- Whether the full-item removal is uniform or weighted is unconfirmed. Assumed uniform.
