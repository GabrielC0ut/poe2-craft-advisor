# PoE2 0.5.x crafting-rule edge cases for a simulator (currency and omen rules)

Scope: unresolved edge cases a PoE2 crafting simulator must model, as of live patch 0.5.x (research date 2026-11-30).

Source quality key:
- **HIGH**: in-game tooltip or poe2db game-data text, or GGG patch notes.
- **MED-HIGH**: tooltip glossary text quoted by players on the official forum, or a consistent maxroll explanation.
- **MED**: OptimalExile simulator documentation. This is a third-party model that claims to encode "real orb outcomes", but it is not GGG.
- **LOW**: a creator claim, or my own inference.

No GGG staff post was found for any question. The forum answers come from regular players, who quote the in-game tooltip glossary. On both threads the "View Staff Posts" filter showed no staff replies.

OptimalExile evidence comes from the documentation embedded in the `optimalexile-crafting-sim` 0.5.7 wheel. I read it with `strings`. I did not install or run the package, because the sandbox refused the install.

---

## Q1. Omen stacking: can several omens modify one currency use, and which are consumed?

### Takeaway
Several omens can be active at once, and each one that matches the currency used applies and is consumed. Several combinations are confirmed:
- Greater Exaltation + Homogenising + Perfect Exalt
- Catalysing + Greater Exaltation
- Catalysing + Sinistral/Dextral Exaltation
- Dextral Crystallisation + Perfect Essence
- up to 3 Chaotic waystone omens

GGG has published no general stacking rule; the only official limit is the "up to 3" rule for waystone Chaotic omens. Erasure + Whittling and Necromancy + Sovereign/Liege/Blackblooded + Abyssal Echoes stacking is modelled by OptimalExile but has no official source.

### Cited Findings
- Omen tooltips all follow the pattern "While this item is active in your inventory your next [Currency] will…", and each says "This item is consumed when triggered." — [poe2db Omen](https://poe2db.tw/us/Omen); [poe2db Omen of Whittling](https://poe2db.tw/us/Omen_of_Whittling) — HIGH
- Maxroll on how omens are used: "Active Omens apply their effects and be consumed at the next possible opportunity." — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) — MED-HIGH
- Maxroll on Catalysing + Greater Exaltation: "You still Exalt twice, but the Quality only affects the first Exalt." Catalysing "can be combined with Omen of Sinistral Exaltation or Omen of Dextral Exaltation to target specific modifiers." — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) — MED-HIGH
- Maxroll on Greater Exaltation: "The item must have two empty modifiers for this effect to work." — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) — MED-HIGH
- A player report (0.3-era) used "greater exalt omen + homogenous omen + perfect exalt" and received two mods. The thread treats this as normal. A Dextral Crystallisation + Perfect Essence step in the same craft also worked. — [forum 3851605](https://www.pathofexile.com/forum/view-thread/3851605) — MED
- GGG patch note on waystone omens: "Up to 3 of the above Omens may be used simultaneously." This refers to Chaotic Rarity, Quantity, Monsters and Effectiveness. — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0) — HIGH
- OptimalExile's model:
  - "A matching Omen is consumed only when its operation or reveal phase succeeds."
  - "Compatible constraints compose, such as a side restriction plus a lowest-level restriction. Omens that choose incompatible values for the same constraint cause an error."
  - "Omens unrelated to an operation remain active and unconsumed."
  - Its examples use `[DEXTRAL_ERASURE, WHITTLING]` ("lowest within the suffixes") and `[CATALYSING_EXALTATION, SINISTRAL_EXALTATION]`.
  - Necromancy side omens are set "on the same call" as the other desecration omens, and Abyssal Echoes is consumed by the reroll.
  - — [OptimalExile crafting-sim 0.5.7 docs (PyPI)](https://pypi.org/project/optimalexile-crafting-sim/) — MED
- Omen inventory changes in 0.5:
  - Homogenising Coronation/Exaltation and Omen of Corruption appear on the Currency Exchange only in Standard leagues.
  - Omen of Corruption "can no longer be obtained".
  - Omen of Recombination was removed.
  - — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0) — HIGH
- Omens that exist in game data but are missing from poe2db's omen listing: Omen of Sinistral/Dextral Alchemy ("your next Orb of Alchemy will result in the maximum number of prefix modifiers") and Omen of Greater Annulment ("remove two modifiers"). — [poe2db Omen of Sinistral Alchemy](https://poe2db.tw/us/Omen_of_Sinistral_Alchemy); [poe2db Omen of Greater Annulment](https://poe2db.tw/us/Omen_of_Greater_Annulment) — HIGH

