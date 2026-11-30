# PoE2 Caster Weapon Crafting Recipes (Wands, Staves, Foci, Sceptres): live 0.5.x, researched 2026-11-30

> **Scope and method.**
> - **Mod data:** poe2db.tw item-class pages (Wands, Staves, Foci, Sceptres) were downloaded with curl. The `ModsView` JSON was parsed for every mod's tier, mod level, spawn weight, side (prefix/suffix) and mod family. Alloy, rune and essence item pages were read the same way. Prices are poe2db's "US Realm Economy 24h value" as fetched on 2026-11-30.
> - **Recipes:** recipes come from YouTube search-result metadata (titles, channels, description snippets, chapter titles), one complete written guide (note.com, Japanese, translated here), and two mmoexp.com articles that summarise creator videos.
> - **Limits:**
>   - Video transcripts and watch pages were not accessible, so each step order comes from chapter titles plus the written sources.
>   - **mobalytics.gg** (Bigdaddy's written +7 wand guide, the paintmaster guide) and **pathofexile.com forum** are behind Cloudflare and could not be fetched. WebFetch also could not resolve them.
>   - Reddit is blocked.
>   - YouTube "Nmo ago" dates are relative to 2026-11-30. "5mo ago" ≈ late June/early July 2026 (0.5.0–0.5.2, "Return of the Ancients / Runes of Aldur"). "1–2mo ago" ≈ Sept–Oct 2026 (0.5.5 "Forbidden Rites" event).
> - **Rules baseline** comes from `currencies_verified.md` / `strategies_verified.md`:
>   - 1 crafted mod and 1 desecrated mod per item.
>   - Alloys and Perfect Essences are "remove random + add guaranteed crafted mod".
>   - Recombinator removed.
>   - Homogenising omens are Standard-only.
>   - Omen of Corruption is unobtainable.

## Q1. Wand recipes (+levels to spell skills, cast speed, spell crit), budget to mirror tier

### Takeaway
Every 0.5 wand recipe found is built the same way:
1. Get a **natural T1 "+5 to Level of all [Element] Spell Skills" suffix**, usually fractured.
2. Fill the remaining affixes with Greater Essence, omen-steered Exalts or Alloys.
3. Add **Celestial Alloy** (prefix: +142–188 mana **and +1 to all Spell Skills**) and **Hedgewitch Assandra's Rune of Wisdom** (+1 to all Spell Skills, augment socket). That gives the standard "+7 wand".
4. Finish with a desecrated mod via Preserved/Ancient Jawbone.

**Astrid's Creativity** (a rune that allows a 2nd crafted mod) is the 0.5 enabler for using two alloys/essences. High-end "+8/+9/+11/+12" wands stack more augment-socket effects (Legacy of Lifesprig +2, Sovereign Alloy socket effect, Serle's Triumph extra suffix) and corruption enchants.

### Cited Findings

