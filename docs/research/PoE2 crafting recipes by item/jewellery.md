# PoE2 Jewellery Crafting Recipes (Rings, Amulets, Belts): Live 0.5.x, researched 2026-11-30

> **Method and limits.**
> - **YouTube.** Results pages were scraped with the "this year" filter (`sp=EgIIBQ`), taking titles, channels, relative upload dates, description snippets and chapter titles. Watch pages and transcripts were **not** read: a transcript-site workaround was blocked by policy, so I did not pursue it.
>   - Where a recipe comes only from a video, its step order is **reconstructed from the creator's chapter titles**. That is marked "chapters-only" and given medium-low confidence.
>   - Upload dates are relative to 2026-11-30: "5mo ago" ≈ late June/July 2026 (0.5.0–0.5.2), "2mo ago" ≈ Sept/Oct 2026 (0.5.5).
> - **Written guides.**
>   - maxroll "How to Craft" was read in full (local copy in `../PoE2 crafting deep dive/raw/`). poe2db item and mechanic pages were curled.
>   - Three gold-seller pages were curled, all of which summarise YouTube videos: mmoexp.com, mmoso.com and u4n.com. They are useful for step order but secondary, and they garble some names (e.g. "Preservation Collar Bones" = Preserved Collarbone).
>   - **mobalytics.gg, iggm, mmopixel and mmogah were unreachable**: Cloudflare challenges, or blocked for WebFetch. Several mobalytics jewellery guides were found but **not read**; their URLs are listed in Gaps.
> - **Rules cross-check.** Recipes were checked against `currencies_verified.md` and `strategies_verified.md`:
>   - 1 crafted mod plus 1 desecrated mod per item.
>   - Desecration on a full item removes a random mod.
>   - Whittling = "next Chaos removes the lowest-*level* mod".
>   - Catalysing Exaltation consumes **all** catalyst quality.
>   - Catalysts apply to ring/amulet only.
>   - The lord omens (Sovereign = Ulaman, Liege = Amanamu, Blackblooded = Kurgal) work on weapon and jewellery desecration only.
>   - Recombinator removed. Omen of Corruption unobtainable.

---

## Q1. Core 0.5 jewellery-crafting mechanics a recipe engine must encode

### Takeaway
Nearly every 0.5 jewellery recipe uses some combination of five building blocks:
1. **Fracture** the hardest mod, with the item cut down to 4 mods (or 3 mods plus 1 desecrated mod).
2. **Chaos-spam** the second key mod.
3. **Essence of the Breach** (a crafted "+20% max quality" prefix) to reach 40% catalyst quality, then **Catalysing (+ Sinistral/Dextral) Exaltation with a Perfect Exalt**, re-applying quality between slams.
4. **Whittling** to remove the level-0 Breach quality mod or other low-level mods.
5. **Desecration** (Collarbone, with Necromancy or lord omens, Abyssal Echoes and Omen of Light) to fill or "block" the last slot.

Sovereign Alloy, Altered Collarbone (otherworldly mods) and Genesis Tree "birthing" are 0.5-specific add-ons.

### Cited Findings

