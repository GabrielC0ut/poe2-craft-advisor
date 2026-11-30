# PoE2 crafting rules reference (engine spec)

Baseline: live patch **0.5.5c** (Forbidden Rites), checked Nov 30, 2026. PoE2 **1.0 launches Dec 11, 2026**; every rule here may change then.

Status tags: **[V]** verified from tooltip or patch notes · **[C]** community consensus or creator testing · **[A]** app assumption (no source) · **[?]** unknown.

Sources and detail: `docs/reports/PoE2 crafting deep dive.md`, `docs/reports/PoE2 crafting recipes by item.md`, `docs/research/`.

---

## 1. Item structure

| Rule | Status |
| --- | --- |
| Rare: max 3 prefixes + 3 suffixes. Magic: 1 + 1. Regular jewels: 2 + 2, no tiers. | [V] |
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
| Does a 2nd crafted mod survive if Astrid's Creativity is replaced by another rune? | [?] creator chapter order implies yes |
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
| Hinekora's Lock with omens | [?] |
| Orb of Chance | Normal → Unique, or destroys the item | [V] |
| Mirror | Copies the item | [V] |
| Artificer's | Adds an augment socket | [V] |
| Recombinator | Removed in 0.5.0 | [V] |
| "Forgemark" | Does not exist | [V] |

### Greater / Perfect minimum modifier level (applies only to the mod being added)

| Orb | Greater | Perfect | Status |
| --- | --- | --- | --- |
| Transmutation, Augmentation | 44 | 70 | [V] |
| Regal, Exalted, Chaos | 35 | 50 | [V] |

- The floor is applied **per mod family**: tiers below the floor are dropped only while the family still has an eligible tier at or above it. If none qualifies, the family's best eligible tier stays in the pool. [V] tooltip glossary ("except if a specific modifier type would be excluded entirely")
- Ancient bones (min level 40) probably follow the same rule. [C]

## 3. Omens

General: an omen in your inventory modifies your next matching currency use and is consumed. **Every active omen that matches applies** (they stack); non-matching omens stay. [C] Sinistral = prefix, Dextral = suffix, in every family. [V]

| Currency | Omen | Effect | Status |
| --- | --- | --- | --- |
| Exalted | Greater Exaltation | Adds 2 mods | [V] |
| Exalted | Sinistral / Dextral Exaltation | Prefix / suffix only | [V] |
| Exalted | Homogenising Exaltation | Adds a mod sharing a "type" (assumed tags) with an existing mod; Standard-only | [V] effect, [A] tags |
| Exalted | Catalysing Exaltation | Consumes all catalyst quality to favour mods of the catalyst's type; with Greater Exaltation only the first mod benefits | [V] / [C] |
| Regal | Sinistral / Dextral / Homogenising Coronation | Side or type control | [V] |
| Chaos | Whittling | Removes the mod with the **lowest required level** (not lowest tier); ties random | [V] / [C] |
| Chaos | Sinistral / Dextral Erasure | Removes only a prefix / suffix | [V] |
| Annulment | Greater Annulment | Removes 2 mods | [V] |
| Annulment | Sinistral / Dextral Annulment | Prefix / suffix only | [V] |
| Annulment | Light | Removes only desecrated mods | [V] |
| Alchemy | Sinistral / Dextral Alchemy | Max prefixes / suffixes | [V] (availability unclear) |
| Divine | Blessed | Rerolls implicits only | [V] |
| Divine | Sanctification | Each mod × 0.78–1.22 of current value, independent per mod; item then can't be modified | [V] change, [C] range; rounding disputed |
| Perfect/corrupted essence | Sinistral / Dextral Crystallisation | Removes only a prefix / suffix | [V] |
| Alloys | Crystallisation | Two creators say it works; tooltip names essences only | [C], flagged |
| Liquid Emotions | Crystallisation | Default no | [A] |
| Desecration | Sinistral / Dextral Necromancy | Prefix / suffix desecration | [V] |
| Desecration | Sovereign / Liege / Blackblooded | Force Ulaman / Amanamu / Kurgal mod; weapons and jewellery only | [V] |
| Desecration | Putrefaction | Replaces all mods with up to 6 unrevealed mods and corrupts (5 if a fractured mod is kept) | [V] / [C] |
| Well of Souls | Abyssal Echoes | Must be active before revealing; rerolls the 3 options once | [V] |
| Chance | Chance / the Ancients | No destruction / random unique of same class | [V] |
| Vaal | Corruption | Always changes; no longer obtainable (Standard-only) | [V] |
| Sinistral + Dextral of the same family at once | | [?] |