### Inferences
- **Simulator rule (MED):** all active omens whose trigger matches the currency apply together and are all consumed. Omens that do not match stay active.
- **Two Greater + Sinistral/Dextral cases** are plausible but no source states them:
  - Greater + Sinistral Exaltation should add two prefixes if two prefix slots are open.
  - Greater + Homogenising should add two "same type" mods, which the forum report supports.
- **Sinistral + Dextral of the same family together:** these conflict. OptimalExile raises an error, and the in-game behaviour is unknown, so a simulator should forbid the pair.

### Gaps
- No GGG statement covers general stacking. It is also unknown whether a conflicting pair, such as Sinistral + Dextral Erasure, consumes both omens, one omen or neither.
- Whittling + Erasure has no official confirmation: is it "the lowest of the chosen side" or "the lowest overall, and fail if it is not on that side"? OptimalExile models "lowest within the side".
- Necromancy + Sovereign/Liege/Blackblooded + Abyssal Echoes on one bone: no official text. OptimalExile models it as composable, with Echoes consumed at the reroll.
- Omen of Greater Annulment and the Alchemy omens: it is unclear whether they are obtainable in 0.5.x. They are on poe2db item pages but missing from poe2db's omen list.

---

## Q2. Greater/Perfect minimum modifier level: per tier, or "top tier if the family is wholly below the floor"? Ancient bones too?

### Takeaway
The floor filters per mod family. Tiers below the floor are excluded only if that family still has an eligible tier at or above the floor. If every eligible tier of a family is below the floor, the family's highest eligible tier stays in the pool. That tier is limited by item level, so it may not be T1.

The in-game tooltip glossary states this rule (HIGH). Players confirmed it with outcomes: Light Radius at L30 and Life per Enemy Hit at L40 from a Perfect Exalt (floor 50).

Bones use the same "Minimum Modifier Level" keyword, so the same rule very likely applies (MED). One documented exception: Omen of Putrefaction ignores bone floors.

