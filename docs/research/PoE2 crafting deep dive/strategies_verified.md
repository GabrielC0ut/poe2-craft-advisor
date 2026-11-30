# PoE2 Crafting Strategies, Gambling Odds and Stop/Sell Heuristics: Verified Against Primary Sources (0.5.x, as of 2026-11-30)

> **Method and access notes (read first)**
> - WebFetch could not resolve maxroll.gg or poe2db.tw. `curl` through the session proxy reached maxroll.gg, poe2db.tw and craftofexile.com, so every page cited below was **downloaded in full and read as text** on 2026-11-30.
> - **Reddit could not be read.** www.reddit.com answered scripted requests with a block/challenge page, not data, and the WebSearch tool refuses reddit.com ("domains not accessible to our user agent"). I did not try to get around the block. **None of the Reddit-specific questions could be verified.** See the Gaps under Q2 and Q3.
> - "VERIFIED" means the claim appears on the cited primary page (official patch notes as mirrored by maxroll, poe2db game-data text, or maxroll guides). "UNVERIFIED" means I could not confirm it in a full page this session (usually it came from the earlier snippet-based notes).
> - **Prices** come from poe2db's "US Realm Economy" 24h panels, as captured on 2026-11-30. The panels are labelled "24h Value / 24h volume traded". The league is not named in the extracted text, so treat it as presumably the current softcore trade league. Snapshot exchange rates: **1 Divine = 522 Exalted = 7.58 Chaos** ([poe2db Divine Orb](https://poe2db.tw/us/Divine_Orb); [poe2db Exalted Orb](https://poe2db.tw/us/Exalted_Orb)).
> - **Patch:** maxroll's 0.5.0 notes page is titled "Return of the Ancients 0.5.4". Craft of Exile's beta site reports its PoE2 data patch as **"0.5.5.5"** ([maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients); [Craft of Exile beta](https://beta.craftofexile.com/whats-new?game=poe2)). Craft of Exile's roadmap targets "a full release before POE2 1.0", which confirms that 1.0 is the next major patch ([CoE roadmap](https://beta.craftofexile.com/roadmap?game=poe2)).

---

## Q1. Maxroll crafting guides: exact step-by-step methods (basics, omens, desecration, essences, jewels, item-specific)

### Takeaway
Maxroll's main 0.5 crafting guide, "How to Craft in Path of Exile 2" (ZiggyD, written for 0.5.2, updated June 2026), recommends this core loop: start from a magic base with 1–2 good mods, use a Greater Essence to make it rare with a guaranteed 3rd mod, then finish with Exalts, a Desecration (pick 1 of 3) and omen-steered steps. **An item may hold only 1 crafted mod plus 1 desecrated mod.** Maxroll's PoE2 sitemap (338 URLs) has **no item-specific craft guides** (wand, bow, body armour, ring/amulet). Those recipes remain unverified.

### Cited Findings

**Rules that every method depends on (all VERIFIED)**
- Official 0.5.0 note: "All crafted modifiers are now guaranteed, but items can only have 1 crafted modifier at a time. Desecrated modifiers no longer count as crafted modifiers, but items are limited to 1 Desecrated modifier." — VERIFIED [maxroll 0.5.0 patch notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)
- Maxroll explains it as follows. "Any crafting currency item or method that guarantees a specific modifier ... creates a 'crafted modifier'". Its example: a Greater Essence of the Body plus a Perfect Essence of the Body cannot both be on one body armour. Crafted mods can be removed by Annulment or Chaos. An item can have **both** a crafted and a desecrated mod. The one-desecrated-mod limit has a single exception, **Omen of Putrefaction**. — VERIFIED [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Alloys (13, from Remnants after Farrow's Act 2 quest) "add various new crafted modifiers to items by replacing an existing modifier, similar to Perfect Essences". They therefore use up the single crafted slot. — VERIFIED [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients); "replacing one of the other ones at random" [maxroll Runes of Aldur overview](https://maxroll.gg/poe2/resources/runes-of-aldur-overview)
- Rares have up to 3 prefixes + 3 suffixes. Magic items have 1 + 1. If a rare already has 3 prefixes, an Exalt cannot add a prefix. — VERIFIED [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Method A: Base selection (VERIFIED, maxroll How to Craft)**
1. Pick the base by its hardest or most valuable mod. Boots example: search trade for **Magic** boots with 30%+ Movement Speed and item level 82, and use a "Count" filter for a resist suffix.
2. Buy only the item level you need. T2 resists need ilvl 71; T1 needs ilvl 81–82, which is "much more expensive".
3. Consider cheaper near-equivalent bases, e.g., ilvl 82 Vaal Greaves vs Tasalian Greaves.
4. Size the base to the budget. With about 30 Exalted total, look for bases near 5 Ex, or buy several cheap bases for multiple attempts. "Check the price of the other crafting materials ... when deciding on a base item budget." — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Method B: Magic → Greater Essence → Rare with a guaranteed 3rd mod (VERIFIED)**
1. Build a 2-mod magic item, e.g., boots made with a Perfect Orb of Transmutation + Perfect Orb of Augmentation for 35% MS + a top resist.
2. Apply a Greater Essence in place of a Regal. It upgrades magic to rare with a specific guaranteed mod. Example: Greater Essence of Ruin adds Chaos Resistance (18%).
3. Trade-off: "Essences trade potential for certainty." Natural chaos res rolls 4–27%. A Perfect Regal that happens to land chaos res only guarantees a minimum of 16–19%.
4. Finish the last 3 slots with Exalts, Desecration or omens. No Greater Essence guarantees Movement Speed, so MS must already be on the base. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Method C: Exalt omens (VERIFIED)**
- Omen of Greater Exaltation: the next Exalt adds **two** random mods, and the item needs two empty slots. Its main use is doubling a Greater or Perfect Exalt. Maxroll: "Usually Trade prices settle around the Omen of Greater Exaltation being cheaper than buying a second Perfect Exalted Orb." — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2). poe2db text: "your next Exalted Orb will add two random modifiers". — [poe2db](https://poe2db.tw/us/Omen_of_Greater_Exaltation)
- Sinistral/Dextral Exaltation forces a prefix/suffix "if possible". It is only useful when both sides have open slots, and is mainly combined with Catalysing Exaltation. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- **Ring life recipe:** add 20% Flesh Catalyst quality, then activate Omen of Catalysing Exaltation + Omen of Sinistral Exaltation, then use a Greater Exalt. "+X to Maximum Life is the only Life Prefix on Rings", so the life roll becomes much more likely. With Greater Exaltation, the catalyst quality affects **only the first** of the two exalts. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- The maxroll guide recommends using Greater/Perfect Transmute and Augment heavily on **rings and amulets**, which are strong even at lower ilvl brackets, and selling the results. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Method D: Chaos and Annul omens (VERIFIED)**
- Sinistral/Dextral **Erasure**: the next Chaos (any tier) removes only a prefix/suffix. On a **6-mod item**, this also guarantees the replacement lands on the same side. Example: with 3 prefixes and 1 suffix, Dextral Erasure tells you exactly which suffix goes. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- **Whittling**: see Q4 for the exact text and behaviour.
- Annulment omens: Sinistral (prefix), Dextral (suffix), and **Omen of Light** (desecrated only). All are "quite rare and valuable — typically only used in very high end crafting". Chaos omens for gear "might cost many Divines, and be used in crafting items that get copied with Mirror of Kalandra". — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Waystone omens: in 0.5 Chaotic Rarity/Quantity/Monsters were **inverted** and now *prevent* their mod type. Chaotic Effectiveness was added, and up to 3 can be stacked. — VERIFIED [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients); [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Method E: Desecration (Abyss) (VERIFIED)**
1. Use an Abyss bone (e.g., Preserved Rib) on a rare. **If the rare has open slots, a hidden Desecrated mod is added. If it already has 6 mods, one random mod is removed and replaced** by the desecrated mod. Count mods with ALT first, since some mods have multiple lines. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
2. Optionally activate **Omen of Sinistral/Dextral Necromancy before using the Desecration currency** to force prefix/suffix. — [maxroll Abyss](https://maxroll.gg/poe2/resources/abyss)
3. Optionally activate a Lich omen (Sovereign / Blackblooded / Liege) to force that faction's Abyss mods. — [maxroll Abyss](https://maxroll.gg/poe2/resources/abyss)
4. Reveal at the Well of Souls and choose 1 of 3. **Omen of Abyssal Echoes must be active before you reveal / activate the Well.** It rerolls the 3 options once, "effectively giving you 6 options instead of three". This settles the earlier notes' conflict on timing. — VERIFIED [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); [maxroll Abyss](https://maxroll.gg/poe2/resources/abyss); poe2db text: "the next time you reveal Desecrated modifiers you can reroll the options once" [poe2db](https://poe2db.tw/us/Omen_of_Abyssal_Echoes)
5. On a miss, the desecrated mod can be removed randomly with Chaos or Annul, or **deterministically with Omen of Light + Orb of Annulment** ("your next Orb of Annulment will remove only Desecrated modifiers"). Then repeat. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); [poe2db Omen of Light](https://poe2db.tw/us/Omen_of_Light)
- Worked "save a drop" example: 6-mod rare boots without MS. A Preserved Rib replaces a random mod. With 3P/3S there is a **50/50 chance it replaces a prefix**, and only then can MS appear among the 3 options. Maxroll calls it "a gamble, but one with much better odds than just using a Chaos Orb", and worth it because of the low base value and cheap Ribs. Result: MS 25%. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Omen of Putrefaction "allows you to completely reroll an item with 6 Desecrated modifiers to reveal — one-by-one" (gamble craft). — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- 0.5 change: "Desecrated Modifiers granting Instant Leech can no longer roll." — [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)

**Method F: Perfect / Corrupted Essence remove-and-replace (VERIFIED)**
- A Perfect Essence "works like a more controlled Chaos Orb". It removes one existing mod and adds a guaranteed crafted mod. Corrupted essences (e.g., Essence of Hysteria for MS on boots) and Essence of the Breach work the same way. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Side logic: on a full 6-mod item, a prefix essence **must** remove a prefix. Use this to replace bad prefixes on items with great suffixes, or the reverse. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Omen of Sinistral Crystallisation: "your next Perfect or Corrupted Essence will remove only Prefix modifiers" (Dextral is the suffix version). — VERIFIED [poe2db](https://poe2db.tw/us/Omen_of_Sinistral_Crystallisation)
- 0.5.0 nerf: Perfect Essence of Battle now gives **+3** to Level of all Attack Skills on 2H melee/crossbows (previously +5) and **+2** on 1H melee/bows (previously +3). Essence of Hysteria on Foci now gives 20–23% ES recharge rate (previously 41–45%). — VERIFIED [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients). (The earlier notes' "+4→+3 / +6→+5" refers to the 0.4 change, so the 0.5 values above are the current ones.)

**Method G: Flux (VERIFIED)**
- Blazing turns Cold/Lightning res into Fire. Chilling turns Fire/Lightning into Cold. Crackling turns Fire/Cold into Lightning. Void turns Fire/Cold/Lightning into Chaos. Hybrid desecrated resists (e.g., Fire+Chaos) keep the Chaos part. Trading tip: buy an otherwise-perfect item with the "wrong" resist cheaply, then Flux it. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Method H: Jewels (VERIFIED)**
- Jewels have a 4-mod limit (2 prefixes / 2 suffixes). Use Transmute → Aug → Regal → Exalt. Regular jewels have **no mod tiers**, so "do not waste Greater or Perfect Currencies on them". — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Liquid Emotions act like essences on jewels (0.5 change): each "will replace a random existing mod" with a specific mod. Example: Liquid Disgust adds Mana Gained on Kill to Sapphire as a suffix, so on a 2P/2S jewel it removes a suffix. — [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients); [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Diamond jewels are made by reforging one Sapphire, one Emerald and one Ruby. They draw on all three pools, which makes them flexible but harder to craft. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Method I: Reforging Bench (recycling failed crafts) (VERIFIED)**
- Needs 3 items of the **same base type, same rarity, uncorrupted**. The output's item level = **lowest input ilvl**. Three 3-affix rares reforge into an unidentified 4-affix rare, which "saves 1 Exalted Orb". Maxroll describes it as "a 1/3rd refund on crafting currency". — [maxroll Reforging Bench](https://maxroll.gg/poe2/resources/reforging-bench-guide)

**Other 0.5 changes that alter methods (VERIFIED)**
- The Recombinator is disabled. Omen of Recombination is removed and deleted on login. — [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)
- Tier-1 values of +level mods on **attack** weapons were cut. 2H Melee/Projectile T1 is now +5 (previously +7). 1H Melee/Projectile T1 is now +4 (previously +5). Quiver +2 projectile became +1. "+level of all Gems on Attack Weapons can now only roll above level 18." — [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)
- New in 0.5: **Shift+Alt-click** an item to open a trade search with its mods. For rares you can toggle each mod to see its price impact. This is a built-in "which mod drives value" tool. — [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)
- Genesis Tree: 6 new ring, 4 amulet and 4 belt bases that are crafted only there, plus caster/minion mods for rings and belts. — [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)

### Inferences
- In 0.5 the one-crafted-mod limit makes the **choice between Greater Essence, Perfect Essence, Alloy or Corrupted Essence** a single, irreversible budget decision per item (unless you annul the crafted mod). An advisor should model it as one "crafted slot" plus one "desecrated slot".
- Desecration is the cheapest "choose 1 of 3" step. Echoes turns it into "1 of 6" for about 37 Ex (see Q4 prices). That makes desecration the natural final-slot filler on mid-value items. Omen of Light (about 8 div) only makes sense when a failed desecration would cost more than that to recover.

### Gaps
- **No maxroll item-specific craft guides were found** (wands, bows, body armour, rings/amulets, jewels as dedicated recipes). Maxroll's PoE2 sitemap lists 338 URLs, and the crafting content is limited to the overview, How to Craft, Abyss, Corruption, Reforging and Chance guides. The +7 wand (fracture + Jawbone), Gemini bow and Abrasion bow recipes from the earlier notes remain **UNVERIFIED**.
- The full Greater/Perfect essence lists by slot and the 13 alloys' exact mods were not extracted.
- The "1 in 3 fracture chance" in the wand recipe (3 mods + unrevealed Jawbone desecrated mod) is **UNVERIFIED**. Fracturing requires ≥4 mods (Q4), which explains why the 4th, desecrated mod is added first. Whether an unrevealed desecrated mod can itself be fractured is unconfirmed.

---

## Q2. Gambling: Vaal odds, Orb of Chance, Architect's Orb, double corruption, fracture tricks

### Takeaway
**No official percentages exist for gear Vaal outcomes.** Maxroll states that "the chances of each are currently unknown", and the only percentage it gives is **50% "No change" on Unique Jewels**. The earlier notes' "about 25% per bucket" remains unverified. The Orb of Chance is confirmed binary (unique or destroyed). The Architect's Orb is a 50/50 between a second enchant and destruction. Omen of Corruption can no longer be obtained in 0.5.

### Cited Findings
- **Vaal Orb outcomes on magic/rare gear:** nothing; add a corrupted enchantment; special outcome +1 socket ignoring the limit (helmet, gloves, boots, chest, shield, focus, martial weapons) or, on wand/staff, quality up to 23%; randomise up to 3 affixes ("reroll up to half of the modifiers ... typically the bad outcome"). — VERIFIED [maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes); [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- **Odds:** "the chances of each are currently unknown". — VERIFIED as maxroll's statement [maxroll Crafting Overview](https://maxroll.gg/poe2/resources/path-of-exile-2-crafting-overview). The "~25% each" buckets and the 100-chest sample (29% reroll, 28% no change) are **UNVERIFIED** (third-party sites only).
- **Unique jewels:** "No change (50%)" or add a corrupted enchantment. — VERIFIED [maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes)
- **Uniques:** nothing, enchant, socket/quality, or values pushed beyond normal ranges. 0.5.0 changed this: the value outcome "now multiplies each modifier based on the current value, instead of randomising the value". The same applies to Sanctifying. — VERIFIED [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)
- **Omen of Corruption** (removes "nothing happens"): "can no longer be obtained" in 0.5.0, and appears on the Currency Exchange only in Standard. — VERIFIED [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients). *Conflict:* maxroll's Corruption guide (updated May 24, 2026, before 0.5 launched) still says it comes from Ritual ([maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes)). The patch notes take precedence.
- **Architect's Orb** (second corruption): poe2db describes it as "Modifies a Corrupted Equipment or Jewel item unpredictably or destroys it" ([poe2db](https://poe2db.tw/us/Architects_Orb)). Maxroll: "a 50/50 chance to add a second Enchantment ... a failure results in the item being destroyed ... can only add an enchantment" ([maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes)). VERIFIED. Price: about **8.64 div** ([poe2db](https://poe2db.tw/us/Divine_Orb)).
- **Crystallised Corruption** (skill gems, from Atziri's Temple): gives a second corruption outcome that can't repeat the first, with a 50/50 chance to destroy the gem. Price about 5.52 div. — VERIFIED [maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes); [poe2db Divine Orb pairs](https://poe2db.tw/us/Divine_Orb)
- **Vaal Infuser:** each use adds 1–2% quality (up to 30%) or corrupts the item. Its corruption does not reroll mods. **Ancient Infuser** (tablets): either transforms the tablet into a random type with rerolled mods, or destroys it. — VERIFIED [maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes)
- **Vaal Cultivation Orb:** replaces up to 2 mods on a Vaal Unique from hidden special mods. On non-Vaal uniques it turns the item into a different corrupted unique of the same class. Price about 1.45 div. — VERIFIED [maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes); [poe2db](https://poe2db.tw/us/Divine_Orb)
- **Waystone Vaal:** can add affixes up to 5 prefixes / 5 suffixes. — VERIFIED [maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes)
- **Orb of Chance:** "Unpredictably either upgrades a Normal item to Unique rarity or destroys it". This confirms the earlier binary report. Price: 1 div ≈ 16.4 Chance (about 32 Ex each). — VERIFIED [poe2db Orb of Chance](https://poe2db.tw/us/Orb_of_Chance). In 0.5 it can also be used on Tablets ([maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)).
- **Chance mechanics (maxroll, page labelled 0.5.4):** the base must match the unique's exact base type. Boss-only uniques can't be chanced. Odds follow a hidden rarity tier system ("Tier 0 and 1 are the rarest"). When a base has several uniques, the more common one comes up more often. "It may take 1000s of Chance Orbs on average to produce one Tier 0 Unique such as Astramentis." Some targets need "closer to 10s or 100s". Value bands are Insane 20+ div, Very High 10–19, High 2–9, Moderate about 1 div. — VERIFIED [maxroll Best Uniques to Chance](https://maxroll.gg/poe2/meta/best-unique-items-to-chance). *Staleness caveat:* the same page still quotes "April 2025" Chance prices (10–13 Ex), so its price figures are outdated even though the mechanics text is current.
- Maxroll: "The only surefire way to produce a profit with an Orb of Chance is to sell it." — VERIFIED [maxroll Best Uniques to Chance](https://maxroll.gg/poe2/meta/best-unique-items-to-chance)
- **Fracture trick:** the Fracturing Orb needs a rare with ≥4 mods and fractures a **random** one, so the odds are 1/(number of mods). Reducing the mod count to exactly 4 gives the best possible odds, 25% per orb for one specific mod. — the ≥4 requirement is VERIFIED ([poe2db Fracturing Orb](https://poe2db.tw/us/Fracturing_Orb); [maxroll Crafting Overview](https://maxroll.gg/poe2/resources/path-of-exile-2-crafting-overview)); the 1/n math is an inference from "random modifier".

### Inferences
- With no published Vaal weights, any Vaal EV an advisor computes must use **community-estimated** weights and be labelled as an estimate.
- Chance EV ≈ P(target) × (unique price) − (Chance price + base price), and P(target) is unknown (tier-based). An advisor can only present it as break-even odds: "you need better than 1 in X for this to be +EV".
- Architect's Orb EV = 0.5 × (value of double-enchanted item) − 0.5 × (item value) − 8.64 div. It is positive only when the second enchant at least doubles the item's value net of cost.

### Gaps
- **Reddit measured Vaal odds and Orb of Chance outcome logs: not accessible** (Reddit blocked scripted access and the search tool excludes reddit.com). All community sample sizes remain **UNVERIFIED**.
- Chancing omen effects: not found on maxroll this session.
- Essence-monster corruption odds (35% break free / 1% upgrade): **UNVERIFIED**. Maxroll only lists "Reroll all the Essences to the same type" with no percentages ([maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes)).

---

## Q3. Profit crafting, stop/sell decisions, and tool complaints or wishes

### Takeaway
Maxroll's 0.5 profit advice is qualitative: learn the chased mods, copy items common in popular builds from poe.ninja profiles, price-check with Shift+Alt-click, and recycle failures through bulk "dump tabs" and the Reforging Bench. **No primary source gave measured margins.** Reddit, where stop/sell anecdotes and tool complaints would live, could not be read. Craft of Exile's own pages show tooling gaps: mod weights are extrapolated, and pricing integration is still on the roadmap.

### Cited Findings
- Profit approach: learn "the most valuable and chased mods", "what's required for an item to be valuable", "what is 'special' in each gear slot". Browse poe.ninja player profiles: "commonly used items across multiple characters with the same build can be good profit crafting ideas". Use the in-game price check (Alt+Shift-click). — VERIFIED [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Simple profit example: "buying a blue ring with a resistance on it and using an Essence to guarantee a second resistance". "Always utilize proof of concept for new ventures." — VERIFIED [maxroll Currency Guide](https://maxroll.gg/poe2/resources/currency-guide)
- **Failure-disposal heuristic (maxroll):** list complete failures in a public tab "marked for the lowest price you are willing to sell for (your 2 Exalted Orb 'dump tab')". Put decent-but-unwanted items in bulk-priced tabs (e.g., 5 Ex). "You don't even have to price check these lower-end crafts, rough guesses for anything under 5 Exalted Orbs is reasonable." When the tabs fill, reforge items in threes. — VERIFIED [maxroll Reforging Bench](https://maxroll.gg/poe2/resources/reforging-bench-guide)
- **When to reforge vs sell:** reforge only for rare or high-demand bases you can't easily trade for, in SSF, or when "the time and effort is worth it". Cons: time, stash space, and losing vendor gold/regal shards. — VERIFIED [maxroll Reforging Bench](https://maxroll.gg/poe2/resources/reforging-bench-guide)
- **Gamble-on-a-cheap-item rule:** maxroll justifies the 50/50 rib desecration on no-MS boots "thanks to the low value of the boots without Movement Speed, the low cost of Preserved Ribs, and the potential of a big win". This implies the rule: gamble when downside value ≈ 0 and step cost is low. — VERIFIED [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- **Expensive-omen threshold:** Chaos/Annul omens are "only recommend[ed] for very high-end crafting ... items that get copied with Mirror of Kalandra". Echoes is worth it "when your Desecrated modifier is particularly crucial to the item's value — and when the cost of each crafting attempt is high enough". — VERIFIED [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- **Trade-price trap:** GGG sets the Divine:Exalted ratio on the trade site manually, so Divine listings can sort above cheaper Exalted listings. Filter buyouts in Exalted. — VERIFIED [maxroll Best Uniques to Chance](https://maxroll.gg/poe2/meta/best-unique-items-to-chance)
- **Tooling state (Craft of Exile, PoE2):**
  - The calculator and simulator exist. Current weightings "have been extrapolated using a special method", meaning they are not official data.
  - The author advises using simulation "as an extra validation" when a setup skews the affix pool, and asks users to report calculation-vs-simulation discrepancies.
  - The old site notes "Everything missing in the current iteration ... is available in that new version" (beta).
  - The beta roadmap still lists "Implement poe.ninja currency prices", "Emulator: spending overview / spending details" and "Patch selector" among the to-do items.
  - VERIFIED [Craft of Exile PoE2](https://www.craftofexile.com/?game=poe2); [CoE beta roadmap](https://beta.craftofexile.com/roadmap?game=poe2); [CoE beta what's new](https://beta.craftofexile.com/whats-new?game=poe2)
- Maxroll notes that complete mod information "is not available in a complete form in game", so players rely on PoE2DB and Craft of Exile. — VERIFIED [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

### Inferences
- A crafting advisor fills a real gap. The leading tool (Craft of Exile) computes probabilities but does not yet integrate live prices or tell you whether to **stop or sell**. Its weights are extrapolated, so any advisor built on similar data inherits that uncertainty.
- A practical stop/sell rule set from verified sources:
  1. Price-check after every value-changing step (Shift+Alt toggle shows which mods drive price).
  2. Continue only if E[value after step] − step cost > current sale value.
  3. Gamble freely when the current item is near dump-tab value (about 2–5 Ex).
  4. Use expensive omens (Erasure/Annul about 9–24 div, Whittling about 12.5 div, Light about 8 div) only when the item's value exceeds them by a wide margin.
  5. Send failures to dump tabs or reforge them in threes.

### Gaps
- **Reddit (r/PathOfExile2, r/pathofexile2builds) was not reachable**, so there are no verified profit-crafting threads, margins, "when I stop" anecdotes, or complaints and wishes about crafting advisors. All such claims are **UNVERIFIED**.
- No primary source gave measured margins for magic-stage or 2-mod-stage sales versus finished items in 0.5.

---

## Q4. Number validation: Greater/Perfect min levels, one-essence limit, Whittling, Fracturing, Hinekora's Lock

### Takeaway
Most numbers check out against poe2db game text and official notes, with three corrections to the earlier notes:
1. **Perfect Transmutation/Augmentation have a minimum mod level of 70** (not 50).
2. **The Fracturing Orb needs ≥4 mods and Atlas specialisation**, and now sells for about 6.2 div.
3. **Whittling now costs about 12.5 div**, about 6,500 Ex rather than the earlier 470–740 Ex.

Hinekora's Lock trades at about **2,241 div** (about 3 Locks per Mirror).

### Cited Findings

**Greater/Perfect minimum modifier levels**
| Currency | Min Modifier Level | Status / source |
|---|---|---|
| Greater Orb of Transmutation | 44 (was 55 before 0.5) | VERIFIED [poe2db](https://poe2db.tw/us/Greater_Orb_of_Transmutation); [0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients) |
| Greater Orb of Augmentation | 44 (was 55) | VERIFIED [0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients); [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) |
| Perfect Orb of Transmutation | **70** | VERIFIED [poe2db](https://poe2db.tw/us/Perfect_Orb_of_Transmutation); [maxroll Overview](https://maxroll.gg/poe2/resources/path-of-exile-2-crafting-overview) |
| Perfect Orb of Augmentation | **70** ("pushing the minimum item level up to level 70 ... only the two best Resistance tiers") | VERIFIED [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) |
| Greater Regal Orb | 35 | VERIFIED [poe2db](https://poe2db.tw/us/Greater_Regal_Orb) |
| Greater Exalted Orb | 35 | VERIFIED [poe2db](https://poe2db.tw/us/Greater_Exalted_Orb) |
| Perfect Exalted Orb | 50 | VERIFIED [poe2db](https://poe2db.tw/us/Perfect_Exalted_Orb) |
| Perfect Chaos Orb | 50 | VERIFIED [poe2db](https://poe2db.tw/us/Perfect_Chaos_Orb) |
| Greater Chaos Orb / Perfect Regal Orb | 35 / 50 (inferred by pattern) | UNVERIFIED (pages not fetched) |
- Maxroll example: a Greater Aug on ilvl 82 boots can roll lightning res no lower than the level-49 tier "of the Tempest" (26–30%). The base Aug can roll down to the level-1 tier. — VERIFIED [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- 0.5: "Greater and Perfect currencies have been made somewhat rarer, with Transmutation and Augmentation being made significantly rarer." Greater Transmute/Aug drop from Act 4. — VERIFIED [0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)
- Drop levels (poe2db): Greater Exalt 72, Perfect Exalt 79, Greater Transmute 46. — VERIFIED [poe2db Greater Exalted](https://poe2db.tw/us/Greater_Exalted_Orb); [poe2db Perfect Exalted](https://poe2db.tw/us/Perfect_Exalted_Orb); [poe2db Greater Transmutation](https://poe2db.tw/us/Greater_Orb_of_Transmutation)

**One-essence / one-crafted-mod limit:** VERIFIED. The rule covers *all* crafted (guaranteed) mods, not just essences: Essences, Perfect/Corrupted Essences and Alloys. Desecrated mods are separate (limit 1, Omen of Putrefaction excepted) ([0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients); [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)). The earlier conflict about Greater/Perfect Exalt results counting as crafted is answered by the definition: only methods that "guarantee a specific modifier" create crafted mods, and Greater/Perfect Exalts add *random* mods, so they don't count. — inference from VERIFIED wording.

**Omen of Whittling**
- Game text: "your next Chaos Orb will remove the lowest level modifier". It names only Chaos Orbs, not Annulment. — VERIFIED [poe2db](https://poe2db.tw/us/Omen_of_Whittling)
- Works with Chaos "of any kind" (Greater/Perfect). "Level" means the **level requirement of the mod tier**, not its tier rank. The mod to be removed is highlighted orange; several light-yellow highlights mean a tie and a random pick among them. Caveat: "+2 to Level of all Minion Skills" on helmets has only a level-41 requirement, so Whittling could remove your best mod. — VERIFIED [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Price: about **12.5 div** (≈6,500 Ex at 522 Ex/div). Drop level 75. — VERIFIED snapshot [poe2db](https://poe2db.tw/us/Omen_of_Whittling). The earlier 470–740 Ex figures are **outdated or contradicted**.

**Fracturing Orb**
- Game text: "Fracture a random modifier on a rare item with at least 4 modifiers, locking it in place ... Cannot be used on Fractured items." — VERIFIED [poe2db](https://poe2db.tw/us/Fracturing_Orb); same in [maxroll Overview](https://maxroll.gg/poe2/resources/path-of-exile-2-crafting-overview)
- 0.5: Fracturing Orbs are among the content that "now require[s] you to specialise in them through Atlas Passive Skills". — VERIFIED [0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients). The specific "Hidden Scars" node, Cleansed maps and area level 75+ (0.5.4) are **UNVERIFIED**.
- Price: about **6.18 div**, with high volume (about 4,004 traded against Divine in 24h). — VERIFIED snapshot [poe2db](https://poe2db.tw/us/Fracturing_Orb); [poe2db Divine pairs](https://poe2db.tw/us/Divine_Orb). This resolves the earlier conflict (4–5 / 11 / 37 div): the current league price is about 6 div.
- 0.5: the Exile's Pilfering Ring and Tracking Scroll of Crafting now track Hinekora's Lock and Fracturing Orb. — VERIFIED [0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)

**Hinekora's Lock**
- Game text: "Allows an item to foresee the result of the next Currency item used on it. Modifying the item in any way removes the ability to foresee." Stack 10, drop level 46, Currency Exchange gold fee 6,000. — VERIFIED [poe2db](https://poe2db.tw/us/Hinekoras_Lock)
- Price: about **2,241 div**. The exchange also lists 1 Mirror ↔ 3 Locks, and Mirror ≈ 5,750 div. — VERIFIED snapshot [poe2db Hinekora's Lock](https://poe2db.tw/us/Hinekoras_Lock); [poe2db Divine pairs](https://poe2db.tw/us/Divine_Orb). This sits inside the earlier 1,325–5,600 div range.
- poe2db also lists a "Runeshape Combinations: Hinekora's Lock Lv70+" entry, which suggests the Lock can come from a Runes of Aldur Remnant runeshape. The meaning of the attached number (2233) is unclear. — UNVERIFIED interpretation [poe2db](https://poe2db.tw/us/Hinekoras_Lock)

**Other crafting-input prices (poe2db 24h snapshot, 2026-11-30; VERIFIED as snapshot)** — [poe2db Divine Orb pairs](https://poe2db.tw/us/Divine_Orb) unless noted
| Item | Price |
|---|---|
| Omen of Sinistral Erasure | 23.9 div |
| Omen of Dextral Erasure | 19.4 div |
| Omen of Sinistral Annulment | 22.3 div |
| Omen of Dextral Annulment | 9.35 div |
| Omen of Light | 8.23 div |
| Omen of Abyssal Echoes | ~37 Ex (1 div = 10.1) |
| Omen of Greater Exaltation | 1 div = 15.8 (≈33 Ex) |
| Omen of Sinistral Crystallisation | 1 div = 2.22 (≈0.45 div) |
| Perfect Exalted Orb | 2.59 div |
| Perfect Chaos Orb | 5.44 div |
| Greater Exalted Orb | 1 div = 27.6 (≈19 Ex) |
| Orb of Annulment | 1 div = 2.2 (≈0.45 div) |
| Vaal Orb | 1 div = 85.4 |
| Greater Regal | 1 div = 73.3 |
| Perfect Transmutation | 1 div = 31.6 |
| Preserved Cranium | 10.1 div |
| Ancient Jawbone | 3.43 div |
| Ancient Collarbone | 2.77 div |
| Ancient Rib | 2.02 div |
| Celestial Alloy | 9.93 div |
| Adaptive Alloy | 4.71 div |
| Sovereign Alloy | 4.27 div |
| Perfect Flux | 48.9 div |
| Potent Liquid Ferocity | 5.81 div |
| Mirror of Kalandra | 5,750 div |

Single-item sources for some rows: [poe2db Echoes](https://poe2db.tw/us/Omen_of_Abyssal_Echoes); [poe2db Greater Exaltation](https://poe2db.tw/us/Omen_of_Greater_Exaltation); [poe2db Crystallisation](https://poe2db.tw/us/Omen_of_Sinistral_Crystallisation); [poe2db Perfect Exalted](https://poe2db.tw/us/Perfect_Exalted_Orb); [poe2db Perfect Chaos](https://poe2db.tw/us/Perfect_Chaos_Orb); [poe2db Greater Exalted](https://poe2db.tw/us/Greater_Exalted_Orb); [poe2db Annulment](https://poe2db.tw/us/Orb_of_Annulment); [poe2db Vaal](https://poe2db.tw/us/Vaal_Orb); [poe2db Greater Regal](https://poe2db.tw/us/Greater_Regal_Orb); [poe2db Perfect Transmutation](https://poe2db.tw/us/Perfect_Orb_of_Transmutation).

### Inferences
- The price ladder sets natural decision thresholds:
  - Echoes (≈0.07 div) is almost always worth it on any item worth more than a few div.
  - Light (≈8 div) and Erasure/Annul omens (≈9–24 div) need items worth tens of div or more.
  - Whittling (≈12.5 div) needs a near-finished item with a known lowest-level bad mod.
  - Hinekora (≈2,241 div, about 0.39 Mirror) only pays on mirror-tier finishing steps.
- Fracturing at about 6 div with 1/n odds costs about 6 × n div in expectation to lock one specific mod: about 24 div at 4 mods, plus the base and prep. That anchors the value a fractured base must reach to be worth selling.

### Gaps
- Greater Chaos and Perfect Regal minimum levels were not fetched (assumed 35 and 50 by pattern).
- The price snapshot's league label was not visible in the extracted text. Prices move hourly, so re-pull them from poe2db or poe.ninja at the time of use.
- Hinekora's Lock's runeshape source and its exact behaviour with Omens (whether the foresee includes omen effects) were not verified.
