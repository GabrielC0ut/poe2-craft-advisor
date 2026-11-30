# PoE2 crafting recipes: jewels, waystones, precursor tablets, and profit loops (live 0.5.x, researched 2026-11-30)

> **Scope and method.**
> - **Sources checked:**
>   - YouTube search-result pages (titles, channels, description snippets, chapter titles), via about 20 queries. Watch pages and transcripts are blocked (a watch-page fetch returned a 417-byte stub).
>   - Written guides: maxroll (tablet farming, updated Sep 2, 2026; atlas tips; corruption; waystone guide, which is archived), poe2db item and currency texts with live price snapshots, and the poe2db copy of the 0.5.0 and 0.5.5 patch notes saved in `../PoE2 crafting deep dive/raw/`.
>   - Two RMT-site rewrites of YouTube guides (mmoexp, dstouria/s7ty). These are secondary and paraphrased, so treat their numbers as approximate.
>   - poe2fun.
> - **Unreachable:** mobalytics.gg, poecurrency.com, poe2wiki.net, github.com (403/DNS-blocked), iggm (403), and Reddit.
> - **Dating:** Relative YouTube ages are converted against 2026-11-30. "5mo ago" ≈ late June/July 2026 (0.5.0–0.5.2). "1–3mo ago" ≈ Aug–Oct 2026 (0.5.5).
> - **Price units:** poe2db snapshots are written "1 Divine Orb = N X", meaning N units of X per divine.
> - **Confidence scale:** HIGH = game text or patch notes. MED = written guide that matches game text. LOW = video title, snippet or chapter only, or an RMT paraphrase.

---

## Q1. Jewels: regular, Time-Lost, Liquid Emotion crafts, crit/damage 5-mod jewels, fractured bases

### Takeaway
The core 0.5 jewel tech is the **"5-mod jewel"**. Fracture a key suffix, then Chaos for the second suffix. Add a setup prefix with an Exalt. Next, use **Potent Liquid Contempt** (or **Ancient Potent Liquid Contempt** on Time-Lost jewels) to gain a "+1 Suffix Modifier allowed" prefix. Desecrate the 3rd suffix with a **Preserved Cranium** + **Omen of Dextral Necromancy** (+ Echoes). Then remove the "+1 allowed" mod. The jewel keeps 3 suffixes, and further Chaos Orbs can only replace prefixes. Chaos for the prefixes, then finish with **Potent Liquid Ferocity** (+40–60% effect of suffixes) or **Ancient Potent Liquid Melancholy** (Very Large radius on Time-Lost). Divine last.
- Cost: about 150 div per jewel at baseline luck, per a secondary write-up.
- Budget variant: regular Transmute→Aug→Regal→Exalt jewels sold or reforged in bulk.

### Cited Findings

