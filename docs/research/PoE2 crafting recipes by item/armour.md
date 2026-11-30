# PoE2 Crafting Recipes by Item: ARMOUR (Body Armour, Helmets, Gloves, Boots, Shields/Bucklers), Patch 0.5.x (as of 2026-11-30)

> **Method and access notes (read first)**
> - **YouTube:** I could only read search-result pages, fetched with curl and parsed from `ytInitialData`. These give title, channel, relative upload date, description snippet and **chapter titles**. A single watch-page test returned a 417-byte block page, so I did not retry. **No transcripts or full descriptions were read.** Step lists marked "from chapters" reproduce the creator's own chapter titles in order. The currency details inside each step are **my inference** from the chapter wording plus verified 0.5 mechanics, and each one is labelled as an inference.
> - **Dating:** relative dates ("5mo ago") are counted back from 2026-11-30:
>   - 5mo ≈ late June/July 2026, the 0.5.0 launch window
>   - 2–3mo ≈ Sept/Oct 2026, the 0.5.5 window
>   - 10–11mo ≈ Dec 2025/Jan 2026, which is patch 0.4
> - **Blocked or unavailable:**
>   - mobalytics.gg returned a Cloudflare challenge to curl, and WebFetch could not resolve the host, so Mobalytics content below comes from **search-engine summaries only**.
>   - Reddit was not attempted (known blocked).
>   - maxroll (curl) and poe2db (curl) worked.
> - **Prices** are poe2db "US Realm Economy" 24h snapshots taken 2026-11-30. The sister notes give 1 div ≈ 522 Ex ≈ 7.58 Chaos. Re-pull prices before use.
> - **0.5 rule checklist** used to flag outdated steps (from `strategies_verified.md` / `currencies_verified.md`):
>   - (R1) max **1 crafted mod**. Every essence, Perfect/Corrupted essence and Alloy counts as crafted.
>   - (R2) max **1 desecrated mod**. Omen of Putrefaction is the exception.
>   - (R3) Recombinator removed.
>   - (R4) Omens of Homogenising Exaltation/Coronation are Standard-only.
>   - (R5) Fracturing needs a rare with ≥4 mods and Atlas specialisation.
>   - (R6) Body/Gloves/Boots/Helmet have **no desecrated prefix** mods (poe2db community note).
>   - (R7) Omen of Corruption cannot be obtained in 0.5.

---

## Q1. Cross-slot mechanics and data that armour recipes depend on (0.5.x)

### Takeaway
Armour crafts in 0.5 follow a small number of patterns:
1. Buy or roll a 1–2 mod magic base around the hardest mod (MS, flat ES, spirit), make it rare with a **Greater Essence** (your one crafted mod), fill with Exalts/omens, and put the **desecration** on a **suffix** (armour has no desecrated prefixes).
2. **Fracture** the key mod, then rebuild around it with Chaos spam, "blockers", Whittling and Light.
3. **Omen of Putrefaction** gambles on cheap bases (the result is corrupted).
4. **Astrid's Creativity**, a 0.5 rune, lifts the 1-crafted-mod limit to 2. It is a key mid/high-end enabler.

### Cited Findings

