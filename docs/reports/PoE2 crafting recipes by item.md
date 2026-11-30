# Fracture, Block, Desecrate: PoE2's 0.5 Recipe Library

Every credible crafting recipe on live patch 0.5.x follows one skeleton, whatever the item class. **First, get the hardest mod**, either by buying a magic base that already has it or by fracturing it. **Then spend the one crafted slot on a guaranteed mod** (Greater Essence, Alloy or Liquid Emotion). **Fill the open side with omen-steered Exalts. Put the one desecrated mod last.** Fractures, blockers and Omen of Light or Whittling loops appear only at the high end. Budget routes cost a few Exalted Orbs to about 6 divines and are close to deterministic. Examples are XTheFarmerX's Abrasion-plus-Liege bow, 電気丸's Astrid's-plus-Transcendent wand, and maxroll's boots and rings ([note.com](https://note.com/poe2_sat/n/n72ba913bbcad); [sozai transcript](https://sozai.app/transcript/craft-league-starter-weapon-poe2/); [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)). High-end routes cost 100–700+ div because every Whittle costs about 12.5 div and every Omen of Light about 8 div. That is why Keyson calls his perfect attack ring "a poor profit craft" at a 400–500 div sale price ([mmoexp summary of Keyson](https://www.mmoexp.com/News/poe-2-ringcraft-guide-how-to-craft-attack-breach-rings-step-by-step-method.html)). The documented loops with the best risk-adjusted return are four:
- **Omen of Putrefaction bulk armour**, about 3 div profit per helmet across 72 helmets, with high variance ([XTheFarmerX](https://www.youtube.com/watch?v=mgylemFtDzM)).
- **5-mod jewels**, about 150 div per craft ([mmoexp](https://www.mmoexp.com/News/poe-2-0-5-jewel-crafting-guide-how-to-craft-insane-5-mod-endgame-jewels-for-any-build.html)).
- **Tablet and waystone bulk loops**, low capital, with one reported waystone batch at about 17% ROI ([dstouria/U4GM](https://dstouria.com/blogs/21264/Turn-50-Waystones-into-Profit-U4GM-s-POE2-Crafting-Guide)).
- **Caster-ring and Absent-amulet fracture crafts**, which turn about 100–600 div into 300–1,200 div sales.

Two cautions apply to the whole library. First, **only a handful of the roughly 90 recipes below have full written or transcribed step text**. Most step orders are rebuilt from YouTube chapter titles and are labelled as such. Second, **1.0 launches on December 11, 2026** and may invalidate any of this. Background mechanics (orb floors, omen table, bones, corruption) are in the companion report *PoE2 crafting deep dive* and are not repeated here.

## Each card uses one schema, an evidence code and a confidence grade

Each recipe below is a card with the same fields:
- **Base** (item class, base type, minimum item level, rarity bought)
- **Targets** (P = prefix, S = suffix; the crafted mod is marked ⓒ and the desecrated mod ⓓ)
- **Steps** (ordered; omens are written in square brackets before the currency they arm, e.g. `[Greater Exaltation + Sinistral Exaltation] Greater Exalt`)
- **On miss** (what to do when the step fails)
- **Stop/sell** (the explicit sell point)
- **Cost/return**
- **Source**
- **Basis/Confidence**

The **basis code** says where the step order came from:

| Code | Basis |
|---|---|
| **W** | Full written guide |
| **T** | Transcript |
| **S** | Secondary paraphrase (mostly RMT-seller sites summarising a video) |
| **C** | YouTube chapter titles only |
| **I** | Inferred from verified game rules, with no creator source |

Confidence is HIGH, MED or LOW. Read a "C" card as "this creator did these things in this order". The currency inside each chapter step is an inference, and the card says so. Several sources were blocked during collection: YouTube watch pages and transcripts (CAPTCHA), mobalytics.gg, the pathofexile.com forum, imgur and Reddit. Belton's cheat sheets and Bigdaddy's written +7 wand guide are therefore summarised second-hand or not at all. Dates are converted from "N months ago" against 2026-11-30:
- about 5 months ≈ 0.5.0–0.5.2 (June–July 2026)
- 1–3 months ≈ 0.5.5 "Forbidden Rites" (Sept–Oct 2026)
- 10+ months ≈ pre-0.5

Prices are poe2db 24-hour snapshots from 2026-11-30, at about 522 Ex per div. The deep-dive report shows this panel disagrees with poe.ninja (about 402 Ex per div), so **treat prices as relative magnitudes and re-price live**.

Every card assumes the 0.5 rule baseline:

| ID | Rule |
|---|---|
| R1 | One crafted mod per item; Astrid's Creativity raises this to two |
| R2 | One desecrated mod per item; Omen of Putrefaction is the exception |
| R3 | No Recombinator |
| R4 | Homogenising omens are Standard-only |
| R5 | Fracturing needs a rare with 4+ mods, and the orb needs Atlas specialisation |
| R6 | Body armour, helmets, gloves and boots have no Abyss-exclusive desecrated prefixes |
| R7 | Omen of Corruption is unobtainable |

These come from [maxroll's 0.5.0 notes](https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients) and [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0).

## Caster weapons run on a level mod, a mana blocker and a second crafted slot

Three verified data facts drive every caster recipe.

First, every "+N to Level of Spell Skills" source shares one mod family, `IncreaseSocketedGemLevel`: natural +all, natural +element, and Perfect Essence of Sorcery. **They never stack.**

Second, **Celestial Alloy** (+142–188 mana and +1 to all Spell Skills, prefix, about 9.9 div) sits in the flat-mana family `IncreasedMana`. That gives it two jobs:
- It cannot coexist with a natural flat-mana prefix.
- Once present, it removes flat mana from the Exalt pool. Flat mana has weight 1,000 per tier, against weight 50 for T1 spell damage, so this matters.

Third, **Transcendent Alloy** (cast speed plus extra cold, suffix, about 0.8 div) shares the `IncreasedCastSpeed` family with natural cast speed. Its patch history is uncertain: Bigdaddy's guide reportedly says it could not be applied to wands and foci between 0.5.0 and 0.5.3.

Sources: [poe2db Wands](https://poe2db.tw/us/Wands), [poe2db Celestial Alloy](https://poe2db.tw/us/Celestial_Alloy), [poe2db Transcendent Alloy](https://poe2db.tw/us/Transcendent_Alloy), and the [search summary of Bigdaddy's mobalytics guide](https://mobalytics.gg/poe-2/profile/bigdaddygaming/guides/0-5-7-wand-crafting-guide).

The level ceilings follow from this.

| Item | Natural T1 level mod | Level stack | Total |
|---|---|---|---|
| Wand | +5 element (needs ilvl 81) | + Celestial +1 + Hedgewitch Assandra's Rune of Wisdom +1 | **+7 to that element**, +2 to other spells |
| Staff | +7 element (L81) | + Celestial +1 + Rune of Wisdom +1 | +9, and +10/+11 only with a corruption enchant |

A literal "+7 all spells" wand cannot be built from these parts; it would need Legacy of Lifesprig (+2, wand only) or an enchant. **The app should compute levels per family, not trust video titles** ([poe2db Staves](https://poe2db.tw/us/Staves); [poe2db Rune of Wisdom](https://poe2db.tw/us/Hedgewitch_Assandras_Rune_of_Wisdom); [poe2db Legacy of Lifesprig](https://poe2db.tw/us/Legacy_of_Lifesprig)).

### Wands

**CW-1 · Budget +5 element wand** (tier: budget)

| Field | Value |
|---|---|
| Base | Magic wand with T1 "+5 to Level of all [Element] Spell Skills" (S), ilvl ≥ 81 |
| Targets | S: +5 element, spell crit or cast speed ⓒ · P: 2 Exalt prefixes + ⓓ prefix |
| Steps | 1) Greater Essence of Seeking (crit 47–53%) or Alacrity (cast speed 25–28%): Magic→Rare, uses the crafted slot · 2) `[Greater Exaltation + Sinistral Exaltation]` Greater Exalt → 2 prefixes · 3) Exalt or `[Dextral Exaltation]` Exalt for the 3rd suffix if open · 4) Preserved Jawbone (with `[Sovereign]` if an Ulaman Elemental Damage prefix is wanted) → reveal |
| On miss | Bad prefixes at step 2 → price-check and sell; do not chase |
| Stop/sell | After step 2 |
| Cost/return | Base + ~1–3 div |
| Source | Steps 1–3 of CW-2 without Astrid's Creativity |
| Basis/Conf. | I + W · MED |

**CW-2 · Mid wand: +5 element, cast speed, spell crit** (電気丸, 2026-07-04, 0.5)

| Field | Value |
|---|---|
| Base | Magic wand with +5 [Element] (ilvl ≥ 81 implied), ideally with a strong prefix already |
| Targets | S: +5 element (natural), spell crit 47–53% ⓒ #1, cast speed 26–31% + extra cold ⓒ #2 · P: 2 random Exalt prefixes + ⓓ Elemental Damage 74–89% |
| Steps | 1) If the base has only the +5, add a prefix with a Perfect Orb of Augmentation · 2) Greater Essence of Seeking (crafted #1) · 3) `[Greater Exaltation + Sinistral Exaltation]` Greater Exalt → 3/3 prefixes ("the biggest luck element") · 4) Socket Astrid's Creativity, then `[Sinistral Crystallisation]` Transcendent Alloy. This removes a random prefix (the hope is flat mana) and adds the cast-speed suffix · 5) `[Omen of the Sovereign]` Preserved Jawbone → the desecration fills the now-empty prefix slot → reveal. Elemental Damage appears "almost 100%" unless the wand already has Lightning/Cold %; otherwise use Echoes or an Ancient Jawbone |
| On miss | If the alloy deletes a good prefix, the author continued anyway |
| Stop/sell | Price-check after step 3; the author gives a trade-weighting method |
| Cost/return | Base + ~5 div; "under 6 div of materials, most cost is the magic base"; "on average it usually exceeds cost" |
| Source | [note.com (電気丸)](https://note.com/poe2_sat/n/n72ba913bbcad) |
| Basis/Conf. | W · HIGH for steps, MED for economics |

**CW-3 · "+7" element wand: Celestial + Rune of Wisdom** (Diztoh, DivLite "0.5.2 new tech", Icesly 0.5.5 budget, ChibaTTV, Warlug, POE SLAVE)

| Field | Value |
|---|---|
| Base | ilvl 81 Dueling Wand with fractured or natural +5 element |
| Targets | S: +5 element, crit / cast speed · P: Celestial ⓒ (+1 all spells, mana), spell damage / extra damage · Augment socket: Rune of Wisdom (+1) |
| Steps | 1) Finish suffixes (Greater Seeking/Alacrity or Transcendent) · 2) `[Greater + Sinistral Exaltation]` Greater/Perfect Exalt prefixes · 3) Astrid's Creativity if a crafted mod already exists → `[Sinistral Crystallisation]` Celestial Alloy (hope it removes flat mana) · 4) Desecrate the last slot · 5) Socket Rune of Wisdom |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | Adds Celestial ~9.9 div + Wisdom ~12.6 Ex + Astrid's ~2.7 div |
| Source | [Diztoh](https://www.youtube.com/watch?v=QG5r7zWEEKU); [Diztoh TikTok summary](https://www.tiktok.com/@diztoh/video/7652389308975877407); [DivLite](https://www.youtube.com/watch?v=XZyrv7q9d80); [Icesly](https://www.youtube.com/watch?v=gtxAqZfCxxI) |
| Basis/Conf. | C + verified item text · HIGH that Celestial + Wisdom is the +7 mechanism; MED for order |
| Open issue | Astrid's and Wisdom both need an augment socket. Max wand socket count is unverified (see M-4) |

**CW-4 · +7 wand via desecrate-to-fracture** (Bigdaddy, 0.5.0–0.5.2)

| Field | Value |
|---|---|
| Base | ilvl 81 Dueling Wand |
| Targets | Fractured +5 Lightning; Transcendent; Jawbone prefix (+6 route) or Celestial + Wisdom (+7 route) |
| Steps | 1) Get +5 Lightning plus 2 other mods · 2) Jawbone desecrate to reach 4 mods → Fracturing Orb ("1 in 3", implying the unrevealed mod cannot be fractured) · 3) Suffixes via omens + Transcendent · 4) Prefixes via Preserved Jawbone + Abyssal Echoes (cheaper +6), or Celestial + Wisdom (+7) |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | Not stated |
| Source | [YouTube 3Ux1lq8OaFk](https://www.youtube.com/watch?v=3Ux1lq8OaFk); [mobalytics summary](https://mobalytics.gg/poe-2/profile/bigdaddygaming/guides/0-5-7-wand-crafting-guide) |
| Basis/Conf. | S · MED |
| Open issue | The step-2 desecration has to be revealed as a final mod, or removed with Omen of Light before a second Jawbone (R2) |

**CW-5 · Desecrated mana-blocker wand/staff** (Ame_on, "FIXED", 0.5)

| Field | Value |
|---|---|
| Base | Wand or staff with the level mod |
| Targets | Full prefixes without flat mana; Celestial last |
| Steps (chapter order) | 1) Fracture + Chaos · 2) ×2 prefix slam (`[Greater + Sinistral Exaltation]` inferred) · 3) Transcendent ("1/3" risk of hitting the wanted mod) · 4) Astrid's Creativity · 5) Remove a prefix · 6) **Desecrate a mana-family mod as a blocker** · 7) ×2 Perfect Exalt · 8) Remove the desecration (`[Light]` Annul) · 9) Desecrate again · 10) Celestial Alloy ("slam mana +1") · 11) Finish |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | Not stated |
| Source | [YouTube 54w0Mnrg4ok](https://www.youtube.com/watch?v=54w0Mnrg4ok) |
| Basis/Conf. | C · LOW–MED |
| Note | The step order is consistent with R1/R2 at every step |

High-end wands stack augment-socket effects. Four cards sit at this tier:
- **Yuzo TV "+8 Dueling Wand" (C, 0.5.5).** Chapter order: Perfect Regal → Desecration → 2× Greater Exalt → Runebinder's Alloy → Astrid's Creativity → Celestial → reveal → **Rune of Wisdom** → reveal 2nd desecration → Omen of Whittling → Soul Core of Malediction → 2× Sanctify ([YouTube Du2yFPlgX7M](https://www.youtube.com/watch?v=Du2yFPlgX7M)). The order implies Astrid's Creativity is **replaced** by the Rune of Wisdom after the second crafted mod lands. Astrid's text allows replacement ("cannot be retrieved but can be replaced by other Augment items", [poe2db](https://poe2db.tw/us/Astrids_Creativity)). **Whether the extra crafted mod survives that swap is unverified** and is the single most important open question for caster recipes.
- **Belton "+8 under 100 div" (0.5.5)** ([j0FeuX0NZQI](https://www.youtube.com/watch?v=j0FeuX0NZQI)) and **Belton "+12 Secret Craft"** ([C1CBFLFr7I4](https://www.youtube.com/watch?v=C1CBFLFr7I4)). Both have written steps on imgur, which could not be fetched. LOW.
- **Mirror-tier "+11" socket-effect wand** (unnamed creator via [mmoexp](https://www.mmoexp.com/News/poe-2-0-5-wand-crafting-guide-secret-tech-for-the-best-meta-build-weapon.html)). It uses an Aldur's Legacy rune (up to 75% socketed-rune effect) plus Sovereign Alloy (20–30%) to push Serle's Triumph from +1 to "+2 suffixes", then double-corrupts and uses Orb of Sacrifice. The ">100% doubles the effect" interaction is unverified, and the Architect's Orb destroys 50% of items. LOW.
- **Keyson "made 1,000 div"** wand ([GIC4XF0715s](https://www.youtube.com/watch?v=GIC4XF0715s)) and **XTheFarmerX budget/BiS wands** ([SlwiQGb5l4U](https://www.youtube.com/watch?v=SlwiQGb5l4U)). Both are C · LOW. Keyson's chapters: base → clean prefixes → clean suffixes → alloys. XTheFarmerX's: four sequential mods → desecration → price check.

### Staves

**CW-6 · Ultra-endgame staff, deterministic route** (DEADRABB1T and Raekwon, 0.5)

| Field | Value |
|---|---|
| Base | Staff with **fractured** +7 [Element] Spell Skills (ilvl ≥ 81). Bought for 8 div; later about 20 div |
| Targets | S: +7 (fractured), spell crit T2–T3, Transcendent ⓒ, ⓓ crit · P: Celestial ⓒ, 2× spell damage / spell-physical damage |
| Steps | 1) Chaos spam until spell crit ("T3 or T2 is sufficient") · 2) `[Crystallisation]` Celestial Alloy, so Celestial blocks mana before the slams · 3) Perfect Exalt ×2 → prefixes · 4) Exalt a sacrificial suffix · 5) **Socket Astrid's Creativity** (the source lists it after step 6; the rules require it here) · 6) `[Dextral Crystallisation]` Transcendent Alloy → removes the sacrificial suffix · 7) Desecrate repeatedly until spell crit appears, using `[Light]` Annul on each miss ("the highest cost" step) |
| On miss | The Light loop at step 7 |
| Stop/sell | Not stated |
| Cost/return | ~200 div in; estimated 700–800 div value |
| Source | [YouTube 7q9IeMbCppQ](https://www.youtube.com/watch?v=7q9IeMbCppQ); step text from the [mmoexp staff summary](https://www.mmoexp.com/News/poe-2-guide-how-to-craft-a-high-end-staff-two-paths-using-essences-omens-and-the-well-of-souls.html) |
| Basis/Conf. | S · MED |
| Errata | (a) The article says Dextral for Celestial, which adds a **prefix**. Encode `Sinistral`, or a side choice that protects the fractured mod and the crit. (b) The staff desecrated pool has **no crit suffix**, so step 7 relies on reveals offering base mods. That is unverified |

The **cheaper gamble staff (~30–40 div)** from the same source is an alternative route:
1. Block mana with any good prefix.
2. `[Sinistral Crystallisation]` Celestial, which deletes the blocker.
3. Two Perfect Exalts on prefixes.
4. `[Sovereign]` Jawbone. Staves have only two Ulaman mods, so this effectively guarantees "30–40% Cast Speed on Low Life" for low-life builds.
5. Optionally, Serle's Triumph for a fourth suffix.

This route is S · MED.

anime princess's chapters independently confirm the consensus order: base → **hit the fracture → chaos the first mod → guarantee cast speed → block mana in prefixes (Celestial) → Perfect Exalt slams → final mod with an Ancient Jawbone** ([57b_nMU9Hyk](https://www.youtube.com/watch?v=57b_nMU9Hyk); C · MED). Zen_M's "+7 fire staves for Gemlings" profit chapters match too: bases → blocking mana → Greater Exalt → desecrating ([v2T0IO1D6pA](https://www.youtube.com/watch?v=v2T0IO1D6pA); C · LOW–MED).

Physical-spell and Reap staves (Lolcohol 0.5.5, Opulent Exile, Niter) follow fracture → alloys → prefixes → desecration, targeting "+7 Physical Spell Skills" plus the desecrated "4–5% Spell Damage per 100 max Life" ([UoQcVRdXP9w](https://www.youtube.com/watch?v=UoQcVRdXP9w); [hQm2IwebFws](https://www.youtube.com/watch?v=hQm2IwebFws); C · LOW). 1PoeManiac1 warns that an annul-based clean-up "usually" removes the skill mod ([_PrgnX4R3l0](https://www.youtube.com/watch?v=_PrgnX4R3l0)).

### Foci and sceptres

Foci top out at natural +2 spell levels, and Celestial and Rune of Wisdom are wand/staff-only. **Foci are therefore volume profit crafts, not chase crafts.** Their only minion-level source is the **desecrated Amanamu suffix "+1–2 to Level of all Minion Skills"** ([poe2db Foci](https://poe2db.tw/us/Foci)).

**CW-7 · Crit focus** (Master_Viet, 0.5.5)

| Field | Value |
|---|---|
| Base | Focus with fractured spell crit (T1 54–59%, L59) |
| Targets | S: crit, cast speed / alloy · P: ES / spell damage |
| Steps | 1) Fracture spell crit · 2) "Completed all prefixes first" · 3) Alloys (Transcendent likely) · 4) Desecrate |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | Not stated |
| Source | [U9Yn1XmjYjA](https://www.youtube.com/watch?v=U9Yn1XmjYjA) |
| Basis/Conf. | Description text · MED for steps 1–2, LOW after |

**CW-8 · +2 minion focus** (Kingdom Twelve, Explosive Paddle, BlacklistX)

| Field | Value |
|---|---|
| Base | Rare focus with an open suffix |
| Targets | ⓓ "+2 to Level of all Minion Skills" |
| Steps | 1) `[Dextral Necromancy]` (+ `[Liege]` if allowed, see warning) desecrate · 2) Reveal; Echoes for a reroll |
| On miss | `[Light]` Annul → repeat |
| Stop/sell | Not stated |
| Cost/return | Not stated |
| Source | [Kingdom Twelve](https://www.youtube.com/watch?v=6jVVk-JCCZE); [Explosive Paddle](https://www.youtube.com/watch?v=Pk3baSn2Dv4) |
| Basis/Conf. | I · MED for the mechanism, LOW for steps |
| Warning | The Liege omen works only on weapon and jewellery desecration. Whether a focus takes a Jawbone or a Rib is unverified |

SaVeQ's focus profit loop ("2,000 div from a simple focus craft") is: poe.ninja stat check → base spam (Transmute/Augment) → first craft → second craft ([R43FVay8_XI](https://www.youtube.com/watch?v=R43FVay8_XI); C · LOW). Model it as cheap-base spam that sells at the 3–4 mod stage.

**CW-9 · Best-in-slot sceptre (minion / aura / Arc Totem swap)** (MazBro, 0.5.5)

| Field | Value |
|---|---|
| Base | Rattling Sceptre (minion) or another sceptre; ilvl ≥ 82 for T1 Spirit% (61–65%, w50), ≥ 78 for "+4 minion" (w100) |
| Targets | S: +4 minion · P: % Spirit, Allies % damage |
| Steps (chapters) | 1) Check poe2db weights to choose what to fracture · 2) Buy magic bases · 3) Augment spam; **sell early magic hits** · 4) Desecrate to reach 4 mods → Fracture · 5) Item level + **Whittling** plan · 6) Fill suffixes · 7) Re-plan on a lucky T1 Spirit · 8) Finish suffixes ("the expensive part") · 9) Divine + sockets |
| On miss | Not stated |
| Stop/sell | Step 3 (magic hits) and step 7 (re-plan) |
| Cost/return | Not stated; an older mobalytics data point puts a "+4 sceptre with +40% spirit" at 6 div |
| Source | [YouTube UwzsARlgaFM](https://www.youtube.com/watch?v=UwzsARlgaFM); [mobalytics minion gear guide](https://mobalytics.gg/poe-2/profile/mattjestic-multigaming/guides/poe-2-minion-summoner-gear-and-invest-priority-guide) |
| Basis/Conf. | C · MED |
| Note | Perfect Transmute/Augment require ilvl 70+. They improve the floor for eligible tiers but can still roll other families. Price the +minion or Spirit target against the full eligible pool. [Minimum Modifier Level](https://poe2db.tw/us/Minimum_Modifier_Level) |

## Attack weapons share one four-step budget recipe and diverge only at mirror tier

At least five independent sources (XTheFarmerX, maxroll, gamesfuze, aoeah/Fubgun, FGKorbyn21) teach the same 0.5 martial template:
1. Buy a **magic %Physical base**.
2. **Greater Essence of Abrasion** for guaranteed flat phys, which multiplies with local %phys.
3. **Jawbone desecration with a side omen and a lord omen.**
4. **Greater Exalt under Omen of Greater Exaltation.**

What changes between weapons is the lord-mod pool. Bows get an Amanamu "12–18% increased Attack Speed" suffix, so `[Liege + Dextral Necromancy]` near-guarantees attack speed. Maces and quarterstaves lack it and instead take a **prefix** desecration. The best target there is weapon elemental penetration (Amanamu fire, Kurgal cold, Ulaman lightning, 15–25%). Lord mods are level 65, so Gnawed Jawbones (ilvl ≤ 64) cannot roll them ([sozai transcript](https://sozai.app/transcript/craft-league-starter-weapon-poe2/); [poe2db Desecrated Modifiers](https://poe2db.tw/us/Desecrated_Modifiers); [poe2db Omen](https://poe2db.tw/us/Omen)).

0.5 level ceilings for attack weapons:
- T1 +projectile/+melee levels: **+4 on 1H/bows, +5 on 2H**.
- Perfect Essence of Battle: **+2 on 1H/bows, +3 on 2H/crossbows**.
- Quiver projectile mod: **+1**.

**No 0.5 content exists for swords, daggers, claws or flails.** Swords and daggers arrive with the Duelist and Shadow at 1.0 ([poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0); [optimalexile daily](https://daily.optimalexile.com/)).

**AW-1 · League-start phys bow** (XTheFarmerX, 0.5.5)

| Field | Value |
|---|---|
| Base | Magic bow, %Physical ≥ 120 ("tier four"), ilvl ≥ 65. Tier-1 bases (Gemini, Warmonger, Obliterator) are best; at league start, buy tier-2 Cavalry or Guardian ("5–10% worse", about one-third the price) |
| Targets | P: %phys, flat phys ⓒ, Exalt prefix · S: ⓓ Amanamu 12–18% attack speed, Exalt suffixes |
| Steps | 1) Greater Essence of Abrasion (Magic→Rare; "guaranteed tier three flat phys") · 2) `[Liege + Dextral Necromancy]` Preserved Jawbone. On a bow the Amanamu suffix pool is spirit reservation, attack speed and pierce, so attack speed is "effectively guaranteed" · 3) Reveal; use `[Abyssal Echoes]` only if cheap and the attack speed roll is low · 4) `[Greater Exaltation]` Greater Exalt → last 2 mods |
| On miss | Junk final slam → sell as a "3 good mods" bow, or Chaos it. The crafted slot is already used by Abrasion |
| Stop/sell | After step 4 |
| Cost/return | ~1–2 div in → "four or five div" out; lucky hits ~10 div; "60 div on day one" last league |
| Source | [sozai transcript](https://sozai.app/transcript/craft-league-starter-weapon-poe2/) of video ITBexsgq2NI |
| Basis/Conf. | T · HIGH |
| Price note | "Greater Exaltation costs half a Greater Exalt" held at league start. On the current snapshot the omen (~33 Ex) costs more than a Greater Exalt (~19 Ex), so let the engine compare live |

**AW-2 · Crit bow, Ice Shot Deadeye** (aoeah write-up, apparently of Fubgun's video)

| Field | Value |
|---|---|
| Base | Magic Obliterator or Warmonger with high %phys (e.g. 120%+); ilvl 82 for T1 %phys |
| Targets | P: %phys, ⓓ flat phys, hybrid phys · S: crit ⓒ, attack speed, Exalt suffix |
| Steps | 1) Augment to 2 affixes · 2) Greater Essence of Seeking (crit) · 3) `[Sinistral Necromancy]` Preserved Jawbone (Ancient on valuable bows). The article's "Omen of Necromancy + Vaal Orb" is garbled · 4) `[Abyssal Echoes]` reveal; hope for flat phys (flat elemental is acceptable) · 5) `[Greater Exaltation]` Greater Exalt (Perfect on expensive bows) |
| On miss | Recycle failed Obliterator/Warmonger bows at the Reforging Bench: 3 magic → 1 magic, 3 rare → 1 rare |
| Stop/sell | Not stated |
| Cost/return | Not stated. Non-crit bows "lose value rapidly"; the Abrasion variant is the budget option |
| Source | [aoeah](https://www.aoeah.com/news/4613--poe-2-05-best-bow-crafting-crit--non-crit) |
| Basis/Conf. | S · MED |

**AW-3 · Starter quarterstaff, ~400 DPS** (maxroll Martial Artist, 0.5.5)

| Field | Value |
|---|---|
| Base | Normal or magic Sinister, Skullcrusher, Razor, Striking, Aegis, Lunar or Wyrm Quarterstaff |
| Targets | %phys ≥ 100, flat phys ⓒ, 2 Exalts, ⓓ |
| Steps | 1) Greater Transmutation/Augmentation until a %phys prefix appears · 2) Greater Abrasion · 3) Two Greater Iron Runes · 4) 2× Exalt or Greater Exalt · 5) Preserved Jawbone |
| On miss | Not stated |
| Stop/sell | Enough to clear T15 maps |
| Cost/return | Not stated |
| Source | [maxroll Martial Artist](https://maxroll.gg/poe2/build-guides/hollow-form-whirling-assault-martial-artist-build-guide) |
| Basis/Conf. | W · HIGH |

**AW-4 · "S-tier" quarterstaff** (gamesfuze, 0.5)

| Field | Value |
|---|---|
| Base | Magic quarterstaff, ilvl 81, sorted by highest %phys |
| Targets | %phys, flat phys ⓒ, ⓓ prefix, 2 Exalts |
| Steps | 1) Greater Abrasion · 2) `[Sinistral Necromancy]` Preserved Jawbone → reveal · 3) `[Greater Exaltation]` Greater Exalt · 4) Whetstones to 20% quality · 5) Artificer's Orb → 2 sockets → Greater Iron Runes |
| On miss | `[Light]` Annul on a useless reveal ("a few Divine Orbs") |
| Stop/sell | "around 1,000 DPS" if lucky |
| Cost/return | Not stated |
| Source | [gamesfuze](https://gamesfuze.com/guides/poe-2-return-of-the-ancients-how-to-craft-s-tier-items/) |
| Basis/Conf. | W · MED |

**AW-5 · Desecrate → slam → reveal quarterstaff under 2 div** (FGKorbyn21, 0.5)

| Field | Value |
|---|---|
| Base | Magic quarterstaff |
| Targets | As AW-4 |
| Steps (chapters) | 1) Essence slam · 2) **Desecrate prefix (leave it unrevealed)** · 3) Greater Exalt slam, which can only hit the open slots · 4) **Reveal** · 5) Socket/quality |
| On miss | Not stated |
| Stop/sell | "Cost vs Profit" chapter |
| Cost/return | < 2 div |
| Source | [q_YxkRblcwQ](https://www.youtube.com/results?search_query=poe2+quarterstaff+craft+0.5) |
| Basis/Conf. | C · MED |
| Note | The order is the point: the hidden mod reserves a slot, and the 1-of-3 reveal is chosen knowing what the slam hit (M-7) |

**AW-6 · Penetration mace/quarterstaff** (XTheFarmerX, plus poe2db mod data)

| Field | Value |
|---|---|
| Base | Magic %phys mace or quarterstaff (or a flat-element base for elemental Monk) |
| Targets | ⓓ P: "Attacks with this Weapon Penetrate 15–25% [Fire/Cold/Lightning] Resistance" |
| Steps | 1) Greater Abrasion (or the matching elemental essence) · 2) `[Sinistral Necromancy + lord omen]` Preserved Jawbone: Liege = fire, Blackblooded = cold, Sovereign = lightning · 3) Reveal · 4) `[Greater Exaltation]` Greater Exalt |
| On miss | "Only brick" is accuracy or an off-target desecrated mod |
| Stop/sell | Not stated |
| Cost/return | Comparable to AW-1 |
| Source | [sozai transcript](https://sozai.app/transcript/craft-league-starter-weapon-poe2/); [poe2db Desecrated Modifiers](https://poe2db.tw/us/Desecrated_Modifiers) |
| Basis/Conf. | T + I · MED |
| Note | Prefix desecration is "better value than suffix" on maces, and mace builds "don't care about attack speed" |

**AW-7 · Grenade crossbow** (Sportskeeda steps 1–6 only, which are still valid)

| Field | Value |
|---|---|
| Base | Siege Crossbow (grenade +1 projectile implicit) |
| Targets | P: %phys > 155, flat phys ⓒ, ⓓ Amanamu "101–121% Grenade Damage" |
| Steps | 1) Perfect Transmutation for %phys · 2) Perfect Augmentation · 3) Greater Abrasion (2H: 23–35 to 39–59) · 4) `[Liege + Sinistral Necromancy]` Preserved Jawbone → Echoes reveal · 5) Exalt to full |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | Not stated |
| Source | [sportskeeda](https://www.sportskeeda.com/mmo/path-exile-2-grenade-crossbow-crafting-guide-early-and-endgame) |
| Basis/Conf. | W · MED |
| Rejected step | Step 7 (Perfect Haste then Perfect Battle "+6") breaks R1 and the Battle cap. The article also swaps the omen roles (Liege = Amanamu, Sinistral = prefix) |

**AW-8 · Twister attack-speed spear** (maxroll Gemling Twister, 0.5.5)

| Field | Value |
|---|---|
| Base | Soaring Spear (endgame); Winged Spear with "any early Essence of Haste" |
| Targets | Attack speed (Greater Haste 23–25%), **Celestial Alloy ⓒ** (martial: +327–427 accuracy and 5–8% attack speed), Quipolatl soul cores |
| Steps | 1) Magic spear with attack speed or %phys · 2) Greater Haste or Abrasion · 3) Exalt · 4) Celestial Alloy as the crafted mod |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | Not stated |
| Source | [maxroll Gemling Twister](https://maxroll.gg/poe2/build-guides/gemling-legionnaire-twister-build-guide) |
| Basis/Conf. | W (targets) + I (steps) · MED–LOW |
| Note | Celestial on top of a Greater essence needs Astrid's (R1). Spear-class lord mods are unconfirmed |

Talismans and quivers have **no readable 0.5 creator recipe**. Encode them as I · LOW templates:
- **Talisman:** magic %phys or +melee base → Greater Abrasion → Jawbone + Necromancy (+ lord) → `[Greater Exaltation]` Greater Exalt → stop. For a +3 Perfect Battle suffix, start the rare with Regal instead of Greater Abrasion and reserve the crafted slot. [Battle class table](https://poe2db.tw/us/Perfect_Essence_of_Battle), [GGG crafted limit](https://www.pathofexile.com/forum/view-thread/3932540).
- **Quiver:** magic quiver (ilvl ≥ 80 for the T1 41–60% "Surpassing chance to fire an additional Arrow") → Regal (reserve the crafted slot for Hysteria) → reach four explicit mods → fracture. Continue only if the desired mod was fractured → Essence of Hysteria (43–50% bow damage) with a Crystallisation side choice → `[Dextral Necromancy]` Jawbone.

Sources: [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0); [metabot quiver mods](https://metabot.gg/en/path-of-exile-2/mods/quivers). Maxroll says the quiver "is a huge source of damage", so it should carry flat damage and as many offensive stats as possible ([maxroll Ice Shot Deadeye](https://maxroll.gg/poe2/build-guides/ice-shot-deadeye-build-guide)).

High-end martial routes are chapter-only and single-creator. They share fracture → Chaos/Whittling → side blocking → desecration loops → Divine, and cost hundreds to thousands of div:

| ID | Creator · item | Chapter-order skeleton | Source |
|---|---|---|---|
| AW-H1 | XenoARPG · multi-mirror phys crossbow | T1 crit → Fracture → Chaos for T1 %phys → **Prefix block** → hybrid phys/accuracy → +5 projectile → "BRICK!" → T1 flat → reroll "2 additional bolts" for attack speed | [listing](https://www.youtube.com/results?search_query=poe2+crossbow+crafting+0.5) |
| AW-H2 | Lolcohol · grenade crossbow (0.5.5) | Fracture (several misses) → **Whittling** → re-plan on T1 lightning → hunt +5 projectiles → T1 attack speed → Sanctification gamble | same |
| AW-H3 | Hayura · crossbow | Suffixes first → prefix gamble → Whittle → **Jawbone + Omen of Light loop** → flat fire | same |
| AW-H4 | Spicysushi · Akoyan spear | Chaos to +4 → **block and roll crit** → prefixes → Divine → last-suffix desecration → Divine implicit | [listing](https://www.youtube.com/results?search_query=poe2+spear+craft+0.5) |
| AW-H5 | Spicysushi / Fubgun · mirror bows | Fracture, Perfect Chaos + Whittling, Hinekora's Lock; "4,000+ div attempt" | [optimalexile daily](https://daily.optimalexile.com/) |
| AW-H6 | OnesInTheChat · giga bow | Quality → first mod → Divine → Fracture → Chaos → crafted mod → desecrate → "yolo annul" → desecrate → Exalt | [listing](https://www.youtube.com/results?search_query=poe2+0.5.5+bow+crafting) |
| AW-H7 | Keyson / shad0ws · quarterstaff | Chaos + Exalt → Whittles → abyss suffixes; or chaos base → cheap prefix → suffix annuls → **final suffix desecrate + Omen of Light** → Divine; "SETTLE on lower mod tiers" | [listing](https://www.youtube.com/results?search_query=poe2+quarterstaff+craft+0.5) |

Two unresolved claims affect all martial weapons:
- Diztoh's "**Double Crafted Mod Tech**" mace video. The mechanism is unknown, possibly that low-tier essence mods do not count as crafted ([listing](https://www.youtube.com/results?search_query=poe2+mace+craft+0.5)).
- The mmogah claim that Essence of the Abyss turns a 1/4 fracture into 1/3.

## Armour has no Abyss prefixes, so blockers and Putrefaction carry the slot

The community note "Body Armour, Gloves, Boots and Helmet do not have Prefix desecrated modifiers" shapes every armour route ([poe2db Desecrated Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)). Desecration is a **suffix** tool on armour. A prefix-side reveal can still offer *base* prefixes: maxroll's example revealed 25% movement speed on boots ([maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)).

Other armour data the recipes depend on:
- **35% movement speed needs ilvl 82**.
- Body armour T1 Spirit ("Queen's", +57–61) is level 78.
- "+2 minion levels" on helmets is only level 41, which makes Whittling dangerous.
- Essence of Hysteria forces its side: boots get 30% movement speed as a prefix; helmets get +1 minion as a suffix.

Sources: [repoe-fork/poe2](https://github.com/repoe-fork/poe2); [poe2db Essence of Hysteria](https://poe2db.tw/us/Essence_of_Hysteria).

### Boots

**AR-1 · Movement-speed boots** (maxroll, 0.5.2)

| Field | Value |
|---|---|
| Base | Magic boots with 30%+ movement speed and a resist (pseudo total > 35); ilvl 82 for 35% |
| Targets | P: movement speed, life or ES ⓒ · S: resists, ⓓ |
| Steps | 1) Buy the base, or Perfect Transmute → Perfect Augment (min mod level 70 means top resist tiers only) · 2) Greater Essence of the Body (+85–99 life), Enhancement (68–79%) or Ruin instead of a Regal · 3) Exalts (Greater/Perfect, `[Greater Exaltation]`) · 4) Desecrate (lands on a suffix) → reveal, with Echoes for one optional reroll of the three offers. Accept a first-set keeper before rerolling |
| On miss | Not stated |
| Stop/sell | After step 3 or 4 |
| Cost/return | At about 30 Ex total, buy bases near 5 Ex |
| Source | [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) |
| Basis/Conf. | W · HIGH |
| Note | "No Greater Essence guarantees Movement Speed", so it must already be on the base |

**AR-2 · Rescue a 6-mod boot that lacks movement speed** (maxroll)

| Field | Value |
|---|---|
| Base | Dropped 3P/3S rare boots with good suffixes and no desecrated mod |
| Targets | ⓓ-revealed base movement speed |
| Steps | 1) Preserved Rib → replaces a random mod; 50% it is a prefix · 2) Reveal; movement speed must be one of the 3 options |
| On miss | Boots stay near-worthless. `[Light]` Annul (~8 div) only if the value justifies it |
| Stop/sell | Immediately on a hit |
| Cost/return | 1 Rib |
| Source | [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) |
| Basis/Conf. | W · HIGH |

**AR-3 · Hysteria movement speed on a good-suffix rare** (maxroll mechanics)

| Field | Value |
|---|---|
| Base | Full 3P/3S rare boots with great suffixes and weak prefixes |
| Targets | P: 30% movement speed ⓒ |
| Steps | 1) Essence of Hysteria → "must remove a Prefix" on a full boot · 2) Slam or desecrate as needed |
| On miss | P(remove a good prefix) = good prefixes / 3 |
| Stop/sell | Not stated |
| Cost/return | ~80–146 Ex per Hysteria (poe2db panels conflict) |
| Source | [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); [poe2db Hysteria](https://poe2db.tw/us/Essence_of_Hysteria) |
| Basis/Conf. | W · HIGH |

**AR-4 · Budget essence boots, revealed last** (LilBotQ, 0.5.5)

| Field | Value |
|---|---|
| Base | Magic movement-speed boots |
| Targets | As AR-1 |
| Steps (chapters) | 1) Greater Essence · 2) **Desecrate** (hidden suffix) · 3) Exalt slam · 4) **Reveal** |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | Not stated |
| Source | [S-7YHuq3-P4](https://www.youtube.com/watch?v=S-7YHuq3-P4) |
| Basis/Conf. | C · MED |

**AR-5 · High-end fractured boots** (LilBotQ high end; Keyson; WesDesu; Fre drik)

| Field | Value |
|---|---|
| Base | ilvl 82 boots, 2 sockets; quality first |
| Targets | Fractured 35% movement speed (prefix) or a key suffix; Astrid's for a second crafted mod (e.g. Mystic Alloy, boots +10–15 Spirit) |
| Steps (LilBotQ chapters) | 1) Quality · 2) Socket/Augment spam · 3) Make rare · 4) **Fracture** · 5) **Astrid's Creativity** · 6) "Remove prefix with spirit" (likely a Mystic Alloy, Spirit) · 7) Slam · 8) **Desecrate + Omen of Light spam** · 9) Vaal |
| On miss | The Light loop at step 8 |
| Stop/sell | Keyson's "Mid-craft PRICE CHECK" right after the fracture is the explicit sell point |
| Cost/return | Fre drik sold fracture-route ES boots for 150 and 400 div |
| Source | [LilBotQ](https://www.youtube.com/watch?v=S-7YHuq3-P4); [Keyson](https://www.youtube.com/watch?v=KF-EX1xIIf0); [WesDesu](https://www.youtube.com/watch?v=vq8Y1ee5I3g); [Fre drik](https://www.youtube.com/watch?v=6stZHzY_3b0) |
| Basis/Conf. | C · MED |
| Notes | WesDesu: fracture the prefix, not a suffix ("don't, it's painful"). Keyson's boot 1 cleans the magic stage with Augment/Annul before essence + desecrate |

**AR-6 · Charge-preservation boots** (FGKorbyn21, 0.5)

| Field | Value |
|---|---|
| Base | Magic boots |
| Targets | S: "chance to not remove charges" (Chronomancy) · P: 30% movement speed ⓒ |
| Steps (chapters) | 1) Annul to 2 mods · 2) **Socket Uhtred's Sidereus** (unlocks Chronomancy mods; permanent) · 3) Chaos for the charge mod · 4) Essence of Hysteria (×2 shown) · 5) ×2 Exalt |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | "Cost vs Profit" chapter |
| Source | [Rnanx6UkPl8](https://www.youtube.com/watch?v=Rnanx6UkPl8) |
| Basis/Conf. | C · MED |
| Note | A second Hysteria works only if the first Hysteria mod was removed (R1). Flag the step |

### Helmets

**AR-7 · Omen of Putrefaction bulk ES/Armour helmet gamble** (XTheFarmerX, 0.5.x)

| Field | Value |
|---|---|
| Base | T1 armour base (drop level 80), ilvl ≥ 82 (T1 elemental resists), e.g. Ancestral Tiara (131 ES) or Imperial Great Helm. Avoid oversaturated exact bases. Trade filters: not corrupted, not sanctified, not unrevealed, **no desecrated mod** (it blocks Putrefaction). Cap the gold fee at ~13k, or buy normal/magic |
| Targets | P (ES helm): flat ES + %ES (≥ T3 each); third prefix hybrid %ES+life/mana (to 400–450+ ES; never hybrid over pure %ES), or rarity only if defences are already high *and* rarity lands on a suffix ("double rarity"). Armour helms value life + armour · S, by value: crit chance T1/T2 > item rarity T1/T2 > +2 minion (+1 is worthless; never crit + minion together) > elemental res T1–T3 > chaos res T1/T2 (premium on 450+ ES non-CI) |
| Steps | **Pre-corruption checklist, in bulk:** identify; make rare (Alchemy, or Transmute + Regal; existing mods are irrelevant); 20% quality with Armourer's Scrap; sockets first (1 for helmet/boots, 2 for chest) · 1) `[Omen of Putrefaction]` Preserved Rib → up to 6 unrevealed mods, item corrupted · 2) Reveal each at the Well of Souls (pick 1 of 3) |
| Echoes policy | ~1/3 div each. **"Raw dog":** reveal the first prefix without Echoes and spend Echoes only after a T1/T2 defence hit. **"Echo off rip":** Echoes on the first reveal; stop investing if it fails. Spend Echoes on suffixes only after prefixes reach about 400+ ES. If prefixes fail, reveal the rest without Echoes |
| On miss | Dump low items; mid items amortise cost |
| Stop/sell | ES breakpoints 400 / 425 / **450** (450 sells disproportionately above 446). An Iron Rune adds ~20–40 ES that price checkers may not count. If similar listings have sat 8–12 h, undercut 10–20% and step down gradually |
| Cost/return | 12 helmets: ~147 chaos (~15 div) in (bases 12c, scraps 20c, ribs 10c, omens < 1c, 35 Echoes 105c) → ~60 div out (~3.75 div/item). 72 helmets: ~50–60 div in → ~250–300 div out (~3 div/item). Streaks of 5–8 low items, then 20+ div hits |
| Source | [XTheFarmerX "I Made 100s of Divines…"](https://www.youtube.com/watch?v=mgylemFtDzM) (user-supplied Gemini transcript; "Omen of Future Faction" there is a mis-hearing of Putrefaction) |
| Basis/Conf. | T (machine-summarised) · MED |
| Note | Echoes are 70% of the cost. The Echoes policy is the main lever an advisor can optimise |

**AR-8 · Blocker ES helmet** (Master T expensive craft; Keyson)

| Field | Value |
|---|---|
| Base | ilvl 82 ES helmet |
| Targets | P: flat ES, %ES, hybrid · S: res/crit, ⓓ |
| Steps (chapters) | 1) Magic → prep rare → **Fracture** a defence prefix (Master T) · 2) Finish suffixes · 3) **Blocker mod on the prefix side** · 4) First defence prefix · 5) Second · 6) Final defence prefix · 7) Divine. Keyson: Chaos + slam → **Blocker** → prefix 1 → prefix 2 → **Omen of Lights** → runes |
| On miss | Not stated |
| Stop/sell | Master T's "Summarizing Costs and Price Checking" |
| Cost/return | Fre drik claims "500d+ in under 2 hours" on the same item type |
| Source | [Master T](https://www.youtube.com/watch?v=vjqfnioxyk8); [Keyson](https://www.youtube.com/watch?v=HQIfKiKzpaY); [Fre drik](https://www.youtube.com/watch?v=koQ--qlBPHA) |
| Basis/Conf. | C · MED |
| Inferred currency | Prefixes via `[Sinistral Exaltation]` Perfect Exalt. Blocker removed by `[Sinistral Erasure]` Chaos or a Sinistral/Dextral Annulment omen |

**AR-9 · Two-socket helmet profit craft** (TheMidTierGamer, 0.5.5, current)

| Field | Value |
|---|---|
| Base | Ancestral or Kamasan Tiara, white ilvl 82 |
| Targets | Not stated |
| Steps (chapters) | 1) Magic → rare · 2) Rotate resistances (Flux) · 3) **Desecrate and fracture** (the unrevealed mod counts toward the 4) · 4) Reveal · 5) Perfect Exalt slams with "purple omens" · 6) Reset with Chaos spam · 7) Divine; Omen of Light on helmet 2 |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | "Cost Calculations" chapter. "Helmets are less profitable in end league", so start early |
| Source | [j4BwH0YUcC4](https://www.youtube.com/watch?v=j4BwH0YUcC4); [JxijLwKWv24](https://www.youtube.com/watch?v=JxijLwKWv24) |
| Basis/Conf. | C · MED |

**AR-10 · +minion helmet**

| Field | Value |
|---|---|
| Base | Any helmet with ilvl ≥ 41 (+2 "of the Despot" is level 41); higher ilvl only for top defence tiers |
| Targets | S: +2 minion (natural), or +1 via Hysteria ⓒ (removes a suffix on a full helmet), or ⓓ Amanamu +1–2 |
| Steps | 1) Natural roll, or 2) Hysteria, or 3) Desecrate a suffix with Echoes |
| On miss | `[Light]` Annul for the desecrated route |
| Stop/sell | Not stated |
| Cost/return | Not stated |
| Source | [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); [poe2db Desecrated Modifiers](https://poe2db.tw/us/Desecrated_Modifiers); videos by [SaVeQ](https://www.youtube.com/watch?v=ppH5TmZTsCQ) and [MinionCasualMaster](https://www.youtube.com/watch?v=cRarft-_ETc) |
| Basis/Conf. | I + verified mods · MED |
| Hard rule | **Never Whittle**: +2 minion is usually the lowest-level mod |

### Body armour

**AR-11 · Mirror-tier Spirit chest** (MazBro, "3 mirrors", 0.5.5)

| Field | Value |
|---|---|
| Base | ilvl 82 or exceptional Vile Robe-class base |
| Targets | P: maxed flat Spirit (fractured), 20% increased Spirit, 20% increased mana · S: two hybrid elemental+chaos res (one ⓓ) |
| Steps (chapters) | 1) **Fracture T1 Spirit** · 2) **Chaos spam the two prefixes** · 3) "Suffix setup: omens and guard rails" · 4) Hybrid res suffixes · 5) Price check · 6) **Desecration and divining** · 7) Second chest and the **flux trick** |
| On miss | Not stated |
| Stop/sell | Price check before desecration |
| Cost/return | Sale claim "3 mirrors" (title) |
| Source | [LUB59xlkNtk](https://www.youtube.com/watch?v=LUB59xlkNtk) |
| Basis/Conf. | C · MED |
| Note | Flux rotates the element while "hybrid desecrated resists keep the Chaos part" ([maxroll](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)) |

**AR-12 · Spirit-reservation Vile Robe with Astrid's** (Diztoh, 0.5.5)

| Field | Value |
|---|---|
| Base | Fractured Exceptional Vile Robe (Spirit fractured) |
| Targets | P: ES prefixes · S: ⓓ Spirit Reservation Efficiency, Perfect Seeking ⓒ (40–50% reduced crit damage taken), resists |
| Steps | 1) `[Sinistral Exaltation]` Exalt/Greater Exalt the ES prefixes · 2) Desecrate + Echoes repeatedly for SRE ("Lightless reroll") · 3) Socket **Astrid's** → Perfect Essence of Seeking + Essence of the Abyss, with Dextral omens · 4) `[Whittling]` Greater Chaos → a resist · 5) Divine |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | "Dozens or even hundreds of Divines" |
| Source | [mmoexp recap](https://www.mmoexp.com/News/path-of-exile-2-0-5-5-how-to-craft-an-exceptional-spirit-vile-robe-for-a-gemling-spark-build.html) of [n97yEuKSWyM](https://www.youtube.com/watch?v=n97yEuKSWyM) |
| Basis/Conf. | S · MED |
| Note | "7 mod" is unexplained (an Abyss mark or an enchant?) |

**Budget and mid body armour** comes from three sources:
- **WesDesu:** Perfect Transmute/Augment spam on many bases until a good 2-mod magic, then Greater Essence and slams ([XIQSgIJIUIc](https://www.youtube.com/watch?v=XIQSgIJIUIc); C · MED–LOW).
- **KingKongor:** **Essence of Delirium** on any rare chest allocates a random notable, using the crafted slot ([guc11SXS77Y](https://www.youtube.com/watch?v=guc11SXS77Y); [poe2db Essence](https://poe2db.tw/us/Essence); W-mechanic · MED).
- **Fre drik:** an explicit cost anchor of **150–200 div** for a top evasion chest ([pIAzYjIcbgI](https://www.youtube.com/watch?v=pIAzYjIcbgI)).

### Gloves and shields

Gloves are "the hardest item to craft" in 0.5, per Master T. His **700-div monk-glove** chapters give two routes ([fJKDBNisTfo](https://www.youtube.com/watch?v=fJKDBNisTfo); C · MED):
- **Cheap RNG:** magic bases → rare → "Exalted Orb fiesta" → desecrate the final mod.
- **Expensive:** base → Chaos spam → **Perfect Exalt "jail"** → suffix Chaos omen (`[Dextral Erasure]`) → desecrate.

**+2 projectile gloves** use 2-socket Sirenscale bases and **Kolr's Hunt** (unlocks Marksman prefixes; permanent). TheMidTierGamer's order is Kolr's Hunt → blue base → desecration → essence → **Omen of Light "jail"** ([8L37VRRsLN0](https://www.youtube.com/watch?v=8L37VRRsLN0); [poe2db Kolr's Hunt](https://poe2db.tw/us/Kolrs_Hunt); C · MED).

Ignatius's projectile caster gloves go: fracture pierce → Chaos for projectile → **Hysteria last suffix** (25–29% crit damage) → Exalt/Chaos 2 prefixes → "Ancient Rib final prefix". That last step conflicts with R6 unless it is a base-mod reveal ([Hbxhv1d-6Qo](https://www.youtube.com/watch?v=Hbxhv1d-6Qo); C · MED, flagged).

Mist adds a budget rule: "Echo Omen will cost more, CONSIDER!" ([80o3y_LA1Y8](https://www.youtube.com/watch?v=80o3y_LA1Y8)).

Shields and bucklers have **no current step list**. The verified pieces are:
- Hysteria gives 20–24% block (prefix, on shields *and* bucklers).
- Desecrated suffixes include +20–25% block (Amanamu).
- Protective and Swift Alloys add shield mods.

Encode a LOW-confidence template: magic %armour base → Greater Enhancement/Body → Exalt → suffix desecration → optional Vaal ([poe2db Hysteria](https://poe2db.tw/us/Essence_of_Hysteria); [LilBotQ 2000-armour shield](https://www.youtube.com/watch?v=4YOSSAa53UU)).

### One-handed melee, flasks and charms (0.5.5)

| ID | Base and target | Steps and stopping point | Source and confidence |
|---|---|---|---|
| AW-1H | Magic one-handed mace with a physical prefix worth keeping; aim for +2 to all Attack Skills | Regal to preserve the starting mods. Apply Perfect Battle only with a free crafted allowance and an acceptable removal risk. The +2 is a suffix. Check what survived before buying another craft. | [Perfect Battle class table](https://poe2db.tw/us/Perfect_Essence_of_Battle), [currency tooltips](https://poe2db.tw/us/Stackable_Currency) · I, verified effects; unpriced route |
| FL-1 | Normal Ultimate Life Flask; aim for increased recovery | Transmute. Keep a matching recovery prefix. If the first mod is a useful suffix, Augment for a chance at the prefix. Stop with the desired pair or restart on another base. Glassblower’s Baubles improve flask quality. | [base rarities](https://poe2db.tw/us/Ultimate_Life_Flask), [life flask mods](https://www.poe2wiki.net/wiki/List_of_modifiers_for_life_flasks), [quality](https://poe2db.tw/us/Quality) · I, unpriced |
| CH-1 | Normal Thawing Charm; keep its freeze trigger and aim for a useful explicit such as life recovery on use | Transmute. Keep a useful first affix; Augment if the other side is open. Finish at magic with one prefix and one suffix. Skip Regal and Alchemy on this base. | [base and rarities](https://poe2db.tw/us/Thawing_Charm), [charm affixes](https://www.revealpoe2.com/bases/utilityflask) · I, unpriced |

## Jewellery crafting treats catalyst quality as a consumable

Rings and amulets add one tool the other classes lack: **catalyst quality plus Omen of Catalysing Exaltation**. Its rules:
- The omen "consume[s] all Catalyst Quality" on each slam, so a subsequent Catalysing slam needs fresh quality to receive that bias. A Whittling Chaos selects by modifier level. The omen has no quality cost. [Both tooltips](https://poe2db.tw/us/Omen).
- With Greater Exaltation, quality helps only the first of the two mods.
- Catalysts work on rings and amulets, **not belts**, and since 0.5.0 they come only from the Genesis Tree.
- **Essence of the Breach** (a crafted prefix, "+20% to Maximum Quality", level 0, about 56 Ex) lifts the cap to 40%.

Sources: [poe2db Catalysing Exaltation](https://poe2db.tw/us/Omen_of_Catalysing_Exaltation); [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); [poe2db Essence of the Breach](https://poe2db.tw/us/Essence_of_the_Breach).

The Breach essence is level 0, so **Whittling hits it if it is the only lowest-level removable mod**. Creators exploit this to delete it once its job is done. The exception is +skill amulets: if the ~34% quality breakpoint that turns +3 into +4 is real, the Breach mod must stay ([mmoso](https://www.mmoso.com/news/poe-2-absent-amulet-high-spirit-and-skill-level-crafting); [u4n](https://www.u4n.com/news/poe-2-absent-amulet-crafting-guide-spirit-and-4-skills.html)).

### Rings

**JW-1 · Second-resistance ring** (maxroll)

| Field | Value |
|---|---|
| Base | Any ring; low ilvl is fine |
| Targets | S: res + guaranteed second res ⓒ |
| Steps | 1) (Greater/Perfect) Transmute/Augment → magic ring with 1 res · 2) Greater Essence of Insulation / Thawing / Grounding / Ruin (or Mind for an MoM ring; Body for life) |
| On miss | Sell or reuse the magic ring |
| Stop/sell | 3-mod rare, or Exalt on |
| Cost/return | A few Ex |
| Source | [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); [maxroll Currency Guide](https://maxroll.gg/poe2/resources/currency-guide) |
| Basis/Conf. | W · HIGH |

**JW-2 · Life ring via catalyst** (maxroll)

| Field | Value |
|---|---|
| Base | Rare ring with an open prefix |
| Targets | P: + max life (the only life prefix on rings) |
| Steps | 1) 20% Flesh Catalyst · 2) `[Catalysing + Sinistral Exaltation]` Greater/Perfect Exalt |
| On miss | Check for another open prefix before reapplying quality and slamming. Stop or price a removal if the prefix side is full. |
| Stop/sell | Not stated |
| Cost/return | ~10 Ex omen + Exalt + catalysts |
| Source | [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) |
| Basis/Conf. | W · HIGH |

**JW-3 · "Pay your bills" early ring** (Keyson)

| Field | Value |
|---|---|
| Base | Magic or rare ring |
| Targets | Not stated |
| Steps (chapters) | 1) Essence · 2) Catalysing slam · 3) Catalysing slam again (re-quality in between) · 4) Collarbones · 5) "Maybe Lights" |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | Not stated |
| Source | [EloZOBbLuKw](https://www.youtube.com/watch?v=EloZOBbLuKw) |
| Basis/Conf. | C · LOW–MED |

**JW-4 · BiS caster ring** (MazBro, 0.5.5)

| Field | Value |
|---|---|
| Base | Ring with cast speed |
| Targets | S: fractured cast speed · P: flat mana; ⓓ "mana before life" (Altered Collarbone *Burdensome* 8–12% P, or Kurgal 8–20% S) |
| Steps (chapters) | 1) **Annul to 4 affixes, Divine cast speed to 24%** · 2) Fracture (~25%) · 3) Essence of the Breach + quality · 4) Omens, Chaos, Exalts · 5) Desecrate for flat mana / mana before life · 6) Divine + **flux trick** |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | **~100 div in → 300–800 div** (title) |
| Source | [o3Fh1DJmxBA](https://www.youtube.com/watch?v=o3Fh1DJmxBA); [poe2db Altered Collarbone](https://poe2db.tw/us/Altered_Collarbone) |
| Basis/Conf. | C · MED–LOW |

**JW-5 · Perfected attack ring** (Keyson, 0.5)

| Field | Value |
|---|---|
| Base | ilvl 82 Gold Ring with fractured T1 flat cold-to-attacks. Trade filters: not corrupted, not sanctified; check that "40% quality isn't making a tier 2 mod appear as tier 1" |
| Targets | P: 2–3 T1 flat elemental (avoid phys: higher weight) · S: two T1 res + rarity / chaos res / leech |
| Steps | 1) Chaos spam for a second T1 flat fire or lightning (~1/204; expect 400–500 Chaos, 2,000+ possible) · 2) `[Dextral Exaltation]` Exalt a throwaway suffix · 3) `[Dextral Crystallisation]` Essence of the Breach, then **Reaver quality to 40%** · 4) `[Catalysing]` Perfect Exalt prefix slams **one at a time**, re-qualifying between slams · 5) Whittle (~20–26 omens), to remove the Breach prefix when it is the unique lowest eligible mod. The replacement is random; inspect its side before continuing · 6) **Preserved Collarbone prefix desecration as a blocker** (e.g. T1 flat or T1 mana) · 7) Whittle suffixes until two T1 res (third suffix ~1/30 per whittle) · 8) `[Light]` + Preserved Collarbone to finish the prefix (rarity ~1/60; "15–20 omens of light") |
| On miss | Built into the Whittle and Light loops |
| Stop/sell | Settle for T2 phys/fire, rarity, any T1 flat |
| Cost/return | 200 (lucky) to 600–700 div (unlucky) → sells ~400–500 div late league; "a poor profit craft right now" |
| Source | [TWgmQuiLeHA](https://www.youtube.com/watch?v=TWgmQuiLeHA); [mmoexp summary](https://www.mmoexp.com/News/poe-2-ringcraft-guide-how-to-craft-attack-breach-rings-step-by-step-method.html) |
| Basis/Conf. | S + C · MED |
| Errata | The essence adds a **prefix**. Dextral Crystallisation describes the removal side only. At step 3 require room for the resulting prefix; at step 5 Whittling cannot turn the Breach modifier itself into a suffix. [Breach affix](https://poe2db.tw/us/Essence_of_the_Breach), [omen tooltips](https://poe2db.tw/us/Omen) |

**JW-6 · Mana-stacking ring** (Hax, 0.5.5)

| Field | Value |
|---|---|
| Base | Ring with 3 good prefixes |
| Targets | P: mana stack · S: cast speed, mana regen · implicit +6 |
| Steps (chapters) | 1) **Essence of the Abyss + Collarbone to lock the 3 prefixes**: the desecration replaces the Mark rather than a random mod · 2) Fracture (miss at 18 div, later a hit; "90 div spent so far") · 3) Chaos the suffix · 4) Exalt mana cost efficiency · 5) **Skittering catalyst to 40%** · 6) **Block the last prefix via desecration** only after checking that the first desecrated mod is gone (C3) · 7) `[Catalysing]` slam → T2 cast speed · 8) Hunt T1 max mana; re-quality after a rarity miss · 9) "Forgot to re-quality before whittling" near-disaster · 10) `[Omen of the Blessed]` Divine → implicit +6 |
| On miss | Not stated |
| Stop/sell | Price check 185 div vs a 230-div listing |
| Cost/return | Not stated |
| Source | [QrQUKDvSYUU](https://www.youtube.com/watch?v=QrQUKDvSYUU) |
| Basis/Conf. | C · MED |

**JW-7 · Desecration-gamble rings** (Cleddyf, TheSaneExile, Moshi)

| Field | Value |
|---|---|
| Base | Cheap rare ring (~1 Ex) with 1–2 good mods; Gold Rings for rarity |
| Targets | Any sellable desecrated hit |
| Steps | 1) Collarbone (~4 Ex), optionally Altered or with a lord omen · 2) Reveal (1 of 3). All-in variant: `[Putrefaction]` + Collarbone → up to 6 unrevealed mods, corrupted |
| On miss | Dump tab |
| Stop/sell | Sell hits at reveal |
| Cost/return | ~5 Ex per ring; "hundreds of divines" (title claims) |
| Source | [TheSaneExile](https://www.youtube.com/watch?v=Ftv17im9nhc); [Cleddyf](https://www.youtube.com/watch?v=s78ULFfR8ow) |
| Basis/Conf. | C + description · MED |

The WesDesu mana ring ("2 mirrors in 0.5") follows a parallel path: annul to 4 → fracture → Breach + quality → Chaos for T1 mana → slams → "mana essence flip" → Divine ([yHxcpQiNihg](https://www.youtube.com/watch?v=yHxcpQiNihg); C · MED–LOW).

Swordorin2’s chapters suggest a **60% stack**, still unverified on 0.5.5: 20% base + 20% Breach Ring implicit + 20% Breach essence. Its chapters run through "60x Reaver Catalyst", Whittling for T1 res and Omen of Light for T1 rarity ([IeiZIlxTPd8](https://www.youtube.com/watch?v=IeiZIlxTPd8); C · LOW–MED).

### Amulets and belts

**JW-8 · Absent Amulet, T1 Spirit + +3/+4 spells** (mmoexp, mmoso and u4n summaries; MazBro, Zen_M, Diztoh chapters)

| Field | Value |
|---|---|
| Base | ilvl 75+ Absent Amulet (one fewer prefix and suffix; grants a persistent buff skill) |
| Targets | Spirit (fractured), +3 all spells (+4 via quality), cast speed (Catalysing), T1 max mana via ⓓ |
| Steps | 1) **Divine Spirit to max before fracturing** ("fractured Spirit cannot normally be Divined") · 2) Add mods + Preserved Collarbone to reach 4 → Fracture (~1/3) · 3) Annul extras → Chaos for T1 +3 spells (~1/1,700–1,800 Chaos ≈ 210–220 div) · 4) `[Sinistral Exaltation]` throwaway prefix → `[Sinistral Crystallisation]` Essence of the Breach → Skittering (cast speed) or Sibilant (caster) quality to 40% → `[Catalysing]` Perfect Exalt. On miss, `[Dextral Erasure]` Chaos to cycle suffixes · 5) Inspect the two prefix slots and confirm the step-2 desecration is gone. If it remains, use `[Light]` with Annulment to remove it if legal. Proceed with `[Sinistral Necromancy]` and Echoes only from an eligible state. Price the risk to an existing prefix if full. Never take % global defences · 6) Perfect Flux the granted skill to 20; optional Sanctify |
| On miss | As in steps 4–5 |
| Stop/sell | "Once both Spirit and Skill Level are secured, the item already has its main value." A T2-mana amulet without cast speed still sells for 500–600 div |
| Cost/return | ~350–600 div → **850–1,200 div**. MazBro's title reports one sold for 3,000 div |
| Source | [mmoexp](https://www.mmoexp.com/News/poe-2-0-5-cast-on-critical-crafting-guide-how-to-craft-and-profit-from-perfect-endgame-amulets.html); [mmoso](https://www.mmoso.com/news/poe-2-absent-amulet-high-spirit-and-skill-level-crafting); [MazBro](https://www.youtube.com/watch?v=4PazhuHwdL8); [Zen_M](https://www.youtube.com/watch?v=Hpnt2whYn9I) |
| Basis/Conf. | S + C · MED |
| Rejected sub-step | mmoexp's "override prefixes with a Perfect Essence" cannot coexist with the Breach crafted mod (R1). Reject unless the Breach mod has already been removed, or the item demonstrably has an applicable extra crafted slot. Artificer’s Orbs cannot add a socket to this amulet. |

**JW-9 · +4 minion amulet** (Skadutch, 0.5.5)

| Field | Value |
|---|---|
| Base | Not stated |
| Targets | +4 minion |
| Steps (chapters) | 1) Chaos spam and fracture · 2) Chaos for +3 minion · 3) "Breachstone and Quality" (Breach + Necrotic catalyst) · 4) **"Removing the Quality Modifier"** · 5) Global defences · 6) Final Abyss craft |
| On miss | Not stated |
| Stop/sell | Not stated |
| Cost/return | Not stated |
| Source | [9leNhKbPQxw](https://www.youtube.com/watch?v=9leNhKbPQxw) |
| Basis/Conf. | C · MED–LOW |
| Conflict | Removing the Breach mod clashes with JW-8's keep-it-for-+4 logic |

**MazBro's +5 amulet** takes a finished +4 and gambles `[Sanctification]` Divine, with a "Pre-Sanctify Checklist" ([kULlZJBSec4](https://www.youtube.com/watch?v=kULlZJBSec4); C · LOW). Sanctify ends the craft. Non-fractured +spell amulets sell for 100–150 div more because buyers want to Sanctify them ([mmoexp](https://www.mmoexp.com/News/poe-2-0-5-cast-on-critical-crafting-guide-how-to-craft-and-profit-from-perfect-endgame-amulets.html)).

**Belts** have no creator step text. There are two I · LOW templates:
- **Res/life belt:** Transmute/Augment life + res. Choose the Greater Essence finish, or Regal → Exalt → optional desecration → **Sovereign Alloy** (+20–30% explicit resistance magnitudes, ~4.3 div). Use the alloy only when no essence mod is present, because both are crafted ([poe2db Sovereign Alloy](https://poe2db.tw/us/Sovereign_Alloy)).
- **Genesis Tree "+2 minion" belt:** birth ilvl 82 Wombgifts with the minion and caster nodes. Clickachu prices the result at "200 Divine" ([C6GkrzWDI3I](https://www.youtube.com/watch?v=C6GkrzWDI3I)).

Altered Collarbone adds 16 otherworldly belt mods, mostly Archon, Infusion and minion mods ([poe2db Altered Collarbone](https://poe2db.tw/us/Altered_Collarbone)).

## Jewels, maps and tablets hold the most reproducible profit loops

**JL-1 · 5-mod crit jewel** (Master T, b0b5, Vodnarg, Noob Exile chapters; mmoexp paraphrase)

| Field | Value |
|---|---|
| Base | Rare Sapphire (spell crit) or Emerald (attack crit); Time-Lost variants use **Ancient** liquids. Ilvl is irrelevant (jewels have no tiers). Buy fractured max-roll crit (regular crit damage 20 or crit chance 16) with **"crafted: no"**, because sellers list bricked jewels whose fractured mod is crafted |
| Targets | S: crit chance, crit damage, ⓓ third suffix · P: damage prefix, Potent Liquid Ferocity ⓒ (+40–60% effect of suffixes) |
| Steps | 1) Annul to fractured + 1 · 2) Chaos for the other crit suffix (creator estimate for Emerald ~1/73; weights unverified) · 3) **Exalt once** (setup prefix) · 4) **Potent Liquid Contempt** → "+1 Suffix Modifier allowed" prefix (a 50/50: it may delete the crit suffix instead) · 5) `[Dextral Necromancy]` Preserved Cranium → reveal (Echoes optional) · 6) **Remove the +1 allowed prefix** with `[Sinistral Erasure]` Chaos (~13 div) or `[Sinistral Annulment]` Annul (~16 div). The creator reports three suffixes survive · 7) Prefix-only Chaos is an unverified dependency. Stop here unless the player accepts the risk to the third suffix · 8) Potent Liquid Ferocity, or Ancient Potent Melancholy (Very Large radius) on Time-Lost (another 50/50) · 9) Divine until crit damage ≥ 30% (regular) / 10 (Time-Lost) |
| On miss | Step 4 miss → Chaos the crit suffix again. Step 5 miss ~15–16 div per attempt with Omen of Light. Step 8 miss → Chaos the prefix again and reapply |
| Stop/sell | Set a stop price before starting |
| Cost/return | **~150 div** at baseline luck. "Buy and fix" route: strip a bad desecration with `[Light]`, Chaos the prefix, Divine; 240-div crafts often fixable for 160–180 div |
| Source | [mmoexp](https://www.mmoexp.com/News/poe-2-0-5-jewel-crafting-guide-how-to-craft-insane-5-mod-endgame-jewels-for-any-build.html); [Master T](https://www.youtube.com/watch?v=GNNkhSENp6Q); [b0b5](https://www.youtube.com/watch?v=xDDbg6FYMgI); [Noob Exile](https://www.youtube.com/watch?v=fbp8qblg0U4); [poe2db Potent Liquid Contempt](https://poe2db.tw/us/Potent_Liquid_Contempt) |
| Basis/Conf. | S + 4× C · MED (the order is corroborated by four independent chapter lists) |
| Variants | b0b5 shows a 3-prefix mirror variant using the suffix-side "+1 Prefix allowed". Scorpius desecrates *first* to reach 4 mods for the fracture. poe2fun's minion jewel never removes Contempt before Ferocity, which conflicts with R1; flag it as missing a step ([poe2fun](https://poe2fun.com/guides/poe2-minion-jewel-crafting-guide)) |

Budget jewel crafting is a volume business. Two creators report it:
- **Belton** reports 5-mod Sapphires "for 5–10 divs each without using expensive mats" and "1100d profit in 1hr" ([YwahcwQF_HE](https://www.youtube.com/watch?v=YwahcwQF_HE)). His steps are not readable.
- **Strat Check** runs Augment/Regal/Exalt → look for mod combos → sell or "Reforge and Repeat" ([ewYzl_2fgz4](https://www.youtube.com/watch?v=ewYzl_2fgz4)).

Maxroll's warning is the encodable rule: regular jewels have no tiers, so **never spend Greater or Perfect currency on them** ([maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)).

**MP-1 · Bulk T15 → T16 waystones** (U4GM paraphrases of a creator video, 0.5.x)

| Field | Value |
|---|---|
| Base | ~50 uncorrupted T15 waystones |
| Targets | ~85% waystone drop chance + ~86% monster effectiveness; T16 via Vaal |
| Steps | 1) Alchemy → rare · 2) Exalt to full (92 Exalts for 50) · 3) `[Chaotic Rarity + Chaotic Quantity + Chaotic Monsters]` Chaos. In 0.5 these omens **exclude** their stat, leaving Effectiveness and Drop Chance. Omens are consumed per Chaos, so do not double-click · 4) Vaal all · 5) Sort |
| On miss | Not stated |
| Stop/sell | T16 ~5.5 div; good T15 sold grouped |
| Cost/return | 6/50 became T16 (12%). 97.9 div gross − ~81 div in = **~16.9 div (~21% return on cost, ~17% margin on sales)**. Omens cost ~0.5 div then and ~0.1–0.18 div on the current snapshot, so margins may now be higher |
| Source | [dstouria/U4GM](https://dstouria.com/blogs/21264/Turn-50-Waystones-into-Profit-U4GM-s-POE2-Crafting-Guide); [s7ty](https://s7ty.com/forums/topic/9/u4gm-guide-get-better-waystone-modifiers-with-three-omens); [poe2db 0.5.0](https://poe2db.tw/us/Version_0.5.0) |
| Basis/Conf. | S · LOW–MED |
| Note | Other target waystones use different omen sets: max Monster Rarity = Effectiveness + Rarity + Quantity; Item Rarity = Effectiveness + Quantity + Monsters |

**MP-2 · Self-use tablet-farming waystone** (maxroll, Sep 2026)

| Field | Value |
|---|---|
| Base | T15 waystone |
| Targets | 90%+ waystone drop chance |
| Steps | 1) Exalt to 6 mods with **regular** Exalts ("DO NOT use … Greater Exalted Orb") · 2) Vaal · 3) Pair with 3 Irradiated Tablets (30–40% waystone quantity + 10–15% effectiveness) |
| On miss | Not stated |
| Stop/sell | Self-use |
| Cost/return | Not stated |
| Source | [maxroll Tablet Farming](https://maxroll.gg/poe2/currency/tablet-farming-strategy) |
| Basis/Conf. | W · HIGH |

**MP-3 · Bulk tablet loop** (maxroll, Sep 2026)

| Field | Value |
|---|---|
| Base | A craftable tablet. The four-mod route requires **Partial Translation and Reverse Transcription**. Each enables rare upgrading and adds one to the two-mod limit. With one passive, use Regal on a magic keeper and stop at three. [Atlas passive text](https://poe2db.tw/us/Tablets) |
| Targets | "Jackpot" mods. Ritual: favour rerolls +1–3. Breach: +1–2 rares on stabilisation (was 1–3 before 0.5.5). Abyss: 2–3 extra rares (was 1–2), "four additional Abysses". Temple: unique monster extra rare mod. Delirium: splinter stack size |
| Steps | 1) Wisdom → Transmute + Augment; keep hits · 2) Alchemy the misses; keep hits · 3) Reforge three eligible rare misses of the same base → identify the result → Exalt only if slots are open, up to four; repeat · 4) Keepers: Regal → Exalt to 4 |
| On miss | Reforge |
| Stop/sell | Sell jackpot combos |
| Cost/return | Cheap currency only. Creator claims: Zilax "53 div in 10 minutes", "300+" and "500+" div |
| Source | [maxroll Tablet Farming](https://maxroll.gg/poe2/currency/tablet-farming-strategy); [poe2db 0.5.5](https://poe2db.tw/us/Version_0.5.5); [bench recipe](https://poe.run/en/poe2/recipes); [Zilax](https://www.youtube.com/watch?v=erXVRlgoWPY) |
| Basis/Conf. | W · HIGH (steps), LOW (profit) |

The profit loops differ mainly in capital and variance. Every creator figure below is self-reported and survivorship-biased.

| Loop | Capital per unit | Reported return | Variance | Best evidence |
|---|---|---|---|---|
| Phys/crit bow (AW-1) | 1–2 div | 4–5 div per bow | Low | T · HIGH |
| Desecration rings (JW-7) | ~5 Ex | "hundreds of div" over volume | High | C · MED |
| Putrefaction armour (AR-7) | ~1.2 div | ~3–3.75 div profit per item | High (5–8 dud streaks) | T · MED |
| Tablets (MP-3) | Exalts | 50–500 div per session (claims) | Medium | W · HIGH steps |
| Waystones (MP-1) | ~1.6 div | ~21% return on cost for the reported batch | Low–medium | S · LOW–MED |
| 5-mod jewel (JL-1) | ~150 div | Not stated; fix-and-flip saves 60–80 div | High | S/C · MED |
| Caster ring (JW-4) | ~100 div | 300–800 div | High | C · MED–LOW |
| Absent amulet (JW-8) | 350–600 div | 850–1,200 div | Very high | S · MED |
| Attack ring (JW-5) | 200–700 div | 400–500 div ("poor profit") | Very high | S · MED |

Three other money themes are **negative-EV or unpriced** and should be shown only as break-even gambles:
- **Orb of Chance.** "The only surefire way to produce a profit with an Orb of Chance is to sell it." Belton spent "12.5 Mirrors" chancing for Mageblood ([maxroll](https://maxroll.gg/poe2/meta/best-unique-items-to-chance); [zY5AwnmRdxw](https://www.youtube.com/watch?v=zY5AwnmRdxw)).
- **Gem double-corruption** via Crystallised Corruption (50/50 destroy) ([MazBro](https://www.youtube.com/watch?v=VzqN7C8Rc74)).
- **0.5.4 Orb of Sacrifice helmet gambling** ([4F9WZGWvyq0](https://www.youtube.com/watch?v=4F9WZGWvyq0)).

## Fifteen cross-cutting mechanics the engine must model

These came up while collecting the recipes and are not covered, or only partly covered, by the deep-dive report. Where they disagree, these notes supersede it: the deep dive told the engine to assume Crystallisation does not steer Alloys, but two independent creators now report that it does.

| ID | Mechanic | Engine rule | Evidence · Conf. |
|---|---|---|---|
| M-1 | **Astrid's Creativity** | Socketed rune: crafted cap 1 → 2. Must be socketed *before* the 2nd crafted mod. Uses an augment socket. Irretrievable but replaceable. ~2.7 div | [poe2db](https://poe2db.tw/us/Astrids_Creativity) · HIGH |
| M-2 | **Augment-socket modifiers** | Serle's Triumph "+1 Suffix Modifier allowed" (socket-bound, ~4.7 div). Sovereign Alloy on weapons "+20–30% effect of socketed augments". Rune of Wisdom +1 spells. Uhtred's Sidereus and Kolr's Hunt unlock Chronomancy (boots) and Marksman (gloves) pools permanently | [poe2db Serle's](https://poe2db.tw/us/Serles_Triumph); [Sovereign](https://poe2db.tw/us/Sovereign_Alloy); [Uhtred's](https://poe2db.tw/us/Uhtreds_Sidereus) · HIGH text; socket-effect stacking >100% LOW |
| M-3 | **Same-family blocking** | Never allow two mods of one family: `IncreaseSocketedGemLevel` (+all, +element, Perfect Sorcery); `IncreasedMana` (Celestial vs flat mana); `IncreasedCastSpeed` (Transcendent vs cast speed). A deliberately placed family member removes that family from later Exalt and Chaos pools | [poe2db Wands](https://poe2db.tw/us/Wands) · HIGH |
| M-4 | **Over-cap persistence** | When a cap-raising mod or rune is removed (Contempt "+1 allowed", Astrid's replaced by another augment), existing mods stay; new additions to the over-cap side fail. Verified in effect for jewels (creator-reported); **one player reports persistence on an Astrid swap**, without a controlled 0.5.5 reproduction ([report](https://www.reddit.com/r/PoECrafting/comments/1uc0zu1/ssf_how_to_best_approach_this_what_would_you_do/)) | [mmoexp](https://www.mmoexp.com/News/poe-2-0-5-jewel-crafting-guide-how-to-craft-insane-5-mod-endgame-jewels-for-any-build.html); [Yuzo](https://www.youtube.com/watch?v=Du2yFPlgX7M) · MED / LOW |
| M-5 | **Liquid Contempt** | Potent Contempt: prefix "+1 Suffix allowed" or suffix "+1 Prefix allowed"; crafted; jewels only. Price removal and the granted side separately. No measured probability for the combined outcome is supplied. Must be removed before Ferocity (R1) | [poe2db](https://poe2db.tw/us/Potent_Liquid_Contempt) · HIGH text, MED behaviour |
| M-6 | **Blocker technique** | Occupy a slot, family or side with a cheap or desecrated mod so random adds and removes hit the wanted side. Remove it later with side omens or `[Light]`. Used in CW-5, CW-6, AR-8, AW-H1, JW-5, JW-6 | ≥6 creators · HIGH as a pattern |
| M-7 | **Desecrate → Exalt → reveal** | An unrevealed mod occupies its slot: later Exalts go elsewhere, and the reveal is chosen with full knowledge. It also counts toward Fracturing's 4-mod minimum and reportedly cannot itself be fractured (1/3 odds instead of 1/4) | AW-5, AR-4, AR-9, CW-4, JW-8 · MED (fracture odds S-only) |
| M-8 | **Mark of the Abyss** | Essence of the Abyss leaves a Mark that a later desecration *replaces*, so no random mod is lost. It doubles as a lock on full items | [poe2db](https://poe2db.tw/us/Desecrated_Modifiers); [Hax](https://www.youtube.com/watch?v=QrQUKDvSYUU) · HIGH |
| M-9 | **Whittling pitfalls** | Removes the lowest *mod level*, with ties random. Unsafe with low-level key mods (+2 minion L41). The Breach prefix (L0) is first only when it is the unique lowest eligible mod. Whittling has no tooltip quality cost. [Whittling and Catalysing tooltips](https://poe2db.tw/us/Omen). Counter: fracture the low-level key mod first. ~12.5 div per use | [maxroll](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); [Randomfightfan](https://www.youtube.com/watch?v=vMe5O52SkYs) · HIGH |
| M-10 | **Catalyst breakpoints** | Cap 20%; 40% with Breach essence or Breach Ring implicit; 60% with both is a creator claim for the ordinary Breach Ring. Catalysing consumes *all* quality. Greater Exaltation gets the bias on mod 1 only. Ordinary catalysts target rings/amulets; refined catalysts target jewels ([tooltips](https://poe2db.tw/us/Catalysts)). ~34% turns +3 into +4 (secondary). Quality can make T2 values look like T1 | [poe2db Breach Ring](https://poe2db.tw/us/Breach_Ring); [Refined Breach Ring, +25% implicit](https://exiledb.com/bases/refined-breach-ring); [maxroll](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); [mmoso](https://www.mmoso.com/news/poe-2-absent-amulet-high-spirit-and-skill-level-crafting) · HIGH / 34% LOW |
| M-11 | **Omen of Putrefaction** | Requires no existing desecrated mod. Replaces *all* mods with up to 6 unrevealed mods and corrupts. Quality, sockets and rarity must be done first. The only R2 exception | [poe2db](https://poe2db.tw/us/Omen_of_Putrefaction) · HIGH |
| M-12 | **Crystallisation on Alloys** | Tooltip names only Perfect/Corrupted Essence, but 電気丸 and the DEADRABB1T/Raekwon summary both say it steers Alloys. Default: allowed, flagged | [note.com](https://note.com/poe2_sat/n/n72ba913bbcad) · MED |
| M-13 | **Side forcing on full items** | "Remove random + add" currencies (Perfect essence, Hysteria, Alloy, Liquid) must remove from the side they add to when that side is full. Count only eligible removable mods, excluding locked ones. A ratio of valuable to removable mods assumes equal removal weights | [maxroll](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2) · HIGH |
| M-14 | **Lord and bone gating** | Lord omens work on weapon and jewellery bones only. Lord mods are L65 (no Gnawed bones). Ancient bones floor at mod level 40. Armour desecrated prefixes come from the base pool only | [poe2db Omen](https://poe2db.tw/us/Omen) · HIGH/MED |
| M-15 | **Corruption and Sanctification** | Ordinary affix crafting stops. Resolve pending Putrefaction reveals at the Well. Check each special currency’s target (e.g. Architect’s on corrupted equipment or jewels, Crystallised Corruption on corrupted skill gems). Apply the explicit socket restrictions for both flags. | [currency tooltips](https://poe2db.tw/us/Stackable_Currency), [Well](https://poe2db.tw/us/Desecrated_Modifiers), [0.5.4 augment restrictions](https://poe2db.tw/Version_0.5.4) · HIGH for eligibility; destruction odds estimated |

## The reject list and its detection checklist

These recipes are outdated or break 0.5 rules. Some keep a salvageable half.

| Recipe (creator · patch) | Violation | Salvage |
|---|---|---|
| Lolcohol +7 Reap staff (0.3) ([xxI6xRlNrxg](https://www.youtube.com/watch?v=xxI6xRlNrxg)) | R3 Recombinator | Use the 0.5.5 version |
| XTheFarmerX PF/LA bows "Essence Cycle" (0.4); starter bow "Essence/Jawbone Cycle" | R1 | Use AW-1 |
| Sportskeeda grenade crossbow step 7 ([link](https://www.sportskeeda.com/mmo/path-exile-2-grenade-crossbow-crafting-guide-early-and-endgame)) | R1, "+6 Battle", omen roles swapped | Steps 1–6 (AW-7) |
| Diztoh "+5 Crit Bow"; Belton +5 Akoyan spear (0.4) | +5 on 1H/bow | None |
| Lolcohol, Moxsy, Woolie, Spicysushi, Diztoh talismans (0.4) | R1, +5 Battle | Generic template |
| Master T +2 projectile quivers; bearbn "Recombinators are BROKEN"; Fubgun "Perfect Quiver"; Proplays 0.4; Diztoh 0.3 quiver | R3, R4, +2 quiver | Hysteria → suffixes → desecration back half |
| FGKorbyn21 "50% MS boots" ([p0ah_YC_ftk](https://www.youtube.com/watch?v=p0ah_YC_ftk)) | R1 (Hysteria + Horror), R4 | Steps before Horror |
| SUPREMEDOG "100% MS boots" ([dQ54IkMNMt8](https://www.youtube.com/watch?v=dQ54IkMNMt8)) | R1 unless fractured essence mods stop counting (untested) | Flag, do not encode |
| XTheFarmerX 0.4 Putrefaction boots (post-Putrefaction steps) | Modifies a corrupted item | Putrefaction part only (AR-7) |
| Master T ES/Spirit chests (0.4); mobalytics CI Vile Robe (3 Perfect essences) | R1, R6 | None without Astrid's (cap 2) |
| Master T "Homogenous Exalt Guide" | R4 | None in league |
| FGKorbyn21 "+2 Melee Gloves" ([ILtTPbw89s8](https://www.youtube.com/watch?v=ILtTPbw89s8)) | R3 | None |
| Forge of Exiles minion helmet | Jawbone on a helmet | Use a Rib |
| ElektroPOE attack rings 0.4; XTheFarmerX "God-tier rarity rings" | Pre-0.5 salvage and essence steps | Structure only |
| mmoexp amulet "Perfect Essence override" sub-step | R1 with Breach present | Remove Breach first |
| maxroll archived waystone guide (0.2) | Removed mod families; inverted Chaotic omens | None |
| Pre-0.5 "Reforging Bench money printer" videos | Omen of Recombination removed | None |
| timesaver.gg 0.5 guide | Wrong bone slots; invented Sanctification behaviour | Do not use as a source |
| PoE1 videos (FGKorbyn21 3.28, RPGIGAN 3.29, CaptainLance9) | Wrong game | None |
| Diztoh Rattling Sceptre (~10 mo), bearbn, Endag sceptres | Pre-0.5 | Re-validate |

The checklist below lets the app lint any imported recipe. Each row is a test on the recipe's simulated `ItemState` after every step.

| Check | Fires when | Action |
|---|---|---|
| C1 crafted count | A step adds a crafted mod beyond the item’s allowance at application time | Reject the new craft. Track an already-over-cap item separately (M-4) |
| C2 Astrid order | A 2nd crafted mod is applied before Astrid's is socketed (e.g. CW-6 as written) | Move socketing earlier only if a legal socket is available at that step; otherwise reject the route |
| C3 desecrated count | A bone is applied while any revealed or pending desecrated mod remains. Putrefaction changes the result of an eligible attempt. A Mark determines the mod replaced on an eligible attempt | Reject |
| C4 removed systems | Removed recombination; unobtainable Omen of Corruption, Greater Annulment, side-Alchemy or side-Coronation in a fresh league; Homogenising outside Standard ([GGG withdrawals](https://www.pathofexile.com/forum/view-thread/3826682)) | Reject (league) |
| C5 level caps | +5 levels on 1H/bow; +6/+7 attack levels on 2H; Battle > +2/+3; quiver projectile > +1 | Reject |
| C6 family clash | Two mods from one family (M-3) | Reject |
| C7 side and slot legality | Abyss-exclusive prefix on body/helmet/gloves/boots; lord omen on an armour or jewel bone; Jawbone on anything other than a rare weapon or rare quiver ([tooltip](https://poe2db.tw/us/Stackable_Currency)) | Reject (prefix reveal of base mods allowed) |
| C8 omen roles | Sinistral ≠ prefix, or a lord ≠ (Liege Amanamu, Sovereign Ulaman, Blackblooded Kurgal) | Correct and warn |
| C9 item state | The proposed action cannot target this Corrupted, Twice Corrupted, Sanctified or Mirrored item | Reject that action. Allow the Well reveal in AR-7. For special currency, check class, enchantment and other requirements (M-15). |
| C10 Whittle hazard | Whittle while a target mod is among the lowest-level eligible candidates; catalyst quality below its intended value before a Catalysing slam | Warn |
| C11 patch provenance | Source older than 0.5.0 (~June 2026), or title claims (+N) exceeding the computed family levels | Flag "re-validate" |
| C12 unverified dependency | Step relies on M-4 Astrid swap, M-7 1/3 fracture, M-12, Diztoh double-crafted tech, or socket effect > 100% | Mark confidence ≤ MED and show it as an assumption |
| C13 price drift | Creator heuristics such as "the omen is half a Greater Exalt" contradicted by live prices | Recompute from the live feed |

## Conclusion

This library shows that 0.5 crafting is far more modular than video titles suggest. About a dozen reusable operators produce nearly every route:
- magic-base purchase or fracture
- guaranteed crafted mod
- omen-steered slam
- blocker
- desecrate-then-reveal
- Whittle or Light loop
- terminal gamble

The item classes differ mainly in their mod families and lord-mod pools. An engine that models those operators, the M-1 to M-15 rules and the C1–C13 lint can generate and price the recipes itself rather than hard-coding creator videos. That matters with 1.0 eleven days away. The economics also favour cheap, near-deterministic routes plus volume gambles over chase crafts: perfect attack rings and amulets roughly break even once Whittle and Light costs are priced in.

The largest remaining risk is not missing recipes but **unverified hinges** that decide whether whole families of routes are legal or efficient. Four stand out:
- whether a 2nd crafted mod survives replacing Astrid's Creativity
- whether unrevealed mods are fracture-proof
- whether Crystallisation steers Alloys
- what Diztoh's "double crafted mod" tech is

Each can be settled in-game in minutes, and each should be a first-week 1.0 test before the advisor presents any dependent card as more than MED confidence. The next research pass should also unblock mobalytics, imgur and the official forum, where Belton's and Bigdaddy's written step text sits.
