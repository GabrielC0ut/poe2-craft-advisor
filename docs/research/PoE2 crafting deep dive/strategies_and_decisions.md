# PoE2 Crafting Strategies and Profit-Crafting Decision-Making (as of late Nov 2026)

> **How these notes were made:** Every page fetch (WebFetch) failed. maxroll.gg, timesaver.gg, bugfree.gg, domistae.github.io and sportskeeda all returned DNS errors because they are outside this session's network allowlist. So every finding below comes from **search-engine result summaries/snippets**, not from reading the full pages. Treat exact numbers as "reported by" the cited source. The cited sources are mostly fan, guide and RMT-adjacent sites (u4n, mmoexp, mmojugg, aoeah, u4gm and similar sell currency), and their quality varies. I could not read the official patch notes in full.
>
> **Timeline (important for "current"):** 0.5.0 "Return of the Ancients" (league: Runes of Aldur) launched May 29, 2026. It is reported as the **final Early Access league**. Reports say 0.6 was cancelled and **1.0 launches Dec 11, 2026**, which is about 11 days after these notes ([ggseason](https://ggseason.com/poe2/); [ggseason leagues list](https://ggseason.com/blog/path-of-exile-2-all-leagues-dates/); [Yahoo/tech](https://tech.yahoo.com/gaming/articles/path-exile-2-devs-confirm-183845027.html)). Patches 0.5.3, 0.5.4 and 0.5.5 are referenced in guides. **Everything here reflects 0.5.x and may be invalidated by 1.0 within days.**

## Step-by-step popular crafting methods (with patch notes)

### Takeaway
The 0.5.x meta is built on "deterministic-ish" layering. You take a good base, then land one guaranteed mod (essence, Perfect Essence or Alloy, since **only one crafted/guaranteed mod per item** in 0.5). You fill the remaining sides with omen-guided Exalts (Sinistral/Dextral Exaltation, Greater Exaltation), add a desecrated mod via Abyssal Bones and the Well of Souls (Necromancy and Abyssal Echoes omens), and clean up with side-targeted Annul/Chaos omens (Annulment, Erasure, Whittling, Light). Fracturing locks a key mod. Hinekora's Lock previews a risky step. The Recombinator was removed in 0.5.

### Cited Findings
**Omen basics / Exalt steering**
- Omen of Sinistral Exaltation makes the next Exalted Orb add only prefixes, and Dextral only suffixes. Greater Exaltation adds two random mods and can stack with a Sinistral/Dextral omen so both land on the chosen side. Stacking Sinistral+Dextral with a Greater omen gives control of both sides (search summary of [poe-vault](https://www.poe-vault.com/poe2/guides/currency-and-crafting), [mobalytics omen guide](https://mobalytics.gg/poe-2/guides/omen-crafting), [stratlore omens](https://poe2.stratlore.com/en/items/omens/)).
- Omens drop from Ritual and act as "meta-modifiers" that make crafting more deterministic ([maxroll overview](https://maxroll.gg/poe2/resources/path-of-exile-2-crafting-overview); [sportskeeda omen guide](https://www.sportskeeda.com/mmo/path-exile-2-poe2-omen-guide-get-use)).

**Essence -> Perfect Essence + omen workflow**
- Since 0.3, essences guarantee specific modifiers ([mobalytics 0.3 crafting changes](https://mobalytics.gg/poe-2/guides/0-3-crafting-changes)).
- Perfect Essence flow, as reported: (1) leave an open slot on the side you need; (2) activate Omen of Sinistral/Dextral **Crystallisation**, otherwise the Perfect (or Corrupted) Essence removes a *random* mod; (3) apply the Perfect Essence, which removes one mod on the chosen side and adds its guaranteed mod; (4) fill the remaining slots with Sinistral/Dextral Exaltation; (5) stack omens as needed. Crystallisation is for *replacing* filler with the essence mod. Exaltation omens are for *adding* a missing-side mod ([stratlore essences](https://poe2.stratlore.com/en/items/essences/); [stratlore omens](https://poe2.stratlore.com/en/items/omens/); [timesaver 0.5 crafting guide](https://timesaver.gg/blog/poe2-0-5-crafting-guide)).
- **0.5 rule:** only one Essence, Alloy or Perfect Essence can be applied per item, because they share a single crafted-mod slot (search summary of the guides above; also [bugfree 0.5 crafting changes](https://bugfree.gg/guides/poe2-crafting-changes-0-5-0)). *Conflict:* sources disagree on whether Greater/Perfect Exalt results count toward the one crafted-mod limit. One guide says Greater/Perfect slams add normal random mods and are not limited. Another ties "counts as crafted" to a specific combined-Exaltation setup ([exiledesk](https://exiledesk.com/en/blog/greater-perfect-orb-difference/); [boostmatch currency 0.5](https://boostmatch.gg/blog/poe-2/articles/poe2-currency-guide-patch-050-runes-of-aldur)). Unverified against the official notes.

**Chaos/Annul removal omens**
- Omen of Whittling: the next **Chaos Orb** removes the mod with the lowest *required level*, not the lowest tier. It does **not** work with Annulment. Recommended only on items "one modifier away from great." Reported price is about 470–740 Exalted, varying by guide date ([dadsofexile omens](https://dadsofexile.com/omens); [mobalytics omen guide](https://mobalytics.gg/poe-2/guides/omen-crafting); [timesaver omens](https://timesaver.gg/blog/poe2-omens-guide)).
- Omen of Sinistral/Dextral Annulment: the next Orb of Annulment removes only a prefix or only a suffix. Omen of Sinistral/Dextral **Erasure** is the Chaos Orb equivalent: it removes only a prefix or suffix and then adds a random mod ([poe-vault](https://www.poe-vault.com/poe2/guides/currency-and-crafting); [timesaver annulment](https://timesaver.gg/blog/poe2-orb-of-annulment-guide)).
- Common patterns: fracture the key mod, then side-annul the unwanted mod. Or take a near-perfect rare, identify the single weak mod, and use the matching Erasure + Chaos to reroll only it ([crafting codex](https://domistae.github.io/poe2-leveling/poe2_crafting_codex.html); [guides-factory](https://guides-factory.com/guides/poe2-currency-guide)).

**Desecration (Abyss) workflow, 0.5.x**
- Start with a rare that has an open affix. Imbue a matching Abyssal Bone (tier by item level, type by slot) to add a blank Desecrated mod. Reveal it at the Well of Souls and pick 1 of 3 options ([poe2craft Well of Souls](https://poe2craft.com/guides/abyss-well-of-souls); [maxroll abyss 0.5.4](https://maxroll.gg/poe2/resources/abyss)).
- Omen of Sinistral/Dextral Necromancy forces the reveal to a prefix or suffix. Prefixes are usually the priority. Omen of Abyssal Echoes rerolls the 3 offered options once. Sources disagree on when to activate it: before activating the Well, or before Reveal. Omen of Light + Orb of Annulment removes only the desecrated mod. Loop: Necromancy + Bone, then Echoes if the offers are bad, then on a miss Light + Annul and repeat ([vulkk desecration](https://vulkk.com/2025/09/05/path-of-exile-2-desecration-crafting-guide/); [conquestcapped abyss](https://conquestcapped.com/guides/path-of-exile-2/poe-2-abyss-guide/); [mmoso](https://www.mmoso.com/news/path-of-exile-2-well-of-souls-and-desecrated-modifiers-explained)).
- Lich omens (Sovereign, Liege, Blackblooded) lock the reveal to a specific Lich's mod pool, for weapons and jewellery only, and can be stacked with Sinistral/Dextral (same sources).
- 0.4: Abyss went core. It spawns on Atlas maps and is forceable via tablets. Desecration access was more limited than in 0.3 because Abyss no longer appears in every area ([mobalytics abyss core](https://mobalytics.gg/poe-2/guides/abyss-core); [mobalytics 0.4 livestream summary](https://mobalytics.gg/poe-2/guides/0-4-the-last-of-the-druids-content-livestream-summary)).

**Fracturing Orb**
- Locks one *random* mod on a rare, so it can't be removed or rerolled. One per item, and it can't be used on an already-fractured item. There are no Fracturing Shards in PoE2 ([timesaver fracturing](https://timesaver.gg/blog/poe2-fracturing-orb-guide)).
- Standard prep trick: reduce the item to a few mods so the odds of hitting the desired one improve. Example: an i81 Dueling Wand with +5 lightning skills plus 2 other mods, then desecrate with a Jawbone for a 4th mod, gives "a 1 in 3 chance to land the fracture." (The reported odds seem to treat the unrevealed desecrated mod as unfracturable, or are approximate.) ([mobalytics +7 wand guide](https://mobalytics.gg/poe-2/profile/bigdaddygaming/guides/0-5-7-wand-crafting-guide)).
- 0.5.4 drop source: Cleansed monsters in Cleansed maps after allocating the "Hidden Scars" Atlas passive, area level 75+ ([timesaver fracturing](https://timesaver.gg/blog/poe2-fracturing-orb-guide)). Price fell from about 70–80 div in early EA to about 4–5 div in 0.5.x per one guide. Another guide says about 11 div, and a poe.ninja Standard page snippet showed about 37 div. **Prices conflict** ([timesaver](https://timesaver.gg/blog/poe2-fracturing-orb-guide); [poe.ninja standard](https://poe.ninja/poe2/economy/standard/currency); [poe.ninja Runes of Aldur](https://poe.ninja/poe2/economy/runesofaldur/currency)).

**Greater/Perfect orbs (minimum mod level)**
- Greater Transmutation and Augmentation have a minimum mod level of 44, changed from 55 in 0.5. Greater Regal, Exalted and Chaos have 35, and Perfect versions have 50 (citing poe2db) ([exiledesk](https://exiledesk.com/en/blog/greater-perfect-orb-difference/); [timesaver greater/perfect](https://timesaver.gg/blog/poe2-greater-perfect-currency-guide); [poexplorer Greater Exalted](https://poexplorer.com/poe2/items/greater-exalted-orb/)). *Note:* one search summary claimed "Greater Orbs min level 44" generally. That appears to apply to Transmute/Aug only. One source took its values from a community tool.
- Rule of thumb: if the base's item level can't roll the target tier, no currency will produce it, so check ilvl first ([poe-vault](https://www.poe-vault.com/poe2/guides/currency-and-crafting)).

**Hinekora's Lock**
- "Allows an item to foresee the result of the next Currency item used on it. Modifying the item in any way removes the ability to foresee." Mainly used to preview a Vaal Orb corruption or a final finishing step. Reported as available via the Currency Exchange (unlocks after Act 3) ([timesaver Hinekora guide](https://timesaver.gg/blog/poe2-hinekoras-lock-guide); [poe2.dev economy](https://www.poe2.dev/mechanics/economy)). Prices are enormous and conflicting, reported at about 1,325 div to about 5,600 div, so it is used only on mirror-tier items ([timesaver Hinekora price](https://timesaver.gg/blog/poe2-hinekoras-lock-price-guide)).

**Recombination**
- The Recombinator (added in 0.2/0.3 and used for profit) was **removed in 0.5**, and the Omen of Recombination is deleted on login ([boostmatch 0.5](https://boostmatch.gg/blog/poe-2/articles/poe2-patch-05-return-of-the-ancients-pathcnotes); [boostmatch currency 0.5](https://boostmatch.gg/blog/poe-2/articles/poe2-currency-guide-patch-050-runes-of-aldur); historical guide: [note.com recombinator money making](https://note.com/heatshiver/n/nd987d73b19c7?hl=en)).

**New 0.5 crafting layers (Runes of Aldur)**
- Remnants have 2–10 Runeshape slots. More Runeshapes means a harder encounter and a stronger result. Verisium Runeforging adds Runic Ward to armour. 13 **Alloys** add new mods by *replacing* existing mods, similar to Perfect Essences, and are unlocked after the Fallow (Farrow?) quest in Act 2. 3 **Fluxes** convert a resistance mod to another attribute. The **Genesis Tree** consumes Wombgifts and Hiveblood to create rings, amulets, belts and currency ([keengamer 0.5 notes](https://www.keengamer.com/articles/guides/path-of-exile-2-0-5-0-patch-notes-return-of-the-ancients-changes/); [game8 0.5 summary](https://game8.co/games/Path-of-Exile-2/archives/601782); [mobalytics 0.5 hub](https://mobalytics.gg/poe-2/guides/0-5-patch-notes); [metaroad Genesis Tree](https://metaroad.gg/poe2/walkthroughs/poe2-genesis-tree-breach)).
- Transcendent Alloy can again be applied to Foci and Wands as of 0.5.3 ([mmoexp wand guide](https://www.mmoexp.com/News/poe-2-0-5-wand-crafting-guide-secret-tech-for-the-best-meta-build-weapon.html)).

### Inferences
- The typical 0.5 high-end recipe is: high-ilvl base → (optional) fracture a key mod → one guaranteed mod (Perfect Essence *or* Alloy) → omen-steered Exalts / Greater Exaltation on open sides → desecrate a final mod with Necromancy + Echoes → clean up with Light/Annulment/Erasure → Vaal (with or without a Hinekora preview) only on mirror-tier items.
- The one-crafted-mod cap makes the *choice* of guaranteed mod the key design decision for each craft. Essence-stacking routes from 0.3/0.4 no longer work.

### Gaps
- I could not read the official 0.5.0 patch notes. The exact wording of the one-crafted-mod rule, and whether desecrated mods count toward it, is unverified.
- No quantified odds for a basic transmute/aug/regal/exalt chain beyond "random weighted." Mod weights live on poe2db, which I didn't reach.
- I did not confirm the 0.5 effect of "Omen of Catalysing Exaltation" (see below) or the exact names and effects of all 13 alloys.

## Item-class-specific meta crafts

### Takeaway
In 0.5 the money crafts centre on **+skill-level casters** (wands/foci/staves via fracture + Greater Exaltation + desecration + Transcendent Alloy), **physical bows** (Gemini/Cavalry/Guardian bases, Greater Essence of Abrasion), **jewels** (fractured crit base + chaos/liquid emotions) and **jewellery** (catalyst quality + Catalysing Exaltation omen). Waystone/tablet crafting was simplified in 0.4 when desecration and instilling were removed from maps.

### Cited Findings
- **+7 wand (0.5):** i81 Dueling Wand. Fracture +5 lightning skills, with about a 1/3 fracture chance via the 3-mods + Jawbone desecration prep. Then Greater Exaltation on a prefix, among other steps. A cheaper +6 route also exists ([mobalytics +7 wand](https://mobalytics.gg/poe-2/profile/bigdaddygaming/guides/0-5-7-wand-crafting-guide)). Budget 0.5.5 elemental wand: start from a magic wand with +3/+4 matching spell levels and accept fewer levels than max to control cost ([mmogah 0.5.5 weapons](https://www.mmogah.com/news/path-of-exile-2/poe-2-055-weapon-crafting-guide-how-to-build-powerful-starter-weapons-at-low-cost)). One low-reliability source claims a multi-step corruption route reaches "+11 spell skills" ([mmoexp wand](https://www.mmoexp.com/News/poe-2-0-5-wand-crafting-guide-secret-tech-for-the-best-meta-build-weapon.html)). Unverified.
- **Bows:** bows are described as "giga meta," with Gemini Bows the main target. Best-selling bows are often *magic* bows with a strong % physical roll that get suffix rerolls ([mobalytics expedition crafting](https://mobalytics.gg/poe-2/guides/expedition-crafting)). 0.5.5 physical bow: 120%+ increased Physical Damage via Greater Essence of Abrasion, comparing Cavalry Bow (lvl 72) and Guardian Bow (lvl 77) bases ([mmogah 0.5.5](https://www.mmogah.com/news/path-of-exile-2/poe-2-055-weapon-crafting-guide-how-to-build-powerful-starter-weapons-at-low-cost)).
- **Weapon essence nerf (0.4):** Perfect Essence of Battle's +levels dropped from +4 to +3 on 1H melee/bows and from +6 to +5 on 2H/crossbows. Greater Essence of Sorcery was buffed to 149–188% spell damage, up from 110–129%. Old items could be updated with a Divine Orb ([maxroll 0.4 patch notes](https://maxroll.gg/poe2/news/0-4-0-patch-notes-the-last-of-the-druids)).
- **0.4 Druid talisman weapons** had a dedicated crafting guide ([aoeah 0.4 talisman](https://www.aoeah.com/news/4275--poe-2-04-high-dps-druid-talisman-weapons-crafting-guide-the-last-of-the-druid)). Likely superseded.
- **Jewels:** a fractured crit-damage base on an Emerald/Sapphire, then Chaos for a valuable 2nd suffix, aiming for a strong 3rd suffix, with an optional Breach/Refined catalyst finish ([mmoexp jewel guide](https://www.mmoexp.com/News/poe-2-jewel-crafting-guide-craft-five-mod-jewels-for-50-divines-less.html)). Budget: a jewel with 2–3 good mods plus Diluted Liquid Ire, reported as a 50% chance to replace a random prefix with an ES mod. Higher budget: 2 good suffixes + exactly 1 prefix, then Potent Liquid Ferocity ([u4gm 0.5 jewel](https://www.u4gm.com/path-of-exile-2/blog-path-of-exile-2-0.5-jewel-crafting-guide)). Low-reliability RMT-adjacent sources.
- **Rings/amulets with catalysts:** each catalyst boosts one mod family (e.g., Flesh = life, Esh's = lightning). Refined twins work on jewels. A different catalyst type *replaces* existing quality. Quality caps conflict: 20% normally, with Breach Rings reported at 40% vs 50% in different sources. Omen of Catalysing Exaltation makes the next Exalt consume all catalyst quality to bias toward that mod type ([poe2wiki Catalyst](https://www.poe2wiki.net/wiki/Catalyst); [stratlore catalysts](https://poe2.stratlore.com/en/items/catalysts/); [timesaver catalysts 0.5.2](https://timesaver.gg/blog/poe2-catalysts-guide); [poe2fun catalysts](https://poe2fun.com/guides/poe2-catalyst-guide)). Necrotic Catalyst was new in 0.5.2 ([timesaver catalysts](https://timesaver.gg/blog/poe2-catalysts-guide)).
- **Waystones/tablets (0.4+):** maps can no longer be crafted with desecration mods or distilled/instilled with Delirium. Precursor tablets lost Abyss crafting and are modified with an "Ancient Infuser" instead ([search summary, 0.4 recap sources: vulkk](https://vulkk.com/2025/12/05/path-of-exile-2-last-of-the-druids-everything-you-need-to-know/); [poe-vault 0.4 notes](https://www.poe-vault.com/poe2/news/poe2-last-of-the-druids-patch-notes-updated)). Ancient Infuser mention is from a single source, unconfirmed. 0.4 tablet mods: "of the Essence" gives 70–100% increased essence chance, and "of Omens" gives 35–70% increased omen chance ([maxroll 0.4 notes](https://maxroll.gg/poe2/news/0-4-0-patch-notes-the-last-of-the-druids)).
- Body armour: a 0.5 low/high budget equipment guide exists (Chronomancer) ([mobalytics paintmaster](https://mobalytics.gg/poe-2/profile/paintmaster/guides/recoup-chronomancer-gear-crafting-guide)), and Runeforging adds Runic Ward to armour in 0.5 ([keengamer](https://www.keengamer.com/articles/guides/path-of-exile-2-0-5-0-patch-notes-return-of-the-ancients-changes/)). I could not get step details.

### Inferences
- Caster weapons with +levels are the most consistent high-value craft target in 0.5 because +levels mods are fracturable "anchors" that buyers price heavily.
- For bows, the "magic bow with high % phys, sell or reroll suffixes" approach is a low-capital craft that suits bulk crafting.

### Gaps
- No specific body-armour, spear or staff meta recipes were confirmed for 0.5.
- No 0.5-specific waystone/tablet crafting recipe was found beyond the removal of desecration and instilling from maps.

## Profit crafting: what's profitable and how items are evaluated

### Takeaway
The commonly cited profit routes are **fracture-based caster weapons, meta bows, and jewels**, plus farming the crafting inputs (Fracturing Orbs). The Recombinator money-maker of earlier patches is gone. I found little hard, current profit data. Most profit claims are anecdotes from single creators or RMT-adjacent sites.

### Cited Findings
- Fracturing Orb farming (0.5.5): one creator reported about 120 div profit across about 14 maps using Sacred Bloom + Ritual tablets in Cleansed areas. The source notes profits "naturally vary" with drops, map speed and prices ([mmoexp fracturing farm](https://www.mmoexp.com/News/poe-2-0-5-5-fracturing-orb-farming-guide-120-divines-in-14-maps-with-sacred-bloom-ritual-tablets.html)). A single anecdote.
- Bow flipping: take every Gemini Bow and reroll mods. In 0.1, sales ranged from 0.5 to 15 div ([mobalytics expedition crafting](https://mobalytics.gg/poe-2/guides/expedition-crafting)). This data is historical.
- The jewel guide pitches "five-mod jewels for 50+ divines less" than buying them ([mmoexp jewel](https://www.mmoexp.com/News/poe-2-jewel-crafting-guide-craft-five-mod-jewels-for-50-divines-less.html)). Marketing framing.
- "Low-tier crafting becomes meaningfully more expensive relative to high-tier value" in 0.5, per one guide's reading of the Greater-orb mod-level change ([bugfree 0.5](https://bugfree.gg/guides/poe2-crafting-changes-0-5-0), via search summary).
- Recombinator profit (pre-0.5): a beginner money-making guide existed for recombinating, but the method no longer exists ([note.com](https://note.com/heatshiver/n/nd987d73b19c7?hl=en)).
- Price-check discipline: check prices before buying the base (to confirm the finished item justifies the entry cost), during the craft "whenever a promising mod appears and changes the value path," and after finishing, because the market may have moved ([elyxir price checks](https://www.elyxir.gg/guide/path-of-exile-2/path-of-exile-2-crafting-price-checks-how-to-value-items-before-you-commit)).
- Selling difficulty: one player notes finished high-end items are hard to sell because "buyers who can afford them often already have better ones" ([Steam discussion](https://steamcommunity.com/app/2694490/discussions/0/598517419154141084)).
- Spotting high-value items: guides exist on identifying valuable bases and mods before investing ([Steam guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3415604016); [gamertagzero](https://gamertagzero.com/guide-to-spotting-crafting-high-value-items-in-path-of-exile-2/)).

### Inferences
- In practice, profit crafters target items with a fracturable anchor mod and a clear buyer pool (meta-build weapons). They sell at an intermediate stage when the next step's expected value is lower than the current sale value. A typical intermediate stage is a fractured base or a magic item with a top-tier anchor.
- Opportunity cost: a creator's map-farm profits (e.g., about 120 div / 14 maps) set a benchmark that crafting margins must beat.

### Gaps
- No reliable data on markups for "magic/2-mod stage" sales vs. finished items, or on bulk base-crafting margins in 0.5.
- No Reddit threads were retrieved directly. Search did not surface r/PathOfExile2 discussions on these topics.

## How players decide when to stop (EV, brick thresholds, sunk cost)

### Takeaway
The guidance is to treat each step as an expected-value decision: continue only while the expected gain of the next step beats selling now (or selling the materials). Stop at mid-craft states that don't justify more investment, and avoid branches that only pay off on a perfect roll ("lottery tickets"). Budget crafters cap spend per base and discard on a brick.

### Cited Findings
- EV framing: keep going only while the expected gain beats selling as-is. Stop once the next attempt no longer beats the best visible market alternative. The example (25 chaos per attempt, 10% success, 250 chaos threshold) is **hypothetical**, not market data ([thexboxhub economy](https://www.thexboxhub.com/reading-path-of-exile-2s-economy-like-a-console-pro/)).
- "If a mid-craft state does not support further investment, stop before more resources disappear." A branch that pays only on a perfect top-tier roll is effectively a lottery ticket ([elyxir](https://www.elyxir.gg/guide/path-of-exile-2/path-of-exile-2-crafting-price-checks-how-to-value-items-before-you-commit)).
- Budget heuristic: "feed like 5-10 chaos orbs into an item if it has 1-2 stats I want, and if it bricks, chuck it" ([Steam discussion](https://steamcommunity.com/app/2694490/discussions/0/598517419154141084)).
- Whittling and Erasure omens are recommended only for items "one modifier away from great," i.e. use expensive finishing tools only when the item's value justifies them ([guides-factory](https://guides-factory.com/guides/poe2-currency-guide); [mobalytics omen guide](https://mobalytics.gg/poe-2/guides/omen-crafting)).
- Hinekora's Lock exists to avoid bricking a top item on the final step (previewing a Vaal or finishing currency). It is economical only when the item's value dwarfs the Lock's price ([timesaver Hinekora](https://timesaver.gg/blog/poe2-hinekoras-lock-guide)).
- Forum sentiment about 0.4 called crafting RNG harsh and essence crafting "severely limited" (user opinion) ([official forum 0.4 thread](https://webcdn.pathofexile.com/forum/view-thread/3905001); [forum: omens and greater essence scarcity](https://www.pathofexile.com/forum/view-thread/3697761)).

### Inferences
- Brick thresholds in practice: (a) the anchor mod is lost, (b) a slot is filled with an unremovable bad mod (e.g., after fracturing the wrong mod), (c) cleanup cost (omen + annul) exceeds the gap between the current and target value.
- Sunk cost: the EV framing explicitly ignores past spend. The decision uses only current sale value vs. the expected value of continuing.

### Gaps
- No published PoE2-specific "brick threshold" figures or community EV calculators for 0.5 crafts were found (craftofexile-style simulators likely exist but weren't surfaced).

## Gambling activities and known odds

### Takeaway
The main gambles are Vaal corruption (four roughly 25% buckets on gear; double corruption via Architect's Orb), the Orb of Chance on bases for uniques (in 0.5.4 reported as binary: unique or destroyed, with chase uniques at about 1/1000–1/2000 or worse), and corrupting essence monsters. Odds are community-measured, not official.

### Cited Findings
- **Vaal Orb on gear:** guides list four outcomes at about 25% each: an enchant/implicit, a magic-affix reroll, a socket change, or nothing. A measured sample of 100 two-socket chests found about 29% reroll and 28% no change, with the rest split between sockets and implicits (small sample, older patch) ([switchbladegaming](https://www.switchbladegaming.com/path-of-exile-2/vaal-orb-outcomes/); [mmojugg](https://www.mmojugg.com/news/vaal-orb-risks-in-path-of-exile-2.html); [mobalytics vaal guide](https://mobalytics.gg/poe-2/guides/vaal-corrupting)).
- **Omen of Corruption** removes the "No Change" outcome from the next Vaal Orb ([mobalytics vaal](https://mobalytics.gg/poe-2/guides/vaal-corrupting)).
- **Gems:** reported as a 25% split, including gem level ±1. A caveat says not all gems have all outcomes ([u4n gems](https://www.u4n.com/news/poe-2-vaal-orb-skill-gem-outcome-chances-explained.html); [vhpg](https://www.vhpg.com/vaal-orb/)). **Uniques/jewels:** 25% each, including Vaal-only enchants and a divine-style reroll on jewels ([u4n uniques](https://www.u4n.com/news/poe-2-vaal-orb-unique-items-outcome-chances-explained.html); [u4n jewels](https://www.u4n.com/news/poe-2-vaal-orb-jewel-corruption-outcomes-unique-nonunique-jewel-effects-explained.html)).
- **Essence monsters:** corrupting gives about 35% that the monster breaks free immediately and about 1% for the rarest upgrade ([u4n essence monsters](https://www.u4n.com/news/poe-2-vaal-orb-essenceimprisoned-monsters-outcome-chances.html)).
- **Double corruption (0.5.3):** possible only with an **Architect's Orb**, not a second Vaal. Framed as a "50/50 gamble" ([timesaver double corruption](https://timesaver.gg/blog/poe2-double-corruption-guide)).
- **Orb of Chance:** in 0.5.4, reported as binary (unique or the item is destroyed, no magic/rare consolation). Older guides describe magic/rare outcomes, so this conflicts by patch. Chase uniques sit at about 0.05–0.1% (about 1/2000–1/1000) or lower. Examples: Shavronne's Satchel at 1.175% on a Fine Belt, Splinterheart at 15% on a Recurve Bow. Headhunter/Mageblood on belts are estimated at about 1/1000–2000 for a unique hit with 1 of 3 possible uniques (single estimate). Two chancing omens alter the odds, but no details were found ([timesaver chance guide](https://timesaver.gg/blog/poe2-orb-of-chance-guide); [poe2tools chance](https://poe2tools.net/en/orb-of-chance/); [dving](https://dving.net/guides/path-of-exile-2-guides/orb-of-chance); [overgear](https://overgear.com/guides/poe-2/how-to-use-orb-of-chance/)).
- Hinekora's Lock can preview a Vaal outcome before committing ([timesaver Hinekora](https://timesaver.gg/blog/poe2-hinekoras-lock-guide)).

### Inferences
- Vaal is +EV only when the "brick" outcome (a bad affix reroll) costs less than the upside. Typical uses are cheap rares with high implicit upside, or Omen of Corruption + Hinekora on top-end items.
- Chancing is a volume/EV gamble: it is worthwhile only when (base price + chance orb) × expected attempts is below the unique's market price.

### Gaps
- Nothing found on the Vaal Cultivation Orb, unidentified-gear gambling, Expedition (Gwennen-style) gambling, or Ultimatum-style gambles with odds in 0.5.
- No details on the effects of the chancing omens.

## Patch changes that shifted the meta (0.3 → 0.4 → 0.5.x)

### Takeaway
0.3 reworked essences to guarantee mods and introduced desecration. 0.4 made Abyss core, removed map desecration and instilling, nerfed Perfect Essence of Battle, and disabled the Homogenising omens. 0.5 removed the Recombinator, capped items at one crafted/guaranteed mod, lowered the Greater Transmute/Aug floor to 44, and added Alloys/Fluxes/Runeforging/Genesis Tree. 1.0 (Dec 11, 2026) is next.

### Cited Findings
- 0.3: essences reworked to guarantee specific mods. Desecration added; a Recombinator "Unpredictable Recombination" tab was added ([mobalytics 0.3 changes](https://mobalytics.gg/poe-2/guides/0-3-crafting-changes); [sportskeeda 0.3 changes](https://www.sportskeeda.com/mmo/path-exile-2-all-crafting-changes-0-3-0-the-third-edict)).
- 0.4 (Last of the Druids, about Dec 2025): Abyss became core. Map desecration and Delirium instilling/distilling were removed. Perfect Essence of Battle was nerfed and Greater Essence of Sorcery buffed. Omen of Homogenising Exaltation/Coronation were disabled from dropping. Tablet essence/omen chance mods were raised ([maxroll 0.4 notes](https://maxroll.gg/poe2/news/0-4-0-patch-notes-the-last-of-the-druids); [mmojugg 0.4 highlights](https://www.mmojugg.com/news/path-of-exile-2-patch-040-patch-notes-highlights.html); [vulkk 0.4](https://vulkk.com/2025/12/05/path-of-exile-2-last-of-the-druids-everything-you-need-to-know/)).
- 0.5 (Return of the Ancients, May 29 2026): the Recombinator was removed. Single crafted-mod cap. Greater Transmute/Aug floor dropped from 55 to 44. Alloys, Fluxes, Runeforging, Remnants and the Genesis Tree were added. Transcendent Alloy on wands/foci was restored in 0.5.3. Necrotic Catalyst arrived in 0.5.2. Fracturing Orb drops were tied to Cleansed maps and Hidden Scars in 0.5.4. 0.5.5 added further Runeforging content ([keengamer](https://www.keengamer.com/articles/guides/path-of-exile-2-0-5-0-patch-notes-return-of-the-ancients-changes/); [boostmatch](https://boostmatch.gg/blog/poe-2/articles/poe2-patch-05-return-of-the-ancients-pathcnotes); [exiledesk](https://exiledesk.com/en/blog/greater-perfect-orb-difference/); [mmoexp 0.5.5 next league](https://www.mmoexp.com/News/poe-2-next-league-guide-0-5-5-patch-notes-new-classes-and-1-0-release-date-explained.html)).
- 0.6 was cancelled and 1.0 is set for Dec 11, 2026 (fan/news sites; one calls the date a prediction) ([ggseason](https://ggseason.com/poe2/); [aoeah 0.6](https://www.aoeah.com/news/4681--poe-2-06-release-date-next-new-class--league-season-content)).

### Inferences
- The long-run trend runs from random slamming toward guaranteed-mod and omen-steered crafting. GGG also counter-balanced it each patch by removing high-throughput exploits (Homogenising omens, Recombinator) and capping guaranteed mods.
- Since 1.0 lands Dec 11, 2026, anything written here should be flagged as "0.5.x Early Access meta, pending 1.0 changes."

### Gaps
- No 1.0 crafting patch notes were found as of Nov 30, 2026.
- 0.5.5 Runeforging specifics were not retrieved.
- Full page fetches were blocked (maxroll.gg, timesaver.gg, bugfree.gg, domistae.github.io, sportskeeda), so details rely on search summaries. A follow-up with those domains allowed would firm up the exact numbers.