**Verified mechanics (game text and patch notes)**
- 0.5.0 patch notes: "Liquid Emotions can now be used to craft additional mods on Jewels. These work similarly to greater essences, each having a set of specific mods that will replace a random existing mod on the item." 0.5.0 also added 3 Potent emotions from Delirious map bosses for "new powerful modifiers on Jewels that are not available in the normal Jewel mod pool", plus 10 Ancient Emotions and 3 Ancient Potent emotions for Time-Lost jewels, and "a new set of 12 Catalysts that can add new quality modifiers to Jewels." — [poe2db 0.5.0 patch notes (local copy of poe2db Version_0.5.0)](https://poe2db.tw/us/Version_0.5.0) — HIGH
- Every Liquid Emotion's jewel text reads: "Removes a random modifer and Augments a Rare Basic Jewel with a new guaranteed Crafted modifier". Ancient versions say "Rare Time-Lost Jewel". — [poe2db Liquid Emotions](https://poe2db.tw/us/Liquid_Emotions) — HIGH
- **Potent Liquid Contempt** (drop level 65), on Ruby/Sapphire/Emerald/Diamond:
  - Prefix version: "+1 Suffix Modifier allowed".
  - Suffix version: "+1 Prefix Modifier allowed".
  - [poe2db Potent Liquid Contempt](https://poe2db.tw/us/Potent_Liquid_Contempt) — HIGH
- **Potent Liquid Ferocity** (all 4 jewel types):
  - Prefix version: "(40–60)% increased Effect of Suffixes".
  - Suffix version: "(40–60)% increased Effect of Prefixes".
  - Price snapshot ≈ 5.81 div (from verified notes).
  - [poe2db Potent Liquid Ferocity](https://poe2db.tw/us/Potent_Liquid_Ferocity); [strategies_verified.md price table](https://poe2db.tw/us/Divine_Orb) — HIGH
- **Potent Liquid Melancholy** (regular jewels, suffixes; each needs the other two colours socketed in the tree):
  - Ruby: "Debilitate Enemies on Hit".
  - Sapphire: "Inflict Elemental Exposure on Hit".
  - Emerald: "Blind Enemies on Hit".
  - [poe2db Liquid Emotions](https://poe2db.tw/us/Liquid_Emotions) — HIGH
- **Ancient (Time-Lost) potents:**
  - Ancient Potent Liquid Melancholy, prefix: "Upgrades Radius to Very Large".
  - Ancient Potent Liquid Ferocity, suffix: "Notable Passive Skills in Radius also grant +(5–7)% to Fire/Cold/Lightning Resistance" (Diamond: +(4–5)% Chaos).
  - Ancient Potent Liquid Contempt: the same +1 allowed prefix/suffix as the regular version.
  - Note: mmoexp calls the Time-Lost radius finisher "Potent Liquid Melancholy". The game text shows the radius upgrade is the **Ancient** Potent Melancholy.
  - [poe2db Liquid Emotions](https://poe2db.tw/us/Liquid_Emotions) — HIGH
- **Regular Liquid Emotion → jewel mod map** (for an encoder table). Format is emotion: Ruby / Sapphire / Emerald.
  - Diluted Ire: % Armour / % max ES / % Evasion (prefixes, 10–20%).
  - Diluted Guilt: Fire / Cold / Lightning damage (prefixes, 5–15%).
  - Diluted Greed: Global Phys (5–15) / Chaos (7–13) / Elemental (5–15) (prefixes).
  - Paranoia: Attack Damage (prefix) / Cast Speed 2–4% (suffix) / Attack Speed 2–4% (suffix).
  - Envy: Mana→Life cost 4–6% (suffix) / Spell Damage 5–15% (prefix) / CDR 3–5% (suffix).
  - Disgust: Life Regen 5–10% / Mana on Kill 1–2% / Life on Kill 1–2% (suffixes).
  - Despair: Rage on Melee Hit / Spell Crit Chance 5–15% / Attack Crit Chance 6–16% (suffixes).
  - Concentrated Fear: Warcry Speed 10–20 / Crit Spell Damage Bonus 10–20 / Attack Crit Damage Bonus 10–20 (suffixes).
  - Concentrated Suffering: Max Rage +1–2 (prefix) / AoE 4–6% (prefix) / MS 1–2% (suffix).
  - Concentrated Isolation: +1% max Fire / Cold / Lightning res (Diamond: Chaos) (suffixes).
  - [poe2db Liquid Emotions](https://poe2db.tw/us/Liquid_Emotions) — HIGH
- **Ancient (Time-Lost) emotion mods:** the same structure, giving "Small/Notable Passive Skills in Radius also grant …".
  - Ancient Despair: Notables grant 3–7% spell / attack crit chance.
  - Ancient Concentrated Fear: Notables grant 5–10% crit spell / attack crit damage bonus.
  - Ancient Concentrated Isolation: converts element increases in radius to Fire/Cold/Lightning.
  - [poe2db Liquid Emotions](https://poe2db.tw/us/Liquid_Emotions) — HIGH
- Ancient emotion source: Delirium Atlas passive "I know your childhood fears…" gives "Liquid Emotions found have a 20% chance to be Ancient". 0.5.5 fixed a bug where this dropped Ancient emotions 50% of the time instead of 20%, so Ancient emotion supply fell after 0.5.5. — [poe2db Liquid Emotions](https://poe2db.tw/us/Liquid_Emotions); [poe2db 0.5.5 notes](https://poe2db.tw/us/Version_0.5.5) — HIGH
- **Preserved Cranium:** "Desecrates a Rare Jewel". Price snapshot ≈ **10.1 div each**. — [poe2db Preserved Cranium](https://poe2db.tw/us/Preserved_Cranium) — HIGH. Earlier, mmoexp quoted "approximately 58 chaos each" ([mmoexp](https://www.mmoexp.com/News/poe-2-0-5-jewel-crafting-guide-how-to-craft-insane-5-mod-endgame-jewels-for-any-build.html)). The price has risen sharply or the unit is wrong, so use live prices.
- **Omen of Dextral Necromancy:** "your next Desecration attempt will add only suffix modifiers". About 47.5 per div (≈0.02 div). — [poe2db](https://poe2db.tw/us/Omen_of_Dextral_Necromancy) — HIGH
- Maxroll's general jewel rules:
  - 4-mod limit (2P/2S).
  - Transmute→Aug→Regal→Exalt.
  - Regular jewels have no mod tiers, so "do not waste Greater or Perfect Currencies on them".
  - Liquid Disgust on a 2P/2S Sapphire removes a suffix (useful for rescuing a jewel with good prefixes).
  - Diamond = reforge one Sapphire + Emerald + Ruby.
  - One crafted mod only.
  - [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) — HIGH

**Recipe J1: "5-mod crit jewel" (regular Sapphire/Emerald, or Time-Lost)**
- **Item class and base:** Rare Jewel, Sapphire (spell/generic crit) or Emerald (attack crit). Time-Lost variants use the Ancient liquids.
- **ilvl:** not material, since regular jewels have no tiers.
- **Target mods:**
  - Suffixes: Crit Chance, Crit Damage Bonus, plus a 3rd desecrated suffix (attack speed, MS, weapon-specific attack speed; on Time-Lost, increased effect of notable/small passives).
  - Prefixes: one damage prefix plus Potent Ferocity (+effect of suffixes).
  - Source: [mmoexp paraphrase of a 0.5 video guide, created July 11, 2026](https://www.mmoexp.com/News/poe-2-0-5-jewel-crafting-guide-how-to-craft-insane-5-mod-endgame-jewels-for-any-build.html) — MED/LOW
- **Steps (mmoexp, July 2026):**
  1. **Buy a fractured base** with a max-roll fractured crit suffix: regular crit dmg up to 20 or crit chance up to 16; Time-Lost crit dmg up to 10 or chance up to 7. Filter "crafted: no", because sellers list bricked jewels whose fractured mod is crafted.
  2. **Annul** down to the fractured mod + 1 other mod.
  3. **Chaos spam** for the other crit suffix. Odds are uniform weights: "Regular Emerald: 30 prefixes + 44 suffixes = 74 total modifiers (1 in 73 chance)". Time-Lost Emerald is 32+45 = 77. Sapphire is easier (smaller pool). Note: "crit damage with spears" is a common near-miss, so keep going.
  4. **Exalt once**, adding a setup prefix.
  5. **Potent Liquid Contempt** (Ancient Potent on Time-Lost). The source calls this "a 50/50": either the exalted prefix is removed and "+1 suffix allowed" is added (good), or the crit suffix is removed (bad). **On miss:** with the fractured base, Chaos-spam the crit suffix again.
  6. **Desecrate the 3rd suffix:** activate Omen of Dextral Necromancy, use a Preserved Cranium, then unveil. "Each failed attempt costs approximately 15-16 divines."
  7. **Remove the "+1 suffix allowed" prefix** with a prefix-only Chaos (Omen of Sinistral Erasure + Chaos, "approximately 13 divines") or a prefix-only Annul (Omen of Sinistral Annulment, "approximately 16 divines").
  8. **Chaos the prefixes.** "Once the plus-one suffix is removed, the suffixes are locked." If a Chaos rolls a suffix it fails with "item has no space for more modifiers", so keep clicking. Chaos until you hit the desired prefix (regular: Attack Damage or similar; Time-Lost: Magnitude of Shock / Non-Damaging Ailments).
  9. **Finisher:** Potent Liquid Ferocity (regular), "Since suffixes are locked, it will only give an increased effect of suffixes". On Time-Lost, use the "Melancholy" radius upgrade. Both are a 50/50 on which prefix gets removed. **On miss:** Chaos again for the desired prefix, then reapply.
  10. **Divine** until "crit damage bonus is at or above 30%" (regular) or 10 crit damage on Time-Lost, then stop.
- **Cost:** "approximately 150 divines to craft with baseline luck"; budget 300 div for one Time-Lost + one regular.
- **Cheaper alternative ("buy and fix"):** buy a jewel with the right suffixes but bad prefixes or a bad desecration. Use Omen of Light + Annul to strip the desecration, Chaos for the prefix, then Divine. "A jewel that would cost 240 divines to craft can often be fixed for 160-180 divines."
- **Confidence:** MED for mechanics consistent with game text; LOW for the exact error-message behaviour and costs, which come from a paraphrase.

**Recipe J2: 5-mod minion Sapphire (poe2fun, "0.5.0")**
- **Base:** a Sapphire with near-perfect "Minions have increased Critical Hit Chance" + "Minions have increased Critical Damage Bonus".
- **Steps:**
  1. **Fracturing Orb.** Keep only if one minion-crit mod fractures; otherwise it is "a failed base" (sell or scrap).
  2. **Chaos** for the other minion-crit suffix.
  3. **Exalt ×2** for setup prefixes.
  4. **Potent Liquid Contempt.** The desired result is "+1 allowed Suffix". On "+1 allowed Prefix": "Orb of Annulment until the item is back down to the fractured critical modifier", then go back to step 3.
  5. **Desecrate** with a Preserved Cranium, keeping Omen of Abyssal Echoes active for the reveal (reroll the options once). Targets: minion attack & cast speed, or minion stun threshold. On miss: Omen of Light + Annulment removes only the desecrated mod; desecrate again.
  6. **Chaos the prefixes** ("every Chaos Orb ... is used to work on prefixes") for increased maximum ES + Minion Damage.
  7. **Finish** with Potent Liquid Ferocity for "increased effect of Suffix Modifiers".
- **Guidance:** "Set a stop price before you begin."
- [POE2FUN minion jewel guide](https://poe2fun.com/guides/poe2-minion-jewel-crafting-guide) — MED
- Difference from J1: poe2fun applies Contempt **before** desecration and keeps the "+1 allowed" mod during prefix Chaos (it never removes it).

**Recipe J3: Time-Lost jewel, desecrate-first variant (video chapter structures, 0.5)**
- **Vodnarg** ([video](https://www.youtube.com/watch?v=3tFs16SXkD8), ~5 months ago, "[POE 2 0.5]"). Snippet: "1. Purchase time-lost jewels that have two suffixes you want (make sure they are not corrupted…". Chapters: "Step 1: Getting +1 Suffix Modifier / Step 2: Desecrate 3rd Suffix / Step 3: Remove +1 Suffix Modifier / Step 4: Craft Prefixes". — LOW
- **b0b5** ([video](https://www.youtube.com/watch?v=xDDbg6FYMgI), ~5 months ago, 0.5). Chapters:
  - "TIME-LOST JEWELS use ANCIENT LIQUIDS NOT POTENT!!!"
  - "Buying fractured bases WARNING"
  - "Tips on choosing bases to fracture"
  - "Crafting - Fracturing"
  - "Chaos spam 2nd suffix"
  - "EXALT ONCE *IMPORTANT"
  - "Non-fractured base starts here // Potent Liquid contempt"
  - "Desecration spam"
  - "Remove +1 modifier"
  - "IMPORTANT STEP"
  - "Potent Liquid Ferocity"
  - "Example 1 - 3 Prefix jewel"
  - "Example 2 - Non-fractured jewel base"

  This confirms the J1 order and shows a **3-prefix mirror variant** (use the suffix "+1 Prefix allowed" instead). — LOW
- **Scorpius** ([video](https://www.youtube.com/watch?v=W4RuaAJYoZc), ~5 months ago). Time-Lost Sapphire chapters: "Step 1 Buying Jewels / Step 2 Desecration / Step 3 Fracturing / Step 4 Annulment / Step 5 Chaos Spam / BONUS STEP / Step 6 Bad Prefix / Step 7 MAX ES Prefix / Step 8 Desecration (Again) / How to Fix the Jewel if you miss / Pricing". This is a **desecrate-then-fracture** order: the desecrated mod is added to reach the 4-mod fracture minimum. — LOW
- **Noob Exile** ([video](https://www.youtube.com/watch?v=fbp8qblg0U4), ~3 months ago). Time-Lost Sapphire 5-mod chapters:
  - "Buy Correct Time-Lost Base / Fracture / Failed Fracture? / Annulment Jewel / Chaos Spam / Add Prefix by Exalt Slam"
  - "Use Ancient Potent Liquid Contempt 50/50 +1 Prefix or +1 Suffix / Fail to get +1 Suffix?"
  - "Desecrate Suffix Mod / Reveal Desecration (Well of Soul + Omen of Abyssal Echoes)"
  - "Fail to find Crit Chance … from Desecrations? / Remove +1 Suffix Mod / Divine to Maximum Value / Add +2 Prefix / Chaos Spam for your Desire Roll / Add Very Large Radius (50/50) / Loss your desire roll on Prefix?"

  — LOW
- **Noob Exile budget Time-Lost** ([video](https://www.youtube.com/watch?v=udlEA8MTCZE), ~4 months ago): "Very Large Radius + Crit Chance + Crit Bonus … Under 30Div". Chapters: "Remove 2 Random Mods / Chaos Spam / Desecrate Suffix (Expensive Part) / Well of Souls Result / Annul Mod (50/50) / Second Desecration / … / Price Check & Decide". — LOW
- **Master T** ([video](https://www.youtube.com/watch?v=GNNkhSENp6Q), ~4 months ago). Chapters: "How Much Will This Cost? / Getting The Base / Getting the Second Modifier / Slamming +1 Modifier Emotion / Getting the Third Modifier / Removing the +1 Modifier / Explaining How The 5 Mods Work / Getting the First Modifier / Getting the 5th and Final Modifier / Divining the Jewels / Pricing … What if Unlucky? / Trick to get a good jewel for cheap". This matches the mmoexp structure, which probably paraphrases this video. — LOW

**Recipe J4: Budget 5-mod Sapphire, no expensive mats (0.5.5)**
- Belton, "How to CHEAPLY Craft 5 Mod Jewels | 1100d PROFIT in 1hr | PoE 2 0.5.5" ([video](https://www.youtube.com/watch?v=YwahcwQF_HE), ~1 month ago). Snippet: "Crafting 5 Mod Sapphire Jewels for 5-10 divs each without using expensive mats and in a low-risk, fast way". **Steps not retrievable.** — LOW
- Belton, "Jewel Crafting 'Hack' & 1 Divine Profit Every 15 Seconds | PoE 2 0.5" ([video](https://www.youtube.com/watch?v=ceQnZIVbG5s)). **Steps not retrievable.** — LOW

**Recipe J5: Bulk basic jewels (sell or reforge loop, 0.5.5)**
- Strat Check, "Making Hundreds Of Divines Crafting Jewels | PoE 2 0.5.5" ([video](https://www.youtube.com/watch?v=ewYzl_2fgz4), ~2 months ago). Chapters: "Buying A Base / Aug, Regal And Exalt / Looking For Mod Combos / What To Craft / Nice Jewel Sale / Reforge And Repeat". Snippet: "one of the most basic jewel crafts … knowing what to look for in jewels". — LOW
- LilBotQ, "How I Make 100s Of Divines Selling Jewels" ([video](https://www.youtube.com/watch?v=Hcb_HcWDUOA), ~2 months ago). "made over 500 divines crafting jewels this event with both low budget and high end crafts". Chapters: "Budget Craft / High End (5 Mod) Craft / Sales History & Advice". — LOW
- Reforging Bench rules from the verified notes:
  - 3 same-base, same-rarity, uncorrupted items → 1 unidentified 4-affix rare (from 3-affix inputs).
  - Output ilvl = lowest input.
  - "1/3rd refund".
  - [maxroll Reforging Bench](https://maxroll.gg/poe2/resources/reforging-bench-guide) — HIGH
- 0.5.0 added a Reforging Bench at the Trial of the Sekhemas entrance. — [poe2db 0.5.0 notes](https://poe2db.tw/us/Version_0.5.0) — HIGH

**Other jewel recipe titles (0.5; steps not retrieved)**
- Palsteron, "50%+ Maximum Energy Shield per Jewel" ([video](https://www.youtube.com/watch?v=kW9OVYQVHm4)). Chapters: "Crafting Walkthrough: Sapphire / Crafting Walkthrough: Fractured Diamond"; credits Conner Converse's method ([video](https://www.youtube.com/watch?v=7L9vNqEvr4s)). Under the J1 logic, the "50%+ ES" claim is consistent with Ferocity (+40–60% effect of prefixes) on a Sapphire with ES prefixes. — LOW
- DivLite, "TRIPPLE CRIT 5 MOD JEWEL … 0.5.2" ([video](https://www.youtube.com/watch?v=94Hw9ppGaBE)). — LOW
- Spicysushi, "CRAFTING GIGA 5 MOD JEWELS COST ME EVERYTHING" ([video](https://www.youtube.com/watch?v=PMGOrmZWHLY), ~1 month ago). Chapters: "Sapphire Jewel Craft / Time Lost Diamond Craft". — LOW
- Diztoh, "New 5-Mod Jewel Crafting Tech Explained | PoE 2 0.5" ([video](https://www.youtube.com/watch?v=-YZm55-QuoQ)). Snippet: "lets you create powerful 5-mod jewels using a specific crafting sequence". — LOW

### Inferences
- **Why "+1 allowed" works:** Contempt adds a crafted mod that raises one side's cap. Removing it leaves that side over its normal cap. From then on, any Chaos that picks an over-cap-side mod cannot re-add to that side. The paraphrase reports this as a failure message; poe2fun calls it "prefix fishing". Encode it as a rule: after the "+1 allowed" mod is removed, Chaos and Ferocity can only affect the side that is under its cap. *Partly unverified: game text does not document this behaviour.*
- **Crafted slot accounting:** Contempt, Ferocity and Melancholy are all "crafted" mods, and an item holds one crafted mod. So Contempt must be removed (step 7) before Ferocity can be applied. That is why J1 has a removal step, and it is consistent with the one-crafted-mod rule.
  - J2 (poe2fun) never explicitly removes Contempt before Ferocity. Either Ferocity's random removal takes out the Contempt mod, or the guide is incomplete. **Flag J2 as possibly missing a step.**
  - The desecrated mod is separate, with a limit of 1.
- **Contempt "50/50" math:** at step 5 the jewel has 3 mods (fractured suffix, crit suffix, exalted prefix). Contempt removes a random mod and adds its crafted mod on the side it freed. The fractured mod cannot be removed, so the result is 1/2 good and 1/2 bad. The engine should model it as P(good) = 1 / (number of non-fractured mods). With 2 non-fractured mods, that is 50%.
- **Uniform jewel weights** ("all modifiers have equal weight") give Chaos odds of about 1/(pool size − existing): 1/73 for a specific Emerald suffix. Expected Chaos ≈ 73 per hit. *The source is a paraphrase; poe2db says weights "cannot be obtained from game files".*
- **Rough per-jewel expected desecration cost:**
  - Each desecration attempt ≈ 1 Cranium (≈10.1 div) + Dextral Necromancy (≈0.02 div) + optional Echoes (≈0.1 div) + Omen of Light recovery (≈8 div per the verified notes).
  - That gives about 18 div per *missed* attempt with Light, and roughly matches the reported "15-16 divines".

### Gaps
- Full step lists for Belton's budget 5-mod and "1 div per 15 s" hack, Fubgun's, Diztoh's and Jazzarus's methods: watch pages and transcripts are blocked.
- Exact selling price thresholds for finished 5-mod jewels: only "150 div craft cost" and "5-10 div each" (budget) were found. No primary sale-price bands.
- Official confirmation of the "no space for more modifiers" behaviour and of uniform jewel mod weights.
- Whether the 0.5.x hotfixes changed Contempt or Ferocity: no change found in the poe2db 0.5.5/5b/5c notes.
- Jewel catalysts (12 new in 0.5) and their crafting use in recipes: not researched beyond the "Refined Reavers/Siblance" mention in mmoexp.

---

## Q2. Waystones and Precursor Tablets (plus charms and flasks)

### Takeaway
0.5 changed waystone crafting fundamentally:
- **Chaotic omens are inverted.** Each now *excludes* its stat from a Chaos Orb's full reroll.
- **Omen of Chaotic Effectiveness** was added.
- **Waystones must be identified.** Chaos Orbs can be used on tablets.
- **Tablets of the same type stack.**

The taught bulk waystone loop: Alch → Exalt to 6 → 3 Chaotic omens + Chaos → Vaal; sell T16 hits and grouped T15s. One reported batch: 50 waystones → 97.9 div gross, about 16.7 div profit.

The tablet loop (maxroll, Sep 2026): allocate Jado's Partial Translation, then Transmute/Aug → Alch the misses → reforge 3 bad into a rare → Exalt to 4. Sell jackpot-mod combos.

### Cited Findings

**Verified 0.5 rules**
- 0.5.0 notes:
  - "Waystones must now be identified in order to activate them in the Map Device."
  - "You can now use Orbs of Chance on Tablets."
  - "Tablets of the same type may now be used together to increase the amount of the league content…"
  - "Each empty tablet slot now contributes to the amount of random non-tablet spawned league content."
  - "Some items and content now require you to specialise in them through Atlas Passive Skills including Exceptional Items, Fracturing Orbs, Basic and Overseer precursor tablets."
  - "Adjusted the values of general Precursor Tablet Modifiers to be similar to the same type bonuses granted by Waystone Modifiers. Also reduced the roll variance."
  - "Added 40+ Ancient Modifiers that have a chance to appear on any map outside the fortress."
  - Removed waystone mods: "Baron's, Beastly, Brambled, Doryani's, Enervating, Faridun's, Hallowed, of Nemeses, Perennial's, Rusted, and Sacrificial."
  - "Waystone Modifier bonuses … now provide more Monster Effectiveness, Pack Size, Item Rarity, Monster Rarity, or Waystone Drop Chance … multiplicative with other sources."
  - "Monster Rarity is a new stat".
  - Chaotic Rarity, Quantity and Monsters were "inverted … they instead prevent the modifiers from being of their type".
  - Omen of Chaotic Effectiveness was added.
  - [poe2db 0.5.0 notes](https://poe2db.tw/us/Version_0.5.0) — HIGH
- **Omen texts and prices (poe2db snapshot):**

  | Omen | Next Chaos Orb on a Waystone replaces all mods with mods that do not grant… | Price |
  |---|---|---|
  | Chaotic Effectiveness | Monster Effectiveness | 10 per div (≈0.10 div) |
  | Chaotic Rarity | Item Rarity | 5.49 per div (≈0.18 div) |
  | Chaotic Quantity | Pack Size | 5.52 per div (≈0.18 div) |
  | Chaotic Monsters | Monster Rarity | 9.36 per div (≈0.11 div) |

  Sources: [Effectiveness](https://poe2db.tw/us/Omen_of_Chaotic_Effectiveness); [Rarity](https://poe2db.tw/us/Omen_of_Chaotic_Rarity); [Quantity](https://poe2db.tw/us/Omen_of_Chaotic_Quantity); [Monsters](https://poe2db.tw/us/Omen_of_Chaotic_Monsters) — HIGH
- **Waystone Vaal outcomes:** nothing; ±1 tier (the only way to make T16); convert all affixes to prefixes or suffixes; add random affixes to a rare, up to 5P/5S. — [maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes) — HIGH for the outcome list.
  - The archived maxroll waystone guide states "25% Chance" for each of 4 buckets ([maxroll Rolling Waystones (archived, written for 0.2; "Updated May 11, 2026" but content is 0.2)](https://maxroll.gg/poe2/resources/rolling-waystones-and-precursor-tablets)).
  - Maxroll's corruption page says gear odds are unknown. **The 25% figures are pre-0.5 and unconfirmed: MED/LOW.**
- The archived maxroll waystone/tablet mod lists (T15 prefixes/suffixes, tablet suffixes) are **0.2-era and outdated**:
  - 0.5 removed several prefix families (Beastly, Faridun's, Brambled, …) and rescaled tablet mods.
  - Its "Omen of Chaotic Rarity guarantees" logic is inverted in 0.5.
  - Do not encode its tables. — [maxroll archived guide](https://maxroll.gg/poe2/resources/rolling-waystones-and-precursor-tablets); [0.5.0 notes](https://poe2db.tw/us/Version_0.5.0) — HIGH (that it is outdated)
- Atlas tips (updated June 3, 2026, "Updated for 0.5"):
  - "you can use the reforging bench to combine 3 Waystones of the same tier to get one Waystone back that's a tier higher".
  - Doryani sells waystones, refreshed each level.
  - "Every tablet has 10 charges".
  - [maxroll Atlas Tips](https://maxroll.gg/poe2/getting-started/atlas-tips-and-tricks) — HIGH
- **Ancient Infuser:** "Modifies a Tablet unpredictably and Corrupts it". 1.32 per div (≈0.76 div). — [poe2db Ancient Infuser](https://poe2db.tw/us/Ancient_Infuser) — HIGH. Per the verified notes, it either transforms the tablet into a random type with rerolled mods or destroys it ([maxroll Corruption](https://maxroll.gg/poe2/resources/corruption-outcomes)).

**Recipe W1: Bulk T15 waystone "3 Chaotic omens + Vaal" (0.5.x)**
- **Base:** about 50 uncorrupted T15 waystones (normal, magic or rare; compare price vs gold fee).
- **Steps:**
  1. **Alch** normal/magic waystones to rare.
  2. **Exalt** to max mods. Reported: "92 Exalted Orbs … costing approximately 0.16 Divine Orbs" for 50.
  3. **Activate 3 omens** (Chaotic Rarity + Chaotic Quantity + Chaotic Monsters per the write-up), then **one Chaos Orb**. Target "approximately 85% Waystone Drop Chance and 86% Monster Effectiveness". Warning: omens are consumed per Chaos, so do not double-click.
  4. **Vaal** all waystones.
  5. **Sort and sell.** T16 results "valued at around 400 Vaal Orbs, or approximately 5.5 Divine Orbs". Good T15s "45–69 Chaos Orbs" (unit as written). Standard target-mod T15s "approximately 16 Chaos Orbs each".
- **Batch P&L:** 6 of 50 became T16. Revenue: 34.2 div (T16) + 63.7 div (T15) = 97.9 div. Costs: omens 76 div, Chaos ≈5 div, Exalts 0.16 div. Profit ≈16.74 div.
- Sources: [s7ty/U4GM paraphrase](https://s7ty.com/forums/topic/9/u4gm-guide-get-better-waystone-modifiers-with-three-omens); [dstouria/U4GM paraphrase](https://dstouria.com/blogs/21264/Turn-50-Waystones-into-Profit-U4GM-s-POE2-Crafting-Guide)
- **Confidence:** LOW/MED. The paraphrase uses "Chaos Orbs" as a price unit, which is probably a transcription error for Exalts. Omen prices at the time (~0.5 div per omen) are higher than the current snapshot (≈0.1–0.18 div each).
- Related videos (steps not retrievable): LethalFrag ([video](https://www.youtube.com/watch?v=yyAhQdKAhjw), ~2 weeks ago); SaVeQ ([video](https://www.youtube.com/watch?v=fv_6xL-xNCs), ~1 month ago, 0.5.5); Classified Loot ([video](https://www.youtube.com/watch?v=4-rWJRs1q9U), ~2 weeks ago); aer0 ([video](https://www.youtube.com/watch?v=Rowlyx5glV8), ~4 months ago); Spud the King ([video](https://www.youtube.com/watch?v=Fg9qACAYP-0), ~5 months ago).
  - LethalFrag chapters: "How to Craft Waystones / Omens for Waystones / How to purchase Waystones / Bulk Crafting / Proper Storage / Omen of Bartering".
  - SaVeQ: "How I Make 100+ Divines/Hour Crafting Waystones | PoE2 0.5.5".
  - Classified Loot: "how to craft max monster rarity waystone".
  - aer0 chapters: "Rolling Waystones / Selling Waystones / Tablets / Proof of Concept / Selling Tablets / Irradiated / Abyss / Breach / Delirium / Overseer / Temple / Ritual".
  - Spud the King chapters: "How to get Tier 16 waystone / Workflow / Extra profits".
  - All LOW.

**Recipe W2: Self-use tablet-farming waystone (maxroll, updated Sep 2, 2026)**
- "Waystone (Tier 15) rolled for 90%+ Waystone Drop Chance: Exalted Orb the Waystone to have 6 modifiers, then use a Vaal Orb to corrupt the Waystone."
- Filter with regex `"p c.*([9-9].|\d..)%"`.
- "DO NOT use the higher tiered currency, such as Greater Exalted Orb, to craft your Waystones."
- Pair with 3× Irradiated Tablets, each carrying "30-40% Increased Quantity of Waystones found in Map" + "Monsters have 10-15% Increased Effectiveness". Ideal extras: "Map has 1-2 additional random Map modifiers", increased Rare Monsters, "15%+ Increased Monster Rarity", "8%+ Increased Rarity".
- [maxroll Tablet Farming Strategy](https://maxroll.gg/poe2/currency/tablet-farming-strategy) — HIGH

**Recipe T1: Bulk tablet crafting (maxroll, updated Sep 2, 2026)**
- **Prerequisite:** "Unlock and allocate Partial Translation", a Jado Atlas Master passive from defeating the Arbiter of Divinity: "Randomly gain between 0 and 40% increased effect of Explicit Modifiers on Tablets".
- **Steps:**
  1. Wisdom-ID tablets, then **Transmute + Aug** to a 2-mod magic tablet. Set aside good ones.
  2. **Orb of Alchemy** on the bad ones ("not only adds 2 new modifiers, but completely rerolls the original 2"). Set aside good ones.
  3. **Reforge 3 bad tablets** at the Reforging Bench → a rare tablet. Identify, then **Exalt to 4 mods**. Repeat until no bad tablets remain.
  4. **Regal** the set-aside good tablets (if still magic), then **Exalt to 4**.
- **Keep/sell mod combos ("jackpot" mods):**
  - **Ritual:** jackpot "Ritual Altars in Map allow rerolling Favours 1-3 additional times"; plus "Map has 1-2 additional Map modifiers", "Ritual Favours … increased chance to be Omens", and reduced defer/reroll Tribute.
  - **Delirium:** Simulacrum Splinter stack size, increased Fracturing Mirrors, +1-2 map mods, Monster Effectiveness, more Rare monsters.
  - **Breach:** jackpot "Unstable Breaches in Map spawn 1-3 additional Rare monsters when stabilised". 0.5.5 changed this to 1-2 ([poe2db 0.5.5](https://poe2db.tw/us/Version_0.5.5)). Plus +1-2 map mods, Rare Breach monster effectiveness, Monster Effectiveness, Rarity.
  - **Temple:** jackpot "Unique monsters have an additional Rare modifier", which pairs with "% chance to add a Vaal Beacon Unique Monster"; also "additional Crystal from Vaal Beacons".
  - **Abyss:** "chance to contain four additional Abysses"; "Abyssal monsters have % increased Effectiveness for each closed Pit, up to 100%"; +1-2 map mods; "1-2 additional Rare monsters are spawned from Abysses". 0.5.5 changed the latter to 2-3 ([poe2db 0.5.5](https://poe2db.tw/us/Version_0.5.5)).
- [maxroll Tablet Farming Strategy](https://maxroll.gg/poe2/currency/tablet-farming-strategy) — HIGH
- **0.5.5 tablet changes:**
  - Multiple Ritual tablets add an extra Altar.
  - Expedition tablets are back (not in Runes of Aldur), with stacking 1–4 tablet bonuses and new mods.
  - 0.5.5b "Increased the droprate of Expedition, Temple & Delirium Tablets."
  - [poe2db 0.5.5](https://poe2db.tw/us/Version_0.5.5); [0.5.5b](https://poe2db.tw/us/Version_0.5.5b) — HIGH

**Tablet profit videos (0.5.x; steps from chapters only)**
- Zilax, "I Made 300+ Divines Crafting Tablets! … 0.5.5" ([video](https://www.youtube.com/watch?v=erXVRlgoWPY), ~1 month ago): "I made 53 Divines in just 10 minutes". Chapters: "Step 1: What to Buy / Step 2: Crafting Materials / Tablet Price Check / Profit Calculation / Extra Tip: Tablet Gambling". — LOW
- Zilax, "500+ Divines Crafting Ritual Tablets (Full Guide) — 0.5.5" ([video](https://www.youtube.com/watch?v=fledKhris54), ~3 weeks ago). Chapters: "What We're Crafting & Item Prices / Crafting: Step 1 / Step 2 / Final Step & Price Check / Profit Calculation". — LOW
- DivLite, "1000+ DIVINES IN 4 HOURS | SECRET NEW TABLET CRAFTING TECH | 300% PROFIT | 0.5.2" ([video](https://www.youtube.com/watch?v=iSSaFqpQw78)). No description. — LOW
- LilBotQ, "Stop Hoarding Tablets!" ([video](https://www.youtube.com/watch?v=iWvy6cDgf14), ~2 months ago). Chapters: "Mass Crafting / Pricing / Modifier Combinations / Sales History". An older LilBotQ video ([video](https://www.youtube.com/watch?v=oDDmXAb5IFA), ~9 months, pre-0.5) says "Delirium tablets can sell for up to 50 divines". — LOW
- BawLoch, "500+ Divines in a day Farming/Crafting Tablets - Irradiated Tablet Farming" ([video](https://www.youtube.com/watch?v=PqnbvCfz3Hs), 0.5). Chapters cover "Best Temple/Delirium/Breach/Ritual/Abyss Tablet Mods". — LOW
- OnesInTheChat, "Chancing Tablets is Amazing!" ([video](https://www.youtube.com/watch?v=Q2WI16bLzxM), ~5 months ago): "Chancing tablets is NOT a scam! We found a new money maker!" — LOW
- XTheFarmerX, "Fubgooner's Are Buying Tablets for 20D, Lets Sell the Shovels!" ([video](https://www.youtube.com/watch?v=reCGV8Xl51c), ~5 months ago). — LOW

**Unique tablets (Orb of Chance targets on tablets, 0.5)**
- Irradiated: The Grand Project, Visions of Paradise, Mastered Domain.
- Overseer: Season of the Hunt, Cruel Hegemony.
- Ritual: Freedom of Faith ("Can Reroll Favours … twice as many times").
- Breach: Wraeclast Besieged ("Unstable Breaches … spawn (2–5) additional Rare Monsters").
- Delirium: Clear Skies ("Delirium Fog in your Maps never dissipates").
- Abyss: Unforeseen Consequences ("(14–18) additional Abysses", 1 use).
- [poe2db Unique items, Tablet section](https://poe2db.tw/us/Unique_item) — HIGH (list); value and odds unknown.
- **Omen of the Ancients:** "your next Orb of Chance will upgrade the Item to a random Unique of the same Item Class". 10 per div (≈0.1 div). — [poe2db](https://poe2db.tw/us/Omen_of_the_Ancients) — HIGH

**Charms and flasks**
- No 0.5 charm- or flask-specific crafting recipe was found. The search "poe2 charm crafting 0.5" returned talisman, gear and jewel videos, and "poe2 flask crafting 0.5" returned only a pre-0.5 Lavianga's flask video and an unrelated "infinite flasks" build. — [YouTube search results, 2026-11-30](https://www.youtube.com/results?search_query=poe2+charm+crafting+0.5)

### Inferences
- **Omen logic for W1 under 0.5 inverted semantics.** Rarity + Quantity (pack size) + Monsters (monster rarity) together exclude three of the five 0.5 "bonus" families. The remaining mods are Monster Effectiveness and Waystone Drop Chance, which matches the stated target.
  - For a **max Monster Rarity** waystone, the analogous set is Chaotic Effectiveness + Chaotic Rarity + Chaotic Quantity.
  - For an **Item Rarity** waystone: Effectiveness + Quantity + Monsters.
  - Encode as: `chaos_with_omens(excluded_families) → reroll all mods from the pool minus the excluded families`. Up to 3 omens can be stacked per the verified notes.
- **Current cost per waystone at the poe2db snapshot:** 3 omens ≈ 0.4–0.5 div + 1 Chaos + about 2 Exalts + 1 Vaal. That is much cheaper than the reported batch's ~1.5 div per waystone in omens, so margins today may be higher. Re-price live before encoding thresholds.
- **Expected T16 rate:** 6/50 = 12% in the reported batch. If the four outcome buckets were equal, "+1 tier" would be half of the "±1 tier" bucket, i.e. 12.5%, which is consistent. *Inference from unconfirmed 25% buckets.*
- **Tablet loop as a decision tree:**
  1. magic (T+A) → keep if it has a jackpot mod;
  2. else Alch → keep if jackpot;
  3. else bench-reforge 3 → Exalt to 4;
  4. keepers → Regal + Exalt to 4.

  It uses only cheap currency. Partial Translation adds 0–40% explicit effect, which changes value, so it is a prerequisite flag.

### Gaps
- Exact current waystone and tablet sale-price thresholds. Only one reported batch was found (T16 ≈5.5 div). Tablet prices: "up to 50 div" Delirium (pre-0.5), "20D" buyers (0.5.0 era). No 0.5.5 price table.
- The DivLite "secret tablet tech" and the OnesInTheChat chance-tablet odds and profits: steps not retrievable.
- Whether the Waystone Vaal odds are really 25% each in 0.5.
- Charm and flask crafting recipes for 0.5: none found.

---

## Q3. Profit crafting overall: bulk magic bases, 2–3-mod sell points, Reforging Bench loops, Vaal/corruption gambling, Orb of Chance targets, essence/omen flipping

### Takeaway
0.5 profit content clusters into:
1. Item-specific "fracture → fill → desecrate" crafts sold at high prices (ES helmets/boots, +2 projectile gloves, rings).
2. **Omen of Putrefaction** bulk gambles on cheap rares, "revealing" 6 desecrated mods.
3. Bulk tablets and waystones (Q2).
4. Jewels (Q1).
5. Vaal gambling on gems and uniques.

Orb of Chance is widely framed as negative-EV: 0.5 videos say "Chancing is Dead Now", and maxroll says the only sure profit is selling the orb. Primary written sources give almost no measured margins. Creator figures come from titles only (e.g. "200d", "500d+ in 2 hours", "1100d profit in 1hr") and are self-reported.

### Cited Findings

**Recipe P1: Omen of Putrefaction bulk reveal (0.5)**
- Mechanic: Omen of Putrefaction "allows you to completely reroll an item with 6 Desecrated modifiers to reveal — one-by-one". It is the only exception to the one-desecrated-mod limit. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) — HIGH
- Vascor, "This Omen Is Still INSANE – Easy & Fun Profit Crafting Strategy (POE2 0.5)" ([video](https://www.youtube.com/watch?v=TH17J_-8Ydw), ~5 months ago). Snippet: "Omens of Putrefaction are really good for making crazy gear early on in the league with low investment". Chapters: "Omen of Putrefaction / Picking a Base / Mods / Buying Bases / Before Unveiling / Unveiling / 200 Item Results / Highlights". This is a 200-item sample. — LOW
- TheSaneExile, "PoE2 0.5 - How to craft big profit rings for cheap" ([video](https://www.youtube.com/watch?v=Ftv17im9nhc)). Snippet: "Spent 1x Exalt/ring from market, 4 Exalt/Collarbone and had a bunch of putrefaction omens". This gives the **cost inputs: ring base ≈1 Ex, Collarbone ≈4 Ex, plus 1 Putrefaction omen**. — LOW
- Cleddyf, "How I Made Hundreds of Divines 'Crafting' Rings For Cheap.. [PoE2 0.5]" ([video](https://www.youtube.com/watch?v=s78ULFfR8ow)). Chapters: "What you need / Mods to look for / Revealing 5 rings / Bonus money maker strat". — LOW
- More 0.5 Putrefaction videos, all LOW:
  - SaVeQ, "Omen of Putrefaction is Printing Currency (low budget)" ([video](https://www.youtube.com/watch?v=QcrXSPApG30)).
  - XTheFarmerX, "Stupidly Easy Putrefaction 'Craft' For BiS League Start Gear" ([video](https://www.youtube.com/watch?v=Gdc5I2BmBGY)).
  - Warlug, "Beginner Putrefaction Craft is Printing Money" ([video](https://www.youtube.com/watch?v=LnjkMuuM4CY)).
  - XTheFarmerX, "I Made 100s of Divines With PoE2's Stupidest Crafting Method!" ([video](https://www.youtube.com/watch?v=mgylemFtDzM), ~2 months ago), chapters "Craft Explanation / How To Think About Mods / Process Breakdown / Price Checking / Profit Calcs".
- **Encodable recipe (from the snippets):**
  - Base: cheap rare ring (≈1 Ex) or the relevant slot.
  - Steps: activate Omen of Putrefaction → apply the slot's bone (Collarbone for jewellery, ≈4 Ex) → reveal the desecrated mods one by one at the Well of Souls.
  - Decision: price-check (Shift+Alt-click trade search); dump failures.
  - Confidence: LOW for exact steps.

**Recipe P2: Item-specific fracture crafts sold for profit (0.5)**
- Fre drik (all ~5 months ago, 0.5):
  - "500d+ in under 2 hours crafting ES helmets" ([video](https://www.youtube.com/watch?v=koQ--qlBPHA)). Chapters: "How to fracture & how to fill your prefixes / How to fill out your suffixes with suffix fracture".
  - "200d profit crafting rings" ([video](https://www.youtube.com/watch?v=nyLcWFR3gHg)).
  - "250d profit crafting daggerfoot boots" ([video](https://www.youtube.com/watch?v=hXVn9y4G7ow)).
  - "400d ES boots" ([video](https://www.youtube.com/watch?v=6stZHzY_3b0)).
  - "GG Evasion body armour" ([video](https://www.youtube.com/watch?v=pIAzYjIcbgI)).
  - Each snippet says "I am not and will never promise any guaranteed profits since the market is always moving". — LOW
- SaVeQ (0.5–0.5.5): ES helmets "600 Divines" ([video](https://www.youtube.com/watch?v=mA6cjs1frao)); gloves "4000 divines" ([video](https://www.youtube.com/watch?v=voXE4b-MUXI)); "2000 divines in 3 days with simple glove craft" ([video](https://www.youtube.com/watch?v=T7R90v2JvFI)); ES boots 0.5.5 ([video](https://www.youtube.com/watch?v=5ngxdC6xY6Q)); "Attack Ring Craft PRINTS DIVINES" ([video](https://www.youtube.com/watch?v=K1SoNPC7Y9I)). — LOW
- Belton, "350 Divine Profit in 1 Hour Crafting 5c Items | PoE 2 0.5.5" ([video](https://www.youtube.com/watch?v=hUlIFeMfoMQ), ~2 months ago): "One of the cheapest, easiest, most lucrative, lowest variance/highest success crafts". This is **probably a Vaal-socket (5-socket "5c") corruption loop**, consistent with the Vaal outcome "+1 socket ignoring the limit" (verified notes). — LOW
- MazBro, "Super Easy BiS Caster Ring Craft | 100 Div Craft, Sell for 300-800 Divs" ([video](https://www.youtube.com/watch?v=o3Fh1DJmxBA), ~1 month ago). This gives **cost 100 div, sell band 300–800 div**. — LOW
- TheMidTierGamer, "The Easiest Profit Craft in Path of Exile 2 0.5" (boots) ([video](https://www.youtube.com/watch?v=jGWr_yqCIA8)). Chapters: "Crafting Cost / Strategies / Evaluating Best Boots / Desecration / Final Steps / Corrupting / Alternate Strategy / Total Divine Sales and Cost". — LOW
- LilBotQ, "Find Your Own Items to Profit Craft" ([video](https://www.youtube.com/watch?v=mt-9MX1muUo), ~4 months ago). Chapters list a **stop/sell evaluation workflow**: "How do you know an item is valuable? / Will it actually sell? / Cost Analysis / Item Level and Bases / Completed Craft vs Normal vs Magic Costs / Fracturing Costs / Chaos Orb Costs / Adding a Crafted Modifier / Desecration and Slamming". — LOW
- LilBotQ, "Budget Gear Crafting & Trading Guide" ([video](https://www.youtube.com/watch?v=e2PSWfACG8s), ~3 weeks ago). Chapters: "Item Lvl Breakpoints / … / Weighted Sum / Pseudo / Target Desecrations". These are trade-filter techniques for valuing outputs. — LOW
- Maxroll's general profit method is qualitative: copy common poe.ninja items, price-check with Shift+Alt-click, "2 Exalted Orb 'dump tab'", reforge failures in threes. Simple example: "buying a blue ring with a resistance on it and using an Essence to guarantee a second resistance". — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); [maxroll Currency Guide](https://maxroll.gg/poe2/resources/currency-guide); [maxroll Reforging Bench](https://maxroll.gg/poe2/resources/reforging-bench-guide) — HIGH

**Recipe P3: Reforging Bench loops**
- Tablets: reforge 3 bad tablets → rare → Exalt to 4 (T1 above). — [maxroll Tablet Farming](https://maxroll.gg/poe2/currency/tablet-farming-strategy) — HIGH
- Waystones: 3 waystones of the same tier → 1 of the next tier. — [maxroll Atlas Tips](https://maxroll.gg/poe2/getting-started/atlas-tips-and-tricks) — HIGH
- Gear and jewels: three 3-affix rares → one 4-affix unidentified rare ("saves 1 Exalted Orb"). Reforge only rare or high-demand bases; dump-tab anything under 5 Ex without price-checking. — [maxroll Reforging Bench](https://maxroll.gg/poe2/resources/reforging-bench-guide) — HIGH
- Strat Check's 0.5.5 jewel loop: buy base → Aug/Regal/Exalt → look for mod combos → sell or "Reforge And Repeat". — [video](https://www.youtube.com/watch?v=ewYzl_2fgz4) — LOW
- Pre-0.5 "Reforging Bench is a Money Printing Machine" videos (1 year old) are outdated: the Recombinator is disabled and Omen of Recombination was removed in 0.5. — [poe2db 0.5.0](https://poe2db.tw/us/Version_0.5.0) — HIGH

**Recipe P4: Vaal/corruption gambling**
- **Gems (0.5).** Vascor, "Making Currency with Corrupted Gems: 4 Ways to Profit" ([video](https://www.youtube.com/watch?v=cyH0aYCG46c)): "mostly from lvl 21 and 21/23 gems". Chapters: "Vaal Orb / Crystallised Corruption / Strat 1–4". — LOW
- MazBro, "Make Hundreds of Divines Crafting Skill Gems with this Trick" ([video](https://www.youtube.com/watch?v=VzqN7C8Rc74), ~2 months ago). Chapters: "Corruption outcomes and odds / Why 23% quality is underpriced / Double corruption with Crystallised Corruption / Using the calculator / Buying out the profitable listings / profit breakdown / Spark, Flame Blast and Frostbolt examples". — LOW
- **Crystallised Corruption** (gems): a second corruption outcome that cannot repeat the first, 50/50 to destroy. ≈5.52 div. — [maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes) — HIGH
- **Uniques and gems.** OnesInTheChat weekly "Vaaling" series (0.5): "Vaaling Gems is Easy Currency" ([video](https://www.youtube.com/watch?v=8zFZ_HEhlbw)); "Vaaling Uniques is Easy Currency" ([video](https://www.youtube.com/watch?v=cehcYxKKWLU)); "Most Profitable Vaaling Session Ever" ([video](https://www.youtube.com/watch?v=_PiaF0Me3pE)). Each includes "Double Corrupting" (Architect's Orb) segments. — LOW
- **Mechanics:**
  - Unique Vaal "value" outcome in 0.5 "now multiplies each modifier based on the current value".
  - Architect's Orb: 50/50 second enchant or destroyed, ≈8.64 div.
  - Omen of Corruption can no longer be obtained in 0.5.
  - [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients); [maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes) — HIGH
  - Conflict: the timesaver.gg 0.5 guide mentions an "Omen of Sanctification — a Vaal corruption can't produce a negative outcome" ([timesaver](https://timesaver.gg/blog/poe2-0-5-crafting-guide), updated Aug 6, 2026). This does not appear in the 0.5.0/0.5.5 patch notes checked. The same page lists bone slots that contradict poe2db (Preserved Cranium is for jewels, not helmets). **Treat timesaver as unreliable.**
- **Orb of Sacrifice (0.5.4).** Mattjestic Life, "NEW 0.5.4 Orb Of Sacrifice GAMBLING Can Be VERY PROFITABLE! | 3 Helms = 1 Mirror Profits!" ([video](https://www.youtube.com/watch?v=4F9WZGWvyq0)). Chapters: "New 0.5.4 Gambling / Price Checks / Purchase From Hideouts / … / 44s Gambling = 1 Mirror Profits". — LOW (mechanic not verified)
- **Vaal jewels.** Maxroll: jewel corruption can add an enchant or break prefix/suffix rules ("having an additional affix can be a great outcome for Rare jewels … If you're corrupting Magic jewels … they become Rare when gaining affixes"). Unique jewels are 50% no change. — [maxroll Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes); [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) — HIGH

**Recipe P5: Orb of Chance targets**
- Mechanics and value bands (verified notes):
  - Binary result (unique or destroyed).
  - The base must match the exact base type.
  - Boss-only uniques cannot be chanced.
  - A tier system applies: "1000s of Chance Orbs" for Tier 0 such as Astramentis.
  - Value bands: Insane 20+ div / Very High 10–19 / High 2–9 / Moderate ~1.
  - "The only surefire way to produce a profit with an Orb of Chance is to sell it."
  - [maxroll Best Uniques to Chance](https://maxroll.gg/poe2/meta/best-unique-items-to-chance) — HIGH (mechanics); its prices are stale.
- 0.5 creator evidence of negative EV:
  - OnesInTheChat, "Chancing is Dead Now" ([video](https://www.youtube.com/watch?v=14zX9SMkQJs), ~5 months ago), with a "Chancing Nerfed?" chapter.
  - Belton, "I Spent 12.5 Mirrors Chancing Utility Belts For Mageblood So You Don't Have To | PoE 2 0.5" ([video](https://www.youtube.com/watch?v=zY5AwnmRdxw)).
  - NewAndConfused, "Gambling 1000+ Utility Belts For MAGEBLOODS" ([video](https://www.youtube.com/watch?v=HZmiY9Qq9Ls)).
  - Yuzo TV, "Chancing 400 Utility Belts" ([video](https://www.youtube.com/watch?v=13SAUIcm8Pk), 0.5.5).
  - All LOW.
- New in 0.5: Chance works on tablets. Unique tablet targets are listed in Q2, and Omen of the Ancients makes a Chance give a random same-class unique. — [poe2db 0.5.0](https://poe2db.tw/us/Version_0.5.0); [poe2db Omen of the Ancients](https://poe2db.tw/us/Omen_of_the_Ancients) — HIGH
- LilBotQ, "How I Make 100s of Divines Selling This One Unique - 0.5.0" ([video](https://www.youtube.com/watch?v=k44tSJ5ps3o)). Chapters: "The Method / Sales & Profits". The unique is not named in the snippet. — LOW

**Essence and omen flipping**
- Maxroll has a "Flipping with the Currency Exchange" guide ([maxroll](https://maxroll.gg/poe2/resources/flipping-with-the-currency-exchange)); its content was fetched but not mined here. The YouTube search "poe2 essence flipping" returned no parseable results. — gap noted
- Omen farming for sale (Ritual) is a 0.5.5 money theme, not crafting: XTheFarmerX "Ritual Omens Are INSANELY Expensive" ([video](https://www.youtube.com/watch?v=9geBdXsPi0A)), and Omen of Light farms (TheMidTierGamer [video](https://www.youtube.com/watch?v=CRL7ZBdw37U), ebollass [video](https://www.youtube.com/watch?v=z6Rft6grkHU)). — LOW

**Bulk magic base / 2–3-mod-stage selling**
- Maxroll: the "blue ring + resist + Essence" example, and the dump-tab thresholds (2 Ex complete failures; ≈5 Ex bulk tabs; "rough guesses for anything under 5 Exalted Orbs is reasonable"). — [maxroll Currency Guide](https://maxroll.gg/poe2/resources/currency-guide); [maxroll Reforging Bench](https://maxroll.gg/poe2/resources/reforging-bench-guide) — HIGH
- Fractured-base selling: mmoexp warns that buyers see fractured jewels whose fractured mod is *crafted* (bricked). So a fractured base with a natural max-roll key mod is the sellable "intermediate" product. — [mmoexp](https://www.mmoexp.com/News/poe-2-0-5-jewel-crafting-guide-how-to-craft-insane-5-mod-endgame-jewels-for-any-build.html) — LOW/MED
- 0.5 Fracturing Orbs require Atlas specialisation. A KingPinUwU 0.5.5 video covers a targeted Fracturing Orb farm ([video](https://www.youtube.com/watch?v=5J_UrM9pdYo)). — [poe2db 0.5.0](https://poe2db.tw/us/Version_0.5.0) HIGH; video LOW

### Inferences
- The most encodable, best-documented profit loops are the **tablet loop (T1)**, **bulk waystones (W1)** and **5-mod jewels (J1)**. Each has explicit step order, a miss branch and a stop condition. The gear "fracture" crafts (helmets, boots, gloves) are well represented in titles but steps were not recoverable.
- **Profit bands from titles** (self-reported, survivorship-biased): 200–4000 div per *method over days*. MazBro states 100 div craft → 300–800 div sale (3–8× gross). The W1 batch shows a modest **~17% ROI** (16.7 / 81 div). Expect thin margins on commodity crafts (waystones) and high variance on chase crafts (jewels, rings).
- **Orb of Chance:** encode only as "sell the orb" unless a user-provided base and unique price exceed break-even. Tablet chancing is a newer, unpriced target.
- **Outdated-step flags for an app:**
  - Anything using Omen of Recombination or the Recombinator (removed in 0.5).
  - "Omen of Chaotic Rarity guarantees rarity" (inverted in 0.5).
  - Omen of Corruption, which can no longer be obtained.
  - Pre-0.5 waystone mod families (removed).
  - Unidentified waystones in the device (now invalid).
  - Breach tablet "1-3 rares" → "1-2" in 0.5.5; Abyss "1-2" → "2-3" in 0.5.5.
  - Ancient emotion supply fell after the 0.5.5 bug fix (50% → 20%).

### Gaps
- No primary written source gives measured margins for the gear or Putrefaction crafts, or for magic-stage or 2–3-mod sales in 0.5. Reddit and mobalytics (which host most written recipes, e.g. GL1TCH3D's "3 Methods" 5-line jewel guide, the Ignatius waystone tier list, and a mobalytics 0.5 waystone-omen cost breakdown citing "+1 Omen of Chaotic Rarity (26 Exalt)") were network-blocked. mobalytics.gg needs to be allowed in the session network settings to retrieve them.
- Exact steps for Belton's "5c" loop, the Orb of Sacrifice gamble (0.5.4), MazBro's gem calculator thresholds, and LilBotQ's "one unique".
- Essence flipping: no 0.5 source located.
- Vaal outcome probabilities for gear, jewels and waystones remain officially unpublished.