## 4. Essences, Alloys, Liquid Emotions, catalysts

- Lesser / Normal / Greater essence: Magic → Rare + guaranteed mod (crafted). [V]
- Perfect essence and special essences (Hysteria, Delirium, Horror, Insanity, Abyss, Breach): remove a random mod, add a guaranteed mod. [V]
- Essence of the Breach: prefix "+20% to Maximum Quality", required level 0, rings and amulets; Whittling removes it first. [V]
- Essence of the Abyss: "Mark of the Abyssal Lord"; desecrating replaces the Mark with a higher-tier unrevealed mod (≈ min level 33 by testing); a Mark can be fractured. [V] / [C]
- 13 Alloys: remove a random mod, add a crafted mod (e.g. Celestial: +mana and +1 spell levels on wands/staves, in the flat-mana family; Transcendent: cast speed family). [V]
- Liquid Emotions (jewels): replace a random mod with a crafted jewel mod. Potent Liquid Contempt grants "+1 Suffix (or Prefix) Modifier allowed" and is itself a crafted mod; removing it keeps mods that no longer fit. Whether Chaos then can't touch suffixes is a creator claim. [V] / [C]
- Catalysts: jewellery only, from the Genesis Tree; a different catalyst replaces existing quality. Value = base × (100 + quality) / 100, truncated (so +3 → +4 at 34%). [V] / [C] formula
- Breach Ring: +20% max quality implicit, cap 40%. 60% with Essence of the Breach is unconfirmed. [V] / [?]

- Catalyst quality also multiplies the weight of matching mods with Catalysing Exaltation (≈ ×2 at 20%, ×3 at 40%). [C] XTheFarmerX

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
| Patch 0.5.3 merged, buffed or disabled desecrated mods; use post-0.5.3 data | [V] |

## 6. Corruption and gambling

| Item | Rule | Status |
| --- | --- | --- |
| Vaal Orb on gear | 4 outcomes: no change, reroll 1–3 affixes, corrupted enchantment, slot special (extra socket, quality to 23% on wands/staves) | [V] outcomes |
| Vaal odds | "≈25% each" comes only from a pre-0.5 sample of 100 chests (29/28/22/21%) | [?] use break-even display |
| Vaal on uniques | Values × 0.78–1.22 of current value | [C] |
| Vaal on unique jewels | 50% no change | [C] maxroll, source unstated |
| Architect's Orb | 50% second enchantment, 50% item destroyed | [C] |
| Crystallised Corruption (gems) | 50/50, destroyed on failure, can't repeat the same outcome | [C] |
| Orbs of Sacrifice | Upgrade the corruption enchant, remove 1 random explicit mod | [V] |
| Vaal Infusers | +1–2% quality or corrupt; chance unknown | [V] / [?] |
| Orb of Chance | Model: 50% destroy, then pick by hidden rarity tier weight (T0 ~3.75 … T5 ~2000; P ≈ weight/4000) | [C] pre-0.5 model |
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
2. Swapping Astrid's Creativity with a 2nd crafted mod present.
3. Crystallisation omens on Alloys and Liquid Emotions.
4. Hinekora's Lock with omens.
5. Chaos behaviour after removing Liquid Contempt's "+1 suffix allowed".
6. Well of Souls option weights and duplicates.
7. Necromancy side on a full item.
8. Vaal, Chance, Infuser, Cultivation odds.
9. Sinistral + Dextral of the same family together.
10. Diztoh's "double crafted mod" technique.
