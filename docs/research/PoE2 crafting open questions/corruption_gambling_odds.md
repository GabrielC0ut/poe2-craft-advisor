# Corruption and Gambling Odds in PoE2 (live 0.5.x, researched 2026-11-30)

How to read this: **Confidence** means H = official text or datamined item text, M = several independent community sources agree or a tool states the same mechanic, L = one secondary or SEO source, or circular sourcing. "Pre-0.5" marks data published before 0.5.0. In short: **GGG has published no outcome weights for any corruption or gambling currency**, except where the item's own tooltip states them. poe2db shows weight tables for some mod pools, but not for Vaal Orb outcome buckets. Every "~25%", "~35%" or "1.175%" figure I found traces back to guide or SEO sites, not to a datamine or a logged sample.

Access notes: poe2wiki.net and the pathofexile.com forum view-thread pages behind Cloudflare return 403 to curl (one older forum thread did load). WebFetch cannot reach poeindex, timesaver, u4n or poe2wiki, but curl can. Reddit is blocked. YouTube search pages worked; watch pages were not tried.

## Q1. Vaal Orb outcome probabilities (magic/rare gear, uniques, jewels, gems, waystones/tablets)

### Takeaway
The outcome lists are well documented, but no official, datamined or adequately sampled 0.5-era probabilities exist. The "~25% each" claim comes from SEO and marketplace guides (u4n, VHPG, switchbladegaming, timesaver) that cite each other, and it conflicts with the one small sample found (N=100, pre-0.5). Keep these as "unknown (community assumes roughly equal weights)". The one hard number is **"No change (50%)" on unique jewels**, from Maxroll's 0.4-updated page; its source is unstated. Note for the app: **Omen of Corruption can no longer be obtained in 0.5**, so the "remove the no-change outcome" option exists only on Standard.

### Cited Findings
- **Outcome lists (Maxroll, updated May 22/24 2026 "for new corruption outcomes from the 0.4 Fate of the Vaal League"):**
  - Magic/Rare gear: nothing happens / 1-3 affixes randomised / corrupted enchantment / special outcome. The special outcome is +1 socket ignoring the limit on helmet, gloves, boots, chest, shield, focus and martial weapons, or +quality (up to 23%) on wand and staff.
  - Uniques: nothing / "Affixes divined (up to 0.78-1.22 current roll)" / enchantment / the same socket-or-quality special outcome.
  - Magic/Rare jewels: nothing / 1-3 affixes randomised / enchantment / add or remove an affix ignoring limits (3P/2S possible).
  - **Unique jewels: "No change (50%)"** / enchantment / "modifier magnitude multiplier of 0.78x to 1.22x to explicit modifiers. Applies before quality effects."
  - Waystones: nothing / ±1 tier (min 1, max 16) / all affixes become prefixes or all become suffixes / add random affixes to a rare, up to 5P+5S.
  - Gems: nothing / ±1 level / ±1 socket / −7% to +3% quality.
  - Charms and flasks: quality up to 23%.
  - Confidence: outcome lists M-H, the unique-jewel 50% M (no source given). — [Maxroll: Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes) (local copy raw/mx_corruption-outcomes.txt)