**Wand mod facts every recipe depends on** (VERIFIED from parsed data, [poe2db Wands](https://poe2db.tw/us/Wands)):

*Spell level suffixes*
- "+# to Level of all Spell Skills" is a **suffix**. Tiers: +1 L5 w200, +2 L25 w150, +3 L55 w100, +4 **L78** w50 (T1).
- "+# to Level of all Fire/Cold/Lightning/Chaos/Physical Spell Skills" are **suffixes**. Tiers: +1 L2 w1000, +2 L18 w750, +3 L36 w500, +4 L55 w250, **+5 L81 w100** (T1). **Needs ilvl 81.**
- All of these, plus Perfect Essence of Sorcery (+3 on wand), share mod family `IncreaseSocketedGemLevel`. They are **mutually exclusive**: you cannot stack natural +all spells with natural +lightning spells or with Perfect Sorcery.

*Celestial Alloy*
- Wand mod: prefix, family **`IncreasedMana`**, "+(142–188) to maximum Mana, +1 to Level of all Spell Skills". Price 9.93 div ([poe2db Celestial Alloy](https://poe2db.tw/us/Celestial_Alloy)).
- Because it shares the flat-mana family, it **cannot coexist with a natural flat-mana prefix**. It is also why creators say it "blocks mana" from later exalts.

*Other prefixes*
- Natural flat mana prefix: T1 +150–164 at L70, weight 1000 per tier. It is the main "bad prefix" that exalts hit.
- % Spell Damage: T1 105–119% L80 w50; T2 90–104 L70 w100; T3 75–89 L60 w200.
- Hybrid Spell Damage + Mana: T1 45–49% / +42–45 L80.
- Elemental % (Fire/Cold/Lightning/Chaos/Spell Physical): T1 105–119 L81 w50.
- "Gain % of Damage as Extra [Element]": T1 28–30% L80 w500.

*Other suffixes*
- Cast Speed: T1 33–35% L80 w250; T2 29–32 L70 w500; T3 25–28 L60 w1000.
- Spell Crit Chance: T1 60–73% L76 w125; T2 54–59 L59 w250; T3 47–53 L41 w500.
- Crit Spell Damage Bonus: T1 35–39% L73 w125.

*Alloys, essences, desecrated mods and runes*
- Transcendent Alloy (wand/focus): suffix, family `IncreasedCastSpeed`, 26–31% Cast Speed + 7–11% of Elemental as Extra Cold. About 0.8 div (1 div = 1.28 alloys) ([poe2db](https://poe2db.tw/us/Transcendent_Alloy)). It **conflicts with a natural cast-speed suffix**, since both are in the same family.
- The Runebinder's Alloy (wand): suffix, "+1 to Limit for Elemental Skills". Mystic Alloy: suffix, +1 max Elemental Infusions.
- Greater Essences on wand:
  - Sorcery: 75–89% Spell Damage, prefix
  - Seeking: 47–53% Spell Crit, suffix
  - Alacrity: 25–28% Cast Speed, suffix
- Wand desecrated pool (all L65; 15 groups):
  - Prefixes: Amanamu's 55–64% Spell Damage + 55–64% Minion Damage; 74–89% Elemental Damage; 74–89% Spell Damage with Life-cost spells; Invocated Spells 75–89%; 21–25% Damage as Extra Physical.
  - Suffixes: Spell AoE 8–16%; Cast Speed on Full Mana 26–36% (Kurgal); Cast Speed per different spell 3–5% (Kurgal); "Hindered" debuffs; Break Armour.
  - **No "+1 to Level of all Skills" desecrated mod is listed for wands** ([poe2db Wands](https://poe2db.tw/us/Wands)).
- Augment-socket items for wands:
  - Hedgewitch Assandra's Rune of Wisdom: "Wand or Staff: +1 to Level of all Spell Skills", requires level 50. About 12.6 Ex ([poe2db](https://poe2db.tw/us/Hedgewitch_Assandras_Rune_of_Wisdom)).
  - Legacy of Lifesprig (an Aldur's Legacy item): "Wands: +2 to Level of all Spell Skills", requires level 65 ([poe2db](https://poe2db.tw/us/Legacy_of_Lifesprig)).
  - Astrid's Creativity (Rune): "All Equipment: Can have 1 additional Crafted Modifiers". Drop level 65, about 2.74 div ([poe2db](https://poe2db.tw/us/Astrids_Creativity)).
  - Serle's Triumph (socket-bound): "All Equipment: +1 Suffix Modifier allowed". About 4.71 div ([poe2db](https://poe2db.tw/us/Serles_Triumph)).
  - Sovereign Alloy: "Weapons: (20–30)% increased effect of Socketed Augment Items". About 4.27 div ([poe2db](https://poe2db.tw/us/Sovereign_Alloy)).
- Corruption (Vaal) wand mods: +1 to Level of all [Element] Spell Skills (implicit/enchant). The upgraded corruption version is +2, reached via Yaomac's Orb of Sacrifice on a weapon ([poe2db Wands](https://poe2db.tw/us/Wands); currencies_verified.md).

---

#### Recipe W1: "Mid-tier +5 element / cast speed / spell crit wand" (Astrid + Transcendent). FULL WRITTEN RECIPE
- **Source:** 電気丸 (Denkimaru), "【POE2】ワンドクラフト（超越合金・クリ率）【0.5】", note.com, **2026-07-04**, patch 0.5 (Runes of Aldur league). [note.com](https://note.com/poe2_sat/n/n72ba913bbcad). Translated by me.
- **Item:** Wand (cold in the example; any element works). Item level ≥81 is needed for +5 element (implied by mod data; the author does not state the ilvl).
- **Target:**
  - Suffixes: +5 [Element] Spell Skills; Cast Speed (Transcendent Alloy); Spell Crit (Greater Essence of Seeking; the author calls it "T3", 47–53%).
  - Prefixes: 2 random exalted prefixes, plus 1 desecrated prefix (Elemental Damage 74–89%).
- **Steps:**
  1. **Buy a Magic wand** with +5 [Element] Spell Skills and, ideally, a strong prefix (spell damage / extra damage). Prefixes have "a 2/3 chance to survive to the end" because a later alloy removes a random prefix. If the magic wand has only the +5 mod, add a prefix first with a **Perfect Orb of Augmentation**.
  2. **Greater Essence of Seeking.** Magic→Rare with guaranteed Spell Crit 47–53%. This is crafted mod #1.
  3. Activate **Omen of Greater Exaltation + Omen of Sinistral Exaltation**, then use a **Greater Exalted Orb**. This adds 2 prefixes, filling 3/3.
     - The author calls this "the biggest luck element". Good prefixes make the item valuable. Bad ones can make it sell below cost, though "on average it usually exceeds cost".
     - (The JP term "高貴" is read here as Exalted. Regal cannot apply to a rare, so Exalt is the only consistent reading.)
  4. Socket **Astrid's Creativity** in the augment socket to allow a 2nd crafted mod. Activate **Omen of Sinistral Crystallisation**, then apply **Transcendent Alloy**.
     - The alloy removes a random **prefix** (the suffixes are protected) and adds the Cast Speed + Extra Cold suffix.
     - You hope it removes the flat-mana prefix. In the author's run it removed "added fire damage" instead and he continued anyway.
  5. Activate **Omen of the Sovereign** (Ulaman), then use a **Preserved Jawbone** and reveal at the Well of Souls.
     - "Elemental Damage" appears as an option "almost 100%" of the time. Exception: if the wand already has Lightning/Cold Damage %, Elemental Damage cannot appear (spell damage is fine).
     - In that case, use Omen of Abyssal Echoes or an Ancient Jawbone to improve the options.
- **Cost:** the wand base plus about 5 div, "under 6 div of materials total; most cost is the magic base" (2026-07-04, Runes of Aldur).
- **Stop/sell:** after step 3, price-check. The author gives a trade-search weighting method.
- **Rule check:** consistent with 0.5. Two crafted mods (Essence + Alloy) are allowed only because of Astrid's Creativity. **The note that Crystallisation omens steer alloys is the creator's claim.** poe2db's omen text says "Perfect or Corrupted Essence". A separate source (mmoexp summary of DEADRABB1T/Raekwon) also says "Alloys work with omens despite the item descriptions not stating this explicitly." Two independent sources agree.
- **Confidence:** HIGH for the step list (complete written source). MEDIUM for the economics (single creator).

#### Recipe W2: "+7 [Element] Spell wand" (Bigdaddy method: fracture +5, Transcendent, Jawbone + Echoes)
- **Source:** Bigdaddy:
  - "0.5 How to make a +7 Lightning WAND! NEW GIGA Wand Guide!" [YouTube 3Ux1lq8OaFk](https://www.youtube.com/watch?v=3Ux1lq8OaFk), about 5mo ago (0.5.0–0.5.2)
  - companion written guide [mobalytics +7 wand guide](https://mobalytics.gg/poe-2/profile/bigdaddygaming/guides/0-5-7-wand-crafting-guide) (not fetchable; content from search-engine summary)
  - earlier "0.5 EASY GIGA Wand Craft! (Deterministic 6 mod Item)" [YouTube od77Nt0P7Qw](https://www.youtube.com/watch?v=od77Nt0P7Qw)
- **Item:** **ilvl 81 Dueling Wand**, as stated in the guide summary.
- **Steps** (per the search-engine summary of the mobalytics guide; order partly inferred):
  1. Get the +5 Lightning Spell suffix plus 2 other mods.
  2. **Desecrate with a Jawbone to create a 4th mod**, because Fracturing needs ≥4 mods. Fracture: "gives you a 1 in 3 chance to land the fracture". That implies the unrevealed desecrated mod cannot be fractured. This is UNVERIFIED rule behaviour.
  3. Fill suffixes with omens and **Transcendent Alloy**. The guide notes "patch 0.5.3 Transcendent Alloy can once again be applied to Foci and Wands".
  4. Finish prefixes with **Preserved Jawbone + Omen of Abyssal Echoes** for "a cheaper +6 route", or a costlier +7 route (Celestial Alloy + Rune of Wisdom; see W3).
- **Search summary source:** [WebSearch summary of mobalytics guide](https://mobalytics.gg/poe-2/profile/bigdaddygaming/guides/0-5-7-wand-crafting-guide)
- **Confidence:** MEDIUM. The video and guide exist and the summary is consistent with the mod data, but the full step text was not read.

#### Recipe W3: "+7 all-spells / element wand" (Celestial Alloy + Rune of Wisdom); multiple creators
- **Sources** (all titles/metadata only):
  - Diztoh, "⚡ Step-by-Step +7 All Spells Dueling Wand Craft", about 5mo ago, [YouTube QG5r7zWEEKU](https://www.youtube.com/watch?v=QG5r7zWEEKU); TikTok summary of the same: "ritual omens, exalted and chaos slams, Celestial Alloy for spell skill levels, and a Rune of Wisdom socket for an additional +1" ([TikTok](https://www.tiktok.com/@diztoh/video/7652389308975877407))
  - DivLite, "+7 SPELL SKILLS WAND Craft Guide | 0.5.2 new tech | OP cheap craft" [YouTube XZyrv7q9d80](https://www.youtube.com/watch?v=XZyrv7q9d80)
  - ChibaTTV [UgMJwAX7hOg](https://www.youtube.com/watch?v=UgMJwAX7hOg)
  - Warlug [RInHsDDvtx0](https://www.youtube.com/watch?v=RInHsDDvtx0)
  - Icesly, "Budget-Friendly +7 Level Wand | 0.5.5" [gtxAqZfCxxI](https://www.youtube.com/watch?v=gtxAqZfCxxI), about 2mo ago
  - POE SLAVE (Thai), "Wand/Staff +7 Level Budget Version" [fbPnPU2Q358](https://www.youtube.com/watch?v=fbPnPU2Q358)
- **Level math (VERIFIED from poe2db):** natural T1 +5 [Element] (suffix) + Celestial Alloy +1 all spells (prefix, crafted) + Rune of Wisdom +1 (augment) = **+7 to the element's spells** (+2 to other spells).
  - "+7 **all** spells" would need +4 all spells natural T1 (L78) + 1 + 1 = +6. A literal "+7 all spells" therefore needs another source, such as a corruption enchant or Legacy of Lifesprig (+2, wand-only).
  - Creators' "+7 all spells" titles probably count element-specific levels. **Flag for the app:** compute levels per family, not from titles.
- **Generic step order** (consensus of W1/W2/W4 chapters):
  1. Base with fractured or naturally rolled +5 element.
  2. Fill suffixes (Essence of Seeking/Alacrity, or Transcendent).
  3. Prefixes via Greater/Perfect Exalt with Sinistral + Greater Exaltation omens.
  4. Celestial Alloy (Sinistral Crystallisation to remove a prefix, ideally the mana roll). Astrid's Creativity is needed if another crafted mod is already present.
  5. Desecrate the last slot.
  6. Socket the Rune of Wisdom. It competes with Astrid's Creativity for the augment socket unless the wand has 2 sockets (see Gaps).
- **Confidence:** HIGH that Celestial + Rune of Wisdom is the +7 mechanism (≥3 creators plus verified item text). MEDIUM on exact order.

#### Recipe W4: "Budget and mid/high BiS wand" (XTheFarmerX)
- **Source:** XTheFarmerX, "How To Craft Your Mid Budget and High End BiS Wands For STUPIDLY CHEAP!", 81.9k views, about 5mo ago ([YouTube SlwiQGb5l4U](https://www.youtube.com/watch?v=SlwiQGb5l4U)).
- **Chapters:**
  - Budget Wand 0:57–5:20
  - Expensive Wand: 1st Mod 5:20, 2nd Mod 6:45, 3rd Mod 7:10, 4th Mod 8:45
  - Desecration 10:56
  - Price Check 12:05
- **Encodable skeleton:** 4 sequential mod additions, then desecration as the final mod. Per-step currency is not visible in the metadata.
- **Confidence:** LOW for details (chapters only).

#### Recipe W5: "Clean prefixes / clean suffixes / alloys" profit wand (Keyson, "made 1,000 div")
- **Source:** Keyson, "The Wand Craft That Made Me 1,000 Divines This League", about 2mo ago (0.5.5) ([YouTube GIC4XF0715s](https://www.youtube.com/watch?v=GIC4XF0715s)).
- **Chapters:** Disclaimers 0:41 / Base 2:00 / **Clean prefixes** 5:06 / **Clean suffixes** 8:30 / **Alloys** 9:15 / Finish 10:51 / 2nd wand 16:30.
- **Encodable skeleton:**
  1. Buy base.
  2. Remove bad prefixes (Sinistral Erasure Chaos or Sinistral Annulment implied).
  3. Remove bad suffixes.
  4. Apply alloys.
  5. Finish.
- **Confidence:** LOW for details.

#### Recipe W6: "Deterministic 6-mod GIGA wand/staff" (Ame_on, "FIXED" version)
- **Source:** Ame_on, "FIXED |Poe2 0.5| New, GIGA craft for any wands/staves!", about 5mo ago ([YouTube 54w0Mnrg4ok](https://www.youtube.com/watch?v=54w0Mnrg4ok)).
- **Chapters, which give the step order:**
  1. Fracture + chaos (1:23)
  2. x2 Slam Prefix (2:05). Greater Exaltation + Sinistral implied.
  3. Transcendent 1/3 (2:30). The 1/3 presumably means the alloy removes the wanted mod 1 time in 3.
  4. 1 craft rune (6:17). Astrid's Creativity.
  5. Remove prefix (6:40)
  6. **Mana desecrate** (7:32)
  7. x2 perf ex slam (8:07)
  8. Remove desecrate (8:38). Omen of Light + Annul implied.
  9. Desecrate (10:42)
  10. slam mana+1 (11:06). Celestial Alloy.
  11. Last step (11:42)
- **Interpretation (INFERENCE):** a mana-family desecrated mod is used as a temporary **blocker** so that Perfect Exalts cannot hit flat mana. The blocker desecration is then removed (Omen of Light) and re-desecrated, and Celestial is added last. The one-desecrated-mod limit is respected at each step, since the first is removed before the second.
- **Confidence:** LOW–MEDIUM (chapters only; logic consistent with verified mod families).

#### Recipe W7: "+8 Dueling Wand" (Yuzo TV, two Astrid/alloy layers + Legacy runes)
- **Source:** Yuzo TV, "How I Craft +8 Dueling Wands, Step by Step", about 2mo ago (0.5.5) ([YouTube Du2yFPlgX7M](https://www.youtube.com/watch?v=Du2yFPlgX7M)).
- **Chapter order:**
  1. **Perfect Regal**
  2. Desecration
  3. Aldur's Legacy TLDR
  4. **2x Greater Exalted**
  5. **Runebinder's Alloy (+1 to Limit)**
  6. **Astrid's Creativity ("Allow one more Crafted modifier")**
  7. **Celestial Alloy (+1 to All Spells)**
  8. Reveal 1st Desecration
  9. **Rune of Wisdom (+1 to All Spells)**
  10. Reveal 2nd Desecration
  11. **Omen of Whittling**
  12. Soul Core of Malediction (+1 to All Curses)
  13. Runeseeker's Call Runic Fork (a separate item)
  14. **2x Sanctify (Omen of Sanctification)**
- **Notes:**
  - Two desecration reveals implies a desecrated mod was removed (Whittling Chaos removes the lowest-level mod) and redone. Desecrated mods are L65; Whittling targets the lowest mod level. Treat as INFERENCE.
  - Sanctify ends the craft (item can no longer be modified). That makes it a "stop point".
  - The source of the +8 is not fully visible. Likely +5 natural + Celestial +1 + Rune of Wisdom +1 + one more (corruption enchant, or a socket-effect boost). UNVERIFIED.
- **Confidence:** LOW–MEDIUM.

#### Recipe W8: "+8 wand under 100 div" (Belton) and the "+12 Skill Level Wand" secret craft
- **Sources:**
  - Belton, "How to Craft an Early League End Game +8 Wand For Under 100d | PoE 2 0.5.5", about 2mo ago, written instructions at imgur.com/a/sVgJuHD (not fetched) ([YouTube j0FeuX0NZQI](https://www.youtube.com/watch?v=j0FeuX0NZQI))
  - Belton, "+12 Skill Level Wand | Secret Craft Revealed Part 2 | PoE 2 0.5", about 4mo ago (Part 1: youtu.be/Tt7DBsX36dc; description promises "Step by Step Instructions") ([YouTube C1CBFLFr7I4](https://www.youtube.com/watch?v=C1CBFLFr7I4))
  - Belton, "How I Crafted a Perfect LEGACY Spellslinger Mirror Wand", forum mirror thread view-thread/3964518 (Cloudflare-blocked) ([YouTube Xgogex7Mts4](https://www.youtube.com/watch?v=Xgogex7Mts4))
- **Cost:** under 100 div for +8 (0.5.5 early league).
- **Confidence:** LOW for steps (not readable). Belton is a reputable mirror-tier crafter, so these should be fetched if imgur or the forum become reachable.

#### Recipe W9: "Mirror tier +11 wand via socket-effect tech" (summary article, creator not named)
- **Source:** mmoexp.com, "PoE 2 0.5 Wand Crafting Guide: Secret Tech for the Best Meta Build Weapon", page metadata 2026-11-16. It is an RMT-seller summary of an unnamed video and should be cross-checked ([mmoexp](https://www.mmoexp.com/News/poe-2-0-5-wand-crafting-guide-secret-tech-for-the-best-meta-build-weapon.html)). Elyxir carries a similar article ([elyxir.gg](https://www.elyxir.gg/guide/path-of-exile-2/path-of-exile-2-wand-crafting-guide-how-the-new-socket-effect-tech-creates-chase-tier-caster-weapons)).
- **Claimed mechanism:**
  - An Aldur's Legacy rune gives "increased effect of socketed runes (75% at max roll)". **Sovereign Alloy** (suffix) gives 20–30% increased effect of socketed augments, "minimum 25% required".
  - Together these exceed 100%, which doubles the augment effect, so "the plus one suffix [Serle's Triumph] into plus two suffixes".
  - The result is "an eight-mod wand: five suffixes and three prefixes with multiple crafted modifiers".
- **Steps:**
  1. Socket the effect rune and Sovereign Alloy.
  2. Socket Serle's Triumph (now effectively +2 suffixes).
  3. Optionally add Astrid's Creativity, allowing "three total crafted modifiers".
  4. Remove the socket-effect mods after use.
  5. **Double-corrupt** (Vaal, then Architect's Orb). This gives a 50% chance to add an enchant (+1 to a damage-type's skills).
  6. Use **Orb of Sacrifice** (Yaomac's, weapon). Ideal outcome: it removes the 30% socket-effect suffix and upgrades the +1 enchant to +2.
  7. Alternative: sanctify instead of corrupting.
- **Rule check:**
  - Serle's Triumph text (+1 suffix allowed) and Sovereign Alloy text are VERIFIED.
  - The ">100% effect → doubled" interaction is UNVERIFIED.
  - Architect's Orb destroys the item on failure, 50/50 (maxroll, in currencies_verified.md). This is the brick point.
- **Confidence:** LOW (secondary aggregator, unnamed source).

#### Recipe W10: other wand videos (metadata only; for the app's "see also" links)
- Hexxat Gaming, "+9 All Spells Wand | 0.5.5", about 1mo ago, "after failing my first attempt at a Mirror-tier wand" ([tCtVIVyvP08](https://www.youtube.com/watch?v=tCtVIVyvP08)).
- SaVeQ, "How I made 1100 Divines Crafting Wands" ([0B90htNIg-M](https://www.youtube.com/watch?v=0B90htNIg-M)).
- Zen_M, "How To Craft The Best Wand And Staff in 0.5":
  - Chapters: Start Of The Craft / Finishing Suffixes / **Blocking Mana** / Finishing Prefixes / Runes / Price Checking / Fractured Version ([46vgbYkuDhk](https://www.youtube.com/watch?v=46vgbYkuDhk))
  - Zen_M "Ultimate Casters Crafting Guide" (Wand 8:30, Focus 16:16) ([5478cGt9h9k](https://www.youtube.com/watch?v=5478cGt9h9k))
- ErrDeawMa (Thai), 0.5 basic wand ([agET6j-KlAQ](https://www.youtube.com/watch?v=agET6j-KlAQ)):
  - Chapters: Astrid's Creativity → Add Alloy → Add last prefix → **Abyss mod for suffix**.
  - This is the same skeleton as W1 but with the desecration on the suffix side (Dextral Necromancy implied).
- D3lebronjames, "0.55 Arc Totem Cost efficient wand crafting guide" ([0Go5P1cGYjE](https://www.youtube.com/watch?v=0Go5P1cGYjE)).
- TempOH, Grim Pillars Infernalist wand ([dSuPvzZ5U1I](https://www.youtube.com/watch?v=dSuPvzZ5U1I)).
- Diztoh, "How to Craft 'Easy' Wands" (about 6mo ago, possibly 0.4; check) ([CD101vXp5HM](https://www.youtube.com/watch?v=CD101vXp5HM)).

### Inferences
- **Engine rules to encode for wands:**
  - (a) `IncreaseSocketedGemLevel` exclusivity. Natural +all, natural +element and Perfect Sorcery are one family.
  - (b) Celestial Alloy is in the `IncreasedMana` family, a prefix. It is illegal if a flat-mana prefix exists, and once present it blocks flat-mana exalt hits.
  - (c) Transcendent conflicts with natural Cast Speed (`IncreasedCastSpeed` family). So choose either Transcendent **or** Essence of Alacrity / natural cast speed.
  - (d) A 2nd crafted mod requires Astrid's Creativity in an augment socket.
- **Budget ladder** (0.5.5 prices from poe2db 2026-11-30):

  | Tier | Recipe | Cost |
  |---|---|---|
  | Budget | +5 element magic base → Greater Essence (Seeking or Alacrity) → Greater Exalt (+Greater/Sinistral Exaltation omens) → Preserved Jawbone | base + ~1–3 div |
  | Mid | W1 (Astrid 2.7 div + Transcendent ~0.8 div + omens) | base + ~5–6 div |
  | +7 | + Celestial Alloy (~10 div) + Rune of Wisdom (~12.6 Ex) | — |
  | High/mirror | Legacy of Lifesprig (+2), Serle's Triumph (4.7 div), Sovereign Alloy (4.3 div), Sanctify or double-corruption | 100 div to mirror |

### Gaps
- **Augment socket count on wands.** Several recipes socket both Astrid's Creativity and Rune of Wisdom/Legacy. Artificer's Orb adds "an Augment Socket", but the max number of sockets on a wand was not verified. Per currencies_verified.md, Vaal on wand/staff gives quality, not a socket.
- **Fracture-with-unrevealed-desecrated** "1 in 3" odds: still UNVERIFIED (also flagged in strategies_verified.md).
- **Whether Crystallisation omens officially affect Alloys:** supported only by two creator claims, not tooltip text.
- Full step text for Bigdaddy (mobalytics), Belton (imgur/forum) and Diztoh was not readable: Cloudflare-blocked, with transcripts CAPTCHA-blocked.
- Costs in videos (e.g., Belton's "<100d") are from titles. Per-step currency counts were not available.

## Q2. Staff recipes (+spell levels, cast speed, crit, mana stacking, plant/physical, Reap)

### Takeaway
Staves have a much bigger level ceiling than wands:
- Natural T1 "+7 to Level of all [Element] Spell Skills" suffix (L81).
- "+(5–6) all Spell Skills" (L78).
- Perfect Essence of Sorcery +5.
- Celestial Alloy +1 and Rune of Wisdom +1 also apply.

The standard 0.5 high-end route:
1. Buy or fracture a **+7 element staff**.
2. Chaos-spam a suffix (crit).
3. Celestial Alloy with a Crystallisation omen.
4. Double Perfect-Exalt the prefixes.
5. Transcendent Alloy for cast speed (Astrid's Creativity for the 2nd crafted mod).
6. Desecrate a final suffix: crit by brute force with Omen of Light, or the Ulaman "cast speed on Low Life" via Omen of the Sovereign.

### Cited Findings

**Staff mod facts** (VERIFIED, [poe2db Staves](https://poe2db.tw/us/Staves)):

*Spell level suffixes*
- +all Spell Skills: +2 L5, +3 L25, +4 L55, **+(5–6) L78** w50.
- +[Element] Spell Skills: +1 L2, +2 L18, +(3–4) L36, +(5–6) L55 w250, **+7 L81 w100**.
- Perfect Essence of Sorcery gives **+5** all spells on staves (crafted, same family).

*Other suffixes*
- Cast Speed: T1 50–52% L80 w250; T2 44–49 L70; T3 38–43 L60.
- Spell Crit: T1 90–109% L76 w125.
- Crit Spell Damage Bonus: T1 53–59% L73.

*Prefixes*
- Flat mana: T1 +299–328 L70, weight 1000 each tier.
- "Gain % as Extra [Element]": T1 55–60% L80.
- Hybrid Spell Damage + Mana: T1 89–98% / +83–90 L79.

*Alloys and desecrated mods*
- Transcendent Alloy on staff: 39–47% Cast Speed + 11–16% Elemental as Extra Cold.
- Celestial Alloy on staff: +142–188 mana +1 all spells (prefix, `IncreasedMana` family).
- Staff desecrated pool:
  - Prefixes: 40–50% Damage as Extra Chaos; **+35–50 Spirit**; 148–178% Spell Damage with Life-cost spells; 4–5% Spell Damage per 100 max Mana; 4–5% per 100 max Life; +1–2 Elemental Infusions (Kurgal); 40–64% Damaging Ailment magnitude.
  - Suffixes: **30–40% Cast Speed on Low Life ("of Ulaman")**; +20–25% Block; Archon buff duration/recovery; 25–35% Spell Mana cost to Life; Puppet Master stacks; 25–35% chance for spells to fire additional projectiles.
  - **Desecrated mods have no crit suffix** in this pool. So the "desecrate until crit appears" step (below) depends on reveal options that "may include base modifiers" (poe2db community note in currencies_verified.md).

---

#### Recipe S1: "Ultra Endgame Staff, deterministic route (~200 div)" (DEADRABB1T + Raekwon)
- **Source video:** DEADRABB1T and Raekwon, "How to Craft Ultra Endgame Staves in POE2 0.5 - Staff Crafting Guide feat. @raekthechef", 61k views, about 5mo ago ([YouTube 7q9IeMbCppQ](https://www.youtube.com/watch?v=7q9IeMbCppQ)).
- **Step text source:** an mmoexp summary article (metadata 2026-11-16; it describes "the crafters in the conversation", which matches this video's format) ([mmoexp staff guide](https://www.mmoexp.com/News/poe-2-guide-how-to-craft-a-high-end-staff-two-paths-using-essences-omens-and-the-well-of-souls.html)). The attribution to this specific video is my INFERENCE.
- **Item:** Staff with a **fractured "+7 to Level of all [Element] Spell Skills"**. Bought at 8 div, which rose to ~20 div. Needs ilvl ≥81 for the +7 tier.
- **Steps:**
  1. **Chaos Orb spam** until an adequate **Spell Crit** suffix appears. "Tier 3 or Tier 2 … is sufficient."
  2. Activate **Omen of Dextral Crystallisation**, then apply **Celestial Alloy**.
     - The article says Dextral (suffix). However, Celestial adds a **prefix**, and on a full item an essence/alloy should remove from the same side it adds to. **Possible error in the article.** The guide's own logic is that Celestial "also blocks mana modifiers from appearing on prefixes".
     - Encode as: Crystallisation omen choosing which side loses a mod; ensure the fractured +7 and crit survive.
  3. **Perfect Exalted Orb ×2** to fill prefixes. Wanted: Spell Damage or Spell Physical Damage ("double slam on prefixes").
  4. **Regular Exalted Orb**: adds a random suffix, which serves as a sacrificial slot.
  5. **Omen of Dextral Crystallisation** + **Transcendent Alloy**: removes the sacrificial suffix and adds Cast Speed + extra Cold.
  6. Socket **Astrid's Creativity**, needed for the 2nd crafted mod (Celestial + Transcendent). Order in the article: after Transcendent. **Rule check:** Astrid's must be socketed *before* applying the 2nd crafted mod, so encode it before step 5.
  7. **Desecrate repeatedly until Spell Crit appears**, using an **Omen of Light** + Annul to remove each failed desecrated mod. This is "the highest cost" step.
- **Result:** estimated 700–800 div.
- **Rule check:** 1 desecrated mod at a time is respected via Omen of Light. 2 crafted mods are respected via Astrid's.
- **Confidence:** MEDIUM. The video is popular, but the step text comes from a secondary summary with at least one side-mixup.

#### Recipe S2: "Cheaper gamble staff (~30–40 div)" (same source)
- **Source:** [mmoexp staff guide](https://www.mmoexp.com/News/poe-2-guide-how-to-craft-a-high-end-staff-two-paths-using-essences-omens-and-the-well-of-souls.html), DEADRABB1T/Raekwon content.
- **Materials:** fractured +7 base, Chaos Orbs, 1 Celestial Alloy (~10 div), Exalts and Perfect Exalts.
- **Steps:**
  1. **Block mana**: add a desirable prefix so mana cannot appear later.
  2. **Celestial Alloy targeting a prefix**, with Sinistral Crystallisation. This removes the blocker prefix.
  3. **Perfect Exalt ×2** on prefixes (Spell Damage / Spell Physical).
  4. For low-life builds: **Omen of the Sovereign + Jawbone** guarantees an Ulaman mod. "Only two Ulaman modifiers exist" on staves, so the outcome is cast speed on Low Life.
  5. Optional: **Serle's Triumph** (+1 suffix allowed) for 4 suffixes (crit + cast speed + low-life cast speed + level).
- **Rule check:** the poe2db staff desecrated list shows "of Ulaman" Cast Speed on Low Life. Only Ulaman suffix found in my filtered dump; full count not verified.
- **Confidence:** MEDIUM.

#### Recipe S3: "Don't Waste Divines Crafting Your Caster Staff" (anime princess); strong chapter-level recipe
- **Source:** anime princess, 65k views, about 5mo ago ([YouTube 57b_nMU9Hyk](https://www.youtube.com/watch?v=57b_nMU9Hyk)).
- **Chapter order:**
  1. Choosing the Correct Base (1:06)
  2. **How to Hit the Fracture** (3:15)
  3. **Chaos Spamming the First Mod** (4:20)
  4. **Guarantee Cast Speed** (6:00). Essence of Alacrity, or Transcendent Alloy.
  5. **Block Mana in Prefixes** (6:50). Celestial Alloy.
  6. **Perfect Exalt Slams** (7:24)
  7. **Final Mod with Ancient Jawbone** (8:18). Ancient = min mod level 40.
- **Confidence:** MEDIUM. The chapters match S1/S2 almost exactly. This is a 3-source consensus on: fracture → chaos a mod → guaranteed cast speed → Celestial blocks mana → Perfect Exalt prefixes → Jawbone last.

#### Recipe S4: "Profit-craft +7 Fire staves for Gemlings" (Zen_M)
- **Source:** Zen_M, 36k views, about 2mo ago (0.5.5) ([YouTube v2T0IO1D6pA](https://www.youtube.com/watch?v=v2T0IO1D6pA)).
- **Chapters:** Bases (1:44, long section on base buying) → Setup → **Blocking Mana** → **T3 Exalt** (Greater Exalt, min mod level 35) → **Desecrating** → Final Steps → Profit.
- **Confidence:** LOW–MEDIUM.

#### Recipe S5: Reap / physical-spell / plant staff (Blood Mage, Infernalist, Lich)
- Lolcohol, "PoE 2 0.5.5 - This Reap Staff Craft Wasn't Entirely Horrible", about 2mo ago ([YouTube UoQcVRdXP9w](https://www.youtube.com/watch?v=UoQcVRdXP9w)).
  - Chapters: Plan → Crafting Starts → **Fracturing** → **Alloys** → Finishing the Prefixes → **Desecration** → Finishing → Price Check.
  - Lolcohol's 0.3 version (Recombination step) is **OUTDATED**, since the Recombinator was removed in 0.5 ([xxI6xRlNrxg](https://www.youtube.com/watch?v=xxI6xRlNrxg)).
  - Physical-spell staves target "+7 Physical Spell Skills" plus the desecrated "Spell Damage per 100 Maximum Life" (4–5%, L65), which is in the staff pool per poe2db.
- Opulent Exile, "How to Craft a Giga Endgame Plant Staff (0.5.5 Forbidden Rites)", about 2mo ago ([hQm2IwebFws](https://www.youtube.com/watch?v=hQm2IwebFws)).
  - Description begins "Steps: - Buy 3 …" (truncated). Likely 3 bases to fracture or reforge.
  - Target: physical spell skills. Staff-only Runebinder's Alloy gives "25–50% Nature's Archon on Overgrow".
- Niter, "+7 Reaping Staff 0.5" ([j31qcYjDFKE](https://www.youtube.com/watch?v=j31qcYjDFKE)).
- 1PoeManiac1, "+7 physical spell staff with lucky": "first annulment [usually] remove[s the] skill mod". So an annul-based clean-up step has a brick risk ([_PrgnX4R3l0](https://www.youtube.com/watch?v=_PrgnX4R3l0)).
- **Confidence:** LOW for details. MEDIUM for the skeleton (fracture → alloys → prefixes → desecrate).

#### Recipe S6: "Mirror-tier +10 staff" (VecturaYT); metadata only
- **Source:** [YouTube VLc88wYNgfw](https://www.youtube.com/watch?v=VLc88wYNgfw), about 5mo ago, 1.8k views.
- **Level math (INFERENCE):** +7 element + Celestial +1 + Rune of Wisdom +1 = +9, so +10 needs a corruption enchant (+1 element) or similar.
- **Confidence:** LOW.

### Inferences
- **Staff "+N" ceiling:** natural +7 element, + Celestial +1, + Rune of Wisdom +1, + corruption enchant +1/+2 (Orb of Sacrifice upgrade), gives +9 to +11 to one element. Perfect Sorcery (+5 all) cannot stack with a natural level suffix (same family). It is only useful on a staff whose level suffix is missing, e.g., as a "replace a junk suffix" step via Dextral Crystallisation.
- The consistent "block mana" concept: flat mana has weight 1000 per tier and so dominates prefix exalts. Occupying the `IncreasedMana` family first (Celestial Alloy) removes it from the exalt pool. That raises the odds of hitting Spell Damage / Extra-damage prefixes with Perfect Exalts.

### Gaps
- Exact chaos/exalt counts and costs per step were not available. Transcripts are blocked.
- Whether Omen of Light-based repeated desecration can actually surface crit (a base mod) on reveal is not verified. It relies on the community note that reveals "may include base modifiers".

## Q3. Focus recipes (spell crit/ES caster focus; +minion focus)

### Takeaway
Foci are low-ceiling for spell levels: natural +2 max (T1 L41). Spell Damage T1 is only 75–89% at L60, and Cast Speed T1 is 29–32% at L70. Creators treat them as **cheap profit crafts**: fracture spell crit, fill prefixes (ES/spell damage), then alloys and desecration.

**+Minion levels on a Focus come only from the desecrated Amanamu suffix "+(1–2) to Level of all Minion Skills".** That makes the "+2 minion focus" a desecration recipe.

### Cited Findings

**Focus mod facts** (VERIFIED, [poe2db Foci](https://poe2db.tw/us/Foci)):
- Suffixes:
  - +all Spell Skills: +1 L10 w500, **+2 L41 w250**
  - Cast Speed: T1 29–32% L70
  - Spell Crit: T1 54–59% L59 w250
  - Crit Spell Damage: T1 30–34% L59
  - ES Recharge: T1 24–27% L81
  - Resistances (fire/cold/lightning T1 41–45% L82; chaos T1 24–27% L81)
- Prefixes:
  - Spell Damage: T1 75–89% L60 w200
  - Element %: T1 75–89% L60
  - Flat ES: T1 81–90 L70; %ES: T1 92–100% L65; hybrid ES% + Mana
  - Flat mana
- Desecrated:
  - "+(1–2) to Level of all Minion Skills" (suffix, "of Amanamu")
  - 15–25% chance for an extra Elemental Infusion (Kurgal)
  - 61–79% Spell Damage while wielding a Melee Weapon (prefix)
- Transcendent Alloy applies to Focus (26–31% cast speed + extra cold).
- Essence of Hysteria on Focus: 20–23% ES Recharge (0.5 nerf).

---

#### Recipe F1: "Craft Focus for Spell [0.5.5]" (Master_Viet); description lists steps
- **Source:** [YouTube U9Yn1XmjYjA](https://www.youtube.com/watch?v=U9Yn1XmjYjA), about 2mo ago.
- **Steps from the description:**
  1. "**Fractured Critical Hit Chance for Spells.**"
  2. "**Completed all prefixes first.**"
  3. "**Used different Alloys to …**" (truncated). Likely Transcendent for cast speed, or Mystic for an Elemental Infusion. Note Mystic Alloy's "Caster Weapon: +1 max Elemental Infusions" applicability to Focus is not confirmed in the poe2db Foci dump.
- **Confidence:** MEDIUM for steps 1–2, LOW after that.

#### Recipe F2: SaVeQ "simple focus craft" profit (0.5.5)
- **Sources:** SaVeQ, "How I made 2000 Divines From simple Focus Craft Poe 2 0.5.5", about 1mo ago ([YouTube R43FVay8_XI](https://www.youtube.com/watch?v=R43FVay8_XI)); also "Focus Crafting Is TOO PROFITABLE Right Now - 0.5" ([uCbyTF-LJ5I](https://www.youtube.com/watch?v=uCbyTF-LJ5I)).
- **Chapters:** **poe ninja stat check** (1:35) → **Base spam** (5:55; long, implying mass-crafting cheap bases with Transmute/Augment) → 1st craft → 2nd craft.
- **Encodable skeleton:**
  1. Check which focus stats are in demand on poe.ninja builds.
  2. Spam many cheap bases (Transmute/Augment).
  3. Promote the hits (Greater Essence/Regal).
  4. Finish and sell.
- **Confidence:** LOW for details.

#### Recipe F3: "+2 Minion Skill Focus" (Varashta / minion builds)
- **Sources:**
  - Kingdom Twelve, "How I Crafted the Perfect Varashta +2 Minion Skill Focus", about 2mo ago ([6jVVk-JCCZE](https://www.youtube.com/watch?v=6jVVk-JCCZE))
  - Explosive Paddle, "Craft Your Own Varashta Gear & Make BIG PROFITS!", chapter "2 Minion Focus" at 11:01 ([Pk3baSn2Dv4](https://www.youtube.com/watch?v=Pk3baSn2Dv4))
  - BlacklistX, "My Best Minion Focus Craft" ([jL5aUJaoVxs](https://www.youtube.com/watch?v=jL5aUJaoVxs))
- **Mechanism (VERIFIED mod data):** the only focus source of minion levels is the desecrated Amanamu suffix +(1–2).
- **Recipe skeleton (INFERENCE from verified rules):**
  1. Build a rare focus with an open suffix.
  2. Activate **Omen of Dextral Necromancy** (suffix) and optionally **Omen of the Liege** (Amanamu).
  3. Desecrate, reveal, and pick +2 minion (Abyssal Echoes for a reroll).
  4. On a miss, use Omen of Light + Annul and repeat.
- **RULE WARNING:** the Liege omen works only on **Weapon or Jewellery** desecration (poe2db). Which bone applies to a Focus (Jawbone "Weapon or Quiver" vs Rib "Armour") was not verified. If Focus counts as armour, the Liege omen cannot force Amanamu, and the minion roll must be brute-forced.
- **Confidence:** MEDIUM for the mechanism, LOW for the exact steps.

#### Other focus videos (metadata only)
- ChibaTTV, "PERFECT Focus … Cheap, Easy, Very Profitable" ([FaOR6-gVAoQ](https://www.youtube.com/watch?v=FaOR6-gVAoQ)).
- Explosive Paddle, "3 Focus Crafts for Upgrades/Profit": Craft 1 (cheap, beginners) 0:00 / Craft 2 7:40 / Craft 3 16:55 ([B4ouyBWYOeg](https://www.youtube.com/watch?v=B4ouyBWYOeg)).
- CrepTv, "CRAFTING for NOOBS: The perfect Focus" ([VcNxqsu5Dfc](https://www.youtube.com/watch?v=VcNxqsu5Dfc)).
- Zen_M caster guide, Focus at 16:16 ([5478cGt9h9k](https://www.youtube.com/watch?v=5478cGt9h9k)).

### Inferences
- Focus recipes are "volume/profit" crafts. The app should model them as cheap-base spam with stop/sell at the 3–4 mod stage, rather than as deterministic chase crafts.
- Because the focus +spell level caps at +2 natural, and Celestial Alloy / Rune of Wisdom are **Staff/Wand only** (VERIFIED item text), a focus's spell-level ceiling is low. Value comes from crit, cast speed, ES and the +minion desecration.

### Gaps
- Bone type for Foci; Liege omen applicability; full alloy list valid on Focus (Mystic, Swift "30–49% Totem Placement speed", Prismatic "40–50% Exposure Effect" are listed for Focus in currencies_verified.md).

## Q4. Sceptre recipes (+minion levels, Spirit, Allies/Presence)

### Takeaway
The sceptre chase mods:
- **"+4 to Level of all Minion Skills"**: suffix, T1 L78, weight 100.
- **"% increased Spirit"**: prefix, T1 61–65% L82, weight 50. This is the rarest.
- "Allies in your Presence deal % increased Damage" (T1 105–119% L82 w50).

The 0.5 method taught by MazBro and others:
1. Check poe2db weights and pick the mod to fracture.
2. Augment-spam magic bases (sell early hits).
3. Desecrate to reach 4 mods and fracture.
4. Fill suffixes using Whittling and item-level control.
5. Divine and socket.

Rattling Sceptre is the minion base most commonly named.

### Cited Findings

**Sceptre mod facts** (VERIFIED, [poe2db Sceptres](https://poe2db.tw/us/Sceptres)):
- Suffixes:
  - +Minion Skills: +1 L2 w750(?), +2 L25 w500, +3 L55 w250, **+4 L78 w100**
  - Minion max Life: T1 46–50% L80
  - Presence AoE: T1 66–80% L72
  - Allies Crit Chance / Crit Damage: T1 L76/L73 w125
  - Allies Cast Speed: T1 17–20% L56; Allies Attack Speed: T1 14–16% L55
  - Allies all-res: T1 17–18% L80
- Prefixes:
  - **% Spirit: T1 61–65% L82 w50**; T2 56–60 L75 w100; T3 51–55 L60 w200
  - Hybrid Spirit% + Mana: T1 35–38% L70
  - Allies % Damage: T1 105–119% L82 w50
  - Flat added Attack damage for Allies
  - Flat mana
- Essence of Command (Sceptre): Allies % Damage (Greater 75–89%). Perfect: "Aura Skills have 15–20% increased Magnitudes".
- Sceptre alloys: Prismatic (Minions 40–49% Damaging Ailment Magnitude, suffix); Mystic (+1 Elemental Infusion); Adaptive (30–50% Surpassing chance for a Puppet Master stack); Runebinder's (+4–5 Puppet Master stacks).
- poe2db community note: "Sceptres do not have exclusive desecrated modifiers" (in currencies_verified.md). That contradicts a poebuilds listing showing a sceptre with "+5 to Level of all Minion Skills (desecrated)" and "65% increased Spirit (fractured)" ([search summary of poebuilds](https://www.poebuilds.cc/poe2/build/kDNfdKKk3Jk)). A desecrated reveal can roll a **base** mod, possibly at a boosted value. UNVERIFIED.

---

#### Recipe C1: "How to Craft ANY Best-in-Slot Sceptre (and Profit)" (MazBro); best chapter-level recipe
- **Source:** MazBro, about 1mo ago (0.5.5) ([YouTube UwzsARlgaFM](https://www.youtube.com/watch?v=UwzsARlgaFM)). The description says the "same method works for" minions, auras and weapon-swap Arc Totem.
- **Chapter order:**
  1. **Check PoE2DB weights and pick what to fracture** (0:56). E.g., Spirit% w50 vs +4 minion w100.
  2. **Buying the bases** (1:55)
  3. **Augment spam and selling early hits for profit** (2:11). Transmute/Augment on magic bases; magic items that hit high-value mods are sold.
  4. **Desecrate and fracture** (9:52). Desecrate to reach 4 mods, then Fracturing Orb.
  5. **Item levels, whittling and the game plan** (14:06). Omen of Whittling removes the lowest-level mod. Base ilvl controls which tiers can roll.
  6. **Filling the suffixes** (21:32)
  7. **Hitting T1 Spirit and changing plans** (41:52)
  8. **Finishing the suffixes (the expensive part)** (44:41)
  9. **Craft done, divining and sockets** (57:52)
- **Stop/sell points:** step 3 (sell early magic hits); step 7 (re-plan on a lucky T1 hit).
- **Confidence:** MEDIUM. Detailed chapters, single creator, consistent with verified rules.

#### Recipe C2: "Rattling Sceptre Endgame Craft (+4)" (Diztoh)
- **Source:** Diztoh, short, about 10mo ago (**pre-0.5, likely 0.3/0.4; verify**). "Shows how to craft a +4 level Rattling Scepter starting from a normal base" ([YouTube KyLwtAGJeTw](https://www.youtube.com/watch?v=KyLwtAGJeTw)).
- **Confidence:** LOW. Possibly outdated: pre-0.5, before the 1-crafted-mod and 1-desecrated-mod rules.

#### Other sceptre videos (metadata only)
- MinionCasualMaster, "POE2 0.5.5 Minion Rattling Scepter Crafting Guide", 8 days ago (about 2026-11-22), "to use and sell" ([I-lqlsiT7Xo](https://www.youtube.com/watch?v=I-lqlsiT7Xo)). Also [eaShArIlgtg](https://www.youtube.com/watch?v=eaShArIlgtg), [D1Oepeb3uv8](https://www.youtube.com/watch?v=D1Oepeb3uv8).
- TempOH, "How To Craft A PERFECT SCEPTRE - Detailed Guide", about 2mo ago, "2000 PLUS DIVINE SCEPTRE" ([oGXx2z9-9BY](https://www.youtube.com/watch?v=oGXx2z9-9BY)).
- SaVeQ, "How to profit Craft Sceptre poe 2 0.5.5" ([9AhtEAPs1tI](https://www.youtube.com/watch?v=9AhtEAPs1tI)).
- D3lebronjames, "Gemling Arc Totem: Scepter crafting guide" (0.5.5) ([ONIGDNFnYM4](https://www.youtube.com/watch?v=ONIGDNFnYM4)).
- Apollo Play, "HOW TO CRAFT THE STRONGEST MINION SCEPTER (COMPLETE GUIDE)", about 5mo ago ([F92xgAkA1cI](https://www.youtube.com/watch?v=F92xgAkA1cI)).
- Pre-0.5, potentially outdated: bearbn "+5 Sceptre … Minion Gear Crafting Guide (Flowcharts)", about 1y ago ([VL9E8RXR2f4](https://www.youtube.com/watch?v=VL9E8RXR2f4)); Endag "Crafting & Locking Giga Minion Scepter", about 1y ago ([ggS1bxJiS2Q](https://www.youtube.com/watch?v=ggS1bxJiS2Q)).
- Gear priority (mattjestic, mobalytics, via search summary):
  - Priority order: +minion levels, then +Spirit, then Spirit reservation (only past 200–300 Spirit).
  - Rattling Sceptre named BiS base.
  - Worked example: "a +4 sceptre with +40% spirit costs 6 divine" ([mobalytics minion gear guide](https://mobalytics.gg/poe-2/profile/mattjestic-multigaming/guides/poe-2-minion-summoner-gear-and-invest-priority-guide)). Not fetched directly; patch/date unknown.

### Inferences
- **Encodable sceptre recipe (consensus skeleton):**
  1. ilvl ≥82 base (for T1 Spirit%) or ≥78 (for +4 minion).
  2. Transmute/Augment spam (Perfect Transmute/Augment set min mod level 70, so only the top tiers roll: +4 minion L78, Spirit% T2/T1).
  3. Regal or Greater Essence of Command.
  4. Desecrate to reach 4 mods.
  5. Fracture: 1/4, or 1/3 if the unrevealed desecrated mod is excluded (UNVERIFIED).
  6. Whittling-Chaos / Erasure-Chaos to clean.
  7. Perfect Exalt, Dextral omens for suffixes.
  8. Alloy (Prismatic) as the single crafted mod.
  9. Divine and socket.
- Sceptres have no wand/staff spell-level alloys or runes. Their ceiling is +4 minion natural, plus a possible desecrated/base reveal, plus corruption.

### Gaps
- The poebuilds "+5 minion desecrated" contradiction is unresolved.
- No written step-by-step sceptre guide was readable (mobalytics is blocked).

## Q5. Cross-cutting rule checks, outdated flags, and source quality

### Takeaway
All 0.5 caster recipes found respect the 0.5 rules (1 crafted mod, 1 desecrated mod, no Recombinator) **when Astrid's Creativity is accounted for**. Astrid's Creativity is the documented way to hold 2 crafted mods, and it is used in nearly every mid/high recipe. Pre-0.5 videos that use Recombination or multiple crafted mods without Astrid's are outdated.

### Cited Findings
- Astrid's Creativity, exact text: "All Equipment: Can have 1 additional Crafted Modifiers"; "Place into an empty Augment Socket in any Equipment… Once socketed it cannot be retrieved but can be replaced by other Augment items." Limited to 1. About 2.74 div. — [poe2db](https://poe2db.tw/us/Astrids_Creativity)
- Serle's Triumph: "Socket-bound. All Equipment: +1 Suffix Modifier allowed". About 4.71 div. — [poe2db](https://poe2db.tw/us/Serles_Triumph)
- Celestial Alloy (Staff or Wand: +142–188 Mana, +1 all Spell Skills): about 9.93 div. Sovereign Alloy (Weapons: 20–30% increased effect of Socketed Augments): about 4.27 div. — [poe2db Celestial](https://poe2db.tw/us/Celestial_Alloy), [poe2db Sovereign](https://poe2db.tw/us/Sovereign_Alloy)
- Bigdaddy's guide notes that "patch 0.5.3 Transcendent Alloy can once again be applied to Foci and Wands". So Transcendent-on-wand recipes from 0.5.0–0.5.2 may have had a window where it was unusable. — [search summary of mobalytics guide](https://mobalytics.gg/poe-2/profile/bigdaddygaming/guides/0-5-7-wand-crafting-guide)
- **Outdated / rule violations to flag:**
  - Lolcohol's 0.3 +7 Reap Staff uses "Base and Recombination". The Recombinator was removed in 0.5.0 ([xxI6xRlNrxg](https://www.youtube.com/watch?v=xxI6xRlNrxg)).
  - FGKorbyn21 "[3.28] … Staff" and RPGIGAN "POE 3.29 … Minion Wand" are **PoE1** and not applicable ([eJeVsEcQFUM](https://www.youtube.com/watch?v=eJeVsEcQFUM), [k28kFnThhKw](https://www.youtube.com/watch?v=k28kFnThhKw)).
  - Diztoh's Rattling Sceptre (about 10mo ago) and bearbn/Endag sceptre guides (about 1y ago) are pre-0.5.
  - Any recipe step using Homogenising Coronation/Exaltation in a 0.5 challenge league is invalid (Standard-only), per currencies_verified.md.
  - Any recipe combining Perfect Essence of Sorcery with a natural +spell-level suffix is impossible (same mod family `IncreaseSocketedGemLevel`, per poe2db).
- Aggregator caution: mmoexp.com and elyxir.gg are RMT/boosting sellers whose articles summarise videos without naming them. Treat them as secondary.

### Inferences
- **App data model needs:**
  - mod families (for exclusivity)
  - a crafted-mod counter whose cap is raised to 2 by Astrid's Creativity
  - a desecrated counter capped at 1, except via Omen of Putrefaction
  - an augment-socket slot list (Astrid's, Rune of Wisdom, Legacy items, Serle's Triumph; with socket-bound/irretrievable flags)
  - Crystallisation omens applying to Alloys (creator-reported)
- **Consensus "caster weapon" pipeline**, 3+ independent creators: anime princess, DEADRABB1T/Raekwon (via mmoexp), 電気丸, Ame_on, Zen_M chapters:
  - Fracture or buy the level mod
  - Chaos/Essence the key suffix
  - Celestial Alloy to block mana
  - Perfect/Greater Exalt with Greater + Sinistral Exaltation to fill prefixes
  - Transcendent Alloy (with Astrid's) for cast speed
  - Desecrate the final slot (Sovereign omen for Ulaman, Echoes for reroll, Light to retry)

### Gaps
- Exact per-step currency counts and odds as stated by creators. All primary step text beyond 電気丸 and the mmoexp summaries is inside videos or Cloudflare-blocked pages (mobalytics, pathofexile.com forum, imgur). mobalytics.gg, pathofexile.com and imgur would need to be reachable, e.g. via a browser, to fill these.
- Upload dates are approximate (relative "Nmo ago").
- Max augment sockets per caster weapon class.
