# PoE2 crafting rules reference (engine spec)

Baseline: patch **0.5.5h** (Forbidden Rites), reviewed Nov 30, 2026. PoE2 **1.0 launches Dec 11, 2026**. The [0.5.5h notes](https://www.pathofexile.com/forum/view-thread/4016665) include a fix for lost Expedition Runeforging unlocks on migration.

Status tags: **[V]** verified from tooltip or patch notes · **[C]** community consensus or creator testing · **[A]** app assumption (no source) · **[?]** unknown.

Sources and detail: `docs/reports/PoE2 crafting deep dive.md`, `docs/reports/PoE2 crafting recipes by item.md`, `docs/research/`.

---

## 1. Item structure

| Rule | Status |
| --- | --- |
| Rare: max 3 prefixes + 3 suffixes. Magic: 1 + 1. Regular jewels: 2 + 2, no tiers. | [V] |
| Base limits override the ordinary rare cap. An Absent Amulet has two prefix and two suffix slots at rare rarity. Check the base’s allowed rarities before offering Regal or Alchemy. For example, an Ultimate Life Flask and a Thawing Charm can be normal, magic or unique. | [V] [Absent Amulet](https://poe2db.tw/us/Absent_Amulet), [flask](https://poe2db.tw/us/Ultimate_Life_Flask), [charm](https://poe2db.tw/us/Thawing_Charm) |
| Tablets start with a two-modifier limit. Partial Translation (Precursor Fortress pinnacle boss) and Reverse Transcription (Burning Monolith) each grant rare upgrading and one extra modifier. Either permits three mods, both permit four. Check these Atlas passives before quoting a four-mod Alchemy or Exalt route. | [V] [tablet passives](https://poe2db.tw/us/Tablets) |
| Each mod belongs to one or more **groups** (families). An item can hold only one mod per group. This is what makes mods block each other. | [V] game data |
| A mod can roll on a base when the first matching tag in its spawn list has weight 1 (RePoE `spawn_weights`, first-match). | [V] game data |
| Item level must be ≥ the tier's `required_level`. | [V] |
| Tier count depends on the base: higher tiers drop base tags (e.g. life T13, level 80, body armour only). | [V] game data |
| In-game "Tier 1" = best tier available on that base. RePoE IDs count upward, so display tier = top eligible index on base − index + 1. | [V] |
| Hybrid mods (two stats) occupy one slot. | [V] |
| At most **1 crafted mod** per item (essence, Perfect/corrupted essence, Alloy, Liquid Emotion). Greater Essence mods count as crafted. Greater/Perfect Exalt results do NOT (they are random). | [V] 0.5.0 notes, maxroll |
| **Astrid's Creativity** rune: "Can have 1 additional Crafted Modifier", limited to 1, so max 2 crafted mods. | [V] |
| At most **1 desecrated mod** per item (except Omen of Putrefaction). Desecrated mods are not crafted mods. Items with a desecrated mod cannot be desecrated again. | [V] |
| Does a fractured crafted mod still count toward the crafted limit? | [?] |
| Does a 2nd crafted mod survive if Astrid's Creativity is replaced by another rune? | [C] one [player reports both mods persist](https://www.reddit.com/r/PoECrafting/comments/1uc0zu1/ssf_how_to_best_approach_this_what_would_you_do/). A 0.5.5 reproduction is still needed |
| Mod weights: game files only say can/can't roll (RePoE weights are all 0 or 1). Numeric weights are community estimates (Krakenbul recombinator tests via poe2db; trade-listing parsing for jewels, charms, tablets, waystones). | [V] that they are estimates |

## 2. Basic currencies

| Currency | Effect | Status |
| --- | --- | --- |
| Transmutation | Normal → Magic with 1 mod | [V] |
| Augmentation | Adds 1 mod to Magic | [V] |
| Regal | Magic → Rare, adds 1 mod | [V] |
| Exalted | Adds 1 mod to Rare (needs open slot) | [V] |
| Chaos | Removes 1 random mod and adds 1 random mod (Rare) | [V] |
| Alchemy | Normal or Magic → Rare with 4 random mods; existing mods are **not** kept | [V] |
| Annulment | Removes 1 random mod (Magic or Rare) | [V] |
| Divine | Rerolls numeric values of mods | [V] |
| Fracturing | Locks 1 random mod on a Rare with ≥4 mods; not usable on fractured items | [V] |
| Unrevealed desecrated mod and fracturing | Counts toward the 4-mod minimum but can't be chosen, so 3 visible + 1 unrevealed = 1/3 chance per visible mod | [C] |
| Hinekora's Lock | Previews the result of the next currency; any change removes the preview | [V] |
| Hinekora's Lock with omens | A player reports using Lock plus Sanctification. Whether changing active omens changes the forecast, or previews every combination correctly on 0.5.5, is unknown. | [C] [older player report](https://www.reddit.com/r/PathOfExile2/comments/1qcoz6e/one_lock_lol/) / [?] |
| Orb of Chance | Normal → Unique, or destroys the item | [V] |
| Mirror | Copies eligible non-unique equipment. The copy is Mirrored and cannot be crafted further. Corrupted, Sanctified and Mirrored originals are ineligible. | [V] tooltip / [C] [eligibility](https://www.poe2wiki.net/wiki/Mirror_of_Kalandra) |
| Artificer's | Adds an augment socket to a martial weapon, wand, staff or armour, subject to the base’s capacity. | [V] [currency tooltip](https://poe2db.tw/us/Stackable_Currency) |
| Jeweller’s (Lesser / Greater / Perfect) | Sets an eligible skill to 3 / 4 / 5 support sockets. On equipment granting several skills the orb affects them all. Track these separately from augment sockets. | [V] [GGG item changes](https://www.pathofexile.com/forum/view-thread/3932540), [currency tooltips](https://poe2db.tw/us/Stackable_Currency) |
| Reforging Bench | The ordinary equipment recipe consumes three uncorrupted magic or rare items of matching base and rarity. The unidentified result keeps that rarity and the lowest input item level. Other bench recipes have their own inputs and outputs. | [C] [recipe list](https://poe.run/en/poe2/recipes) |
| Recombinator | Removed in 0.5.0 | [V] |
| "Forgemark" | Does not exist | [V] |

### Greater / Perfect minimum modifier level (applies only to the mod being added)

| Orb | Greater | Perfect | Status |
| --- | --- | --- | --- |
| Transmutation, Augmentation | 44 | 70 | [V] |
| Regal, Exalted, Chaos | 35 | 50 | [V] |

- Reject currency with a Minimum Modifier Level above the target’s item level **before** building the mod pool. A Perfect Augmentation (70) cannot be used on an ilvl 69 item. [V] [0.5.5f glossary](https://metabot.gg/en/path-of-exile-2/glossary/minimum-modifier-level)
- The floor is applied **per mod family**: tiers below the floor are dropped only while the family still has an eligible tier at or above it. If none qualifies, the family's best eligible tier stays in the pool. [V] [family exception](https://poe2db.tw/us/Minimum_Modifier_Level), [C] [highest eligible tier example](https://www.pathofexile.com/forum/view-thread/3851605)
- Ancient bones (min level 40) probably follow the same rule. [C]

## 3. Omens

General: an omen in your inventory modifies your next matching currency use and is consumed. Compatible combinations are reported by players. The four Chaotic waystone omens have an explicit maximum of three at once. Resolving opposite side constraints and consuming the omens in that case are unverified. [C]/[V] [GGG omen changes](https://www.pathofexile.com/forum/view-thread/3932540) Sinistral = prefix, Dextral = suffix, in every family. [V]

| Currency | Omen | Effect | Status |
| --- | --- | --- | --- |
| Exalted | Greater Exaltation | Adds 2 mods | [V] |
| Exalted | Sinistral / Dextral Exaltation | Prefix / suffix only | [V] |
| Exalted | Homogenising Exaltation | Adds a mod sharing a "type" (assumed tags) with an existing mod; Standard-only | [V] effect, [A] tags |
| Exalted | Catalysing Exaltation | Consumes all catalyst quality to favour mods of the catalyst's type; with Greater Exaltation only the first mod benefits | [V] / [C] |
| Regal | Sinistral / Dextral / Homogenising Coronation | Side omens were withdrawn from acquisition in 0.3.0. Homogenising is listed on the Standard exchange only. | [V] [withdrawals](https://www.pathofexile.com/forum/view-thread/3826682), [exchange rules](https://www.pathofexile.com/forum/view-thread/3932540) |
| Chaos on a waystone | Chaotic Rarity / Quantity / Monsters / Effectiveness | Rerolls all modifiers. Each active omen excludes a property: item rarity / pack size / monster rarity / monster effectiveness, respectively. Maximum three. | [V] [tooltips](https://poe2db.tw/us/Omen), [GGG](https://www.pathofexile.com/forum/view-thread/3932540) |
| Chaos | Whittling | Removes the mod with the **lowest required level** (not lowest tier); ties reported random. No catalyst quality cost on this omen. | [V] [tooltip](https://poe2db.tw/us/Omen) / [C] tie handling |
| Chaos | Sinistral / Dextral Erasure | Removes only a prefix / suffix | [V] |
| Annulment | Greater Annulment | Removes 2 mods. Withdrawn from acquisition in 0.3.0. | [V] [GGG](https://www.pathofexile.com/forum/view-thread/3826682) |
| Annulment | Sinistral / Dextral Annulment | Prefix / suffix only | [V] |
| Annulment | Light | Removes only desecrated mods | [V] |
| Alchemy | Sinistral / Dextral Alchemy | Max prefixes / suffixes. Withdrawn from acquisition in 0.3.0. | [V] [GGG](https://www.pathofexile.com/forum/view-thread/3826682) |
| Divine | Blessed | Rerolls implicits only | [V] |
| Divine | Sanctification | A Divine on a rare Sanctifies it and scales current modifier values. Community ranges disagree (0.78–1.22 vs 0.80–1.20). Exact distribution and rounding unknown. | [V] [GGG](https://www.pathofexile.com/forum/view-thread/3932540), [C] [community model](https://www.poeindex.com/craft/sanctify), [wiki](https://www.poe2wiki.net/wiki/Omen_of_Sanctification) |
| Perfect/corrupted essence | Sinistral / Dextral Crystallisation | Removes only a prefix / suffix | [V] |
| Alloys | Crystallisation | Two creators say it works; tooltip names essences only | [C], flagged |
| Liquid Emotions | Crystallisation | Default no | [A] |
| Desecration | Sinistral / Dextral Necromancy | Prefix / suffix desecration | [V] |
| Desecration | Sovereign / Liege / Blackblooded | Force Ulaman / Amanamu / Kurgal mod; weapons and jewellery only | [V] |
| Desecration | Putrefaction | Replaces all mods with up to 6 unrevealed mods and corrupts (5 if a fractured mod is kept) | [V] / [C] |
| Well of Souls | Abyssal Echoes | Active before revealing. Choose from the initial three or reroll once and choose from the new three. The first set is forfeited | [V] |
| Chance | Chance / the Ancients | No destruction / random unique of same class | [V] |
| Vaal | Corruption | Always changes; no longer obtainable (Standard-only) | [V] |
| Conflicting omens | Sinistral + Dextral of the same family | Application order and consumption unverified. Do not present this as a deterministic pair. | [?] |

## 4. Essences, Alloys, Liquid Emotions, catalysts

- Lesser / Normal / Greater essence: Magic → Rare + guaranteed mod (crafted). [V]
- Perfect essence and special essences (Hysteria, Delirium, Horror, Insanity, Abyss, Breach): remove a random mod, add a guaranteed mod. [V]
- Essence of the Breach: prefix "+20% to Maximum Quality", required level 0, rings and amulets; Whittling selects it when it is the unique lowest-level removable mod. [V] [Breach mod](https://poe2db.tw/us/Essence_of_the_Breach), [Whittling](https://poe2db.tw/us/Omen_of_Whittling)
- Essence of the Abyss: "Mark of the Abyssal Lord"; desecrating replaces the Mark with a higher-tier unrevealed mod (≈ min level 33 by testing); a Mark can be fractured. [V] / [C]
- 13 Alloys: remove a random mod, add a crafted mod (e.g. Celestial: +mana and +1 spell levels on wands/staves, in the flat-mana family; Transcendent: cast speed family). [V]
- Liquid Emotions (jewels): replace a random mod with a crafted jewel mod. Potent Liquid Contempt grants "+1 Suffix (or Prefix) Modifier allowed" and is itself a crafted mod; removing it keeps mods that no longer fit. Whether Chaos then can't touch suffixes is a creator claim. [V] / [C]
- Ordinary catalysts target rings or amulets. Refined catalysts target jewels. Both replace a different quality type. The Genesis Tree supplies catalysts. [Catalyst tooltips](https://poe2db.tw/us/Catalysts), [GGG Breach changes](https://www.pathofexile.com/forum/view-thread/3932540). Value = base × (100 + quality) / 100, truncated (so +3 → +4 at 34%). [V] / [C] formula
- Breach Ring: +20% max quality implicit, cap 40%. The [Refined Breach Ring](https://exiledb.com/bases/refined-breach-ring) has a +25% implicit, giving 45% before any essence. A 60% ordinary-ring stack with Essence of the Breach is a creator claim. [V] / [?]

- Catalyst quality also multiplies the weight of matching mods with Catalysing Exaltation (≈ ×2 at 20%, ×3 at 40%). [C] XTheFarmerX

- Fluxes: Blazing, Chilling and Crackling transform the other two elemental resistance types into fire, cold and lightning respectively. Void transforms elemental resistances to chaos. Evaluate all affected resistance modifiers before recommending a conversion. Perfect Flux upgrades item-granted skills to level 20. [V] [resistance tooltips](https://poe2db.tw/us/Resistance), [Perfect Flux, 0.5.5](https://proexile.com/economy/expedition/perfect-flux/)
- Runeforging in Forbidden Rites: The Runeseeker in Act 4 unlocks the Verisium Anvil. Expedition Tablets are available in Forbidden Rites and Standard. Aldur’s Saga itself is exclusive to Runes of Aldur. [V] [GGG 0.5.5](https://www.pathofexile.com/forum/view-thread/4000864)

## 5. Desecration

| Rule | Status |
| --- | --- |
| Bones: Jawbone (weapons, quivers), Rib (armour), Collarbone (amulet, ring, belt), Cranium (jewel), Vertebrae (waystone); Altered Collarbone adds otherworldly mods | [V] |
| Gnawed: item level ≤ 64. Preserved: no limit. Ancient: min mod level 40 | [V] |
| All lord mods (Ulaman, Amanamu, Kurgal) are mod level 65, so Gnawed bones never roll them | [V] |
| Desecrating adds an unrevealed mod; on a full item a random non-fractured mod from either side is removed and the new mod takes that side | [C] |
| With Necromancy on a full item, removal from the omen's side | [A] |
| Reveal at the Well of Souls: choose 1 of 3 options, all on the slot's side; options can be regular (non-desecrated) mods | [C] |
| At least one lord-exclusive option on item level 65+ when that class/side has lord mods | [C] |
| Weights of the 3 options; duplicate families | [?] |
| Armour (body, helmet, gloves, boots, shields, bucklers): lord mods are suffix-only. Sceptres: no lord mods. Wands and staves: no generic all-weapon lord mods | [V] game data |
| Putrefaction reveals go prefixes first, then suffixes; a family taken on an earlier reveal is excluded later; a 5-mod item still gets 6 | [C] |
| The 0.5.3 merge/buff/disable passage concerns Grip of Kulemak’s unique-ring mods. Apply other item-pool changes individually using their named base and modifier. | [V] [0.5.3 notes](https://poe2db.tw/us/Version_0.5.3) |

## 6. Corruption and gambling

| Item | Rule | Status |
| --- | --- | --- |
| Vaal Orb on gear | 4 outcomes: no change, reroll 1–3 affixes, corrupted enchantment, slot special (extra socket, quality to 23% on wands/staves) | [V] outcomes |
| Meta-crafting augments | Astrid’s Creativity, Serle’s Triumph and seven other named augments cannot be socketed into corrupted or sanctified items. Apply the named restriction when planning sockets. | [V] [0.5.4 list](https://poe2db.tw/Version_0.5.4) |
| Vaal odds | "≈25% each" comes only from a pre-0.5 sample of 100 chests (29/28/22/21%) | [?] use break-even display |
| Vaal on uniques | Values × 0.78–1.22 of current value | [C] |
| Vaal on unique jewels | 50% no change | [C] maxroll, source unstated |
| Architect's Orb | Targets already-corrupted equipment or jewels. The tooltip allows modification or destruction. The second-enchantment outcome and 50/50 odds are community claims. | [V] [target](https://poe2db.tw/us/Stackable_Currency) / [C] [outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes) |
| Crystallised Corruption (already-corrupted skill gems) | Reported 50/50, destroyed on failure, can't repeat the same outcome | [C] |
| Orbs of Sacrifice | Require a rare with an eligible corruption enchantment. Yaomac targets weapons/quivers, Kopec armour, Kamasa amulets/rings/belts, and Yugul jewels. Upgrade the enchantment and remove one random modifier. | [V] [tooltips](https://poe2db.tw/us/Stackable_Currency) |
| Vaal Cultivation Orb | On a corrupted Vaal unique, replaces up to two modifiers. Other uniques become a corrupted unique of the same item class. | [V] [tooltip](https://poe2db.tw/us/Stackable_Currency) |
| Putrefaction followed by reveal | Reveal the pending mods at the Well after corruption. Eligibility for any further currency depends on its own target restrictions. | [V] [Putrefaction](https://poe2db.tw/us/Omen), [reveal](https://poe2db.tw/us/Desecrated_Modifiers) |
| Vaal Infusers | +1–2% quality or corrupt; chance unknown | [V] / [?] |
| Orb of Chance | Success depends on target class. GGG raised success on amulets, rings, belts and charms in 0.3.0. Absolute rates per base/unique are unpublished. Show break-even odds instead of a universal 50% destruction roll. | [V] [class change](https://www.pathofexile.com/forum/view-thread/3826682) / [?] rates |
| Essence monster corruption | Pre-0.5 unsourced figures only | [?] |

## 7. Copied item text (parser)

- **Ctrl+Alt+C** (advanced): mod headers `{ Prefix Modifier "Name" (Tier: N) — Tag, Tag }`, with `Fractured`, `Desecrated` or `Crafted` before `Prefix`/`Suffix`; stat lines show roll then range, e.g. `+8(5-8)`. Essence mods show as Crafted. [V] Exiled Exchange 2
- **Ctrl+C**: line suffixes `(fractured)`, `(desecrated)`, `(crafted)`, `(rune)`, `(added rune)`, `(enchant)`, `(implicit)`. [V]
- Unrevealed mod: a bare `Desecrated Prefix` / `Desecrated Suffix` line. [C]
- Item flags: `Corrupted`, `Twice Corrupted`, `Sanctified`, `Fractured Item`, `Mirrored`; corrupted enchants under `Corruption Enhancement`; sockets `Sockets: S S`. [C]
- Real samples still needed: unrevealed mod, Sanctified item, `(added rune)`, `Corruption Enhancement`. [?]

## 8. Overlay rules (GGG policy)

- One clipboard or screen read per manual key press; one game action per macro press. [V]
- Never click or apply currency for the player, never read game memory. [V]
- GGG API calls need an identifying User-Agent and must respect `X-Rate-Limit-*` headers. New OAuth apps are not accepted right now. [V]

## 9. Open questions (test in game, ideally first week of 1.0)

1. Fractured crafted mod and the crafted limit.
2. Reproduce the reported Astrid swap on 0.5.5. Record the socket and explicit mods before and after replacement.
3. Crystallisation omens on Alloys and Liquid Emotions.
4. Verify whether the forecast changes when the active omen set changes, and whether the actual result matches the last preview.
5. Chaos behaviour after removing Liquid Contempt's "+1 suffix allowed".
6. Well of Souls option weights and duplicates.
7. Necromancy side on a full item.
8. Vaal, Chance, Infuser and Cultivation probabilities. The [community unique-tier analysis](https://www.poe2wiki.net/wiki/Unique_item_tier) estimates relative rarity for drop-anywhere uniques. It does not establish Chance success odds per base. Do not price a guaranteed hit from the old weight model.
9. Sinistral + Dextral of the same family together.
10. Diztoh's "double crafted mod" technique.

### 1.0 preview as of 30 Nov 2026

The November Munich interview coverage describes Crimson Iron replacing a selected mod with a random fractured mod, and blood vials adding special modifiers that can grant triggered skills. These are interview reports for 1.0. Keep them out of 0.5.5 eligibility, odds and prices until launch data is available. [Interview summary and timestamps](https://poe2.evergamer.com/1-0-news-as-of-nov-29-2026), [GGG release announcement](https://pathofexile2.com/register)