- The poe2db community wiki section gives the same four buckets for non-unique equipment ("Reroll up to half of the item's explicit modifiers") and for uniques ("modifier magnitude multiplier of 0.78x to 1.22x"). It lists jewel and trinket outcomes as "?" and gem quality as "?% [confirmation needed]". It says that "the specific effect within each outcome may use a weight system dependent on item level and item class/base type", which describes the enchantment choice, not the bucket choice. No bucket weights are given. — [poe2db: Corrupted](https://poe2db.tw/us/Corrupted); [poe2db: Vaal Orb](https://poe2db.tw/us/Vaal_Orb)
- **Official 0.5.0 patch notes:** "The Corruption outcome that randomises the numeric values of the modifiers on an item beyond the normal range now multiplies each modifier based on the current value, instead of randomising the value." Also: "**Omen of Corruption can no longer be obtained.**" It is now on the Currency Exchange in Standard leagues only. No multiplier range is stated. — [poe2db: Version 0.5.0](https://poe2db.tw/us/Version_0.5.0) (copy of GGG notes; raw/Version_0.5.0.txt lines 534–536, 862)
- Omen of Corruption tooltip: "your next Vaal Orb will always result in change." — [poe2db: Omen](https://poe2db.tw/us/Omen) (raw/Omen.txt)
- The 0.5.1, 0.5.2, 0.5.3 and 0.5.4 patch notes on poe2db contain no change to Vaal Orb outcome weights. The relevant 0.5.x lines are: 0.5.3 "Rogue Exiles no longer drop Corrupted items"; 0.5.4 stops some augments being socketed into corrupted or sanctified items; 0.5.5 removes corrupted items from Trial of Chaos rewards. — [poe2db Version_0.5.1](https://poe2db.tw/us/Version_0.5.1), [0.5.3](https://poe2db.tw/us/Version_0.5.3), [0.5.4](https://poe2db.tw/us/Version_0.5.4), [0.5.5](https://poe2db.tw/us/Version_0.5.5)
- **"~25% each" claim:**
  - Switchbladegaming ("verified against 0.5.4 Hotfix 2") says that for equipment and uniques the outcomes are "weighted at an equal 25% each". It also says gems have "their own four-way 25% split". Its footnote [2] is **u4n.com (a currency-selling site)**, not GGG. It adds an inference that jewellery has an "effective ~50% chance" of no change because the socket outcome turns into nothing. That inference is untested. Confidence L. — [Switchblade Gaming](https://www.switchbladegaming.com/path-of-exile-2/vaal-orb-outcomes/)
  - VHPG says the four principal outcomes have "25% probability each". Timesaver's 0.5.3 page says "4 outcome buckets, ~25% each on gear". Confidence L. — [VHPG](https://www.vhpg.com/vaal-orb/); [Timesaver double corruption](https://timesaver.gg/blog/poe2-double-corruption-guide)
- **Only sample found:** MMOJUGG corrupted **N=100** two-socket non-unique chest armours, giving reroll 29%, nothing 28%, socket 22%, implicit/enchant 21%. The article is about 630 days old (early 2025, 0.1.x, **pre-0.5**). I saw it only as a search-result summary; the page was not fetched. 95% CIs at N=100 are about ±9pp, so this fits equal 25% weights but cannot prove them. Confidence L. — [MMOJUGG: Vaal Orb Risks](https://www.mmojugg.com/news/vaal-orb-risks-in-path-of-exile-2.html)
- YouTube search results show only pre-0.5 general guides, for example Belton's "[PoE 2] The 35,000 Divine Vaal Orb & How To Calculate Odds and Cost Averages For Corruptions" (about 1 year ago) and EODGamerz's "POE2 Vaal Orb Rates Revealed: How Likely To BRICK Items (Chest Probabilities)" (about 1 year ago). Their descriptions contain no sample numbers. — [YouTube RQXxSC3o2jg](https://www.youtube.com/watch?v=RQXxSC3o2jg); [YouTube dmZ5_W6KAT4](https://www.youtube.com/watch?v=dmZ5_W6KAT4)
- **Tablets:** the Vaal Orb page lists no tablet corruption outcomes. In 0.5.0 GGG added "You can now use Orbs of Chance on Tablets". Maxroll describes an **Ancient Infuser** for tablets with outcomes "add a random tablet modifier bypassing limit / add up to 10 additional uses / transform into random tablet type rerolling mods / destroy the tablet", with no odds. — [Maxroll: Corruption Outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes); [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0)

### Inferences
- "~25% each" is most likely a convention (equal weights assumed because there are four buckets) that spread through SEO sites. The small pre-0.5 sample neither refutes nor confirms it. The app could show it as "assumed ~25% (unverified)" rather than "unknown", but it should not be presented as measured.
- Equal weights cannot apply everywhere. Unique jewels have three buckets, with "No change" stated at 50%, which leaves about 25%/25% for the other two if that figure is right. Waystones and magic/rare jewels have their own lists.
- Since Omen of Corruption cannot be obtained in 0.5, any app path that relies on it is Standard-only for live 0.5 leagues.

### Gaps
- No GGG statement, datamine or 0.5-era logged sample gives bucket weights for gear, uniques, jewels, gems or waystones.
- Within-bucket split for "1-3 affixes randomised" (how often 1, 2 or 3): unknown. Gem ±1 level and ±1 socket split: unknown.
- Source of Maxroll's 50% "No change" on unique jewels: unknown.
- Tablet corruption: no outcome list or odds found. Ancient Infuser odds: unknown.

## Q2. Unique reroll 0.78–1.22x and the 0.5.0 "multiply current value" change

### Takeaway
After 0.5.0 the unique "divine" outcome multiplies each explicit modifier's **current** value by a factor in 0.78x–1.22x (Maxroll and the poe2db wiki). GGG's 0.5.0 note confirms the change to "multiplies based on current value" but gives no range in what I could retrieve. The range is M-H confidence. That the factor is uniform in 0.01 steps is a community and tool assumption (M-L).

### Cited Findings
- Maxroll: "Affixes divined (up to 0.78-1.22 current roll)". The multiplier "applies before quality effects" (stated on the unique-jewel line). — [Maxroll](https://maxroll.gg/poe2/resources/corruption-outcomes)
- poe2db wiki: "Applies a modifier magnitude multiplier of 0.78x to 1.22x." — [poe2db: Corrupted](https://poe2db.tw/us/Corrupted)
- GGG 0.5.0: "now multiplies each modifier based on the current value, instead of randomising the value." — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0)
- Switchblade: "multiplier between 0.78x and 1.22x, in 0.01 increments". Its source is u4n (L). — [Switchblade Gaming](https://www.switchbladegaming.com/path-of-exile-2/vaal-orb-outcomes/)
- Unscalable values (for example The Everlasting Gaze's "20-30% of Maximum Mana as Extra ES") cannot be changed by corruption. — [Maxroll](https://maxroll.gg/poe2/resources/corruption-outcomes)

### Inferences
- Maxroll's page carried the 0.78–1.22 wording before 0.5.0 (May 2026, 0.4). So the 0.5.0 change probably altered the *base* of the multiplication (current roll instead of a random roll), not the range. Whether 0.4 multiplied a re-randomised value is unclear.

### Gaps
- Distribution shape (uniform? 0.01 steps?) and rounding rule (up, nearest, or down) for the unique corruption: not officially stated.

## Q3. Architect's Orb, Crystallised Corruption, Orbs of Sacrifice, Vaal Infusers, Vaal Cultivation Orb

### Takeaway
- **Architect's Orb:** 50% add a second enchantment / 50% destroy. Every source agrees but none cites a test or GGG. M confidence.
- **Crystallised Corruption** (gems): 50/50 destroy, second outcome must differ from the first. M.
- **Orbs of Sacrifice:** deterministic (upgrade the corruption enchantment and remove one random explicit). The only randomness is which modifier is removed, presumably uniform. M-L.
- **Vaal Infusers:** "+1-2% quality or corrupt". The corrupt chance is unknown.
- **Vaal Cultivation Orb:** odds unknown. poe2db lists a pool of "Cultivated Mods /198" but I found no bucket odds.

### Cited Findings
- Architect's Orb tooltip: "Modifies a Corrupted Equipment or Jewel item unpredictably or destroys it". No odds in the tooltip. Price: about 8.64 Divine. — [poe2db: Architect's Orb](https://poe2db.tw/us/Architects_Orb)
- Maxroll: "The Architect's Orb has a 50/50 chance to add a second Enchantment to an item… a failure results in the item being destroyed… can only add an enchantment, not any of the other typical Corruption outcomes." — [Maxroll](https://maxroll.gg/poe2/resources/corruption-outcomes)
- Timesaver (0.5.3/0.5.4) and AOEAH say the same 50/50. AOEAH also describes the Temple corruption altar as "50% chance the item is destroyed". The poe2wiki snippet says it gains an extra enchantment "or be destroyed". No sample sizes anywhere. — [Timesaver](https://timesaver.gg/blog/poe2-double-corruption-guide); [AOEAH](https://www.aoeah.com/news/4309--how-to-double-twice-corrupt-in-poe-2-05); [poe2wiki: Architect's Orb](https://www.poe2wiki.net/wiki/Architect%27s_Orb) (403 to curl; search snippet only)
- Crystallised Corruption tooltip: "Modifies a Corrupted Skill Gem unpredictably or destroys it". Maxroll: "a chance at a second corruption outcome, but cannot choose the same one twice. This has a 50/50 chance to destroy the gem". — [poe2db: Crystallised Corruption](https://poe2db.tw/us/Crystallised_Corruption); [Maxroll](https://maxroll.gg/poe2/resources/corruption-outcomes)
- Orbs of Sacrifice: there are four, Kamasa's (amulet, ring, belt), Kopec's (armour), Yaomac's (weapons and quivers) and Yugul's (jewels). Kamasa's tooltip: "Upgrades a Corruption Enchantment on a Rare Amulet, Ring or Belt and removes a random Modifier". poe2db shows a "Corrupted Upgrade Mods /190" table with weight columns, which maps each enchantment to its upgraded form. Switchblade says fractured affixes are protected from removal (L). The wiki says the orbs come from Atziri. — [poe2db: Orb of Sacrifice](https://poe2db.tw/us/Orb_of_Sacrifice); [poe2db: Kamasa's Orb of Sacrifice](https://poe2db.tw/us/Kamasas_Orb_of_Sacrifice); [Switchblade](https://www.switchbladegaming.com/path-of-exile-2/vaal-orb-outcomes/)
  - Conflict: timesaver and switchblade call the Orb of Sacrifice "new in 0.5.4 (June 24, 2026)", but the poe2db copy of the 0.5.4 notes does not mention it. Its patch of origin is unverified.
- Vaal Infusers (0.5.0 split them into Armourer's for armour, Blacksmith's for martial weapons, Arcanist's for wands, staves and sceptres, and Catalysing for jewellery; all need ≥20% quality). Tooltip: "exceeding maximum quality by up to 10% with a chance of Corrupting it". Maxroll: "Each use… has a chance to add 1-2% quality or Corrupt the item". Corruption from an infuser does not change the item unpredictably. No % found. — [poe2db: Vaal Armourer's Infuser](https://poe2db.tw/us/Vaal_Armourers_Infuser); [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0); [Maxroll](https://maxroll.gg/poe2/resources/corruption-outcomes)
- Vaal Cultivation Orb tooltip: "Replaces up to 2 modifiers on a Corrupted Vaal Unique / Replaces other Uniques with a Corrupted Unique of the same Item Class". 0.5.0 changed some possible outcome ranges (for example Vertex now rolls +3-5 to Level of all Curse Skill Gems instead of +2-4 all skills; Atziri's Splendour +66-100 ES instead of +100-200). No outcome odds given. — [poe2db: Vaal Cultivation Orb](https://poe2db.tw/us/Vaal_Cultivation_Orb); [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0)

### Inferences
- The Architect's Orb and Crystallised Corruption 50% figures are the most widely agreed numbers in this area. They are plausible as datamined or tooltip-adjacent values but unconfirmed by GGG text I could access. Use 50% with an "unverified" flag.
- For the Orb of Sacrifice, P(a specific modifier is removed) ≈ 1 / (number of removable non-fractured explicits), assuming uniform selection (unverified).

### Gaps
- Vaal Infuser corrupt chance per use, and the 1% vs 2% quality split: unknown.
- Vaal Cultivation Orb: whether 1 or 2 mods are replaced, and the selection weights among the 198 cultivated mods (poe2db may show per-mod weights; not extracted). Unique → corrupted unique selection weights: unknown.
- Whether the Architect's Orb's added enchantment can duplicate the existing one: unknown.

## Q4. Sanctification (Omen of Sanctification + Divine Orb) after 0.5.0

### Takeaway
Each modifier's current value is multiplied by its own independent factor in **0.78x–1.22x**. The tools model it as uniform in **0.01 steps (45 values, about 2.22% each)** and round the result. GGG's 0.5.0 wording confirms "multiplies… based on the current value" but the range does not appear in the retrieved notes. Range: M-H. Distribution and rounding: M-L. There is disagreement on rounding (up or nearest).

### Cited Findings
- GGG 0.5.0: "Sanctifying an item now multiplies each modifier value based on the current value, instead of randomising values." — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0)
- Omen of Sanctification tooltip: "your next Divine Orb used on a Rare item will Sanctify it". — [poe2db: Divine Orb](https://poe2db.tw/us/Divine_Orb)
- **Poeindex Sanctify EV tool:** "multiplies every modifier value by its own random factor in the 0.78×–1.22× range… spread evenly across 0.78× to 1.22×, then rounds. Every modifier rolls separately". Its model assumptions:
  - The multiplier acts on the pre-quality value, then "quality goes back on and truncates", so at 40% quality a base-3 mod shows 2, 4 or 5, never 3.
  - It enumerates all combinations exactly, with no sampling.
  - Market rule: if any key mod lands below every price the user entered, the item drops to its floor value.
  - Cost shown: 4.21 div (1 Divine + Omen at 3.21 div, live from poe.ninja).
  - No measured data. — [Poeindex: Sanctify EV](https://www.poeindex.com/craft/sanctify)
- Timesaver (updated Aug 2026, "verified for 0.5.5"):
  - "0.78x to 1.22x (in 0.01 steps), rounds the result up". Uniform, "45 possible values, each equally likely (2.22% each)"; net loss 0.78–0.99 = 22 steps, about 48.9%.
  - It quotes an "official 0.5.1 patch note": "Sanctifying an item now multiplies the modifier values by 0.78x to 1.22x and rounds up the results, similar to unique item corruption." **This quote does not appear in poe2db's copy of the 0.5.1 notes.** It may be from a hotfix that is not captured, or it may be fabricated. Treat as L until verified. — [Timesaver Sanctify guide](https://timesaver.gg/blog/poe2-sanctified-omen-of-sanctification-guide); [poe2db Version 0.5.1](https://poe2db.tw/us/Version_0.5.1)
- ExileDesk: base value ×0.78–1.22 "rounded" (to nearest), then quality is applied at display time rounded down. Example: at 50% quality a +3 caster-level amulet becomes +3, +4 or +6 (never +5), with +6 "about 13%". Their engine draws "evenly in 0.01 steps" and they say this is a modelling choice, not confirmed. — [ExileDesk](https://exiledesk.com/en/blog/sanctify-quality-order/)
- PoE2 Ref crafting simulator uses 78%–122% per modifier. Secondary sites (InstantCarry, MMOJUGG) round this to 0.8–1.2x. — [PoE2 Ref](https://poe2ref.com/craft); [MMOJUGG](https://www.mmojugg.com/news/breakdown-every-crafting-trading-changes-in-the-third-edict.html)
- Pre-0.5 framing: a January 2025 VULKK article describes 80–120% as a *reroll*, which is the old behaviour. — [VULKK](https://vulkk.com/2025/01/10/path-of-exile-2-crafting-recommendations-and-tips/)

### Inferences
- The app can use 0.78–1.22 uniform in 0.01 steps (45 values), independent per mod, applied to the pre-quality value and then rounded. Flag the rounding direction as uncertain: timesaver says up, ExileDesk and poeindex say "rounds". The ExileDesk +3→{3,4,6} example (×0.78→2.34, ×1.22→3.66 at base 3) only makes sense with nearest or up rounding of the base, so check against the game.
- Mean multiplier is 1.00 and EV is roughly neutral per mod before rounding effects. Profit comes from convex price curves, as poeindex models.

### Gaps
- No measured sanctify distribution (logged N) found.
- Official text with the exact range and rounding: not retrieved. The timesaver quote of the "0.5.1" note is unverified.

## Q5. Orb of Chance: unique weights, hit rates, Maxroll figures, omens

### Takeaway
GGG hides unique rarity tiers. The best available model is the community wiki model, carried over from PoE1's Tainted Mythic Orb: **a 50% base destroy, then pick by tier weight. If the base's weight sum is under 2000, P(unique) = weight/4000.** Estimated tier weights: T0 ≈3.75, T1 ≈27, T2 ≈55, T3 ≈315, T4 ≈1600, T5 ≈2000 (December 2024, pre-0.5). The often-quoted **1.175% for Shavronne's Satchel on a Fine Belt equals exactly 47/4000**, so it comes from this model, not from a measured sample. Maxroll's current (0.5.4, June 2026) chancing guide gives **no per-item percentages**.

### Cited Findings
- Forum quote of the poe2wiki model (December 26, 2024): "a baseline 50% chance to destroy the item… weight table… If the weight sum is less than 2000, the remaining weight up to 2000 is considered chance to destroy… chance for a specific outcome… dividing the specific unique's weight by 4000." It gives "Estimated tier weights" T0 ~3.75, T1 ~27, T2 ~55, T3 ~315, T4 ~1600, T5 ~2000. Pre-0.5, estimated; confidence L-M. — [pathofexile.com forum 3666897](https://www.pathofexile.com/forum/view-thread/3666897)
- A December 2024 forum thread says there is no datamined information on relative unique rarity (search snippet). — [PoE forum 3613718](https://web.poecdn.com/forum/view-thread/3613718/page/2) (403 to curl)
- Maxroll (ZiggyD, "Return of the Ancients 0.5.4", updated June 17 2026):
  - "Drop rates (and Chance Orb Rates) are based on a secret rarity tiering system… Tier 0 and 1 are the rarest"
  - "Bases that can produce multiple Unique items result in you chancing more of the more common Unique — this should have no impact on chancing the rarer Unique"
  - "It may take 1000s of Chance Orbs on average to produce one Tier 0 Unique"
  - Targets: Mageblood (Utility Belt), Headhunter (Heavy Belt, with Waistgate common; Zerphi's Genesis is a boss drop and cannot be chanced), Gold Ring, Ornate Belt, Solar Amulet (Beacon of Azis "about twice as common as Fireflower"), and others.
  - **No percentages. Shavronne's Satchel is not on the current list** (saved copy). — [Maxroll: Best Unique Items to Chance](https://maxroll.gg/poe2/meta/best-unique-items-to-chance) (raw/mx_best-unique-items-to-chance.txt)
- 1.175% Shavronne's Satchel on Fine Belt: repeated by Overgear (which pairs it with an inconsistent "98.25% destroy") and onlyfarms ("98.825% something else"). These are 4–20 months old, with no sample or source given. Confidence L. — [Overgear](https://overgear.com/guides/poe-2/how-to-use-orb-of-chance/); [onlyfarms](https://onlyfarms.gg/guides/how-to-use-orb-of-chance-in-path-of-exile-2/)
- Timesaver (0.5.4): "community testing converges on roughly 0.05% to 0.1% per orb" for Mageblood or Headhunter. No test is cited, and the page wrongly lists Zerphi's Genesis as chanceable. L. — [Timesaver Orb of Chance](https://timesaver.gg/blog/poe2-orb-of-chance-guide)
- Omen of Chance (drop level 75): "your next Orb of Chance will not destroy the Item". Omen of the Ancients: "your next Orb of Chance will upgrade the Item to a random Unique of the same Item Class". Both H (tooltips). — [poe2db: Omen of Chance](https://poe2db.tw/us/Omen_of_Chance); [poe2db: Omen](https://poe2db.tw/us/Omen) (raw/Omen.txt)
- 0.5.0: Orbs of Chance can now be used on Tablets (no odds given). — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0)
- YouTube search ("orb of chance 500 orbs results") returned no relevant sample videos.

### Inferences
- Under the wiki model, Shavronne's 1.175% implies weight about 47 (between the T1 and T2 estimates). Mageblood at T0 (~3.75) would be about 0.09%, which matches the "0.05–0.1%" folklore. These are model outputs, not measurements.
- With Omen of Chance, a non-destroyed miss keeps the base, so P(target) per Omen+Orb stays the same as the success probability above while the base is preserved. Ancients gives P = weight / (class weight sum), which is unknown.

### Gaps
- No datamine of 0.5 unique rarity weights. No community chance log with N found (Reddit blocked, sheets not found).
- Whether the 50% base destroy and the 2000 threshold hold in 0.5: unverified.
- Omen of the Ancients class weights: unknown.

## Q6. Essence corruption (Vaal on essence monster)

### Takeaway
Outcome types are documented (Maxroll). The only percentages, from a July 2025 u4n page (pre-0.5, marketplace SEO, no source or N), are: upgrade about 1%, no change about 4%, add essence 25%, reroll all about 35%, break free about 35%. They sum to 100. Treat as L. 0.5.0 fixed a bug where corrupting could remove the essence.

### Cited Findings
- Maxroll outcomes: change the number of essences / reroll all to the same type / upgrade (Greater → Corrupted: Hysteria, Delirium, Horror, Insanity). — [Maxroll](https://maxroll.gg/poe2/resources/corruption-outcomes)
- u4n (published July 28 2025, pre-0.5): Upgrade to Greater/Corrupted "~1%", No Change "~4%", Add Additional Random Essence "25%", Reroll All "~35%", Freed Immediately "~35%". No source or N. L. — [u4n](https://www.u4n.com/news/poe-2-vaal-orb-essenceimprisoned-monsters-outcome-chances.html)
- 0.5.0: "Fixed a bug where corrupting Essences could sometimes remove the Essence." 0.5.5 added the Atlas option "Archaic Corruption: Monsters released from Essences become Corrupted" (this is not Vaal Orb odds). — [poe2db Version 0.5.0](https://poe2db.tw/us/Version_0.5.0); [poe2db Version 0.5.5](https://poe2db.tw/us/Version_0.5.5)

### Inferences
- The u4n breakdown includes "freed immediately" as its own outcome, while Maxroll does not list it. It may reflect the poe2wiki table, but I could not verify that (403).

### Gaps
- No official, datamined or sampled 0.5 essence corruption odds. Whether "upgrade" affects one essence or all is unclear (u4n says one).
