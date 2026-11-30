# PoE2 0.5.x Crafting Recipes: Attack Weapons and Quivers (bows, crossbows, quarterstaves, spears, maces, talismans, quivers)

> **Scope and method (researched 2026-11-30).**
> - **YouTube:** search-result pages were fetched with curl and parsed for title, channel, age, description snippet and chapter titles. Watch pages returned a Google "sorry" CAPTCHA redirect, so no full descriptions or transcripts came from YouTube itself.
> - **Full transcript:** one was obtained through sozai.app, a third-party transcript site, for XTheFarmerX's 0.5.5 video. That video is the best-documented recipe below.
> - **Blocked or empty sources:**
>   - WebFetch could not resolve mobalytics.gg, mmogah.com or sportskeeda.com.
>   - Curl got 403 from mobalytics, mmogah and u4gm.
>   - Maxroll has no weapon-crafting page: /poe2/resources/weapon-crafting returns 302.
> - **Readable written sources:** maxroll build guides (FAQ sections), aoeah, gamesfuze, and sportskeeda (via curl).
> - **Mechanics checks:** every recipe was checked against `currencies_verified.md` and `strategies_verified.md`, and against the raw poe2db desecrated-mod dump in `../PoE2 crafting deep dive/raw/Desecrated_Modifiers.txt`.
> - **Dating:** "Xmo ago" is relative to 2026-11-30. 0.5.0 launched around June 2026 (about 5–6 months ago) and 0.5.5 around September 2026 (about 2–3 months ago).
>
> **0.5 rules every recipe must respect:**
> - 1 crafted mod per item (Perfect/corrupted essence or Alloy).
> - 1 desecrated mod per item.
> - The Recombinator is removed.
> - Perfect Essence of Battle gives +3 on 2H/crossbow and +2 on 1H/bow.
> - T1 +projectile/+melee levels are now +5 on 2H and +4 on 1H.
> - The quiver +projectile mod is +1, down from +2.
> - Omen of Corruption is unobtainable.
> - Homogenising Coronation/Exaltation omens appear on the exchange only in Standard.

## Q1. Bows: what are the current (0.5.x) step-by-step bow recipes, from budget to mirror tier?

### Takeaway
The dominant 0.5.5 budget/mid recipe (XTheFarmerX) has these steps:
1. Buy a **magic** bow with high %increased Physical Damage.
2. Apply a **Greater Essence of Abrasion** to make it rare with guaranteed flat phys.
3. Use a **Preserved Jawbone + Omen of the Liege + Omen of Dextral Necromancy** to force the Amanamu suffix "12–18% increased Attack Speed".
4. Reveal it, optionally with Abyssal Echoes.
5. Finish with a **Greater Exalted Orb + Omen of Greater Exaltation**.

The crit variant swaps Abrasion for Greater Essence of Seeking and uses a prefix desecration to fish for flat phys. Mirror-tier bows (Spicysushi, Fubgun) use fracture, Perfect Chaos plus Whittling, and Hinekora's Lock, at a cost of thousands of divines.

### Cited Findings