### Cited Findings
- The tooltip glossary for "Minimum Modifier Level", as quoted by a player: "Added random modifiers are at least this level or higher, except if a specific modifier type would be excluded entirely from being able to roll." — [forum 3851605](https://www.pathofexile.com/forum/view-thread/3851605) — MED-HIGH (verbatim quote of game text)
- The same reply explains: "Minimum Modifier Level cannot prevent a modifier type from rolling at all… the highest appropriate tier was left in the pool." Its item-level edge case:
  > "if you use a Perfect Exalted Orb on an item with ilvl 50, a lower tier modifier might be left in because the next tier above level 50 has a modifier level of 54, which cannot roll on a level 50 item."

  — [forum 3851605](https://www.pathofexile.com/forum/view-thread/3851605) — MED-HIGH
- The observed outcome: Greater Exaltation + Homogenising + Perfect Exalt on an ilvl 82 quarterstaff gave "T1 Life per enemy hit" (L40) and "T1 Accuracy and light radius" (L30). — [forum 3851605](https://www.pathofexile.com/forum/view-thread/3851605) — MED
- A second report after 0.3.1: Perfect Exalt on boots rolled "% increased ES Recharge Rate" (top tier L48). Replies:
  - "The Perfect orbs will not exclude modifiers entirely because they have no tier above the minimum level… applied at its highest tier (even if that tier requires level 48)."
  - The rule applies "for each and every possible affix… not a whole tagged category/group of modifiers."
  - "the result will either meet the minimum level or will be the top tier for that affix."

  The replies also quote the PoE2 wiki: "at least one tier of each mod will always be eligible to roll, respecting item level." — [forum 3863566](https://www.pathofexile.com/forum/view-thread/3863566) — MED-HIGH
- Same thread, on Putrefaction: "when using the Omen of Putrefaction to add multiple modifiers to an item, minimum modifier levels from ancient bones will be ignored." — [forum 3863566](https://www.pathofexile.com/forum/view-thread/3863566) — MED (player statement)
- Floor values:
  - Greater Exalted Orb "Minimum Modifier Level: 35"
  - Perfect Exalted Orb "Minimum Modifier Level: 50"
  - Ancient Jawbone "Minimum Modifier Level: 40"
  - Greater Transmutation and Augmentation are now 44 (previously 55)

  — [poe2db Greater Exalted Orb](https://poe2db.tw/us/Greater_Exalted_Orb); [poe2db Perfect Exalted Orb](https://poe2db.tw/us/Perfect_Exalted_Orb); [poe2db Ancient Jawbone](https://poe2db.tw/us/Ancient_Jawbone); [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0) — HIGH
- OptimalExile says required level drives "the Greater/Perfect currency floors… and the bone reveal gates". Its desecration reveal API returns a separate `minimum_modifier_level` and a `minimumRevealedModifierLevel`. — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — MED

### Inferences
- **Algorithm (HIGH for orbs):** for each family F that can roll (item level, side capacity, tags, family collisions):
  - Let E be F's tiers with required level ≤ item level.
  - If any tier in E has required level ≥ floor, keep only those tiers.
  - Otherwise, keep only the single highest tier in E.

  Families are never removed by the floor, so the floor dilutes the pool rather than shrinking it.
- **Bones:** apply the same algorithm with floor 40 to Ancient bones (MED), and skip the floor when Putrefaction is active (MED).
- **Weights:** a kept below-floor top tier presumably keeps its normal spawn weight. Nobody has confirmed this.

### Gaps
- No GGG staff confirmation exists. The tooltip text is the authority.
- Bone floors were not tested directly in any source, apart from the Putrefaction exception. Bones may apply the floor at reveal time, to the three offered options. OptimalExile's separate "minimumRevealedModifierLevel" field hints at this, but no source explains it.

---

## Q3. Do Sinistral/Dextral Crystallisation steer Alloys and Liquid Emotions, or only Perfect/Corrupted essences?

### Takeaway
The tooltip names only "Perfect or Corrupted Essence". For Alloys, the evidence is OptimalExile's model plus two creator claims, so treat "yes for Alloys" as MED-LOW. For Liquid Emotions there is no evidence either way.

### Cited Findings
- The tooltips: "your next Perfect or Corrupted Essence will remove only Prefix/Suffix modifiers". The internal ids are `OmenOnPerfectEssencePrefix` and `OmenOnPerfectEssenceSuffix`. — [poe2db Omen](https://poe2db.tw/us/Omen); [OptimalExile metadata map](https://pypi.org/project/optimalexile-crafting-sim/) — HIGH
- Alloys "add various new crafted modifiers to items by replacing an existing modifier, similar to Perfect Essences." — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0) — HIGH
- Liquid Emotions "work similarly to greater essences, each having a set of specific mods that will replace a random existing mod". The tooltip reads "Removes a random modifer and Augments a Rare Basic Jewel with a new guaranteed Crafted modifier". — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0); [poe2db Potent Liquid Contempt](https://poe2db.tw/us/Potent_Liquid_Contempt) — HIGH
- OptimalExile's planning guide: "an Essence or Alloy needs disposable fodder on the side its Crystallisation Omen will remove". Its Alloy example uses Astrid's Creativity. — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — MED
- Essence of the Breach is a Corrupted Essence ("CurrencyCorruptedEssenceBreach"), so Crystallisation does apply to it. — [poe2db Essence of the Breach](https://poe2db.tw/us/Essence_of_the_Breach) — HIGH
- A useful forced-side rule from OptimalExile: "The removal has to leave room for the guaranteed modifier, so a full side forces it on its own." If the target side is full, the essence must remove from that side, with no omen needed. If one slot on that side is open, the removal hits the other side about half the time. — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — MED

### Inferences
- **Alloys:** the 0.5.0 note says Alloys work "similar to Perfect Essences". That makes it plausible they share the code path that Crystallisation hooks, and OptimalExile models it that way. Encode it as a configurable flag that defaults to on for Alloys.
- **Liquid Emotions:** these are compared to *Greater* essences, which Crystallisation does not affect. Default the flag to off for Liquids.

### Gaps
- No GGG text, patch note or controlled test covers Alloy + Crystallisation or Liquid + Crystallisation.

---

## Q4. Crafted-mod limit details (fractured crafted mods, Astrid's Creativity, Diztoh's "Double Crafted Mod Tech", Greater Essence mods)

### Takeaway
- 0.5 limits items to one crafted modifier, and every crafted mod is guaranteed.
- Desecrated mods are no longer crafted mods (limit of 1 Desecrated, counted separately).
- Astrid's Creativity ("Limited to: 1") adds exactly one more crafted mod, for a total of 2.
- Greater Essence mods count as crafted, per maxroll.
- Fractured crafted mods: unknown. No source says whether a fractured essence mod still counts toward the limit.
- Diztoh's "Double Crafted Mod Tech" is almost certainly the Astrid's Creativity route, but the video could not be read (LOW).

### Cited Findings
- GGG patch note: "All crafted modifiers are now guaranteed, but items can only have 1 crafted modifier at a time. Desecrated modifiers no longer count as crafted modifiers, but items are limited to 1 Desecrated modifier." — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0) — HIGH
- Astrid's Creativity tooltip: "Rune… Limited to: 1 / All Equipment: Can have 1 additional Crafted Modifiers". It goes in an Augment Socket, "cannot be retrieved but can be replaced by other Augment items". Drop level 65, about 2.48 div. — [poe2db Astrid's Creativity](https://poe2db.tw/us/Astrids_Creativity) — HIGH
- OptimalExile models a "Crafted-modifier cap: one per item, raised by `local_can_have_additional_crafted_mods` (Astrid's Creativity)". In its example, a second Alloy is refused at the cap and allowed after socketing Astrid. Its error string is "item has reached its crafted modifier limit". It also notes that "temporary capacity or Crafted-limit support is installed before the modifiers that need it" and that "two Crafted modifiers need a raised cap while they are added". — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — MED
- Maxroll:
  - "Any crafting currency item or method that guarantees a specific modifier on an item creates a 'crafted modifier'"
  - "Items may only have one crafted modifier. If you use a Greater Essence of the Body on a Body Armour, you cannot later also use a Perfect Essence of the Body"
  - "An item can have both a Crafted Modifier and a Desecrated Modifier."

  — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) — MED-HIGH
- OptimalExile also states: "A Crafted modifier takes a normal prefix or suffix slot and counts toward capacity." Its mod sources are EXPLICIT, FRACTURED, DESECRATED, CRAFTED, IMPLICIT and CORRUPTED. A mod has a single source, which suggests a fractured mod would report as FRACTURED rather than CRAFTED, but this is their model. — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — LOW-MED
- Diztoh, "⚡ How to Craft a One-Handed Mace | Double Crafted Mod Tech Explained | PoE 2" (4 months old; snippet "we start from a normal base, ..."). The watch page was blocked (HTTP 302, then 429), so only the title and snippet were read. — [YouTube WDEkEIQFgT4](https://www.youtube.com/watch?v=WDEkEIQFgT4) — LOW

### Inferences
- **Astrid's Creativity:** the cap is 1 base plus 1 from Astrid, and "Limited to: 1" means you cannot socket two Astrids. So the cap is exactly 2.
  - The rune can be replaced. If it is swapped out after the second crafted mod is added, the item probably keeps both mods, as with over-capacity affixes (OptimalExile: "the game keeps affixes that no longer fit").
  - Whether a later essence then sees the item as over the cap is unverified.
- **Diztoh's video:** "Double Crafted Mod Tech" in 0.5 most plausibly means socketing Astrid's Creativity to hold two crafted mods, such as an essence plus an Alloy. This is inference from the title.

### Gaps
- Does a fractured essence/crafted mod still count toward the crafted limit? No source found. Fracturing tooltip text was not readable from the raw copy. Earlier notes found creator videos that appear to use two essences, which would fit "fractured mods stop counting", but none confirm it.
- Can a crafted mod be fractured at all? Not documented.
- The actual steps of Diztoh's "Double Crafted Mod Tech" video are unknown (transcript blocked).

---

## Q5. Orb of Alchemy on a Magic item: keep the existing mods or a full reroll?

### Takeaway
It is a full reroll. The tooltip says "Current modifiers are not retained", and the result is a Rare item with 4 random mods (HIGH).

### Cited Findings
- The tooltip: "Upgrades a Normal or Magic item to a Rare item with 4 random modifiers… Right click this item then left click a normal or magic item to apply it. **Current modifiers are not retained.**" — [poe2db Orb of Alchemy](https://poe2db.tw/us/Orb_of_Alchemy) — HIGH
- Omen of Sinistral/Dextral Alchemy: "your next Orb of Alchemy will result in the maximum number of prefix/suffix modifiers". — [poe2db Omen of Sinistral Alchemy](https://poe2db.tw/us/Omen_of_Sinistral_Alchemy) — HIGH
- OptimalExile: a Rare jewel after Alchemy is "already full" at 2 prefixes / 2 suffixes. — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — MED

### Inferences
- With Sinistral Alchemy on equipment, the result is presumably 3 prefixes and 1 suffix. On a jewel it would be 2+2 regardless, so the omen does nothing there.

### Gaps
- The exact 4-mod prefix/suffix split distribution without omens is not documented by GGG.

---

## Q6. Liquid Contempt "+1 Suffix Modifier allowed": after it is removed, are suffixes protected from Chaos? Interaction with 4 suffixes

### Takeaway
The crafted mod raises the side cap only while it is present. Once it is removed, the game keeps the over-cap suffix (MED).

The creator claim that later Chaos Orbs "can only replace prefixes" is not documented by GGG (LOW). The claim follows if a Chaos replacement must fit capacity: a removed suffix could not be re-added, and removal may be restricted to under-cap sides. Nobody has shown whether the game blocks such a removal or allows it and loses the suffix. Do not encode "suffixes are protected" as fact.

### Cited Findings
- Tooltip, for Ruby/Sapphire/Emerald/Diamond: "Prefix: +1 Suffix Modifier allowed / Suffix: +1 Prefix Modifier allowed". It "Removes a random modifer and Augments a Rare Basic Jewel with a new guaranteed Crafted modifier". So "+1 Suffix allowed" is itself a prefix crafted mod. — [poe2db Potent Liquid Contempt](https://poe2db.tw/us/Potent_Liquid_Contempt) — HIGH
- OptimalExile:
  - "Anything carrying `local_maximum_suffixes_allowed_+` … adds room while present."
  - Its example: `jewel.liquid(POTENT_LIQUID_CONTEMPT)` takes open suffixes from 0 to 1.
  - "Rune-granted capacity is temporary, and the game keeps affixes that no longer fit, so an item can sit above its own capacity."

  — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — MED
- Rare jewels have 2 prefixes and 2 suffixes (OptimalExile capacity table). — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — MED
- Earlier research in this project recorded the creator claim: "Then remove the '+1 allowed' mod. The jewel keeps 3 suffixes, and further Chaos Orbs can only replace prefixes." A paraphrased source mentions a failure message, and poe2fun calls the technique "prefix fishing". — internal notes `PoE2 crafting recipes by item/jewels_maps_profit.md` (sources: Diztoh, Fubgun and poe2fun 5-mod jewel videos, e.g. [YouTube -YZm55-QuoQ](https://www.youtube.com/watch?v=-YZm55-QuoQ)) — LOW
- Both "+1 allowed" lines have the same "Can have 1 additional…" style. Breach and Astrid effects are modelled as additive stats in OptimalExile. — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — MED

### Inferences
- **4 suffixes on a jewel:** with base 2 plus Contempt's +1, the cap is 3. A 4th suffix would need a second "+1 suffix" source.
  - Liquid Contempt adds a crafted mod, so two Contempts would need two crafted slots.
  - Jewels have no augment socket for Astrid, and the same mod family probably cannot appear twice.
  - So 4 suffixes is not reachable through Contempt alone. No source shows it.
- **Removing Contempt with 4 suffixes:** if a 4-suffix item somehow existed, removing Contempt would leave it 2 over the cap. The over-cap-kept rule would still keep all 4.
- **Chaos on an over-cap side (configurable):** expose a rule toggle for whether Chaos can remove from an over-cap side. The creator observation says it cannot, or that it fails.

### Gaps
- No GGG statement, and no readable demonstration, of what a plain Chaos Orb does on an over-cap side. Does it refuse, exclude that side from removal, or remove the suffix and add a prefix?

---

## Q7. Essence of the Breach (prefix or suffix?), catalyst quality rounding, Breach Ring max quality

### Takeaway
- **Essence of the Breach** grants a prefix: "+20% to Maximum Quality", required level 0, on Rings and Amulets. It is a Corrupted essence that removes a random mod (HIGH).
- **Breach Ring** has a +20% Maximum Quality implicit, so its quality cap is 40% (HIGH).
- **Catalyst rounding:** OptimalExile models it as `value × (100+q)/100` truncated toward zero, so +3 needs 34% quality to show +4 (MED). No GGG formula was found.

### Cited Findings
- Essence of the Breach:
  - "Removes a random modifier and augments a Rare item with a new guaranteed modifier / Jewellery: +20% to Maximum Quality"
  - Mod table: "Rings +20% to Maximum Quality **Prefix**, Required Level 0; Amulets … Prefix 0"
  - Metadata `CurrencyCorruptedEssenceBreach`

  — [poe2db Essence of the Breach](https://poe2db.tw/us/Essence_of_the_Breach) — HIGH
- Breach Ring:
  - "Rings, Requires: Level 40, +20% to Maximum Quality", family LocalMaximumQuality
  - Exclusive to the Genesis Tree forge recipe

  — [poe2db Breach Ring](https://poe2db.tw/us/Breach_Ring); 0.5.0 "Added 6 new Ring base types that can be exclusively crafted from the Genesis Tree" — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0) — HIGH
- Catalysts "add quality that enhances [type] modifiers on a ring or amulet / Replaces other quality types". — [poe2db Catalysts](https://poe2db.tw/us/Catalysts) — HIGH
- OptimalExile on quality caps and scaling:
  - "The cap is 20% unless a modifier raises it: Essence of the Breach adds +20% Maximum Quality, so 40% is the practical ceiling."
  - "Scaling is `value * (100 + quality) / 100`, truncated toward zero… a +3 modifier needs 34% to read +4."
  - Its recipe: land the +3 spell-skills suffix, use Sinistral Crystallisation + Essence of the Breach, then Sibilant Catalyst. The result reads "+4(3) to Level of all Spell Skills".
  - "The essence leaves a required-level-1 prefix behind, which Omen.WHITTLING can strip once the craft is done."

  — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — MED

### Inferences
- **Truncation (MED):** under truncation, +3 at 33% gives 3.99, which shows as +3. 34% gives 4.02, which shows as +4. This matches the "~34%" community figure in the brief.
- **Breach Ring + Essence of the Breach:** the ring implicit and the essence explicit are both LocalMaximumQuality. OptimalExile says implicits never block an explicit of the same family, so the essence may still apply on a Breach Ring. If the two stack, the cap would be 60%, but no source confirms it.
- **Whittling as cleanup:** the Breach prefix is required level 0/1, so it will almost always be the lowest-level mod. That makes it a deterministic Whittling target.

### Gaps
- No GGG-published catalyst rounding formula. Truncation versus round-half-up is not confirmed in game; it is a simulator assertion.
- Breach Ring maximum quality with Essence of the Breach also applied (40% versus 60%) is not confirmed.

---

## Q8. Omen of Whittling: tie-breaks, Greater/Perfect Chaos, and what Homogenising "type" means

### Takeaway
- **Whittling** removes the mod with the lowest required level, not the lowest tier.
- **Ties** are resolved at random among the tied mods. The UI highlights every tied candidate.
- **Greater/Perfect Chaos:** Whittling works with any Chaos tier (MED-HIGH). The new mod respects the Greater/Perfect floor as in Q2.
- **Homogenising "type":** community explanations treat it as the modifier's tags (e.g. defence, attack, physical). It is not the mod family, but GGG has not defined it (MED-LOW).

### Cited Findings
- Tooltip: "your next Chaos Orb will remove the lowest level modifier". — [poe2db Omen of Whittling](https://poe2db.tw/us/Omen_of_Whittling) — HIGH
- Maxroll on Whittling:
  - "Removes the lowest level modifier when a Chaos of any kind is used."
  - "'Level' refers to the level requirement that Tier of modifier has."
  - "The modifier that will be removed is highlighted in orange/dark yellow. If multiple modifiers are highlighted with light yellow, it means they are the same Level and any one of them could be removed!"
  - Sinistral/Dextral Erasure also work with "Greater / Perfect variant".

  — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) — MED-HIGH
- OptimalExile:
  - Required level drives "Omen.WHITTLING's choice of the lowest modifier".
  - It warns that bucketing levels "can create ties, remove ties", so by default "if an action uses Whittling, required levels stay distinct".
  - Its targeted-reroll example adds Dextral Erasure "whenever the junk is not already the lowest".

  — [OptimalExile docs](https://pypi.org/project/optimalexile-crafting-sim/) — MED
- Homogenising tooltip: "your next Exalted Orb will add a Modifier of the same type as an existing Modifier on the Item". The internal id is `OmenOnExaltAddExistingModType`. — [poe2db Omen of Homogenising Exaltation](https://poe2db.tw/us/Omen_of_Homogenising_Exaltation) — HIGH
- Player interpretations of "type":
  - In thread 3851605, the poster reasoned from tags: "only roll attack mods because… only phys/attack mods… +6 levels has no tag, and an unrevealed desecrated mod has no tags".
  - In thread 3863566, a reply treats it as "defence-tagged modifiers", with Deflection and ES Recharge both eligible on boots.

  — [forum 3851605](https://www.pathofexile.com/forum/view-thread/3851605); [forum 3863566](https://www.pathofexile.com/forum/view-thread/3863566) — LOW-MED

### Inferences
- **Whittling rule:** candidates are the explicit mods, possibly restricted to one side by Erasure. Find the minimum required level and pick uniformly among the mods tied at that level.
- **Fractured mods:** Chaos cannot remove fractured mods, so they are presumably excluded from the candidate set. No source covers this edge case.
- **Crafted and desecrated mods:** both are presumably eligible, since Chaos can remove crafted mods (maxroll), and Whittling is used to strip the L0/1 Breach prefix (OptimalExile).
- **Homogenising:** model "same type" as sharing at least one non-generic modifier tag with an existing mod. Mods with no tags (e.g. "+levels" without tags, unrevealed desecrated) contribute nothing.
- **Homogenising in 0.5 leagues:** both Homogenising omens are Standard-only on the exchange, which limits their relevance in league.

### Gaps
- Is the tie-break uniform random or weighted? Maxroll says "any one of them could be removed"; no weights are stated.
- Can Whittling remove fractured or desecrated-unrevealed mods? No source found.
- No official definition of Homogenising "type" (tag list) was found.

---

## Q9. Hinekora's Lock interaction with omens

### Takeaway
Unknown. No source documents whether the foreseen result includes active omens, or whether previewing consumes an omen.

### Cited Findings
- Tooltip: "Allows an item to foresee the result of the next Currency item used on it / Modifying the item in any way removes the ability to foresee." Stack 10, drop level 46. — [poe2db Hinekora's Lock](https://poe2db.tw/us/Hinekoras_Lock) — HIGH
- 0.5.0: the Exile's Pilfering Ring and Tracking Scroll of Crafting "now additionally track Hinekora's Lock and Fracturing Orb items". — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0) — HIGH
- High-end creators combine fracture, Perfect Chaos + Whittling and Hinekora's Lock. Spicysushi's mirror bow is one example, and AlkaizerSenpai's video has a "Hinekora's Lock" chapter. None of the readable titles or snippets describe the omen interaction. — [YouTube search "poe2 hinekora lock omen"](https://www.youtube.com/results?search_query=poe2+hinekora+lock+omen) — LOW

### Inferences
- The forecast is plausibly computed for the next application including whatever omens are active at that moment, with omens consumed only on the real use. Changing the active omens might also change the forecast.
- For a simulator, the safest design is to treat the Lock as "reveal the outcome of the next (currency + active omens) before committing", plus a configurable flag for whether changing omens re-rolls the forecast.

### Gaps
- Does the preview reflect active omens? Does toggling omens after viewing change or invalidate the forecast? Is an omen consumed when you decline to use the previewed currency? No GGG or tested source was found; the forum was searchable only by thread id, and Reddit is blocked.

---

## Cross-cutting notes for the simulator team

- **OptimalExile as a reference implementation.** It is a Rust core, published on PyPI as `optimalexile-crafting-sim` 0.5.7 (Python ≥3.13). Its bundled docs:
  - encode the rules above: omen composition and consumption, crafted cap with Astrid, one desecrated mod, over-cap retention, catalyst truncation, Crystallisation applying to Alloys, and side-forced essence removal;
  - state that weights are modelled ("Weights are modeled by the simulator, not read from game data").

  So its "real orb outcomes" claim applies to pools and rules, not to GGG's actual spawn weights. — [craft.optimalexile.com/llms.txt](https://craft.optimalexile.com/llms.txt); [PyPI](https://pypi.org/project/optimalexile-crafting-sim/) — MED
- **Rarity never decreases.** "Annulling every modifier leaves rarity unchanged, so a Magic or Rare item can never be rolled from scratch again on the same base" (OptimalExile). — MED