**Key target mods (game data, repoe/poe2db export in the sister notes)**
- Movement Speed is a **prefix**. Its tiers and level requirements:

  | Tier | Name | Value | Level req. |
  |---|---|---|---|
  | — | Runner's | 10% | 1 |
  | — | Sprinter's | 15% | 16 |
  | — | Stallion's | 20% | 33 |
  | — | Gazelle's | 25% | 46 |
  | T2 | Cheetah's | 30% | 65 |
  | T1 | Hellion's | 35% | **82** |

  **35% MS therefore needs ilvl 82 boots.** — [local mods export, repoe-fork/poe2](https://github.com/repoe-fork/poe2) (file `PoE2 crafting deep dive/data/mods.min.json`)
- "+# to Level of all Minion Skills" on helmets is a **suffix**. "of the Despot" (+2 tier) needs only **level 41**, and "of the Taskmaster" (+1) needs level 5. It also rolls on amulets. — [repoe-fork/poe2 data](https://github.com/repoe-fork/poe2). Maxroll confirms the low level requirement and its Whittling danger: "+2 to Level of all Minion Skills might be the most valuable modifier on a Helmet, but it only has a Level Requirement of 41!" — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Flat Spirit on body armour is a **prefix** with 8 tiers. The top tier is "Queen's" **+57–61 Spirit, level 78**. T7 "Princess'" is 54–56 (level 65). — [repoe-fork/poe2](https://github.com/repoe-fork/poe2)
- Flat life on body armour, top tiers:

  | Name | Value | Level req. |
  |---|---|---|
  | Prime | +200–214 | 80 (body armour only) |
  | Rapturous | 190–199 | 75 |
  | Vigorous | 175–189 | 70 |

  Source: [repoe-fork/poe2](https://github.com/repoe-fork/poe2)
- Body armour % ES top tier: "Unfaltering" 101–110% increased ES, level 75. — [repoe-fork/poe2](https://github.com/repoe-fork/poe2)

**Corrupted essences relevant to armour (poe2db game text, fetched 2026-11-30)**
- **Essence of Hysteria** ("Removes a random modifier and augments a Rare item with a new guaranteed modifier"):

  | Slot | Mod | Side | Level |
  |---|---|---|---|
  | Helmet | +1 to Level of all Minion Skills | **Suffix** | 4 |
  | Body Armour | 64–97 to 98–145 Physical Thorns | Prefix | 50 |
  | Gloves | 25–29% Critical Damage Bonus | Suffix | 36 |
  | Boots | **30% Movement Speed** | **Prefix** | 52 |
  | Shields and **Bucklers** | 20–24% increased Block chance | Prefix | 26 |

  Price is about **1 div = 6.38 Hysteria, i.e. ≈ 80 Ex each**. Another poe2db panel shows a 146 Ex ↔ 1 Hysteria pair, so the price is unstable or conflicting. — [poe2db Essence of Hysteria](https://poe2db.tw/us/Essence_of_Hysteria)
- **Essence of Horror:** Gloves or Boots get "60% increased effect of Socketed Augment Items" as a **suffix**. Price is about 0.5 div (1 div = 2 Horror; another pair reads 50 Ex = 1). — [poe2db Essence of Horror](https://poe2db.tw/us/Essence_of_Horror)
- Normal essences on armour (Greater tier):
  - Body: +100–119 life on body/helmet/shield, +85–99 on boots/gloves
  - Enhancement: 68–79% increased Armour/Evasion/ES
  - Insulation/Thawing/Grounding: +31–35% resists
  - Ruin: +16–19% chaos res
  - Perfect versions on armour:
    - Body → Body Armour 8–10% max life
    - Ruin → Body Armour 10–15% phys taken as chaos
    - Seeking → Body Armour 40–50% reduced crit damage bonus
    - Thawing → Helmet cold recoup
    - Grounding → Gloves lightning recoup
  - Source: [poe2db Essence](https://poe2db.tw/us/Essence) (via `currencies_verified.md`)
- Alloys on armour (each one is a crafted mod that replaces a random mod):

  | Alloy | Armour mod(s) |
  |---|---|
  | Mystic | Boots +10–15 Spirit; Helmet Spell AoE 10–15%; Gloves Attack AoE 10–15% |
  | Expansive | Body 35–50% Presence AoE; Helmet 18–29% Mana Cost Efficiency; Boots +1–2 Temporary Minion limit |
  | Swift | Gloves 9–12% Cast Speed; Shield 30–49% Totem placement speed |
  | Cyclonic | Body 15–30% reduced Slowing Potency; Boots 15–19% Skill Effect Duration |
  | Prismatic | Gloves Penetrate 9–15% Elemental Resistances |

  Source: [poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency) (via `currencies_verified.md`)

**0.5 runes that change armour crafting (poe2db, fetched 2026-11-30)**
- **Astrid's Creativity** (Rune, Augment class, drop level 65): "All Equipment: Can have **1 additional Crafted Modifiers**". You place it in an empty Augment socket. It "cannot be retrieved but can be replaced by other Augment items". Price ≈ **2.74 div**. A Runeshape Combination exists (Lv70+). — [poe2db Astrid's Creativity](https://poe2db.tw/us/Astrids_Creativity)
- **Uhtred's Sidereus** (Rune): "Socket-bound — Boots: Can roll Chronomancy modifiers". Bonded: 10% CDR. Once socketed it "cannot be retrieved or replaced". The Chronomancy suffixes are Skill Effect Duration up to 30–40% (level 78) and Cooldown Recovery Rate (12–17% at level 45 …). Price ≈ 1 div (also 36 Ex pair). — [poe2db Uhtred's Sidereus](https://poe2db.tw/us/Uhtreds_Sidereus)
- **Kolr's Hunt** (Rune): "Socket-bound — Gloves: Can roll Marksman modifiers" (prefixes). Examples: Projectile Damage 31–40% (level 75) and Mark effect. Price ≈ 24 Ex / about 0.8 div. — [poe2db Kolr's Hunt](https://poe2db.tw/us/Kolrs_Hunt)
- **Omen of Putrefaction:** "your next Desecration attempt will replace all modifiers on the item creating an item with up to 6 Unrevealed modifiers and Corrupting the item". Price panel is conflicting: "2.05 Ex = 1" vs "1 div = 13" (≈ 40 Ex). — [poe2db Omen of Putrefaction](https://poe2db.tw/us/Omen_of_Putrefaction)

**Desecration on armour**
- poe2db community note: "Body Armour, Gloves, Boots and Helmet do not have Prefix desecrated modifiers." — [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
- **Conflict or nuance:** maxroll's 0.5 guide shows a Preserved Rib on 6-mod boots replacing a prefix and revealing **25% Movement Speed** as one of the 3 options. poe2db's other community note says "Reveal desecrated modifiers may include base modifiers". So on armour, a prefix-side desecration can still offer *regular* prefixes (e.g., MS) but no Abyss-exclusive prefixes. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2); [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
- Armour-relevant desecrated **suffixes** (all level 65):
  - Amanamu: "+(1—2) to Level of all Minion Skills"; "(4—12)% increased Spirit Reservation Efficiency of Skills" (several ranges); "+(13—17)% to Fire and Chaos Resistances"; "+1% to all maximum Resistances"; "+(20—25)% to Block chance"
  - Kurgal: "+(13—17)% to Cold and Chaos Resistances"
  - Ulaman: "+(13—17)% to Lightning and Chaos Resistances"
  - The poe2db list I read does not show which slot each mod belongs to. — [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers) (local copy `raw/Desecrated_Modifiers.txt`)
- Recommended order (maxroll): base with the hardest mod first (MS), then a Greater Essence in place of a Regal, then Exalts/Desecration. "No Greater Essence guarantees Movement Speed", so it must already be on the base. Hysteria can add 30% MS "only in a random (potentially risky) way". On a full 6-mod boot, Hysteria "must remove a Prefix", which is good for items with great suffixes and bad prefixes. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Prices used in recipes (poe2db snapshot 2026-11-30, from `strategies_verified.md` unless noted)**

| Item | Price |
|---|---|
| Fracturing Orb | ~6.2 div |
| Omen of Whittling | ~12.5 div |
| Omen of Light | ~8.2 div |
| Omen of Sinistral Erasure | ~23.9 div |
| Omen of Dextral Erasure | ~19.4 div |
| Omen of Sinistral Annulment | ~22.3 div |
| Omen of Dextral Annulment | ~9.35 div |
| Omen of Abyssal Echoes | ~37 Ex |
| Omen of Greater Exaltation | ~33 Ex |
| Perfect Exalted Orb | ~2.6 div |
| Perfect Chaos Orb | ~5.4 div |
| Greater Exalted Orb | ~19 Ex |
| Orb of Annulment | ~0.45 div |
| Ancient Rib | ~2.0 div |
| Hinekora's Lock | ~2,241 div |
| Mirror of Kalandra | ~5,750 div |

Source: [poe2db Divine Orb pairs](https://poe2db.tw/us/Divine_Orb)

### Inferences
- An app should model each armour item with three slot budgets: **crafted slot = 1** (2 with Astrid's Creativity socketed), **desecrated slot = 1 and suffix-only on body/helmet/gloves/boots** (Abyss-exclusive mods), and the normal **3P/3S**. Note that Astrid's Creativity uses up an augment socket that could otherwise hold a rune/soul core.
- Because +2 minion levels is a low-level suffix, **Omen of Whittling is unsafe on minion helmets** (it can remove the +2). The same applies to any recipe with a low-level key mod.
- Hysteria is a "random remove". On a full item its side is forced (boots MS = prefix, helmet minion = suffix), so the app can compute "chance to hit a bad mod" = (bad mods on that side) / (mods on that side).

### Gaps
- Exact per-slot mapping of the desecrated suffixes (e.g., whether the Amanamu +1–2 minion suffix rolls on helmets, amulets or both) was not visible in the text I parsed.
- Whether a **fractured** essence mod still counts toward the 1-crafted-mod limit is not documented in any source I read. Several videos (below) appear to use two essences on one item.
- Putrefaction and Hysteria prices conflict across poe2db panels.

---

## Q2. BOOTS recipes (movement speed, life/ES/hybrid, resists, spirit, charges)

### Takeaway
Boots are the best-documented armour slot.
- **Budget:** a magic MS + resist base, then a Greater Essence (life/ES/res), then Exalt plus a suffix desecration.
- **Mid:** Hysteria for MS on a good rare, plus slams. Uhtred's Sidereus can be added for Chronomancy (charge/cooldown/duration) suffixes.
- **High end:** fracture 35% MS or a key suffix, then Chaos spam / Whittling / blockers, then Astrid's Creativity for a second crafted mod, Omen of Light desecration loops, and finally Vaal.
- **Gamble:** Omen of Putrefaction on white ilvl 82 bases.

### Cited Findings

**Recipe B1: "Maxroll MS boots" (budget–mid), confidence HIGH (written guide, 0.5.2)**
- Item: Boots, any armour/hybrid base. **ilvl 82 for 35% MS**; T2 resists need ilvl 71 and T1 needs ilvl 81–82.
- Targets: 30–35% MS (prefix) + top resist (suffix), then life (Greater Essence of the Body, +85–99 on boots) or local ES (Greater Essence of Enhancement, 68–79%), then fill the rest.
- Steps:
  1. **Trade filter:** Magic boots with 30%+ MS, "Count" ≥1 resist suffix (pseudo total res >35). Exclude ES with a max-1 ES filter if you want armour boots.
  2. **Or roll your own:** Perfect Orb of Transmutation, then Perfect Orb of Augmentation (min mod level 70 → only the top resist tiers) on high-end bases.
  3. Apply a **Greater Essence** (Body / Enhancement / Ruin) in place of a Regal. This gives a guaranteed 3rd mod and uses up the crafted slot.
  4. Finish the last 3 slots with Exalts (Greater/Perfect, optionally Omen of Greater Exaltation), then a **desecration** (it ends up a suffix on boots per R6) at the Well of Souls (1 of 3; Abyssal Echoes → 1 of 6).
- Budget heuristic: at about 30 Ex total budget, buy bases near 5 Ex or several cheaper bases.
- Source: [maxroll How to Craft in PoE2 (ZiggyD, 0.5.2, updated June 2026)](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Recipe B2: "Save a dropped 6-mod boot without MS" (gamble), confidence HIGH**
- Steps:
  1. Count mods with ALT.
  2. Use a **Preserved Rib** (the boots must have no desecrated mod yet). It replaces one of the 6 mods at random, so a 3P/3S item has a **50% chance it replaces a prefix**.
  3. Reveal at the Well of Souls. MS must be among the 3 options (ideally >20%).
- On miss: the boots stay near-worthless. Optionally use **Omen of Light + Annul** to remove the desecrated mod and retry, but only if the value justifies ~8 div.
- Result shown: 25% MS.
- Source: [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Recipe B3: LilBotQ "Stop Buying Boots! Craft Them Yourself" (budget + high end + mirror discussion), confidence MEDIUM (chapters only), ~Oct–Nov 2026 (0.5.5)**
- Budget, from chapters:
  1. Greater Essence
  2. Desecrate
  3. Exalt Slam
  4. Reveal
  - Inference: essence on a magic MS boot, desecrate while a suffix slot is open (hidden mod), slam the remaining slot, then reveal last so the desecration reveal is chosen with full knowledge of the other mods.
- High end, from chapters:
  1. Quality
  2. Socket/Augmentation Spam
  3. Make Item Rare
  4. **Fracture**
  5. **Astrid's Creativity**
  6. Remove prefix w/ spirit
  7. Slam
  8. **Desecrate & OoL [Omen of Light] Spam**
  9. Fracturing a suffix (alt route)
  10. Vaal it
  - Inference for step 6: a crafted Spirit mod is applied with the **Mystic Alloy (Boots +10–15 Spirit)**. Alloys replace a random mod, so the prefix-removal wording suggests either a prefix-side omen or a deliberate full-prefix setup. This is unverified.
  - Inference for step 8: repeat Desecrate → reveal → if bad, **Omen of Light + Orb of Annulment** removes only the desecrated mod → re-desecrate.
- Source: [YouTube S-7YHuq3-P4, LilBotQ, ~1mo ago](https://www.youtube.com/watch?v=S-7YHuq3-P4)

**Recipe B4: Keyson "Endgame boots! PoE 2 0.5", confidence MEDIUM (chapters + snippet), ~Aug 2026**
- Boot 1, from chapters:
  1. Base
  2. **Aug/Annul** (annul the bad magic mod and re-augment until both magic mods are good)
  3. **Essence + Desecrate**
  4. **Fracture**
  5. Mid-craft PRICE CHECK (stop/sell point)
  6. FAIL BOOT
- Boot 2, from chapters:
  1. Chaos
  2. Slams
  3. **Whittles** (Omen of Whittling + Chaos to remove the lowest-level mod)
  4. Desecrate
  5. Final Price Check
- Explicit stop/sell point: the mid-craft price check after fracturing.
- Source: [YouTube KF-EX1xIIf0, Keyson, ~4mo ago](https://www.youtube.com/watch?v=KF-EX1xIIf0)

**Recipe B5: FGKorbyn21 "Charge Mod Boots for Cheap — Mid Tier" (0.5), confidence MEDIUM, ~June–July 2026**
- Target: "Chance to Not Remove Charges" boots for Martial Artist.
- From chapters:
  1. Buy Bases
  2. **Annul to 2 Mods**
  3. **Socket Uhtred's Sidereus** (unlocks Chronomancy mods on boots; cannot be removed)
  4. **Chaos for Charge Mod**
  5. **Essence of Hysteria** (30% MS; on a full item it must replace a prefix)
  6. Essence of Hysteria again (a second attempt is presumably needed when the first one removed a wanted mod. Under R1, a second Hysteria can only be applied once the first crafted mod is gone, or it replaces it. This is UNVERIFIED.)
  7. **x2 Exalt Slam** (Omen of Greater Exaltation or two Exalts)
  8. Price Check
  9. Cost vs Profit
- Source: [YouTube Rnanx6UkPl8, FGKorbyn21, ~5mo ago](https://www.youtube.com/watch?v=Rnanx6UkPl8)

**Recipe B6: Meta197 "movement speed/charge boots POE2 0.5", confidence MEDIUM-LOW (description snippet), ~Aug 2026**
- Snippet: "step 1: buy fracture skill no consume charge or self fracture 2 socket step 2: chaos spam until t1 move speed or t1 move speed ..." (truncated).
- Encodable form:
  1. Buy (or self-make) boots with a **fractured** charge-preservation mod and 2 sockets.
  2. Chaos spam until T1 (35%) MS appears.
  3. Further steps are unknown.
- Source: [YouTube 6pG_i1Ojniw, Meta197](https://www.youtube.com/watch?v=6pG_i1Ojniw)

**Recipe B7: SUPREMEDOG "100% Movement Speed boots [0.5 RotA]" (Thai), confidence LOW-MEDIUM (chapters), ~June–July 2026**
- From chapters:
  1. Find base
  2. Base
  3. Craft mods on Magic base
  4. **Essence (Rarity)**
  5. **Fracture Orb**
  6. **Essence of Horror** (+60% socketed augment effect)
  7. **Uhtred's Sidereus**
  8. **Flux** to rotate the resist element
  9. Roll the last mod
  10. Runes
  11. Summary
- 100% MS presumably = 35% prefix + augmented MS runes in the sockets with +60% effect.
- ⚠ It uses two essences (Opulence + Horror). This only fits R1 if the Opulence mod was the one fractured and fractured mods stop counting as crafted. That is UNVERIFIED, so flag it for testing.
- Source: [YouTube dQ54IkMNMt8, SUPREMEDOG](https://www.youtube.com/watch?v=dQ54IkMNMt8)

**Recipe B8: Omen of Putrefaction white-base gamble (budget/profit), confidence MEDIUM**
- XTheFarmerX (0.4-era, 11mo), from chapters:
  1. Base
  2. Putrefaction
  3. PC and Profit Calc
  4. 35% MS Bases
  5. Desecration
  6. Finishing Suffixes
  7. PC and Profit
  - Source: [JOuM4nTre38](https://www.youtube.com/watch?v=JOuM4nTre38)
- Still current in 0.5:
  - Vascor 0.5 "This Omen Is Still INSANE": Picking a Base → Mods → Buying Bases → Before Unveiling → Unveiling → "200 Item Results". Source: [TH17J_-8Ydw](https://www.youtube.com/watch?v=TH17J_-8Ydw)
  - Schnnoz 0.5 boots with Putrefaction: [Y0x9W-8rA2E](https://www.youtube.com/watch?v=Y0x9W-8rA2E). Schnnoz also has a "no putre" variant: [JmQhBU8xTtM](https://www.youtube.com/watch?v=JmQhBU8xTtM)
  - XTheFarmerX 0.5.5 league-start armour video includes a "Putrefaction Crafting" chapter: [UWrIgHklsPg](https://www.youtube.com/watch?v=UWrIgHklsPg)
- Mechanics: you need a rare item to desecrate (an Abyss bone "Desecrates a Rare Armour"). With Putrefaction active, all mods are replaced by up to 6 unrevealed mods and the item is **corrupted**. You then reveal one by one at the Well. Corrupted items **cannot be further modified** except by corruption-specific currency, so the outcome is final. — [poe2db Omen of Putrefaction](https://poe2db.tw/us/Omen_of_Putrefaction); [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Inference: the 0.4 XTheFarmerX chapters "35% MS bases → Desecration → Finishing Suffixes" after Putrefaction cannot apply to a corrupted item in 0.5. That section probably describes a separate non-Putrefaction route, so treat it as outdated or ambiguous.
- Stop/sell: sell any hit immediately and vendor/dump the rest. Vascor samples 200 items to show the distribution (numbers not visible).

**Recipe B9: Fre drik "profit crafting 400d ES boots (0.5 guide)", confidence MEDIUM (chapters + snippet), ~June–July 2026**
- Three fracture-first variants, from chapters:
  - (a) "How to craft item with fractured resistance" (the creator says to read the pinned comment)
  - (b) "with fractured prefix"
  - (c) "with fractured spirit"
- Outcome: "Both pairs of boots has now been sold! 150d and 400d".
- Related: "Here is how i made 250d profit crafting daggerfoot boots (PoE2 0.5 guide)" with chapters Craft #1 → Craft #2 Suffix fracture → Craft #3 Prefix fracture.
- Sources: [6stZHzY_3b0](https://www.youtube.com/watch?v=6stZHzY_3b0); [hXVn9y4G7ow](https://www.youtube.com/watch?v=hXVn9y4G7ow)
- Encodable skeleton (inference):
  1. Get a ≥4-mod rare with the key mod.
  2. Fracturing Orb, a 1/n chance to lock the key mod. Reduce to 4 mods first for 25%.
  3. Rebuild the other side with Chaos/Exalt/omens.
  4. Desecrate a suffix last.

**Recipe B10: WesDesu "Gemling Twister Boots — Budget, Intermediate, Expensive" (0.5.5), confidence MEDIUM, ~Sept–Oct 2026**
- From chapters: Budget Version → Intermediate Version → Expensive: Creating the Base → **Prefix Fracture** → "Suffix Fracture (don't it's painful)".
- Creator advice: on boots, fracture the prefix (MS), not a suffix.
- Source: [vq8Y1ee5I3g](https://www.youtube.com/watch?v=vq8Y1ee5I3g)

**Other 0.5 boot videos (titles/snippets only; steps not recoverable)**
- SaVeQ: "I Made 700 divines from boot crafting" [UKgLXEc2tW0](https://www.youtube.com/watch?v=UKgLXEc2tW0)
- SaVeQ: "Boot crafting that printed 500 divs" [TLXkgV9y7fc](https://www.youtube.com/watch?v=TLXkgV9y7fc)
- SaVeQ: "How to craft perfect caster boots" [cYquhpmwnI4](https://www.youtube.com/watch?v=cYquhpmwnI4)
- SaVeQ: "How to Profit Craft ES Boots | 0.5.5" [5ngxdC6xY6Q](https://www.youtube.com/watch?v=5ngxdC6xY6Q)
- Fubgun ft. XTheFarmerX "Crafting THE BEST Boots": the pinned correction says "it's more efficient to annul/perfect aug until you have a t1 ..." (truncated) [z_Kb6_wIANI](https://www.youtube.com/watch?v=z_Kb6_wIANI)
- MinionCasualMaster "0.5.5 Minion Boots Crafting Guide" (3 days old) [7dRo1y7zn_Q](https://www.youtube.com/watch?v=7dRo1y7zn_Q)
- XTheFarmerX "Zero To Mirror Ep. 5: The Twister Boot Incident" (Fracture → Doing Prefixes → Doing Suffixes) [nSDzt_HPveY](https://www.youtube.com/watch?v=nSDzt_HPveY)

**Outdated boot recipes (flag; do not encode as 0.5)**
- FGKorbyn21 "Deterministically Craft 50% MS Boots" (~1y, 0.3/0.4). Chapters: Make Rare/Annul → Chaos spam T1 %EV → Add Suffix → **Essence of Hysteria** → Add Suffix → **Essence of Horror** → **Perfect Exalt/Homogenizing** → Desecration → Optional Vaal.
  - Breaks **R1** (Hysteria + Horror are both crafted) and **R4** (Homogenising is Standard-only).
  - Source: [p0ah_YC_ftk](https://www.youtube.com/watch?v=p0ah_YC_ftk)
- Mobalytics (Lolcohol) "50 movement speed boot craft", last updated Sep 9 2025 (pre-0.5). Per the search summary: Trans/Aug/Annul for 30% MS + any suffix, then Greater Essence of Enhancement. The 50% comes from two 5% MS runes boosted by a socketed-item-effect mod.
  - Pre-0.5, but the essence step is R1-compatible if Horror is not also used.
  - Source: [mobalytics (summary only)](https://mobalytics.gg/poe-2/profile/lolcohol/guides/50-movement-speed-boot-craft-poe-2)
- Fre drik "Profit crafting perfect T1 boots in 6 minutes (0.4 guide)": [gbbIMsOcI2M](https://www.youtube.com/watch?v=gbbIMsOcI2M)
- TempOH "FLAWLESS Full 6 T1 Boots Deterministic" (10mo): [vUPx1qcQFkM](https://www.youtube.com/watch?v=vUPx1qcQFkM)

### Inferences
- **Budget template (encodable):**
  1. Magic MS (≥30%) + T1/T2 resist boots, ilvl 82 for 35%.
  2. Greater Essence (Body / Enhancement / Ruin).
  3. Desecrate (it lands as a suffix) while a suffix slot is open.
  4. Exalt the remaining slot(s).
  5. Reveal (Echoes optional).
  6. Price check.
- **Mid template:**
  1. A rare with good suffixes but no MS.
  2. Essence of Hysteria. On a 3P/3S item it must remove a prefix. Pre-annul or Sinistral Crystallisation is not applicable (Crystallisation only picks a side, and Hysteria on full boots is already forced to the prefix side).
  3. Slam.
  4. Desecrate a suffix.
- **High-end template:**
  1. Fracture the prefix (35% MS).
  2. Chaos spam / Whittle the other mods.
  3. Optionally Astrid's Creativity (+1 crafted slot, ~2.7 div) so both a Greater Essence and Hysteria/Horror/an Alloy fit.
  4. Desecrate + Omen of Light loop for the suffix.
  5. Optionally Vaal at the end (corruption; outcome odds unknown per maxroll).
- **Gamble template:** a white ilvl 82 base, then make it rare, then Putrefaction + bone. The result is corrupted and final.

### Gaps
- Exact odds, costs and the second-Hysteria logic in FGKorbyn21's video. The full descriptions and pinned comments (Fre drik's "read pinned comment") were not readable.
- Whether a fractured essence mod frees the crafted slot (B7).

---

## Q3. HELMET recipes (ES helmets, +minion helmets, 2-socket helmets, crit/evasion helmets)

### Takeaway
0.5 helmet crafts are fracture-and-blocker crafts:
1. Fracture a key ES/defence prefix or the minion suffix.
2. Finish the suffixes.
3. Add a **"blocker"** (a cheap mod that occupies a slot/side) so later Chaos/Exalt steps hit the side you want.
4. Fill the defence prefixes one at a time (Perfect Exalt + Sinistral, or Chaos).
5. Use Omen of Light to fix the desecration, then Divine.

For +minion helmets, the minion mod is a low-level suffix, so never Whittle. Sources for it: natural +2 (level 41), Hysteria (+1, crafted), or the Amanamu desecrated suffix (+1–2).

### Cited Findings

**Recipe H1: Master T "How To Craft INSANE Endgame Helmets For ANY Build", confidence MEDIUM-HIGH (detailed chapters), ~Aug 2026 (0.5)**
- Cheap craft, from chapters:
  1. Buy bases
  2. Make the bases magic
  3. Make the bases rare
  4. Slam modifiers
  5. "Getting the Final Prefix"
  6. Finishing touches
  7. Then "Summarizing Costs and Price Checking" and "Risky Extra Things"
- Expensive craft, from chapters:
  1. Buy the base
  2. Make it magic
  3. **Prep rare base and Fracture**
  4. Finish suffixes
  5. **Blocker mod on the prefix**
  6. First defence prefix
  7. Second defence prefix
  8. Final defence prefix
  9. Finishing touches (Divine), then Price Check, then "Risky Things (BIG KNOWLEDGE YOU NEED TO WATCH THIS)"
- Inference for cheap step 5: since helmets have no desecrated prefixes (R6), the final prefix is probably an Exalt with **Omen of Sinistral Exaltation**, or a desecration accepting a base-mod reveal.
- Source: [vjqfnioxyk8, Master T, ~4mo ago](https://www.youtube.com/watch?v=vjqfnioxyk8)

**Recipe H2: Keyson "The ES Helmet Craft You Should Be Doing", confidence MEDIUM, ~Aug 2026**
- From chapters:
  1. Base
  2. **Chaos + Slam**
  3. **Blocker**
  4. First prefix
  5. Second prefix
  6. **Omen of Lights** (plural; repeated desecration fixing)
  7. Runes
  8. Price Check
- Source: [HQIfKiKzpaY](https://www.youtube.com/watch?v=HQIfKiKzpaY)

**Recipe H3: TheMidTierGamer "How to Profit Craft 2 Socket Helmets" (current, ~2 weeks old, 0.5.5), confidence MEDIUM**
- Base choice: Ancestral Tiara vs Kamasan Tiara.
- From chapters:
  1. Magic bases
  2. Rare bases
  3. **Rotating Resistances** (likely Flux)
  4. **Desecrate and Fracture** (the desecrated-but-unrevealed mod counts toward the ≥4 mods needed to fracture)
  5. Reveal Desecrations
  6. Whittle Strat (not used)
  7. **Perfect Exalt Slams**
  8. Cheap and Expensive Options
  9. **Purple Omens** (likely Exaltation omens)
  10. Craft Reset and Chaos Spam
  11. Price checking
  12. Divine the first helmet
  13. **Omen of Light** on the 2nd helmet
  14. Pricing, then Cost Calculations
- Source: [j4BwH0YUcC4](https://www.youtube.com/watch?v=j4BwH0YUcC4)
- Earlier 0.5 beginner version by the same creator: Entry Cost → Pro Tip 1 → **Vaal Infuser Info** → Pro Tip 2 / Options → More Risky Method → **White Bases (ilvl 82)** → Final 6 helmets. The snippet says "Helmets are less profitable in end league". — [JxijLwKWv24](https://www.youtube.com/watch?v=JxijLwKWv24)

**Recipe H4: Fre drik "made 500d+ in under 2 hours crafting ES helmets (0.5 guide)", confidence MEDIUM**
- From chapters:
  1. "How to fracture & how to fill your prefixes"
  2. "How to fill out your suffixes with suffix fracture"
  3. "with prefix fracture"
- Profit claim: 500d+ in under 2 hours (creator's claim). The description warns profits are not guaranteed.
- Source: [koQ--qlBPHA](https://www.youtube.com/watch?v=koQ--qlBPHA)
- Same topic: SaVeQ "How I made 600 Divines Crafting ES Helmets" (0.5), steps not visible. [mA6cjs1frao](https://www.youtube.com/watch?v=mA6cjs1frao)

**Recipe H5: +Minion-level helmets, confidence MEDIUM (mechanics verified; video steps not visible)**
- Three ways to get the minion mod, all on the **suffix** side:
  - (a) Natural roll: "of the Despot" +2 (level 41) or +1 (level 5). Any ilvl ≥41 base can roll +2, so cheap low-ilvl bases are viable. Higher ilvl is only needed for top ES/life/res tiers.
  - (b) **Essence of Hysteria** gives +1 (crafted, replaces a random mod). On a 3P/3S helmet it must remove a suffix.
  - (c) **Desecrated** Amanamu suffix +1–2 (level 65). Use Omen of Dextral Necromancy to force the suffix (redundant on helmets per R6), plus Abyssal Echoes. A search summary reports 0.5 builds showing a desecrated "+2 to Level of all Minion Skills" helmet.
  - Sources: [repoe-fork/poe2](https://github.com/repoe-fork/poe2); [poe2db Hysteria](https://poe2db.tw/us/Essence_of_Hysteria); [poe2db Desecrated_Modifiers](https://poe2db.tw/us/Desecrated_Modifiers)
- **Caution (maxroll):** do not use Omen of Whittling on these, because +2 minion (level 41) is often the lowest-level mod. — [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- Videos (steps not visible):
  - SaVeQ "How to Craft +2 MINION HELMET! Poe2 0.5" [ppH5TmZTsCQ](https://www.youtube.com/watch?v=ppH5TmZTsCQ)
  - BlacklistX "My Best Minion Helmet Craft" [82w6zyd_yj4](https://www.youtube.com/watch?v=82w6zyd_yj4)
  - MinionCasualMaster "0.5.5 Minion Helm Crafting Guide" (2 weeks old) [cRarft-_ETc](https://www.youtube.com/watch?v=cRarft-_ETc)
  - Explosive Paddle Varashta gear guide, chapter "2 Minion Helmets" (0.5.5) [Pk3baSn2Dv4](https://www.youtube.com/watch?v=Pk3baSn2Dv4)
- A PoB Archives "+2 Minion Helmet with double T1 Res" craft reportedly lists 9 steps at "4.1% per try" (search summary only; it may be a PoE1 page). UNVERIFIED. — [pobarchives](https://pobarchives.com/craft/poe/hhJbX69b)
- Outdated: Forge of Exiles "bleak helmet +1 minion" (0.4: Hysteria → Greater Exalt → Preserved Jawbone → reveal). The Jawbone is a weapon bone, so that step is suspect. — [forge-of-exiles](https://forge-of-exiles.onrender.com/guides/bleak-helmet-1-minion-skills-es-essence)

**Other helmet videos**
- Diztoh "Endgame Energy Shield Helmet | Temple of Corruption" (normal base → finished rare → temple corruption) [yegMdBTuEtY](https://www.youtube.com/watch?v=yegMdBTuEtY)
- Diztoh "Endgame Crit Helmet" (evasion + crit, 0.5) [QuW8BOSpPpo](https://www.youtube.com/watch?v=QuW8BOSpPpo)
- Diztoh "Ancestral Tiara … Magic Base to Endgame" [i6utOln0fts](https://www.youtube.com/watch?v=i6utOln0fts)
- ronarray "Craft ALL ARMOUR + AMULET for Martial Artist Monk" (0.5) has a HELMET chapter [rQ0kydfdesI](https://www.youtube.com/watch?v=rQ0kydfdesI)
- Spicysushi "THIS HELMET COST ME EVERYTHING" [EAZCxVqR0D8](https://www.youtube.com/watch?v=EAZCxVqR0D8)

### Inferences
- **"Blocker" technique (encodable):** when one side is finished and you want to slam/chaos the other side, deliberately fill an unwanted slot with a cheap mod (or keep a known-bad mod) so random removals/additions have fewer targets. Later remove the blocker with a side-targeted omen: Dextral/Sinistral Erasure + Chaos, or Annulment omens.
- Helmet ES template:
  1. Fracture % ES or flat ES.
  2. Chaos spam the suffixes.
  3. Blocker.
  4. Perfect Exalt + Sinistral omen for each defence prefix.
  5. Desecrate the suffix, fixing it with Light.
  6. Divine.
  7. Runes.

### Gaps
- None of the helmet videos exposed costs or odds in readable text. The SaVeQ/BlacklistX minion helmet steps are not visible.

---

## Q4. BODY ARMOUR recipes (ES/spirit chests, hybrid, evasion, notable, mana-stacking, mirror tier)

### Takeaway
- **Budget:** WesDesu / Belton league-start routes. Perfect or regular Trans/Aug on Vile Robe-type bases, Greater Essence, slams.
- **Mid:** Stonka hybrid/ES/EV method; KingKongor **Essence of Delirium** (random notable) on any rare body.
- **High end / mirror:** fracture T1 Spirit (level-78 "Queen's" +57–61), Chaos spam the % prefixes, guard the suffixes with omens, use **desecrated hybrid ele+chaos resist or Spirit Reservation Efficiency suffixes**, Divine, and **Flux** to rotate the resist element (MazBro; SaVeQ "3 Mirrors"; Diztoh "7-mod" Vile Robe using Astrid's Creativity).

### Cited Findings

**Recipe C1: MazBro "I Made 3 MIRRORS Crafting This BiS Chest" (mirror tier), confidence MEDIUM-HIGH (detailed chapters + snippet), ~early Nov 2026 (0.5.5)**
- Target (snippet): "maxed flat Spirit, 20% increased Spirit, 20% increased mana, two hybrid elemental + chaos ..." (truncated).
- From chapters:
  1. Who it's for and what it sells for
  2. Choosing your base
  3. **Fracturing T1 Spirit**
  4. **Chaos spam for the two prefixes**
  5. **Suffix setup: omens and guard rails**
  6. Crafting the hybrid res suffixes
  7. Price check
  8. **Desecration and divining**
  9. **Second chest piece and the flux trick**
- Inference: one hybrid ele+chaos suffix comes from the desecration (Amanamu/Kurgal/Ulaman +13–17% ele+chaos). Flux converts the elemental part while keeping the chaos part (maxroll: "Hybrid desecrated resists keep the Chaos part"). The source of the second hybrid resist is unknown.
- Source: [LUB59xlkNtk](https://www.youtube.com/watch?v=LUB59xlkNtk); flux rule from [maxroll How to Craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)

**Recipe C2: Diztoh exceptional Spirit / Spirit-Reservation Vile Robe (0.5.5), confidence MEDIUM (third-party written recap of the video)**
- Steps (mmoexp recap):
  1. Buy a **fractured Exceptional Vile Robe** (spirit already fractured).
  2. Use Exalt/Greater Exalt with **Omen of Sinistral Exaltation** for ES prefixes.
  3. Use **Desecration + Omen of Abyssal Echoes** repeatedly to hit **Spirit Reservation Efficiency** (a desecrated suffix), via a "Lightless reroll" technique.
  4. **Astrid's Creativity** allows an additional crafted mod, so **Perfect Essence of Seeking** (40–50% reduced crit damage taken) and **Essence of the Abyss** can be used.
  5. Use Dextral omens to control suffix removal.
  6. **Omen of Whittling + Greater Chaos** to replace the lowest-level mod with a resistance.
  7. Divine.
- Cost: "dozens or even hundreds of Divines".
- Source: [mmoexp recap (Sept 2026; a commercial RMT site, so lower trust)](https://www.mmoexp.com/News/path-of-exile-2-0-5-5-how-to-craft-an-exceptional-spirit-vile-robe-for-a-gemling-spark-build.html); original video [n97yEuKSWyM, Diztoh](https://www.youtube.com/watch?v=n97yEuKSWyM). Related: "How to Craft a 7 Mod Spirit Reservation Vile Robe" [S0ZwZEHGwcI](https://www.youtube.com/watch?v=S0ZwZEHGwcI) and "Vile Robe Crafting + Temple Corruption Gamble" [qGpW75zVZSk](https://www.youtube.com/watch?v=qGpW75zVZSk)
- Note: "7 mod" probably means 6 affixes plus the Essence of the Abyss mark or a corruption enchant. UNVERIFIED.

**Recipe C3: SaVeQ "PoE 2 A–Z Crafting: B — Body Armour #2" (0.5.5, ~1mo), confidence MEDIUM**
- From chapters:
  1. Plans
  2. **Annul/Aug spam on bases** (magic stage: annul the bad mod, augment until both are good)
  3. **Chaos spam on bases**
  4. **Fracturing**
  5. Craft
- Same creator: "How I made 3 Mirrors from one Body Armour Craft (0.5)" [_SCRVoLHwF0](https://www.youtube.com/watch?v=_SCRVoLHwF0) and "How to Craft Perfect Vile Robe (0.5)" [luFd0MaI1Hg](https://www.youtube.com/watch?v=luFd0MaI1Hg). Steps not visible.
- Source: [5puSqTO0AKM](https://www.youtube.com/watch?v=5puSqTO0AKM)

**Recipe C4: Belton "1000+ ES Chest League Start ALL BUDGET" (Crafting Couch #3, 0.5), confidence MEDIUM**
- Has a "Cheat Sheet, ES Calculator … Mods/Weights/Tiers" and "Step by Step Screenshotted Craft Attached in Cheat Sheet". It crafts "4x chests in different ways from different rarities".
- The cheat sheet link was not retrievable.
- Companion episode: "Fracturing Orb Crafting on ANY BUDGET at League Start" (#4) [hbFBUrg7cqE](https://www.youtube.com/watch?v=hbFBUrg7cqE)
- Source: [nftTe_FntLU](https://www.youtube.com/watch?v=nftTe_FntLU)

**Recipe C5: WesDesu "Cheaply Craft ANY Body Armor on League Start in 0.5.5", confidence MEDIUM-LOW**
- From chapters: Talking about the craft → Craft begins → **Crafting with Perfect Transmutes and Augments** → "Finally something good".
- This implies spamming Perfect Trans/Aug on many bases until a good 2-mod magic base appears. Perfect Trans/Aug have min mod level 70.
- Source: [XIQSgIJIUIc](https://www.youtube.com/watch?v=XIQSgIJIUIc)

**Recipe C6: Stonka Gaming "How To Craft Some Of The Best Body Armours" (~Aug 2026), confidence LOW-MEDIUM**
- Same method for Hybrid → Pure ES → Pure EV. The snippet says it's "cheap".
- Source: [MtNrQW3gEhw](https://www.youtube.com/watch?v=MtNrQW3gEhw)

**Recipe C7: KingKongor "0.5 Notable Body Armour Crafting — Any Rare Body Armour", confidence MEDIUM (mechanic verified)**
- **Essence of Delirium** on body armour: "Allocates a random Notable Passive Skill". It is a corrupted essence that removes a random mod. It uses up the crafted slot.
- Source: [guc11SXS77Y](https://www.youtube.com/watch?v=guc11SXS77Y); [poe2db Essence](https://poe2db.tw/us/Essence)
- Belton "Best in Slot Body Crafts That You Likely Didn't Know Existed" (0.5) links a "+1 body armour" short (steps not visible): [5Za9TXW8ROg](https://www.youtube.com/watch?v=5Za9TXW8ROg)

**Recipe C8: Allie "New BiS Mana Stacking Body Armours — 0.5 RotA", confidence LOW-MEDIUM**
- Uses the new **Medved's Tending** rune. The 0.5.5 patch notes mention "Spirit Modifiers granted by Medved's Tending" (a bug fix for trade searchability).
- Source: [UWRsNeU46uI](https://www.youtube.com/watch?v=UWRsNeU46uI); [poe2db Version 0.5.5](https://poe2db.tw/us/Version_0.5.5)

**Recipe C9: Strevok "Crafting the Ultimate Body Armour" (~Aug 2026), confidence MEDIUM**
- From chapters:
  1. **Runeforging & Fracture** (Runeforged base, converted with Verisium)
  2. **Anointing**
  3. Suffixes
  4. Desecrating
  5. Corrupting
  6. Corrupting Again
  7. Corrupting – Take 3
- Source: [rvm-lK2xIY0](https://www.youtube.com/watch?v=rvm-lK2xIY0)

**Recipe C10: Fre drik "profit crafting GG Evasion body armour (0.5 guide)", confidence LOW-MEDIUM**
- Snippet: "Don't forget to divine and master to work your runes; i spent around 150 to 200 divines for this craft in total and the item is selling ..."
- Explicit cost data point: **150–200 div** input for a top evasion chest.
- Source: [pIAzYjIcbgI](https://www.youtube.com/watch?v=pIAzYjIcbgI)

**Other body videos**
- Octta "How to Craft an Endgame Body Armour | 0.5": [qu_g1Btuyfk](https://www.youtube.com/watch?v=qu_g1Btuyfk)
- MinionCasualMaster "0.5.5 Minion Chest Armor" (7 days old): [yJTVlD1M3FQ](https://www.youtube.com/watch?v=yJTVlD1M3FQ)
- Explosive Paddle "Spirit Body Armour" chapter: [Pk3baSn2Dv4](https://www.youtube.com/watch?v=Pk3baSn2Dv4)
- Zen_M "Ultimate Casters Crafting Guide", "Energy Shield Gear" chapter: [5478cGt9h9k](https://www.youtube.com/watch?v=5478cGt9h9k)

**Outdated body recipes (flag)**
- Master T "CHEAPEST Way to Craft GG ES / Spirit Body Armours" (0.4, ~11mo). From chapters:
  1. Buy bases
  2. Trans/Aug
  3. **Greater Essences** (plural)
  4. Exalt
  5. Finish suffixes
  6. **Desecrating the Final Prefix**
  7. Unveil
  - Breaks R1 if more than one essence is used. "Desecrating the final prefix" conflicts with R6 (no desecrated prefixes on body armour in the poe2db note). It might still work for regular-prefix reveals per the maxroll example. Treat as an outdated template.
  - Source: [3-n5iT8NiCo](https://www.youtube.com/watch?v=3-n5iT8NiCo)
- Master T "Homogenous Exalt Guide" (~1y): relies on Omen of Homogenising Exaltation (R4: Standard-only). Source: [YcKFA2tjAlo](https://www.youtube.com/watch?v=YcKFA2tjAlo)
- Mobalytics "crafting ES body armour" (CI Vile Robe; pre-0.5, Sept 2025 per search summary). Steps:
  1. T1 flat ES magic Vile Robe.
  2. Aug + Regal to 3 mods.
  3. **Perfect Essences of Ruin, Seeking and the Body** for T1 % ES, using Perfect Body to "free" a slot.
  - Breaks R1 in 0.5 (one crafted mod) unless Astrid's Creativity is used, and even then the limit is 2.
  - Source: [mobalytics (summary only)](https://mobalytics.gg/poe-2/guides/crafting-es-body-armour)

### Inferences
- Mirror-tier spirit chest template (encodable):
  1. Exceptional/ilvl 82 Vile Robe-class base.
  2. Fracture T1 Spirit: about 6 div per orb, 1/n odds; reduce to 4 mods first.
  3. Chaos spam (or Sinistral Erasure + Chaos) for % ES / % Spirit / % mana prefixes.
  4. Guard the suffixes: Dextral omens; never Whittle when a key mod has a low level requirement.
  5. Desecrate a suffix for SRE or a hybrid res, with Echoes, using Light + Annul to retry.
  6. Optionally socket Astrid's Creativity for a second crafted mod (Perfect Seeking / Perfect Body).
  7. Divine.
  8. Flux for resist rotation.
  9. Optionally Hinekora's Lock before any risky finishing step (~2,241 div).

### Gaps
- MazBro's exact omen "guard rails", the cost breakdown and the sale price ("3 mirrors" is a title claim).
- Belton's cheat sheet is not retrievable.
- Mobalytics full text is not reachable (Cloudflare / DNS).

---

## Q5. GLOVES recipes (armour-slot gloves: ES, +projectile, monk/explode, caster)

### Takeaway
Gloves are called "the hardest item to craft" in 0.5 (Master T). Two methods dominate:
- **Cheap RNG:** magic bases → rare → Exalt "fiesta" → desecrate the final mod.
- **Expensive:** buy the base → Chaos spam → **Perfect Exalt "jail"** → suffix Chaos omen → desecrate.

Projectile gloves use **Kolr's Hunt** (Marksman prefixes) on 2-socket Sirenscale bases. Monk gloves use the **Gloom rune** decay mods.

### Cited Findings
- **G1, Master T "700D PROFIT! Endgame Monk Gloves" (0.5, ~Aug 2026)**, confidence MEDIUM-HIGH.
  - Cheap RNG:
    1. Prepare magic bases
    2. Make the magic bases rare
    3. "Exalted Orb Fiesta"
    4. Desecrate the final modifier
  - Expensive:
    1. Get the base
    2. Chaos spam
    3. **Perfect Exalt Jail**
    4. Summarize costs
    5. **Suffix Chaos Omen [Dextral Erasure] for the 2nd suffix**
    6. Desecrate the final modifier
    7. Summarize costs, then Final Touches
  - Profit claim: 700d.
  - Source: [fJKDBNisTfo](https://www.youtube.com/watch?v=fJKDBNisTfo)
- **G2, TheMidTierGamer "+2 Projectile Gloves for EASY Profit" (0.5.5, ~3 weeks)**, confidence MEDIUM.
  - Base: 2-socket Sirenscale gloves.
  - Glove 1:
    1. Important mods
    2. Entry cost
    3. **Kolr's Hunt**
    4. Blue base
    5. Desecration
    6. Essence
    7. **Omen of Light "Jail"**
    8. Cost & Profit
  - Glove 2:
    1. Desecration
    2. Options
    3. **Whittle "Jail"**
    4. Essences
    5. Gambling
    6. Cost & Profit
  - Source: [8L37VRRsLN0](https://www.youtube.com/watch?v=8L37VRRsLN0)
- **G3, Ignatius "Unethical Projectile Caster Gloves" (0.5)**, confidence MEDIUM.
  1. Base methodology
  2. Buy the base
  3. Materials list
  4. **Fracture Pierce Chance**
  5. **Chaos spam Projectile**
  6. **Hysteria last suffix** (25–29% crit damage, suffix)
  7. **Exalt & Chaos spam 2 prefixes**
  8. **Ancient Rib final prefix** (⚠ conflicts with R6; maybe a base-mod reveal on the prefix side)
  9. Price check
  - Source: [Hbxhv1d-6Qo](https://www.youtube.com/watch?v=Hbxhv1d-6Qo)
- **G4, Scorpius "Best Endgame Monk Gloves in 0.5"**, confidence MEDIUM.
  1. Buy the right bases
  2. **Desecration**
  3. **Fracturing**
  4. **Annulment**
  5. **Gloom Rune (Decay mods)**
  6. Chaos spam
  7. 2x prefixes
  8. Bad suffix mod
  9. Good suffix mod
  10. Final hit
  11. Total invested & price check
  - Source: [hqpaWxPVhy0](https://www.youtube.com/watch?v=hqpaWxPVhy0)
  - Lolcohol's "EXPLODE GLOVES" uses the **Katla's Gloom Rune** to roll explode mods: Preparing the Base → Learning Stonefist Conversions → crafting. [e-MihyBNVd4](https://www.youtube.com/watch?v=e-MihyBNVd4)
- **G5, Mist "Cheap Energy Shield Gloves Craft" (0.5)**, confidence LOW-MEDIUM.
  - Chapter warning: "Echo Omen will cost more, CONSIDER!" This is a budget rule: Abyssal Echoes is not always worth it on cheap gloves.
  - Source: [80o3y_LA1Y8](https://www.youtube.com/watch?v=80o3y_LA1Y8)
- Fubgun "+2 Projectiles (Ice Shot/Twisters) — 0.5": method 1 / method 2. [xu5UpEE8UP8](https://www.youtube.com/watch?v=xu5UpEE8UP8)
- SaVeQ glove videos (0.5/0.5.5), steps not visible:
  - "2000 divines in 3 days" [T7R90v2JvFI](https://www.youtube.com/watch?v=T7R90v2JvFI)
  - "4000 divines crafting gloves" [voXE4b-MUXI](https://www.youtube.com/watch?v=voXE4b-MUXI)
  - "twister gloves 0.5.5" [G3pdLFAZxN0](https://www.youtube.com/watch?v=G3pdLFAZxN0)
- Outdated: FGKorbyn21 "Deterministically Craft +2 Melee Gloves" uses a **Recombine** step (R3, Recombinator removed). [ILtTPbw89s8](https://www.youtube.com/watch?v=ILtTPbw89s8)

### Inferences
- "Jail" in these videos (Perfect Exalt Jail, Omen of Light Jail, Whittle Jail) appears to mean a repeat-until-hit loop with a deterministic removal step: Light + Annul removes only the desecrated mod, and Whittle + Chaos removes the lowest-level mod. An app should encode these as loops with a per-iteration cost and an exit condition.

### Gaps
- No readable odds or costs for the glove loops.

---

## Q6. SHIELDS / BUCKLERS

### Takeaway
Shield crafting is thinly documented for 0.5. LilBotQ's "2000 Armour Shield" (~Sept–Oct 2026) is the only clearly current guide. Hysteria gives 20–24% increased Block as a **prefix** on both shields and bucklers. Desecrated suffixes include +20–25% Block chance (Amanamu) and +1–2% max block (Ulaman), and Swift/Protective Alloys add shield-specific crafted mods. I found **no buckler-specific 0.5 recipe**.

### Cited Findings
- **S1, LilBotQ "How I Crafted a 2000 Armour Shield"** (~2mo ago): "One of the easiest crafts that can be used to profit craft or save you currency on your own shield. It goes great with my shield wall ..." No chapters were visible. Confidence LOW for steps. — [4YOSSAa53UU](https://www.youtube.com/watch?v=4YOSSAa53UU)
- WesteyWest "Vaal everything — Buff, Brick or Bunk? POE2 0.5 HC Shield Craft": a Vaal finishing gamble. — [QX2xOUyFgWk](https://www.youtube.com/watch?v=QX2xOUyFgWk)
- Older (0.4 or earlier, flag):
  - Diztoh "Titan Tower Shield Craft (Max Armour)" (~10mo) [BLFp8WQOvkE](https://www.youtube.com/watch?v=BLFp8WQOvkE)
  - Phalanx "HOW TO CRAFT YOUR PERFECT SHIELD | Shield Wall" (~11mo) [sYaCtN9UU8E](https://www.youtube.com/watch?v=sYaCtN9UU8E)
  - dzzeiks "1200+ Armour Shield" (~1y) [uSdl_VATzXA](https://www.youtube.com/watch?v=uSdl_VATzXA)
- Mods:
  - Hysteria: Shields **and Bucklers**, 20–24% increased Block chance, prefix, level 26 — [poe2db Hysteria](https://poe2db.tw/us/Essence_of_Hysteria)
  - Protective Alloy: Shield, Recover 10–15 Runic Ward on Block
  - Swift Alloy: Shield/Focus, 30–49% Totem Placement speed
  - Alloy source: [poe2db Stackable_Currency](https://poe2db.tw/us/Stackable_Currency)
  - Greater Essence of the Body gives shields +100–119 life.

### Inferences
- A defensible shield template from the verified pieces:
  1. Magic base with high % armour (or hybrid) + flat defence.
  2. Greater Essence of Enhancement or Body.
  3. Exalt.
  4. Desecrate a suffix for block, max block or a hybrid ele+chaos res.
  5. Vaal (optional; it can add a socket).
- Mark this template LOW confidence. It is not taken from a single creator.

### Gaps
- Bucklers: no 0.5 recipe found. The shield video steps are not visible.

---

## Q7. Budget/mid/high-end routing, stop/sell points and cost anchors (all armour)

### Takeaway
Creators consistently use **price checks at fixed milestones**: after the magic/2-mod base, after the fracture, after the prefixes are complete, and before the Divine/Vaal. Cost anchors from titles and snippets range from a few Ex (budget essence crafts) to 150–200 div (top evasion chest) to "3 mirrors" sale claims (spirit chests).

### Cited Findings
- Fre drik's top evasion chest cost "around 150 to 200 divines". — [pIAzYjIcbgI](https://www.youtube.com/watch?v=pIAzYjIcbgI)
- Fre drik's ES boots sold for "150d and 400d". — [6stZHzY_3b0](https://www.youtube.com/watch?v=6stZHzY_3b0)
- Profit claims in titles (creator claims, unverified):
  - Fre drik ES helmets "500d+" [koQ--qlBPHA](https://www.youtube.com/watch?v=koQ--qlBPHA)
  - Master T monk gloves "700D" [fJKDBNisTfo](https://www.youtube.com/watch?v=fJKDBNisTfo)
  - SaVeQ ES helmets "600 Divines" [mA6cjs1frao](https://www.youtube.com/watch?v=mA6cjs1frao)
  - SaVeQ body armour "3 Mirrors" [_SCRVoLHwF0](https://www.youtube.com/watch?v=_SCRVoLHwF0)
  - MazBro BiS chest "3 MIRRORS" [LUB59xlkNtk](https://www.youtube.com/watch?v=LUB59xlkNtk)
- Milestone price checks appear in the chapters:
  - Keyson "Mid-craft PRICE CHECK" after the fracture
  - Master T "Summarizing Costs and Price Checking"
  - TheMidTierGamer "Cost Calculations"
  - MazBro "Price check" before "Desecration and divining"
  - Sources: [KF-EX1xIIf0](https://www.youtube.com/watch?v=KF-EX1xIIf0); [vjqfnioxyk8](https://www.youtube.com/watch?v=vjqfnioxyk8); [j4BwH0YUcC4](https://www.youtube.com/watch?v=j4BwH0YUcC4); [LUB59xlkNtk](https://www.youtube.com/watch?v=LUB59xlkNtk)
- Maxroll's dump-tab rule: price outright failures at the lowest acceptable price (about 2 Ex), bulk-price decent items (about 5 Ex), and reforge them in threes. — [maxroll Reforging Bench](https://maxroll.gg/poe2/resources/reforging-bench-guide) (via `strategies_verified.md`)
- TheMidTierGamer: "Helmet's are less profitable in end league, but this is the perfect time to start". This is a timing heuristic: helmet profit crafting is best early in the league. — [JxijLwKWv24](https://www.youtube.com/watch?v=JxijLwKWv24)
- Mirror-tier generic process (Randomfightfan, ~9mo, 0.4 → mostly compatible). From chapters:
  1. Step 1 with a white/blue or rare base
  2. **"Using Your $$$ Locks"** (Hinekora's Lock)
  3. Chaos spam the 2nd mod
  4. "HELP! I BRICKED IT WITH LVL 81 MODS"
  5. **Whittle + Chaos spam**
  6. **Desecrate + Light + Echo**
  7. Divine
  8. Optional: "Blocking Mana"; "LOCK THE LOWEST LEVEL MOD THAT'S HARD TO GET" (i.e., fracture the low-level key mod so Whittle can't hit it)
  - Source: [vMe5O52SkYs](https://www.youtube.com/watch?v=vMe5O52SkYs)

### Inferences
- Encodable stop/sell rule for armour:
  1. Sell at the magic/2-mod stage if the base has T1 MS / T1 flat ES / T1 spirit and you lack the budget for fracturing.
  2. Sell after the fracture if the market price is ≥ fracture cost + base. Keyson does this check.
  3. Go to Divine/Vaal only on items whose value is far above the Light (~8 div) / Whittle (~12.5 div) costs.
- The "fracture the lowest-level hard mod" rule (Randomfightfan) pairs naturally with Whittling: fracture +2 minion or another low-level key mod, then Whittle safely.

### Gaps
- No creator cost tables were readable. All divine and mirror figures are creator claims from titles or snippets. The poe.ninja/poe2db sale prices for finished armour were not pulled.