**RECIPE B1: "League-starter / budget phys bow" (XTheFarmerX, 0.5.5)**
- **Source:** "How To Craft Your League Starter Weapon For CHEAP In POE2 0.5.5!" (video ITBexsgq2NI, about 2 months old, 111k views). Full transcript at [sozai.app](https://sozai.app/transcript/craft-league-starter-weapon-poe2/). Chapters: 0:25 Martial Bases / 3:00 Bow Craft Example / 9:02 Mace/QS / 10:01 Staff / 15:57 Wand — [YouTube search listing](https://www.youtube.com/results?search_query=poe2+bow+craft+0.5).
- **Bases:**
  - Rate bases on four things: phys roll, crit, base APS and implicit — [sozai transcript](https://sozai.app/transcript/craft-league-starter-weapon-poe2/).
  - Meta tier-1 bases are **Gemini** (50% chance for an additional arrow), **Warmonger** (high base phys, better APS) and **Obliterator** (highest base phys, slightly lower APS, 50% reduced projectile range).
  - At league start, buy tier-2 bases instead (**Cavalry Bow, Guardian Bow**). The creator says they are "5 to 10% worse" but often priced at a third of the tier-1 bases.
- **Step 1, buy the base:** search trade for a Magic bow with "increased Physical Damage ≥120" (the creator calls this "tier four"). At league start this costs about **1 div**. If the base is cheap, go higher tier.
- **Step 2, essence:** apply **Essence of Abrasion** (Greater) to make the bow rare with "guaranteed tier three flat phys". The creator explains why: flat phys scales multiplicatively with local %phys.
- **Step 3, desecrate the suffix:**
  - Use a **Jawbone** (Preserved) with **Omen of the Liege** (forces an Amanamu mod) and **Omen of Dextral Necromancy** (forces a suffix).
  - The Amanamu suffix pool on a bow is spirit reservation, attack speed and pierce, so the creator says attack speed is effectively guaranteed.
  - Its roll is 12–18%, against 17–19% for normal T1 attack speed.
- **Step 4, reveal:** reveal at the Well of Souls. If Omen of Abyssal Echoes is cheap, use it to reroll a low (around 12%) attack-speed roll. The creator's example rolled 16–17%.
- **Step 5, slam:**
  - The last two mods come from a **Greater Exalted Orb + Omen of Greater Exaltation**, which adds 2 mods.
  - The omen "usually [costs] half the price of a greater exalt", so it is "almost always worth it".
  - Prices quoted for league start: Greater Exalt about 10 ex, div about 50 ex. Plain Exalts may be more cost-efficient early on.
- **Stop/sell point:**
  - The creator says the finished bow is "worth like four or five div" against a cost of "one or two div".
  - His lucky example (+2 projectile and hybrid phys) was "probably 10 div".
  - He says he "made like 60 div on day one doing this exact craft last league".
- **Mechanics check:**
  - The Amanamu "of Amanamu" suffix "(12–18)% increased Attack Speed / Companions have (12–18)% increased Attack Speed" (mod level 65) exists — [poe2db Desecrated Modifiers (local dump)](https://poe2db.tw/us/Desecrated_Modifiers).
  - Lord omens work only on weapons and jewellery; Liege = Amanamu — [poe2db Omen](https://poe2db.tw/us/Omen).
  - Greater Essence of Abrasion on a 1H weapon or bow adds 16–24 to 28–42 phys — [poe2db Essence](https://poe2db.tw/us/Essence).
  - Lord mods are level 65, so this needs a Preserved or Ancient Jawbone (Gnawed is max ilvl 64) and a base of ilvl ≥65. Everything here is consistent with 0.5 rules.

**RECIPE B2: "Crit bow (Ice Shot Deadeye) via Seeking + prefix desecration" (aoeah write-up, 0.5)**
- **Source:** an anonymous aoeah article that appears to summarise Fubgun's "How to Craft your Bow for Ice shot Deadeye – Crit & Non-Crit" (1OAQs3PpI7Y, about 5 months old, 282k views). The article does not name a creator — [aoeah](https://www.aoeah.com/news/4613--poe-2-05-best-bow-crafting-crit--non-crit).
- **Base:**
  - Obliterator (best) or Warmonger. Endgame ilvl is 75+, and ilvl 82+ is needed for T1 %phys.
  - Start from a magic bow with high %phys, for example +120%.
- **Steps, in order:**
  1. Augment to 2 affixes first, so the essence lands on a 2-mod item.
  2. **Greater Essence of Seeking** for guaranteed crit chance (G: +3.11–3.8% on martial weapons per [poe2db Essence](https://poe2db.tw/us/Essence)).
  3. "Omen of Necromancy + Vaal Orb" (or "Ancient Vaal Orb" on valuable bows).
     - **This is garbled.** Read it as **Omen of Sinistral Necromancy + Preserved (or Ancient) Jawbone**, because the next step "unveils" a desecrated prefix. Vaal Orbs do not create unrevealed mods.
  4. Reveal with **Omen of Abyssal Echoes**, hoping for **Adds # to # Physical Damage** (best). Fire, Lightning or Cold flat are acceptable.
  5. **Omen of Greater Exaltation + Greater Exalt** (Perfect Exalt on an expensive bow) to fill the remaining slots.
- **Ideal result:** T1 %phys, T1 flat phys and high hybrid phys as prefixes; crit chance, attack speed and one useful exalt mod as suffixes.
- **Budget non-crit variant:** use Greater Essence of Abrasion instead of Seeking. The article says non-crit bows "lose value rapidly".
- **Alternate start:** a base with T1/T2 flat phys or T1 hybrid phys can follow the same route, but "hitting high % Physical Damage afterward is very unlikely", so only do it on cheap bases.
- **Recycling:** keep failed Obliterator and Warmonger bows and use the Reforging Bench: 3 magic bows give 1 new magic bow, and 3 rares give 1 rare. The same trick works on quivers — [aoeah](https://www.aoeah.com/news/4613--poe-2-05-best-bow-crafting-crit--non-crit).

**RECIPE B3: "Bow Budget Crafting — Turn 1 Divine into 100" (NoBS Game Guides, patch 0.5.1)**
- Chapters only: 0:41 White Items / 1:29 Step 1 / 2:30 Alternative Start / 3:26 Rare Upgrade / 3:46 Step 3 / 4:12 Step 4 / 4:20 Final Step / 5:07 Last Touch / 5:17 Price Check — [YouTube listing b_7xbS1refE](https://www.youtube.com/results?search_query=poe2+bow+craft+0.5).
- It starts from **white (normal) items**. The exact steps could not be read.

**Other bow recipes found (titles and chapters only; steps not readable)**
- **Diztoh:**
  - "How to Craft a Bow for Beginners | PoE 2 0.5" (dwMRB6RgpzA, about 6 months old).
  - "How to Craft an Early Endgame Bow" (-63UZQ6QEPA, about 5 months old; "I turned a magic bow…").
  - "Ice Shot Deadeye Bow Craft | 0.5" (yQko7i73E88).
  - "How to Craft an Endgame Deadeye **7 Mod** Bow" (_J1_gb_UQ1M, about 4 months old, 48.9k views).
  - "How to craft an Endgame Iceshot Deadeye Bow (Crafted in Runes of Aldur!)" (29vO0mMUoME, about 2 months old).
  - Source: [YouTube search](https://www.youtube.com/results?search_query=poe2+0.5.5+bow+crafting).
- **Spicysushi**, "CRAFTING THE #1 BOW IN THE LEAGUE 0.5.5" (OYWjHxdUmQQ, about 2 months old, 248k views):
  - A third-party summary describes it as a mirror-tier bow made with "fractures, perfect chaos whittling and Hinekora's Lock across a 4,000+ divine attempt", compared against "Fub's 726 physical bow" — [optimalexile daily (via search summary)](https://daily.optimalexile.com/).
- **Fubgun**, "Mirror Crafting the #1 Ice Shot Bow in the League" (RJ5u7Hv8BTU, about 5 months old, 303k views): no chapters — [YouTube search](https://www.youtube.com/results?search_query=poe2+bow+craft+0.5).
- **OnesInTheChat**, "Can We Craft A GIGA Bow?" (CWpXgC5jNYY, about 3 months old). Chapter order:
  1. Quality
  2. First Giga Mod
  3. Diving
  4. Fracture
  5. Chaos Spamming
  6. Crafted Mod 1
  7. Desecrate Round 1
  8. Yolo Annul
  9. Desecrate Round 2
  10. Giga Exalt Slam

  This implies quality is applied *before* fracture/chaos, the crafted mod is added before the desecration, and an annul is used to clear a bad desecration before desecrating again — [YouTube search](https://www.youtube.com/results?search_query=poe2+0.5.5+bow+crafting).
- **Maxroll** Ice Shot Deadeye (0.5.5, updated 2026-09-04), "How do I get a good Bow?":
  - Prefixes dictate DPS. Late game, focus on Physical and Cold, plus +projectile levels.
  - For suffixes, prioritise Critical Strike chance and Critical Bonus; attack speed is "decent".
  - Use two bows (an additional-arrows bow for clear, a single-target bow) — [maxroll Ice Shot Deadeye](https://maxroll.gg/poe2/build-guides/ice-shot-deadeye-build-guide).
- **Maxroll** Lightning Arrow Deadeye (0.5.5): "Your Bow is everything. High physical damage and Elemental Damage roll on top"; "Bow Attacks Fire an Additional Arrow" is valued — [maxroll LA Deadeye](https://maxroll.gg/poe2/build-guides/lightning-arrow-deadeye).

**Outdated (pre-0.5) bow recipes to flag**
- XTheFarmerX, "INSANE BiS PF & LA Bows – 100% Deterministic" (JL5tKZhFV6U, about 11 months old, 0.4). Its chapters include "Essence Cycle". Cycling multiple Perfect essences relies on stacking essence/crafted mods, which the 0.5 one-crafted-mod rule breaks — [YouTube listing](https://www.youtube.com/results?search_query=poe2+bow+craft+0.5); [rule: poe2db Version_0.5.0](https://poe2db.tw/us/Version_0.5.0).
- XTheFarmerX, "Best Starter Bow Crafting Method | Profit Crafting with 1.5D" (UWW9znkD1xY, about 1 year old). Chapters:
  1. Lucky Augs
  2. Second Prefix
  3. 3rd Prefix
  4. Ulaman Jawbone
  5. Essence/Jawbone Cycle

  The cycle step is outdated.
- ElektroPOE, "How to Profit Craft BiS Crit Bows" (EChqmGNsvKU, 0.4). Chapters:
  1. Buy Base
  2. Chaos Crit
  3. Finish Suffixes
  4. Finish Prefixes
  5. EASY DAMAGE

  The structure is still sound, but the last step probably used a Perfect Abrasion/Ice essence (now "Gain % as Extra", one crafted mod).
- Diztoh "+5 Crit Bow" (JMSZvpjl710, about 10 months old). **+5 is impossible on a 1H/bow in 0.5**, where T1 is +4 — [poe2db Version_0.5.0](https://poe2db.tw/us/Version_0.5.0).

### Inferences
- **B1 as an app encoding:**
  1. `buy magic bow (%phys ≥120, ilvl ≥65)`
  2. `GreaterEssence(Abrasion)`
  3. `activate Omen_Liege + Omen_DextralNecromancy; PreservedJawbone`
  4. `WellOfSouls reveal [optional Omen_AbyssalEchoes if AS<14]`
  5. `activate Omen_GreaterExaltation; GreaterExalt`

  The only RNG is the final slam, and the desecration is near-deterministic.
- **B1 brick risk is low.** If the final slam lands on junk, the item is still a "3 good mods" bow; sell it or Chaos-reroll (optionally Whittling). No crafted mod is used yet, so the crafted slot stays free for a Perfect Essence of Battle (+2) or an Alloy.
- **Maximising B1:** use a Perfect/Corrupted Essence with Dextral or Sinistral Crystallisation to swap a junk mod on the chosen side for the crafted mod. Candidates are Perfect Battle +2 attack levels, Celestial Alloy (accuracy + 5–8% AS) or Transcendent Alloy (15–20% phys + attributes) — [mod values: currencies_verified / poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency).

### Gaps
- Exact steps for Diztoh's "7 mod bow" are unknown. A 7th mod most plausibly comes from a Vaal/corruption enchant or a desecrated or "Sanctify" outcome. This is unverified and the title alone cannot settle it.
- Spicysushi's and Fubgun's mirror bow step orders, odds and costs could not be read; YouTube watch pages are CAPTCHA-blocked.
- No odds were stated for any bow step, except the Echoes reroll logic in B1.

## Q2. Crossbows: what are the 0.5.x crossbow recipes?

### Takeaway
Crossbow crafts follow the bow pattern on 2H values:
- **Greater Essence of Abrasion** gives 2H flat phys of 23–35 to 39–59.
- **Perfect Essence of Battle** gives +3 attack skills.
- T1 +projectile levels is +5.

High-end crossbows (XenoARPG, Lolcohol) go: fracture a key mod, then Chaos-spam or Whittle the prefixes, then fish for +5 projectile, then attack speed or the "additional bolts" suffix. The well-known Sportskeeda grenade-crossbow recipe is **0.3-era and invalid in 0.5**.

### Cited Findings

**RECIPE X1: "Multi-mirror phys crossbow" (XenoARPG, 0.5)**
- Source: 1TP4aGqxU7Q, about 6 months old — [YouTube listing](https://www.youtube.com/results?search_query=poe2+crossbow+crafting+0.5).
- Chapter order (the step sequence):
  1. Critical Hit Chance T1
  2. Fracture
  3. Physical Damage T1 (Chaos Spam)
  4. Prefix Block
  5. Hybrid Physical + Accuracy Rating
  6. +5 All Projectile Skills T1
  7. "BRICK!"
  8. Flat Physical Damage T1
  9. Roll the "2 Additional Bolts" affix, looking for Attack Speed
- Encodable reading:
  - Get T1 crit on a base.
  - Fracture it (the item needs ≥4 mods).
  - Chaos-spam until T1 %phys.
  - "Block" the prefixes so exalts go to suffixes, which implies a prefix-only route.
  - Add hybrid phys and +5 projectile, recover from a brick, then add T1 flat phys.
  - Finish on suffixes, trading the "additional bolts" mod for attack speed.

**RECIPE X2: "Best Grenade Crossbow 0.5.5" (Lolcohol)**
- Source: dZifyB-qsAc, about 2 months old, 34.9k views — [YouTube listing](https://www.youtube.com/results?search_query=poe2+crossbow+crafting+0.5).
- Chapter order:
  1. Currency Massacre
  2. Fracture Disaster
  3. Finally Hit the Fracture
  4. Flaring! Whittling Time
  5. T1 Lightning Changes the Plan
  6. Hunt for +5 Projectiles
  7. Crafting Brainwave
  8. Officially Broke
  9. T1 Attack Speed Saves the Craft
  10. PLUS FIVE!
  11. 1,500 DPS crossbow
  12. "The Sanctification Gamble"
- The sequence is fracture, then Whittling chaos, then fishing for +5, then a final Divine Orb of Sanctification gamble.

**RECIPE X3: four endgame crossbow crafts for Mortar Cannon/Ballista Tactician (POEGuy, 0.5 "Return of the Ancients")**
- Source: dbgOKCI5tOk, about 5 months old, 42.7k views. Chapters:
  - CRAFT #1 (Cheapest!)
  - CRAFT #2
  - CRAFT #3 (Very Expensive/Vanity)
  - CRAFT #4 (Safest/Most Reliable!)
  - "The most important reminder"
- Source: [YouTube listing](https://www.youtube.com/results?search_query=poe2+crossbow+crafting+0.5).
- Maxroll's Mortar Cannon Tactician guide links an earlier POEGuy video (bnC2E6ffHog) and says "Crafting a proper Endgame weapon can be achieved deterministically". It also says "Don't get %increased damage on weapons, get ADDED only" and that a crafted crossbow can grant an extra Ballista — [maxroll Mortar Cannon Tactician](https://maxroll.gg/poe2/build-guides/mortar-cannon-tactician-build-guide). That guide was last updated for 0.4.

**Other crossbow sources (chapters only)**
- Hayura, "POE2 0.5 – Crafting a Crazy Crossbow" (gW3do-az-4g). Chapter order:
  1. Suffixes
  2. Prefix Gamble
  3. Whittle hit
  4. "Deleting currency with Jawbones and Omen of Light"
  5. Hitting Fire flat
  6. Finishing

  This is a suffixes-first route: Whittle, then prefix-desecrate cycles using Omen of Light + Annul to remove failed desecrations — [YouTube listing](https://www.youtube.com/results?search_query=poe2+crossbow+crafting+0.5).
- Diztoh, "Easy Budget Endgame Crossbow Crafting Guide | 0.5" (vk3pLFUov8U, about 3 months old; "turn a normal crossbow base into…").
- SaVeQ, "Early League Crafting Guide — Spear & Crossbow | 0.5.5" (QWYMYZ00eWY; chapters 0:40 Spear, 9:25 Crossbow).
- The Aristotelian, "Mid-Game Galvanic Shards [Desolate] Crossbow | 0.5.5".
- CrimsonCasts, "Crossbow Poverty Craft".
- ErrDeawMa (0.5.5, Thai). Chapter order:
  1. Buy base Item
  2. Start craft
  3. Prefix edit
  4. Desecrate
  5. Final
- Source for all of the above: [YouTube listing](https://www.youtube.com/results?search_query=poe2+crossbow+craft+0.5.5).
- **Valid desecrated mods useful on crossbows** (class tags not confirmed):
  - Amanamu prefix "(101–121)% increased Grenade Damage / (20–30)% increased Grenade Duration"
  - Amanamu prefix "Grenade Skills have +1 Cooldown Uses"
  - Amanamu suffix "Grenades have (15–25)% chance to activate a second time"
  - Kurgal suffix "(17–25)% increased Reload Speed"
  - Source: [poe2db Desecrated Modifiers](https://poe2db.tw/us/Desecrated_Modifiers).

**OUTDATED: Sportskeeda "Grenade Crossbow crafting guide (early and endgame)" (modified 2025-10-05, patch 0.3)**
- Endgame steps:
  1. Siege Crossbow (grenade +1 projectile implicit).
  2. Perfect Transmutation for %phys (>155%).
  3. Perfect Augmentation.
  4. Greater Essence of Abrasion.
  5. Preserved Jawbone with Omen of the Liege + Omen of Sinistral Necromancy, targeting the Amanamu "(101–121)% increased Grenade Damage" prefix; reroll with Abyssal Echoes.
  6. Exalt to full.
  7. **Perfect Essence of Haste (Onslaught) and then Perfect Essence of Battle ("+6 attack skills")**. "1 in 3 chance" Battle removes the Haste mod.
- Source: [sportskeeda](https://www.sportskeeda.com/mmo/path-exile-2-grenade-crossbow-crafting-guide-early-and-endgame).
- **Invalid in 0.5:**
  - Two Perfect Essences on one item is illegal: only one crafted mod is allowed.
  - Battle is now +3 on crossbows.
  - The article also swaps the omen roles: it says Liege makes the mod a prefix and Sinistral makes it Amanamu. In fact Sinistral Necromancy = prefix and Liege = Amanamu — [poe2db Omen](https://poe2db.tw/us/Omen).
- **Still valid (steps 1–6):** it is effectively B1 on a crossbow with a prefix desecration.
- Its early-game recipe (vendor crossbow with +gem level → Aug → Essence of Abrasion → Exalt + Omen of Greater Exaltation) is still valid for the campaign.

### Inferences
- Encode X-budget as B1 with crossbow values:
  1. Magic %phys crossbow (Siege for grenades)
  2. Greater Abrasion
  3. Preserved Jawbone + Liege + **Sinistral** Necromancy for the grenade-damage prefix, or Dextral for a suffix (grenade second-activation or AS if available)
  4. Reveal with Echoes
  5. Greater Exalt + Greater Exaltation omen
  6. Optional: Perfect Battle (+3) with Dextral Crystallisation to remove a junk suffix
- The "1 in 3 chance" an essence removes a specific mod is just 1/(number of mods on that side) when Crystallisation is used. On a full side of 3 mods, each is removed with probability 1/3.

### Gaps
- POEGuy's four crafts, Diztoh's budget crossbow and XenoARPG's costs could not be read; only chapter titles are available.
- No source confirmed which Amanamu/Kurgal/Ulaman desecrated mods are tagged for the crossbow class (the poe2db dump lacks class tags).

## Q3. Quarterstaves: what are the 0.5.x quarterstaff recipes?

### Takeaway
Quarterstaff crafts share the martial pattern: magic %phys base → Greater Abrasion → desecrate → exalt. Variants:
- **Budget** (maxroll, FGKorbyn21, gamesfuze): Transmute/Augment until a %phys prefix → Greater Abrasion → Jawbone (Sinistral) → Greater Exalt (+ Greater Exaltation omen) → quality → Artificer's Orb + Iron runes.
- **High-end** (Keyson, Lolcohol, shad0ws): Chaos with Whittling for prefixes → abyss suffixes → Omen of Light to clean a bad desecration → Divine.

Quarterstaves have **no Amanamu attack-speed suffix**. XTheFarmerX recommends a weapon-penetration desecration or a prefix desecration instead.

### Cited Findings

**RECIPE Q1: "Starter quarterstaff, about 400 DPS" (maxroll Hollow Form Martial Artist guide, 0.5.5, updated 2026-09-03)**
- **Bases** (normal or magic): Sinister, Skullcrusher, Razor, Striking, Aegis, Lunar or Wyrm Quarterstaff.
- **Step 1:** Greater Transmutation / Greater Augmentation until a %increased Physical Damage prefix appears. 100% is enough for about 400 DPS.
- **Step 2:** Greater Essence of Abrasion.
- **Step 3:** socket two Greater Iron Runes.
- **Step 4:** fill the remaining slots with 2× Exalted or 2× Greater Exalted.
- **Step 5:** finish with a Preserved Jawbone.
- **Stop point:** enough to clear T15 maps.
- Source: [maxroll Martial Artist](https://maxroll.gg/poe2/build-guides/hollow-form-whirling-assault-martial-artist-build-guide).

**RECIPE Q2: "S-tier quarterstaff" (gamesfuze, published 2026-06-10, 0.5 Return of the Ancients; credited to the writer, not a YouTuber)**
1. Trade search: Quarterstaff, Magic, ilvl 81, "Increased Physical Damage", sorted by highest %phys.
2. Greater Essence of Abrasion.
3. Omen of Sinistral Necromancy + Preserved Jawbone for a prefix desecration.
4. Reveal at the Well of Souls (pick 1 of 3). If nothing is useful, Omen of Light + Orb of Annulment removes only the desecrated mod; the writer says this "costs a few Divine Orbs".
5. Omen of Greater Exaltation + Greater Exalted Orb, filling to 6 mods for "around 1,000 DPS" if lucky.
6. Blacksmith's Whetstone to 20% quality.
7. Artificer's Orb for 2 sockets on a 2H, then Greater Iron Runes.

Source: [gamesfuze](https://gamesfuze.com/guides/poe-2-return-of-the-ancients-how-to-craft-s-tier-items/).

**RECIPE Q3: "Quarterstaff for under 2 div, budget/midgame" (FGKorbyn21, 0.5)**
- Source: q_YxkRblcwQ, about 5 months old, 59.6k views. Chapters give the exact order:
  1. Buy Bases
  2. Essence Slam
  3. **Desecrate Prefix**
  4. **Greater Exalt Slam**
  5. **Reveal Desecration** (*after* the slam)
  6. Socket / Quality
  7. Price Check / "Cost vs Profit"
- Source: [YouTube listing](https://www.youtube.com/results?search_query=poe2+quarterstaff+craft+0.5).
- **Notable trick:** the unrevealed desecrated mod is left in place while exalting. It occupies a prefix slot, so the Greater Exalt can only land on the open slots, and the reveal comes last.

**RECIPE Q4: "End-game quarterstaff 0.5 edition" (Keyson)**
- Source: sLcLThkn-MY, about 5 months old. Chapters:
  1. Base
  2. Chaos + Exalt behind
  3. Whittles ("I cry")
  4. Suffixes with abyss
  5. Price check
  6. Outro + costs
- The description warns: "BEWARE OF RNG!!!! If you want lower craft costs, SETTLE on lower mod tiers!" — [YouTube listing](https://www.youtube.com/results?search_query=poe2+quarterstaff+craft+0.5).

**RECIPE Q5: "'Cheap' endgame Monk staff — Stop ignoring this prefix" (shad0ws, 0.5; the description says "still applicable as of 0.5.5")**
- Chapters:
  1. Base item & chaos spam
  2. Cheap Prefix Option
  3. Finish Prefix
  4. Suffix crafting
  5. Suffix Annuls
  6. Final Suffix Desecrate & Omen of Lights
  7. Divining & Quality
  8. 3-Socket Staff Base Crafting
  9. Summary of Steps & Expected Cost
  10. Alternate Suffix-First Guide
  11. "How to search for cheap 1/3 essence bases"
- Source: [YouTube listing](https://www.youtube.com/results?search_query=poe2+quarterstaff+craft+0.5).
- The "1/3 essence bases" are magic bases with one good mod, bought to take an essence.

**Other quarterstaff sources**
- Lolcohol, "Godly Quarterstaff for Eventide Petals Monk" (rHoGXDxYJC0, 0.5). Chapter order:
  1. Budget Eventide Staff Craft
  2. Bases and Fracture
  3. Getting Flat Physical Damage
  4. Getting increased Cold Damage
  5. Getting Level of Attacks
  6. Getting Base Crit
  7. Finishing
  8. Price Check
- MrMoooti, "0.5 Quarterstaff — Cheap Methods". Chapters: Deterministic Method / Risky Method / Desecrating Reveal.
- F4Ge, "craft quarterstaff: easy TOP TIER WEAPON [DETERMINISTIC(s)]". It "works same for ANY MARTIAL WEAPONS"; chapters include "fixing with omens".
- Diztoh, "INSANE Endgame Quarterstaff 0.5" (YfGJyBrObxI, 146k views) and "Early Endgame Quarterstaff".
- Barricade, "Endgame Sinister Quarterstaff" (B4yShuKydt0, about 1 month old).
- SaVeQ, "How I Profit Craft Quarterstaves 0.5".
- Moxsy, "900+ pDPS" (chapters include "How To Runeforge it").
- Source for all of the above: [YouTube listing](https://www.youtube.com/results?search_query=poe2+quarterstaff+craft+0.5).
- **XTheFarmerX on maces and quarterstaves:** no Amanamu AS suffix is available. Either guarantee "penetration, which is an incredibly premium stat", or prefix-desecrate, where the only misses are "accuracy… or one of the desecrated mods". For maces "you actually don't care about attack speed" — [sozai transcript](https://sozai.app/transcript/craft-league-starter-weapon-poe2/).
- **Desecrated weapon penetration prefixes exist:**
  - Amanamu's "Attacks with this Weapon Penetrate (15–25)% Fire Resistance"
  - Kurgal's (Cold)
  - Ulaman's (Lightning)
  - Source: [poe2db Desecrated Modifiers](https://poe2db.tw/us/Desecrated_Modifiers). These are **prefixes**, so "pen" means a **Sinistral** desecration plus the matching lord omen (Liege = fire, Blackblooded = cold, Sovereign = lightning).

### Inferences
- **Q3's "desecrate → exalt → reveal later" ordering is a useful encodable trick.** The unrevealed mod blocks a prefix slot, so the exalt goes elsewhere. Revealing last also lets the crafter pick the 1-of-3 option that best complements whatever the exalt hit.
- A pen-prefix quarterstaff recipe for elemental Monk would be: magic base → Greater essence (Ice/Electricity/Flames flat) → Jawbone + Sinistral Necromancy + lord omen matching the element → reveal → exalt.

### Gaps
- Keyson's, Lolcohol's and shad0ws's step details, costs and odds are not readable from listings.
- Class tags for the pen mods on quarterstaves vs maces vs spears are not in the local poe2db dump.

## Q4. Spears: what are the 0.5.x spear recipes?

### Takeaway
Spears follow the same skeleton. Twister builds want an **attack-speed spear**: maxroll says to craft a Soaring Spear with attack speed plus the **Celestial Alloy** crafted prefix (accuracy + 5–8% AS). The high-end Akoyan Spear (Spicysushi) is crafted as follows:
1. Chaos to +4.
2. Block, then roll for crit.
3. Finish the prefixes.
4. Divine.
5. Last-suffix desecration.
6. Divine the implicit.

### Cited Findings

**RECIPE S1: "#1 Spear in the League" (Spicysushi, 0.5)**
- Source: OmdkbJG5cKQ, about 5 months old, 203k views. Chapter order:
  1. Setting up the Base
  2. Craft Explained
  3. **Chaos orbing +4** (T1 projectile/melee levels on 1H is +4 in 0.5)
  4. **Blocking & Rolling for Crit**
  5. Prefixes Explained
  6. **Divine Orbing**
  7. **Last Suffix Desecration**
  8. **Divine Implicit**
- Source: [YouTube listing](https://www.youtube.com/results?search_query=poe2+spear+craft+0.5).

**RECIPE S2: Attack-speed spear for Twister**
- **Maxroll** (Gemling Legionnaire Twister, 0.5.5, updated 2026-11-04): "Craft a Soaring Spear with attack speed and the Celestial Alloy prefix. Then socket as many Soul Core of Quipolatl as possible". Early on, use "any early Essence of Haste" on a Winged Spear — [maxroll Gemling Twister](https://maxroll.gg/poe2/build-guides/gemling-legionnaire-twister-build-guide).
- **Celestial Alloy on Martial:** "+327–427 Accuracy and 5–8% Attack Speed". It is a crafted mod, so it uses the item's one crafted slot — [poe2db Stackable_Currency via currencies_verified](https://poe2db.tw/us/Stackable_Currency).
- **Greater Essence of Haste on melee:** 23–25% attack speed — [poe2db Essence](https://poe2db.tw/us/Essence).
- Diztoh, "How to Craft an Attack Speed Spear for Twister | 0.5.5" (cTjgn7NnHR8, Akoyan Spear, targeting Attack Speed) — [YouTube listing](https://www.youtube.com/results?search_query=poe2+spear+crafting+0.5.5).
- SnooBAE85, "FASTEST Spear in the Game" (KLNOZh0e9sU). Chapters: Craft begins / **Corruption time** / **Odds of success**. A corruption finish is part of the route.
- Orhn, "GIGA spear for Twister Gemling [0.5.5]": an Akoyan Spear "for high base crit… lots of omen and other tech".
- Source for both: [YouTube listing](https://www.youtube.com/results?search_query=poe2+spear+crafting+0.5.5).

**RECIPE S3: Bleed spear (Bosorkana, 0.5.5)**
- Source: 7V0WBMOGbPg, about 2 months old. "Super simplistic, fairly deterministic craft with negligible…" cost. Chapters: Bleed Spear Craft / **Safe Corrupt for finished spear** / **How to Omen of Light for beginners** — [YouTube listing](https://www.youtube.com/results?search_query=poe2+spear+craft+0.5).

**Other spear sources**
- XTheFarmerX, "Easy Bow/Spear/Quarterstaff Craft" (ZEXG6K_7Nyg, about 5 months old). Bow and spear are taught as one recipe.
- SaVeQ, "Early League Spear & Crossbow 0.5.5".
- Diztoh, "Huntress Spear Crafting Guide".
- Source: [YouTube listing](https://www.youtube.com/results?search_query=poe2+spear+craft+0.5).

**Historical reference:** Belton, "1st Ever 100% Perfect Mirror Item | 1135 pDPS +5 Akoyan Spear" (0.4). **+5 on a 1H spear is no longer possible in 0.5** (T1 is +4) — [YouTube listing](https://www.youtube.com/results?search_query=poe2+spear+craft+0.5); [poe2db Version_0.5.0](https://poe2db.tw/us/Version_0.5.0).

### Inferences
- **S2 as a budget encoding:**
  1. Magic spear with T1–T2 AS or %phys
  2. Greater Essence (Haste for AS or Abrasion for phys)
  3. Preserved Jawbone + Liege + Dextral Necromancy (Amanamu 12–18% AS suffix, if spears share the bow suffix pool; unconfirmed)
  4. Exalt
  5. Celestial Alloy as the crafted mod, removing a random mod; use Sinistral Crystallisation to protect suffixes if Alloys respect Crystallisation (unverified: the omen text names only "Perfect or Corrupted Essence")
- **"Safe corrupt"** most likely means corrupting only once the item is finished and can take a reroll or no-change outcome. The exact meaning is unknown, and Omen of Corruption is unavailable.

### Gaps
- Whether the Crystallisation omens affect Alloys is unconfirmed; the tooltip says "Perfect or Corrupted Essence".
- Spear-class desecrated mod tags are unconfirmed.

## Q5. Maces and other one-handed weapons (swords, axes, daggers, claws, flails): what are the recipes?

### Takeaway
- Mace recipes exist for 0.5 (LexD, Diztoh, ExlArch, Lokati, XanthoPOE). They use the Abrasion → prefix-desecrate → exalt skeleton, because maces lack the Amanamu AS suffix.
- **No 0.5 crafting content exists for swords, axes, daggers, claws or flails.** In 0.5.x, swords and daggers are not yet in the game; they arrive with the Duelist/Shadow at 1.0 on December 11.

### Cited Findings
- LexD, "How to Craft Maces for Shield Builds in 0.5!" (EEzXEyF8BgI, about 5 months old). Chapters: Crafting Costs + Strategy / **Physical Damage Mace Craft** / **Elemental Damage Mace Craft** — [YouTube listing](https://www.youtube.com/results?search_query=poe2+mace+craft+0.5).
- Diztoh, "How to Craft a One-Handed Mace | **Double Crafted Mod Tech** Explained" (WDEkEIQFgT4, about 4 months old; "start from a normal base…") — [YouTube listing](https://www.youtube.com/results?search_query=poe2+mace+craft+0.5).
  - The title suggests a way to get a second essence/crafted-type mod despite the 0.5 one-crafted-mod rule.
  - The most plausible mechanism is that a *regular* (Lesser/Normal/Greater) essence mod does not count as "crafted", while a Perfect essence or Alloy does. This matches the open question in `currencies_verified.md` §3 and is **UNVERIFIED**.
- Diztoh, "Budget Two-Handed Mace 0.5" (ITbefGq6V18; "starting from a…").
- ExlArch, "Cheapest/SSF High Phys DPS Weapon Craft (only maces) – even better in 0.5". Chapters: Crafting Concepts / The Craft / Reveal Desecration / Quality/Runes. It credits KingKongor's and Gemling's "Unlimited Hammers".
- Lokati, "End-game Two-handed Maces in 0.5.0".
- XanthoPOE, "easily craft high DPS maces for cheap after the 0.5 crafting nerfs".
- Source for the above: [YouTube listing](https://www.youtube.com/results?search_query=poe2+mace+craft+0.5).
- Luv Letter, "How To Craft 1000+ DPS End Game Martial Weapons 0.5" (Qbt8xIn1tl0).
- P4wnyhof, "Craft S-Tier Items in 3 Easy Steps! – Return of the Ancients" (FWD1SDNqIaU, 232k views; chapter "Weapon Craft" at 0:33, "Divine Tier Craft").
- Spud the King, "ONLY Crafting Guide Normal Players NEED" (chapters "Weapons", "PREMIUM Weapons").
- Source for these three: [YouTube listing](https://www.youtube.com/results?search_query=poe2+mace+craft+0.5).
- XTheFarmerX on maces:
  - No Amanamu AS suffix, and many mace builds do not care about AS.
  - Guarantee penetration, or prefix-desecrate, where the "only brick" is accuracy or an off-target desecrated mod.
  - Prefix desecration is better value than a suffix one.
  - Source: [sozai transcript](https://sozai.app/transcript/craft-league-starter-weapon-poe2/).
- 0.5.0 data that affects mace crafts:
  - One-hand mace range is now 1.3.
  - Vampire/Desperate leech suffixes can now roll on bows and crossbows.
  - Leech suffix tiers roll earlier on martial weapons (e.g. "of the Vampire" from level 65).
  - Source: [poe2db Version_0.5.0 (local dump)](https://poe2db.tw/us/Version_0.5.0).
- The optimalexile daily digest (late Nov 2026) says "December 11 additions: swords, daggers, traps, Duelist, and Shadow" for PoE2 1.0, which implies they are absent from 0.5.x — [optimalexile daily](https://daily.optimalexile.com/).

### Inferences
- An app should treat flails, swords, axes, daggers and claws as "no 0.5 data". Apply the generic martial skeleton once 1.0 data exists.

### Gaps
- The "Double Crafted Mod Tech" mechanism is unknown and is worth verifying before encoding. It could change the optimal recipe for every weapon.
- Whether axes or flails exist as craftable bases in 0.5.5 was not verified against poe2db base lists in this pass; check `data/base_items.json`.

## Q6. Talismans: what are the 0.5.x talisman recipes?

### Takeaway
Almost all talisman crafting content dates from 0.4 (Druid launch) and uses multi-essence "+5 attack skills" routes. Those routes are **invalid in 0.5**: Perfect Battle is now +3 on 2H, and only one crafted mod is allowed. Only two 0.5 talisman videos were found (Diztoh), both readable as titles only.

### Cited Findings
- **0.5 talisman videos:**
  - Diztoh, "How to Craft a +5 Talisman for Early Endgame | 0.5" (p6HIFmJ9mRU, about 5 months old; "from a simple magic base"). +5 is reachable on a 2H talisman only via the T1 explicit +5 (2H attack-weapon +level mods), not via Perfect Battle (+3).
  - Diztoh, "Easy Druid Talisman Crafting Guide | Return of the Ancients" (8BRiTbjWSyQ, about 6 months old).
  - Source: [YouTube listing](https://www.youtube.com/results?search_query=poe2+talisman+craft).
- **OUTDATED (0.4):** Lolcohol, "[NERFED] PoE 2 0.4 – Talisman Crafting Guide" (8oq79oKFB0U). Chapter order:
  1. Talisman Base
  2. Adding Flat Physical Damage
  3. Essence of Ice (Prefixes Done)
  4. **Essence of Battle (+5 Attack Skills)**
  5. Adding Attack Speed
  6. Revealing Safely
  7. Final Modifier
  8. Solving for Attributes

  Two essences plus the old +5 Battle are not possible in 0.5.
- **Also OUTDATED:** Moxsy, "Explode Talisman — Deterministic"; Woolie, "Talisman for WOLFMAN (0.4)"; Spicysushi, "BEST TALISMAN IN THE GAME"; Diztoh, "Deterministic Talisman Craft (Fate of the Vaal)"; and others. All are 10–11 months old — [YouTube listing](https://www.youtube.com/results?search_query=poe2+talisman+craft).
- CaptainLance9's "GG Talisman ~ Strand Beast Lock" (11 days old) is **Path of Exile 1** (3.30 Reliquarian talismans), not PoE2 — [optimalexile daily](https://daily.optimalexile.com/).
- 0.5.0 implicit changes:
  - Rabid/Fury/Maji Talisman: +7–10 max Rage (was +8–12).
  - Voltfang/Thunder: 20–30% Shock magnitude.
  - Existing items update with a Divine Orb.
  - Source: [poe2db Version_0.5.0](https://poe2db.tw/us/Version_0.5.0).

### Inferences
- A valid 0.5 talisman recipe for the app is the generic 2H martial skeleton:
  1. Magic talisman with %phys or +melee levels
  2. Greater Abrasion (2H values 23–35 to 39–59)
  3. Jawbone + Necromancy omen (+ lord omen)
  4. Greater Exalt + Greater Exaltation
  5. Optional Perfect Battle (+3) as the single crafted mod

  This is inferred from the shared rules, not from a talisman-specific 0.5 source.

### Gaps
- No readable 0.5 talisman step list was found.

## Q7. Quivers: what are the 0.5.x quiver recipes?

### Takeaway
No readable 0.5-specific quiver step list was found. Every popular PoE2 quiver video is pre-0.5 and relies on the now-removed **Recombinator** or on the pre-nerf +2 projectile mod.

The 0.5 quiver mod set:
- +1 projectile (down from +2)
- a new "Surpassing chance to fire an additional Arrow" suffix
- Greater Essence of Battle accuracy
- **Essence of Hysteria** "43–50% Bow Skill damage" (corrupted essence; removes a random mod)
- **Mystic Alloy** "25–35% chance to Chain"

Maxroll says quivers should carry flat damage and as many offensive stats as possible.

### Cited Findings
- 0.5.0: "The +2 to level of Projectile Skills modifier on Quivers now has a value of +1"; "Added Surpassing chance to fire an additional Arrow modifiers for Quivers" — [poe2db Version_0.5.0](https://poe2db.tw/us/Version_0.5.0).
- The surpassing additional-arrow quiver suffix's top tier (41–60%) needs ilvl 80 and rolls on all quiver bases, per a search summary of metabot — [metabot quiver mods](https://metabot.gg/en/path-of-exile-2/mods/quivers). This is a single aggregator, so medium confidence.
- **Quiver-applicable crafting items (verified):**
  - Greater Essence of Battle: +237–346 accuracy on martial/gloves/quiver.
  - Essence of Hysteria on a quiver: 43–50% Bow Skill damage.
  - Mystic Alloy on a quiver: 25–35% chance to Chain.
  - Desecration uses a Jawbone ("Rare Weapon or Quiver").
  - Yaomac's Vaal infuser applies to a Rare Weapon or Quiver.
  - Source: [poe2db Essence / Stackable_Currency via currencies_verified](https://poe2db.tw/us/Essence).
- **Maxroll Ice Shot Deadeye (0.5.5):**
  - "Your Quiver is a huge source of damage, so be sure to get as many offensive stats there as possible."
  - Find "Quivers… with large flat damage rolls".
  - Endgame clear can use Cadiro's Gambit.
  - Source: [maxroll Ice Shot Deadeye](https://maxroll.gg/poe2/build-guides/ice-shot-deadeye-build-guide).
- Mobalytics Ice Shot Deadeye: aim for "3-4 stats from the quiver… high flat/bow dmg or projectile speed with attack speed" (search-result summary; page blocked) — [mobalytics Ice Shot Deadeye](https://mobalytics.gg/poe-2/builds/ice-shot-deadeye).
- **OUTDATED: Master T, "CHEAPEST Way to Craft INSANE Crit +2 Proj Quivers"** (6qs2qFIA7uc, about 1 year old). Chapter order:
  1. Getting the Bases and **How to Recombinate Them**
  2. Recombination Session
  3. **Homogenizing and Fracturing**
  4. **Essence of Hysteria Slam**
  5. Finishing the Suffixes
  6. "Doomed Desecration"
  7. What to do if you don't hit Proj Speed
  8. Cost Recap + Profits of All Possible Desecrated Outcome Quivers

  Invalid in 0.5: the Recombinator is removed, Homogenising omens are Standard-only, and +2 is now +1. The Hysteria → suffixes → desecration back half is still valid.
- **Also OUTDATED:** bearbn, "Recombinators are BROKEN! Print Endgame Quivers"; Fubgun, "Perfect Quiver with the New Crafting Systems" (about 1 year old); Fubgun, "Bow & Quiver for Poisonburst Pathfinder" (about 11 months old); Proplays, "1–2 Mirrors Crafting Visceral Quivers in 0.4"; Diztoh, "Easy Deadeye Crit Quiver Craft" (0.3 Third Edict) — [YouTube listing](https://www.youtube.com/results?search_query=poe2+quiver+crafting).

### Inferences
- **A 0.5-valid quiver skeleton for the app** (inferred from verified mechanics and the still-valid half of Master T's route; not a creator-taught 0.5 recipe):
  1. Magic quiver (ilvl ≥80 for the T1 surpassing-arrow mod) with flat phys/cold or +1 projectile.
  2. Regal or Greater Essence of Battle.
  3. Fill and fracture the key mod.
  4. Essence of Hysteria (43–50% bow damage, removes a random mod) as the crafted slot; Sinistral/Dextral Crystallisation chooses the side to remove from.
  5. Jawbone desecration (Dextral for a suffix) for the last mod.

  Flag this as **unsourced for 0.5**.

### Gaps
- No 0.5 creator quiver recipe could be read. A search for "poe2 quiver craft 0.5" returned no 0.5 PoE2 quiver video; results were PoE1 or pre-0.5.
- Whether Essence of Hysteria counts as the "1 crafted mod" (and so conflicts with an Alloy) is not stated, though it is a corrupted essence comparable to the Perfect ones.

## Q8. Cross-cutting: magic-base/flip crafts, stop/sell points, and what is outdated

### Takeaway
- **The 0.5 profit engine for attack weapons is "buy magic base → Greater Essence → lord-omen desecration → Greater Exalt with Greater Exaltation omen".** Sell at the 3-good-mod stage, or after one slam.
- Profit claims are anecdotal: "1 div in → 4–5 div out; 60 div on day one" (XTheFarmerX); "Turn 1 Divine into 100" (NoBS title); "under 2 div" quarterstaff (FGKorbyn21).
- Pre-0.5 recipes using essence cycling, Recombinators, +5 Battle, +2 quiver projectile or Homogenising omens must be flagged as outdated.

### Cited Findings
- **Why magic bases:** a magic item is required because essences "upgrade a magic item to a rare and add a guaranteed modifier… like a regal orb that gives you a guaranteed roll" — [sozai transcript](https://sozai.app/transcript/craft-league-starter-weapon-poe2/).
- **Do not Regal first**, and do not use a Perfect essence in place of the Greater one (Perfect "performs a different crafting operation"), per the search summary of the mmogah 0.5.5 weapon guide (page blocked) — [mmogah 0.5.5 weapon guide](https://www.mmogah.com/news/path-of-exile-2/poe-2-055-weapon-crafting-guide-how-to-build-powerful-starter-weapons-at-low-cost).
- **Greater Exalt minimum mod level is 35**, so the added mod is "tier four or higher" on typical pools (creator's claim). Verified minimum level: Greater Exalt 35, Perfect 50 — [sozai transcript](https://sozai.app/transcript/craft-league-starter-weapon-poe2/); [poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency).
- **Price relations quoted for 0.5.5 league start:**
  - Greater Exalt ≈ 10 ex.
  - Div ≈ 50 ex.
  - Omen of Greater Exaltation ≈ half a Greater Exalt.
  - Magic T4 %phys tier-2 bow ≈ 1 div.
  - Source: [sozai transcript](https://sozai.app/transcript/craft-league-starter-weapon-poe2/).
- **Earlier verified notes:** Echoes ≈ 37 ex, Omen of Light ≈ 8 div — [strategies_verified.md](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2). gamesfuze calls Omen of Light "a few Divine Orbs" — [gamesfuze](https://gamesfuze.com/guides/poe-2-return-of-the-ancients-how-to-craft-s-tier-items/).
- **LilBotQ, "Find Your Own Items to Profit Craft & GET RICH"** (mt-9MX1muUo) is a general flip methodology. Chapter order:
  1. How do you know an item is valuable?
  2. Will it actually sell?
  3. Cost Analysis
  4. Item Level and Bases
  5. Completed Craft vs Normal vs Magic Costs
  6. Fracturing Costs
  7. Chaos Orb Costs
  8. Adding a Crafted Modifier
  9. Desecration and Slamming
  - Source: [YouTube listing](https://www.youtube.com/results?search_query=poe2+magic+bow+craft+profit).
- **Reforging Bench recycling of failed bow/quiver bases** (3 → 1, same rarity) — [aoeah](https://www.aoeah.com/news/4613--poe-2-05-best-bow-crafting-crit--non-crit); mechanics in [maxroll Reforging Bench](https://maxroll.gg/poe2/resources/reforging-bench-guide).
- **Fracture-odds claim:**
  - Search summaries of the mmogah guide say "Fracturing is usually a 1 in 4 chance, but with Essence of the Abyss you can make it 1/3", and "you cannot fracture a desecrated modifier" — [mmogah (search-result summary only)](https://www.mmogah.com/news/path-of-exile-2/poe-2-055-weapon-crafting-guide-how-to-build-powerful-starter-weapons-at-low-cost).
  - This is **UNVERIFIED** and single-source. The verified facts are that Fracturing needs ≥4 mods, and that Essence of the Abyss adds a "Mark of the Abyssal Lord" that a later desecration replaces with a higher-tier unrevealed mod — [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers).
- **Tool lead for the app team:** craft.optimalexile.com publishes a PoE2 crafting simulator, also available as a Python library (`optimalexile-crafting-sim`, Rust core). It claims to encode "the real PoE2 mod pools, weights, and orb outcomes", with an MDP solver for retry policies and a price file at /prices — [optimalexile llms.txt](https://craft.optimalexile.com/llms.txt). Not evaluated for accuracy.

### Inferences
- **Outdated-step checklist for the app** (reject or flag a recipe containing any of these):
  1. More than one Perfect/corrupted essence or Alloy mod on the final item.
  2. "Essence cycle" steps that rely on keeping multiple crafted mods.
  3. Recombinator or Omen of Recombination.
  4. +5 levels on a 1H/bow, +6/+7 levels on a 2H, or Perfect Battle above +3/+2.
  5. +2 projectile on a quiver.
  6. Homogenising omens outside Standard.
  7. Omen of Corruption.
  8. Two desecrated mods.
  9. Omen roles reversed (Sinistral/Dextral = prefix/suffix; Liege/Sovereign/Blackblooded = Amanamu/Ulaman/Kurgal).
- **Consensus across sources (high confidence, at least 4 independent sources agree):** magic %phys base → Greater Abrasion → Jawbone desecration with a side omen → (Greater) Exalt with Greater Exaltation omen. Sources: XTheFarmerX, maxroll, gamesfuze, aoeah/Fubgun, FGKorbyn21 chapters.
- **High-end routes (single creators each, medium confidence):** fracture + Chaos/Whittling + Hinekora's Lock + Omen of Light are corroborated as the high-end toolset by Spicysushi, Lolcohol, XenoARPG, Keyson and Hayura chapters. Exact orders differ per creator.

### Gaps
- None of the expensive recipes have readable odds, total costs or miss-handling detail. YouTube watch pages and transcripts were CAPTCHA-blocked, and mobalytics, mmogah and u4gm written guides returned 403 or failed DNS from this environment.
- These hosts need to be allowed for a follow-up pass: www.mmogah.com, mobalytics.gg, www.sportskeeda.com (via WebFetch), www.u4gm.com. Transcripts may be available on sozai.app for other videos, but no index was found.