**Catalysts and quality**
- There are 13 jewellery catalysts, each of which "Adds quality that enhances X modifiers on a ring or amulet / Replaces other quality types":

  | Catalyst | Enhances |
  |---|---|
  | Flesh | Life |
  | Neural | Mana |
  | Carapace | Armour/Evasion/ES |
  | Uul-Netol's | Physical |
  | Xoph's | Fire |
  | Tul's | Cold |
  | Esh's | Lightning |
  | Chayula's | Chaos |
  | Reaver | Attack |
  | Sibilant | Caster |
  | Skittering | Speed |
  | Adaptive | Attribute |
  | Necrotic | Minion |

  Catalysts do **not** list belts. — [poe2db Catalysts](https://poe2db.tw/us/Catalysts)
- 0.5.0: catalysts no longer drop from monsters and come only from the Genesis Tree. — [poe2db Version_0.5.0](https://poe2db.tw/us/Version_0.5.0) (via verified notes)
- Omen of Catalysing Exaltation: "your next Exalted Orb will consume all Catalyst Quality to increase the chance of the corresponding type of Modifier". Price snapshot: 1 div = 11.4 omens; 1 omen ≈ 9.8 Ex. — [poe2db](https://poe2db.tw/us/Omen_of_Catalysing_Exaltation)
- Quality raises the values of all matching-tag mods; an example is Flesh quality boosting "+X to maximum Life" and life leech. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- **Combining with Greater Exaltation:** "The Omen of Greater Exaltation does not work well with the Omen of Catalysing Exaltation. You still Exalt twice, but the Quality only affects the first Exalt." — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Essence of the Breach**
- Text: "Removes a random modifier and augments a Rare item with a new guaranteed modifier — Jewellery: +20% to Maximum Quality".
- On Rings and Amulets it is a **Prefix** with required level **0**.
- Price: ≈55.7 Ex, or 1 div = 3.38. — [poe2db Essence of the Breach](https://poe2db.tw/us/Essence_of_the_Breach)
- It is a corrupted/special essence, so it takes the item's single **crafted-mod** slot (inference from the 0.5 one-crafted-mod rule in the verified notes). Because its mod level is 0, **Omen of Whittling + Chaos will always target it first**. This is why creators "whittle away" the quality mod after it has done its job (inference from Whittling text "removes the lowest level modifier", [poe2db Omen_of_Whittling](https://poe2db.tw/us/Omen_of_Whittling)).
- Creators' chapter titles confirm the pattern:
  - Hax: "Speed catalyst to 40% quality … Near-disaster: forgot to re-quality before whittling". — [Hax, YouTube ~Sept/Oct 2026](https://www.youtube.com/watch?v=QrQUKDvSYUU)
  - Skadutch: "Step 3: Breachstone and Quality → Step 4: Removing the Quality Modifier". — [Skadutch Gaming, ~Oct/Nov 2026](https://www.youtube.com/watch?v=9leNhKbPQxw)
  - mmoexp summary of an attack-ring craft: "Use a breach essence with … (dextral crystallization) … Critical step: Apply attack quality first". — [mmoexp, July 8 2026](https://www.mmoexp.com/News/poe-2-ringcraft-guide-how-to-craft-attack-breach-rings-step-by-step-method.html)

**Quality breakpoint for +skill amulets**
- Guides describe "a relevant-quality breakpoint around 34% for improving a +3 Skill Level modifier to +4", using Essence of the Breach to exceed the normal 20% jewellery cap. — [u4n](https://www.u4n.com/news/poe-2-absent-amulet-crafting-guide-spirit-and-4-skills.html); [mmoso, Oct 8 2026](https://www.mmoso.com/news/poe-2-absent-amulet-high-spirit-and-skill-level-crafting)
- Both pages are secondary and say this is to be verified. Math check: 3 × 1.34 = 4.02, so 34% is consistent with a floor-rounded quality multiplier (inference).
- **Implication:** on +skill amulets, the Breach prefix has to **stay** on the item; it is not whittled away.

**Breach Ring base**
- Breach Ring (Requires Level 40) has an implicit "+20% to Maximum Quality", so its cap is 40%. It is a Genesis Tree forge recipe ("60x Breach Ring" in the Grasping Mail recipe). — [poe2db Breach_Ring](https://poe2db.tw/us/Breach_Ring)
- 0.5 added 6 Genesis-Tree-only breach ring bases: Biostatic, Vitalic, Mnemonic, Kinetic, Oneiric and Grasping. — [gamesfuze](https://gamesfuze.com/guides/poe-2-breach-guide-new-breach-ring-base-stats-and-where-to-farm-them/)
- A Turkish guide titled "%60 QUALITY BREACH RING" (Swordorin2, ~Aug 2026) shows "20% Quality Essence" then "60x Reaver Catalyst". This implies 20 (base) + 20 (Breach implicit) + 20 (Essence of the Breach) = **60% max quality** on breach rings. — [YouTube IeiZIlxTPd8](https://www.youtube.com/watch?v=IeiZIlxTPd8)
- **Conflict:** gamesfuze says breach rings have a max quality of "50%" in one place and that 40% Flesh can be applied in another; the poe2db implicit supports 40% before the essence. — [gamesfuze](https://gamesfuze.com/guides/poe-2-breach-guide-new-breach-ring-base-stats-and-where-to-farm-them/)

**Altered Collarbone**
- Text: "Desecrates a Rare Amulet, Ring or Belt with a chance for otherworldly modifiers". Pool sizes: 4 amulet, 16 ring and 16 belt otherworldly mods. — [poe2db Altered_Collarbone](https://poe2db.tw/us/Altered_Collarbone)
- **Amulet (4):**
  - Tul's (P) Gain 10–20% of Physical as Extra Cold
  - Uul-Netol's (P) Inflict Anaemia on Hit (+2–3 Corrupted Blood)
  - of Xoph (S) +4–5% Fire Spell Crit Chance
  - of Esh (S) Sealed Skills +1 max Seals
- **Ring (16):**
  - of Amplification (S) +1 max Elemental Infusions
  - Dedicated (P) Offering 23–30% buff effect
  - of Multitudes (S) Temporary Minion Skills +1 Limit
  - Scratching (P) minion armour break
  - Contaminating (P) Minion ailment magnitude 35–45%
  - of Punctuality (S) minion Command skill speed
  - of Invigoration (S) minion CDR
  - of the Cabal (S) Puppet Master
  - Storm Chaser's / Fire Breather's / Tempest Rider's (P) Gain 8–12% of Damage as Extra Lightning/Fire/Cold with Spells
  - Soul Stealer's (P) Spells gain 8–12% extra Chaos
  - **Burdensome (P) 8–12% of Damage taken from Mana before Life**
  - of Drenching (S) Exposure 25–35%
  - of Vastness (S) Invocated max Energy
  - of Lancing (S) spell Impale magnitude
- **Belt (16):**
  - of Scattering, of Expectation, Erupting/Energising/Glacial (P) 41–59% elemental damage after an Infusion
  - Unshackling (P) Archon buff effect 20–39%
  - of Reverberation, of Imbuing (S) spell elemental ailment magnitude
  - of Exertion (S) Archon duration
  - of Unending, Instructor's (P) minion damage per Command skill
  - Monstrous (P) Gigantic minions
  - Underling's (P), of Coherence (S) Minion reservation efficiency 7–10%
  - of Ravaging, of Binding (S) Minion duration
  - Belt list source: [poe2db Altered_Collarbone](https://poe2db.tw/us/Altered_Collarbone)

**Lord desecrated mods (Amanamu / Kurgal / Ulaman)**
- These mods are all level 65. Lord omens force a lord mod on jewellery: Liege = Amanamu, Sovereign = Ulaman, Blackblooded = Kurgal. — [poe2db Omen](https://poe2db.tw/us/Omen) via verified notes
- Jewellery-relevant candidates from poe2db's desecrated list (my item-class mapping is not verified):
  - Amanamu's (P) +35–50 Spirit
  - Amanamu's (P) 55–64% Spell Damage / Minion Damage
  - of Amanamu (S) +1–2 Level of all Minion Skills
  - of Amanamu (S) +1% all max Resistances
  - of Amanamu (S) Spirit Reservation Efficiency 4–12%
  - of Amanamu (S) +13–17% Fire & Chaos res
  - of Amanamu (S) 10–20% damage taken Recouped as Life
  - Kurgal's (P) 4–5% Spell Damage per 100 max Mana
  - of Kurgal (S) 8–20% of Damage taken from Mana before Life
  - of Kurgal (S) 26–36% Cast Speed while on Full Mana
  - of Kurgal (S) +13–17% Cold & Chaos res
  - Ulaman's (P) 4–5% Spell Damage per 100 max Life
  - of Ulaman (S) +13–17% Lightning & Chaos res
  - Source: [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
- Creators use desecration specifically to land:
  - "flat mana and Mana before Life" on caster rings — [MazBro](https://www.youtube.com/watch?v=o3Fh1DJmxBA)
  - a "Prefix desecrate (block)" so later whittles can't hit a prefix — [Keyson](https://www.youtube.com/watch?v=TWgmQuiLeHA)

**Sovereign Alloy**
- Text: "Removes a random modifier and augments a Rare item with a new guaranteed modifier … Jewellery or Belt: (20–30)% increased Explicit Resistance Modifier magnitudes".
- Price: 4.27 div. Runeshape combination at Lv70+.
- Source: [poe2db Sovereign_Alloy](https://poe2db.tw/us/Sovereign_Alloy)
- It occupies the single crafted slot, so it **cannot coexist with Essence of the Breach or any essence** (inference from the 0.5 crafted-mod rule).

**Omens of the Blessed and Sanctification**
- Omen of the Blessed: "your next Divine Orb will only reroll Implicit Modifiers". 1 div = 1.45 omens. Hax uses it for the final step, "Omen of the Blessed + Divine Orbs to +6", on a mana ring implicit. — [poe2db](https://poe2db.tw/us/Omen_of_the_Blessed); [Hax](https://www.youtube.com/watch?v=QrQUKDvSYUU)
- Omen of Sanctification: "Divine … used on a Rare item will Sanctify it". The exact math is unpublished (verified notes).
  - MazBro: "+4 to all Spell Skills is where most people stop. Sanctify is how you get to +5". — [MazBro, ~Aug 2026](https://www.youtube.com/watch?v=kULlZJBSec4)
  - mmoexp: non-fractured "+Level of All Spell Skills" amulets sell for 100–150 div more than fractured ones "as buyers may want to Sanctify for +4 later". — [mmoexp, July 16 2026](https://www.mmoexp.com/News/poe-2-0-5-cast-on-critical-crafting-guide-how-to-craft-and-profit-from-perfect-endgame-amulets.html)

**Genesis Tree (Breach) birthing**
- The tree has Ring, Amulet and Belt branches. Node effects include:
  - "Birthed Items always have two Caster Modifiers"
  - "always have an empty Prefix/Suffix Modifier"
  - "cannot have Life/Mana/Fire/Cold/Lightning Modifiers"
  - "% chance for Birthed Items to have a Crafted Modifier"
  - "Modifiers on Birthed Items roll their values an additional time"
  - "Increased Absent/Lament/Portent Amulet chance"
  - "Birthed Items cannot be Solar/Gold Amulets"
  - Source: [poe2db The_Genesis_Tree](https://poe2db.tw/us/The_Genesis_Tree)
- Input is a Wombgift; creators recommend item level 82 Wombgifts. — [Clickachu "+2 Minion Belt", ~July 2026](https://www.youtube.com/watch?v=C6GkrzWDI3I); [VOC "guarantee Caster modifiers on Rings using the Genesis Tree"](https://www.youtube.com/watch?v=b7YfWzQa7m0)

### Inferences
- An engine should model jewellery as having a crafted slot that is (a) Essence of the Breach (temporary or permanent), (b) a Greater, Perfect or corrupted essence, or (c) Sovereign or another alloy. These are mutually exclusive.
- Catalyst quality is a consumable resource. After every Catalysing slam it must be re-applied: 20 catalysts at 20% cap, or 40 at 40%. Creators repeatedly warn that forgetting this bricks rings.
- Whittling is predictable on jewellery because the Breach prefix (level 0) and low-level mods are always the lowest. Before each whittle, check which mod is lowest level: an Essence of the Breach prefix is guaranteed to be removed first.

### Gaps
- Exact catalyst weighting multiplier: no primary source. maxroll says only "much more likely".
- Whether Catalysing quality bias applies to the *second* mod of a Greater Exaltation: maxroll says no.
- The exact item-class mapping of lord desecrated mods (which ones roll on ring, amulet or belt) was not extracted.
- The 34% "+3→+4" breakpoint is from secondary sources only.

---

## Q2. Ring recipes (budget → mirror)

### Takeaway
The verified budget recipes are maxroll's (essence for a second resistance; Flesh catalyst + Catalysing + Sinistral for life). Mid and high-end 0.5 ring crafts all follow fracture → chaos → Breach-quality catalysing slams → whittle/desecrate. Detailed step text is available for one recipe (Keyson attack ring, via mmoexp); the rest come from chapter titles.

### Cited Findings

**R-1 Budget "second resistance" ring (VERIFIED, maxroll, 0.5.2, updated June 2026)**
- Base: any ring that rolls the target; low item level is fine.
- Steps:
  1. Transmute/Aug (Greater or Perfect variants recommended for rings) to a magic ring with one resistance.
  2. Use a Greater Essence of Insulation, Thawing, Grounding or Ruin to make it rare with a guaranteed second Fire, Cold, Lightning or Chaos res.
  3. Variant: Life + Int/res magic ring → Greater Essence of the Mind for an MoM ring.
  4. "Essence of the Body does work" on rings for life.
- On a miss: sell or reuse the magic ring.
- Stop/sell: sell as a 3-mod rare or exalt further.
- Cost: a few Ex.
- Confidence: high. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); "buying a blue ring with a resistance on it and using an Essence to guarantee a second resistance" — [maxroll Currency Guide](https://maxroll.gg/poe2/resources/currency-guide)

**R-2 Life ring via catalyst (VERIFIED mechanic, maxroll)**
- Steps:
  1. Rare ring with an open prefix.
  2. Apply 20% Flesh Catalyst quality.
  3. Activate Omen of Catalysing Exaltation + Omen of Sinistral Exaltation.
  4. Use a Greater (or Perfect) Exalted Orb.
- Why it works: "+X to Maximum Life is the only Life Prefix on Rings, making it much more likely".
- Notes: Greater Exaltation only benefits the first slam. Odds are not stated.
- Confidence: high. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**R-3 Keyson "Attack ring craft PERFECTED" (high-end attack Breach/gold ring, 0.5)**
- Sources: video ~July 2026, [YouTube TWgmQuiLeHA](https://www.youtube.com/watch?v=TWgmQuiLeHA). Chapters: Base → Chaos → Breach slams → "QUAL ATTACK!!!!!!" → "Whittle prefix to suffix" → "Prefix desecrate (block)" → "Whittle suffix" → "Light prefix" → Price check. The detailed text below is the [mmoexp summary, July 8 2026](https://www.mmoexp.com/News/poe-2-ringcraft-guide-how-to-craft-attack-breach-rings-step-by-step-method.html), which matches these chapters.
- Base: **ilvl 82 Gold Ring with a fractured T1 flat elemental damage-to-attacks prefix** (cold preferred). Trade filters: not corrupted, not sanctified, and check that "40% quality isn't making a tier 2 mod appear as tier 1".
- Steps:
  1. **Chaos spam** for a second T1 flat elemental prefix, Fire or Lightning (avoid Phys: higher weight). Odds "approximately 1 in 204". Expected 400–500 Chaos; 2,000+ is possible.
  2. Exalt with a suffix-forcing omen (Dextral Exaltation); the result doesn't matter.
  3. **Essence of the Breach + Omen of Dextral Crystallisation** replaces that suffix with the +20% max-quality mod. **Then apply attack (Reaver) quality to 40%.**
  4. **Prefix slams:** Catalysing Exaltation + Perfect Exalt, one at a time ("single slams preserve the option to hit a second tier 1 res"). Re-apply catalyst quality between slams.
  5. **Whittling phase:** about 20–26 Omens of Whittling. First, whittle until the quality mod becomes a suffix (≈50/50 per whittle).
  6. **Desecrate a prefix** with a Preserved Collarbone as a "blocker": an ilvl 75 mod such as T1 flat or T1 mana, so suffix whittles can't hit prefixes.
  7. Whittle suffixes until two T1 resistances land. Acceptable outcomes: T1 single res, T1 chaos res, rarity, all-ele res, attack mana leech. The third suffix is "≈1 in 30 per whittle".
  8. **Omen of Light + Preserved Collarbone** to finish the prefix: T1 phys, T1 fire or rarity, with rarity at about 1 in 60. "With 15–20 omens of light you should hit something acceptable."
- Settle points: T2 phys/fire, rarity, any T1 flat.
- Cost and value: "spend 600–700 divines … unluckily or get it done in 200"; finished rings sell for about 400–500 div (late league), so "a poor profit craft right now".
- Confidence: medium. Two independent signals (chapters plus summary).
- **Mechanics flag:** Essence of the Breach is a *prefix* on rings per poe2db, yet the summary says it replaces a suffix. The likely reading: whittle+chaos removes the level-0 quality prefix and the chaos re-adds a random mod, and the creator repeats until the new mod is a suffix. Treat step 3/5 wording as uncertain.

**R-4 Keyson "Early Ring Craft That Will Pay Your Bills" (budget/mid, early league)**
- Source: [YouTube EloZOBbLuKw](https://www.youtube.com/watch?v=EloZOBbLuKw), ~Aug/Sept 2026. Chapters-only.
- Steps: Base → Essence → "Cata Slam" → "Cata Slam AGAIN" → Collarbones → "MAYBE LIGHTS".
- The reconstructed pattern: magic or rare base, then an essence for a guaranteed mod, then two Catalysing Exalts (re-quality in between), then Collarbone desecration to fill, then optional Omen of Light retries.
- Confidence: low-medium (targets and costs not visible).

**R-5 MazBro "Super Easy BiS Caster Ring" (mid/high; "100 Div craft, sell for 300–800 div")**
- Source: [YouTube o3Fh1DJmxBA](https://www.youtube.com/watch?v=o3Fh1DJmxBA), ~Oct/Nov 2026 (0.5.5). Chapters-only.
- Steps:
  1. Buy ring bases with cast speed.
  2. **Annul to 4 affixes and Divine to 24% cast speed.**
  3. **Fracture cast speed** (≈25% at 4 mods).
  4. **Essence of the Breach and quality.**
  5. Craft the rings: omens, chaos, exalts.
  6. **Desecrate for flat mana and "Mana before Life".** This matches the Altered Collarbone ring prefix *Burdensome* (8–12% damage taken from mana before life) or Kurgal's suffix (8–20%).
  7. **Divine, plus the "flux trick"** (convert resistances to the needed element).
- Stop/sell: 300–800 div per ring per title. Cost about 100 div.
- Confidence: medium-low.

**R-6 Hax "Mana Stacking Ring – Full Walkthrough" (high-end, 0.5.5)**
- Source: [YouTube QrQUKDvSYUU](https://www.youtube.com/watch?v=QrQUKDvSYUU), ~Sept/Oct 2026. Chapters-only, but very detailed.
- Steps:
  1. Base hit: three prefixes, "66% odds".
  2. **"Locking prefixes: Mark of the Abyss + collarbone"**. Essence of Abyss adds Mark of the Abyssal Lord; desecrating then *replaces the Mark* with a higher-tier unrevealed desecrated mod instead of removing a random mod (poe2db). This protects the 3 prefixes.
  3. Fracture attempt #1 misses (18 div); a later fracture hits ("90 divines spent so far").
  4. Chaos-spam the suffix.
  5. Exalt in Mana Cost Efficiency.
  6. **Speed catalyst to 40% quality.**
  7. **Block the last prefix slot via desecration.**
  8. **Catalysing Exaltation → T2 cast speed.**
  9. Hunt T1 max mana: a miss lands rarity, so re-quality and retry; then a hit.
  10. "Near-disaster: forgot to re-quality before whittling". Redo the suffix for mana regen.
  11. **Omen of the Blessed + Divine Orbs to +6** (implicit reroll).
- Value: price check 185 div, against a 230-div listing.
- Confidence: medium.

**R-7 WesDesu mana stacker ring ("made me 2 mirrors in 0.5, still good in 0.5.5")**
- Source: [YouTube yHxcpQiNihg](https://www.youtube.com/watch?v=yHxcpQiNihg), ~Sept/Oct 2026. Chapters-only. A shorter version: [NONk-ePkUd8](https://www.youtube.com/watch?v=NONk-ePkUd8).
- Steps:
  1. Buy bases.
  2. Clean the bases for fracturing (annul to 4).
  3. Fracture.
  4. **Breach Essence + quality.**
  5. **Chaos spam for T1 Mana.**
  6. "Prefix slam for T1 mana since we found rarity suffix".
  7. Slam a suffix mod.
  8. "Preparing Base for Mana Essence Flip". Probably a Perfect Essence + Crystallisation omen to swap the crafted Breach mod for a mana essence mod (inference).
  9. Fix up suffixes.
  10. Divine up.
- Confidence: medium-low.

**R-8 Breach-ring attack craft at 60% quality (Swordorin2, Turkish)**
- Source: [YouTube IeiZIlxTPd8](https://www.youtube.com/watch?v=IeiZIlxTPd8), ~Aug 2026. Chapters-only.
- Steps:
  1. Buy a rare.
  2. Annul.
  3. Chaos spam for T1 flat.
  4. Divine.
  5. 2× Exalt + desecrate.
  6. Fracture.
  7. Annul, then chaos spam repeatedly for T1 flat.
  8. "20% Quality Essence" (Essence of the Breach).
  9. "120x Resist Catalyst"?
  10. Perfect Exalt.
  11. Void Flux.
  12. "60x Reaver Catalyst".
  13. Omen of Whittling spam for T1 res.
  14. Desecrate.
  15. Omen of Light spam for T1 rarity.
  16. Divine.
- Confidence: low-medium. The step order is clear but the targets are partly inferred.

**R-9 Budget/mid desecration gamble rings**
- Cleddyf: "Revealing 5 rings"; low-cost, "made me hundreds of divines". — [YouTube s78ULFfR8ow](https://www.youtube.com/watch?v=s78ULFfR8ow), ~July 2026
- TheSaneExile: "Spent 1x Exalt/ring from market, 4 Exalt/Collarbone and had a bunch of putrefaction omens". — [YouTube Ftv17im9nhc](https://www.youtube.com/watch?v=Ftv17im9nhc), ~July 2026
- Moshi: "Desecrated 100 Gold Rings" for Magic Find (rarity). — [YouTube _17ve0d52-s](https://www.youtube.com/watch?v=_17ve0d52-s)
- Pattern:
  1. Buy cheap rare rings (about 1 Ex) with 1–2 good mods.
  2. Desecrate with a Collarbone (about 4 Ex), optionally Altered or with a lord omen.
  3. Reveal and pick 1 of 3.
  4. Sell hits.
  5. Omen of Putrefaction is the all-in variant: it replaces all mods with up to 6 unrevealed desecrated mods and corrupts the item.
- Confidence: medium (chapters plus description).

**R-10 Attack ring with 4 flat damage mods (SaVeQ / Ghost Activity / DropGrifter)**
- Ghost Activity uses a Dusk Ring base. — [Ghost Activity](https://www.youtube.com/watch?v=HnOOQYt0gTQ)
- DropGrifter, 0.5.3: "the first thing … we are going to need is a fractured tier one damage" base. — [DropGrifter](https://www.youtube.com/watch?v=KJj8Y2IZFDo)
- SaVeQ also covered it for 0.5 and 0.5.5. — [SaVeQ](https://www.youtube.com/watch?v=m_n2htaTr98); [SaVeQ 0.5.5](https://www.youtube.com/watch?v=CZepweLtKwA)
- No step text was retrieved.
- Confidence: low.

**R-11 Mirror-tier rings**
- Belton: "ONE [MIRROR] RING TO RULE THEM ALL". — [x_Wt8jOXVtY](https://www.youtube.com/watch?v=x_Wt8jOXVtY)
- Luqas "Moorhuhn": "Mirror Tier Cast Ring". — [as055iF01Mw](https://www.youtube.com/watch?v=as055iF01Mw)
- EmergencyHotfix: "Full Unedited" mirror ring, ~Oct 2026. — [dpcfKbeOe1I](https://www.youtube.com/watch?v=dpcfKbeOe1I)
- Fubgun: "#1 Mana Ring". — [jnSvk7tOiGQ](https://www.youtube.com/watch?v=jnSvk7tOiGQ)
  - mmoexp's June 26 2026 summary of a "best mana ring" craft says it starts from a very rare base carrying "+1 to Level of All Spell Skills" and "Mana Cost Efficiency" (breach-exclusive). The plan was to reach 50% quality, secure a fracture, chase T1 Maximum Mana and % mana prefixes, then suffixes (cast speed, mana regen, mana leech), and Divine everything. No exact currencies are given. — [mmoexp](https://www.mmoexp.com/News/how-to-craft-the-best-mana-ring-in-path-of-exile-2-step-by-step-mirror-tier-crafting-guide.html)
- Confidence: low for exact steps.

### Inferences
- **Generic high-end ring template for the engine:**
  1. Buy a base with the key mod, annul to 4 mods, Divine.
  2. Fracture (1/4).
  3. Chaos-spam the second key mod (expect hundreds of chaos).
  4. Essence of the Breach, then 40% catalyst.
  5. Catalysing + Sinistral/Dextral + Perfect Exalt, re-qualifying each time.
  6. Desecrate a "blocker" or a target mod (Necromancy omen for side).
  7. Whittle / Omen of Light loops to fix the remaining slots.
  8. Divine, Flux for res element, Omen of the Blessed for the implicit.
- Budget ring crafting in 0.5 is essentially R-1/R-2 plus cheap desecration gambles (R-9).

### Gaps
- No odds or costs for the R-4/R-5/R-7 steps; chapter titles only.
- The ezg.com 0.5 attack-ring guide and the mobalytics ring guides (attack-breach-ring-craft, blood-mage-cast-speed-ring-craft, crafting-guide-55-68-chaos-resistance-ring) were blocked.
- Life/ES/res defensive ring recipes beyond maxroll's examples were not found as dedicated 0.5 guides. Hexxat's "T1 Spell Damage & 200 Total Resistances" ring ([_jl-gTz75xQ](https://www.youtube.com/watch?v=_jl-gTz75xQ)) was found but not detailed.

---

## Q3. Amulet recipes (+skill levels, Spirit, Absent amulets)

### Takeaway
The dominant 0.5/0.5.5 high-end amulet craft is an ilvl 75+ amulet, usually an **Absent Amulet**, which grants a free Persistent Buff skill and has one fewer prefix and one fewer suffix:
1. Fracture T1 Spirit (or the +3 skill mod).
2. Chaos-spam the other.
3. Use Essence of the Breach + Sibilant/Skittering catalysts at 40% for Catalysing slams (Cast Speed) or to push +3 to +4.
4. Fill the remaining slots with desecration and echoes loops.
5. Perfect Flux the granted skill to level 20; Sanctify optionally.

Reported value: 850–1,200 div for top Cast-on-Crit amulets, at a cost of 350–600 div.

### Cited Findings

**A-1 Spirit-fractured Absent "Cast on Critical" amulet (mmoexp, July 16 2026, 0.5; summary of a creator video)**
- Base: an Absent Amulet with a Cast-on-Crit-type implicit. The page garbles it as "Kazon Critical"; I could not verify the name.
- Starting fracture choices: 50% Spirit, 28% Cast Speed, or % max mana.
- Steps:
  1. **Divine the key mod to max before fracturing.** "Use Preservation Collar Bones to add three modifiers, then apply Desecration" to reach a 4-mod item: "approximately a 33% chance of hitting the desired fracture".
  2. Reduce to the fractured mod, then **chaos spam for T1 +Level of All Spell Skills**: "once every 1,700 to 1,800 chaos orbs … roughly 210–220 divines".
  3. **Force Cast Speed.**
     - Exalt one random prefix with Sinistral Exaltation (to be removed later).
     - Quality to 40% with Skittering catalysts ("typically more cost-effective").
     - Catalysing Exaltation + Perfect Exalt.
     - On a miss, cycle suffixes with "Omens of Dexter Eraser" (= Omen of Dextral Erasure + Annul).
     - Stop/sell: even without cast speed, a T2 % mana amulet "can still sell for 500 to 600 divines".
  4. **Reveal T1 increased Maximum Mana without Omen of Light.**
     - Activate Omen of Sinistral Necromancy (prefix-only desecration).
     - Use Omen of Abyssal Echoes for rerolls.
     - "Override undesirable prefixes with Perfect Essence of Enhancement [sic], then use Preserved Collarbones and continue cycling".
     - Warning: never take the %global defences mod (it blocks that essence).
  5. Perfect Flux the granted skill to level 20.
- Value: 850–1,000 div.
- Method 2 (fracture Cast Speed, chaos for T1 Spirit at about 1/400, then cycle for +spell levels at about 1/500 desecrations) is "less recommended".
- Source: [mmoexp](https://www.mmoexp.com/News/poe-2-0-5-cast-on-critical-crafting-guide-how-to-craft-and-profit-from-perfect-endgame-amulets.html)
- Confidence: medium. The odds are the creator's estimates, and some names are garbled. Under 0.5 rules a Perfect Essence would occupy the crafted slot, so it cannot coexist with Essence of the Breach. **Flag that conflict.**
- A related video is SaVeQ, "How to Spam Desecrations Without Omens of light on Amulets/Rings" (0.5.5). — [4hte2QTnbBI](https://www.youtube.com/watch?v=4hte2QTnbBI)

**A-2 MazBro "Best-in-Slot Caster Amulet (one sold for 3000 div)"**
- Source: [YouTube 4PazhuHwdL8](https://www.youtube.com/watch?v=4PazhuHwdL8), ~Oct/Nov 2026. Chapters-only. The step order matches A-1.
- Steps:
  1. Fracture T1 Spirit.
  2. **Chaos spam for +3 all spell skills.**
  3. **Prefix slam and Essence of the Breach.**
  4. **Desecrate, block bad mods and catalyst slam.**
  5. Prefixes, item levels and whittling.
  6. Final desecration and divining.
- Confidence: medium.

**A-3 Absent Amulet: T1 Spirit + +4 skills (mmoso Oct 8 2026; u4n; 0.5.5)**
- Base: ilvl 75+ Absent Amulet (base drops from ilvl 50).
- **Route Spirit-first:**
  1. Roll to T1 Spirit and Divine it first ("fractured Spirit cannot normally be Divined afterward").
  2. Add mods, then a **Preserved Collarbone** desecrated mod.
  3. **Fracturing Orb** (about 1/3).
  4. Annul away unwanted mods.
  5. **Chaos** for +3 skill.
  6. Sinistral Exaltation → Sinistral Crystallisation + Essence of the Breach (a "disposable prefix" sequence).
  7. Add catalyst quality to about 34%+ for +3 → +4.
  8. Desecration / Well of Souls to finish.
- **Route skill-first:** fracture +3 skill, then chaos for T1 Spirit, then the same finish.
- Stop/sell: "Once both Spirit and Skill Level are secured, the item already has its main value."
- Sources: [mmoso](https://www.mmoso.com/news/poe-2-absent-amulet-high-spirit-and-skill-level-crafting); [u4n](https://www.u4n.com/news/poe-2-absent-amulet-crafting-guide-spirit-and-4-skills.html)
- Matching videos:
  - Zen_M: "Why Absent → Getting Base → Spirit → +3 to All Spells → Cast Speed → Last Prefix". — [Hpnt2whYn9I](https://www.youtube.com/watch?v=Hpnt2whYn9I)
  - Diztoh: "+4 All Spell Skills & Spirit Absent Amulet", ~Oct/Nov 2026. — [TgoSLwB2wgw](https://www.youtube.com/watch?v=TgoSLwB2wgw)
- Confidence: medium.

**A-4 LilBotQ "Stop Buying Amulets! Craft BIS Amulets Yourself"**
- Source: [YouTube 8Brn0LtOZZo](https://www.youtube.com/watch?v=8Brn0LtOZZo), ~Sept/Oct 2026. Chapters-only.
- Chapters: 9 steps, then "Things People Forget", "Spirit Fracture Completion", "Bonus (save currency)". It is a spirit-fracture route; individual step names are not titled.
- Confidence: low (order only).

**A-5 XTheFarmerX tiered amulet guides**
- "Beginner, Intermediate, and Expert Level Amulet Craft Guide", ~July 2026: Budget Craft (1:30–4:07), Mid Tier (4:07–9:20), High Budget (9:20–15:29). — [J7PxG6k6gts](https://www.youtube.com/watch?v=J7PxG6k6gts)
- "NEW +4 AMULET TECH": Getting Fractures → +4 Melee Amulet → +4 Spell Amulet → Budget Craft. — [shM1gUJ8y2U](https://www.youtube.com/watch?v=shM1gUJ8y2U)
- "We made 400D crafting amulets", ~Sept/Oct 2026: Trying To Get The Fracture → +4 Amulet Craft. — [aD0AzY_xlqo](https://www.youtube.com/watch?v=aD0AzY_xlqo)
- The "+4 tech" is consistent with Essence of the Breach + 40% catalyst on a fractured +3 (inference).
- Confidence: low-medium.

**A-6 +4 Minion amulet (Skadutch Gaming, ~Oct/Nov 2026)**
- Source: [YouTube 9leNhKbPQxw](https://www.youtube.com/watch?v=9leNhKbPQxw). Chapters-only.
- Steps:
  1. Chaos spam and fracturing.
  2. Chaos spam for +3 Minion Skills.
  3. **"Breachstone and Quality"** (Essence of the Breach + Necrotic catalyst).
  4. **"Removing the Quality Modifier"**.
  5. Global Defences.
  6. Final Abyssal (desecration) craft.
- **Conflict with A-3:** this route removes the Breach quality mod. It is likely used for a catalysing slam rather than the +4 quality breakpoint, or quality may persist up to the normal cap. Unverified.
- Confidence: medium-low.

**A-7 +5 via Sanctify (MazBro "+5 Skill Amulet Craft Guide that PAYS FOR ITSELF", ~Aug/Sept 2026)**
- Chapters: Intro & poeindex.com → Method 1 → Method 2 → **Pre-Sanctify Checklist**.
- Concept: take a finished +4 amulet and use Omen of Sanctification + Divine to multiply mod values. The +5 is a gamble, so "do the math first".
- Source: [YouTube kULlZJBSec4](https://www.youtube.com/watch?v=kULlZJBSec4)
- Confidence: low (Sanctify math unpublished).

**A-8 Budget +3 projectile amulets and other references**
- SaVeQ, ~July 2026, with a trade filter for bases. — [JUZwJ4pOrQE](https://www.youtube.com/watch?v=JUZwJ4pOrQE)
- Fubgun, Gemling amulet (0.5.5): "Step by Step Guide → Crafting Begins". — [bz5DJ0csq58](https://www.youtube.com/watch?v=bz5DJ0csq58)
- Belton: "50 Quality +6 Absent Amulet From Scratch", using an Archmage implicit. — [SHm3jvYPjco](https://www.youtube.com/watch?v=SHm3jvYPjco)
- **Spirit desecrated prefix:** "Amanamu's +(35–50) to Spirit" is a lord mod. Omen of the Liege forces an Amanamu mod on jewellery desecration, which gives a Spirit lottery on amulets. — [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)

### Inferences
- **Engine amulet template:**
  1. ilvl 75+ base (Absent for premium).
  2. Divine key mod, then a 4-mod setup (Collarbone counts as the 4th), then Fracture.
  3. Chaos for the second key mod: T1 +3 spell about 1/1,700 chaos; T1 Spirit about 1/400 chaos with 40% caster quality, per the A-1 claim.
  4. Breach Essence + catalyst + Catalysing / Sinistral / Dextral + Perfect Exalt.
  5. Prefix-only desecration loops (Sinistral Necromancy + Echoes) instead of Omen of Light.
  6. Perfect Flux the skill to 20; Divine; optional Sanctify.
- Sell points: a fractured T1 Spirit base; Spirit + +3 (sell before quality); +4 Spirit without cast speed (500–600 div per A-1).

### Gaps
- Exact odds for T1 +3 skills and Spirit with or without quality come only from the A-1 summary.
- Whether the +4 tech keeps the Breach essence on the item conflicts between A-3 and A-6.
- mobalytics "blood-mage-amulet-craft" and the mmopixel 0.5.5 early-league amulet guide (budget +3 week 1 / +4 week 2) were unreadable.

---

## Q4. Belt recipes

### Takeaway
No detailed 0.5 belt recipe was retrieved. Belts can't take catalysts, so belt crafting relies on essences (Greater Essence for life/res), desecration with Altered Collarbone (16 otherworldly belt mods, minion/Archon/Infusion-heavy), Sovereign Alloy (+20–30% explicit resistance magnitudes, which uses the crafted slot), and Genesis Tree belt birthing (e.g. +2 minion skill belts from ilvl 82 Wombgifts).

### Cited Findings
- **Belt essences:**
  - Normal Essence of the Body: Belt +85–99 life; Greater: +100–119. Lesser gives Belt +30–39.
  - Fire/Cold/Lightning res essences: Greater +31–35.
  - Chaos res essences: Greater +16–19.
  - Perfect Insulation: Belt "26–30% of Fire Damage taken Recouped as Life".
  - Essence of Horror: Belt +254–304 Stun Threshold. Insanity: Belt "On Corruption, Item gains two Enchantments".
  - Source: [poe2db Essence](https://poe2db.tw/us/Essence) (verified notes)
- **Belt alloys:**
  - Swift Alloy: "Flasks gain 0.75–1 charges/s".
  - Runic Alloy: 15–20% Runic Ward regeneration.
  - Protective Alloy: Recover 32–45 Runic Ward on Charm use.
  - Sovereign Alloy: Jewellery/Belt 20–30% increased Explicit Resistance magnitudes.
  - Source: [poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency); [poe2db Sovereign_Alloy](https://poe2db.tw/us/Sovereign_Alloy)
- **Creator videos (no step text retrieved):**
  - TheSaneExile: "Craft your resistance Belt/Rings for half price on leaguestart" (0.5.5, ~Sept/Oct 2026). — [Zop328DR50Q](https://www.youtube.com/watch?v=Zop328DR50Q)
  - タカピィTKAP: "How to Make a 4-Resistance Belt – Low Budget, Good for Profit". — [WmDuwme8Eo4](https://www.youtube.com/watch?v=WmDuwme8Eo4)
  - はう: "Easy Crafting Guide for Weapons, Rings, and Belts" (0.5). — [T0dhaJZpXsc](https://www.youtube.com/watch?v=T0dhaJZpXsc)
- **Genesis Tree belts:** Clickachu's "200 Divine Belt: Best Breach Genesis Tree Setup for +2 Minion Belt" covers ilvl 82 Wombgifts, how rare +2 Minion Skills is, which nodes to pick, and a loot-filter warning. — [C6GkrzWDI3I](https://www.youtube.com/watch?v=C6GkrzWDI3I). Spud the King also covers "Genesis Tree Belt Crafting". — [km8QYGliUQA](https://www.youtube.com/watch?v=km8QYGliUQA)
- **Corrupting a unique belt:** Asterix, "This Belt Literally PRINTS Divines": corrupt Coward's Legacy using the "Cultivation Orb Tech" (Vaal Cultivation Orb). — [VyREVHVzcvg](https://www.youtube.com/watch?v=VyREVHVzcvg), ~July 2026

### Inferences
- **Budget res/life belt (engine, inferred from verified mechanics):**
  1. Transmute/Aug a high-ilvl belt to life + res.
  2. Greater Essence (res, or Body for life) to make it rare.
  3. Exalt.
  4. Optionally desecrate the last slot. Lord resist hybrids (e.g. of Amanamu +13–17% Fire & Chaos) are candidates if they roll on belts (unverified).
  5. Sovereign Alloy as the finisher *only if* no essence mod is present: it removes a random mod, so use it on a 5-mod belt or accept the risk.
  - Confidence: low (my synthesis; no creator source read).

### Gaps
- No creator step list for belts was retrieved. The TheSaneExile and TKAP videos need transcripts.
- Whether the Crystallisation omens steer the removal done by Sovereign Alloy is unknown (verified notes say the omen text names only Perfect/Corrupted Essence).

---

## Q5. Outdated or unsafe steps to flag

### Takeaway
Several popular jewellery videos predate 0.5 or rely on removed mechanics. The engine should reject:
- recipes that stack two essence or crafted mods;
- recipes that use Omen of Corruption or the Recombinator;
- recipes that assume catalysts drop from monsters.

### Cited Findings
- The 0.5.0 rules:
  - "All crafted modifiers are now guaranteed, but items can only have 1 crafted modifier"
  - "Desecrated modifiers no longer count as crafted … limited to 1 Desecrated modifier"
  - Recombinator disabled
  - Omen of Corruption unobtainable
  - Source: [maxroll 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients)
- **Pre-0.5 videos** (11mo / 8mo ago) that must not be encoded without re-validation:
  - ElektroPOE "PROFIT CRAFT attack rings in POE2 0.4": rarity essence → prefix unveil → … — [rmGMr1JAUNI](https://www.youtube.com/watch?v=rmGMr1JAUNI)
  - 1HundredGrade "[0.4] mana ring for Lich": Chaos spam → Mana % prefix → Prefix Desecration → Catalysing exaltation for suffix. — [ldgB3XUPK5w](https://www.youtube.com/watch?v=ldgB3XUPK5w). The structure is still valid in 0.5.
  - XTheFarmerX "GOD-TIER Flat Attack Rarity Rings": Opulence slam → Last suffix → Flat phys → Salvage misses → Desecration. — [kE8Tn32yNp0](https://www.youtube.com/watch?v=kE8Tn32yNp0). "Salvage misses" is now catalyst salvage per 0.5.
  - Diztoh "+3 Melee Amulet". — [7uPg-RHLulI](https://www.youtube.com/watch?v=7uPg-RHLulI)
  - anime princess "+3 Spell + Spirit Amulet". — [WdXKMN63J4w](https://www.youtube.com/watch?v=WdXKMN63J4w)
- The mmoexp mana-ring summary mentions "avoiding corruption outcomes" and "Null effects", which is vague. — [mmoexp](https://www.mmoexp.com/News/how-to-craft-the-best-mana-ring-in-path-of-exile-2-step-by-step-mirror-tier-crafting-guide.html)
- **Price snapshots** (poe2db, late Nov 2026):

  | Item | Price |
  |---|---|
  | Essence of the Breach | ≈55.7 Ex |
  | Catalysing Exaltation | ≈9.8 Ex |
  | Omen of the Blessed | ≈0.69 div |
  | Sovereign Alloy | 4.27 div |
  | Fracturing Orb | ≈6.2 div |
  | Omen of Whittling | ≈12.5 div |
  | Omen of Light | ≈8 div |
  | Abyssal Echoes | ≈37 Ex |
  | Ancient Collarbone | 2.77 div |

  Sources: [poe2db Essence_of_the_Breach](https://poe2db.tw/us/Essence_of_the_Breach); [Omen_of_Catalysing_Exaltation](https://poe2db.tw/us/Omen_of_Catalysing_Exaltation); [Omen_of_the_Blessed](https://poe2db.tw/us/Omen_of_the_Blessed); [Sovereign_Alloy](https://poe2db.tw/us/Sovereign_Alloy); the others via strategies_verified.md

### Inferences
- With Whittling at about 12.5 div and 20–26 whittles per attack ring, the whittle phase alone costs about 250–325 div. That is consistent with Keyson's "600–700 div unlucky" figure.
- Whittle-heavy routes are therefore high-end only. Budget and mid crafters should use desecration blocking with Necromancy omens and Echoes instead.

### Gaps
- Mobalytics, mmopixel, iggm and mmogah need network allow-listing to verify the guides above.
- YouTube transcripts were not accessible, so most recipes here are chapter-level reconstructions.
