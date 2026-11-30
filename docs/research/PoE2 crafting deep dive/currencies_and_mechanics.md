# PoE2 Crafting Currencies and Crafting Mechanics (as of late Nov 2026)

> **Method and reliability note (read first).** In this session, direct page fetches to poe2db.tw, mobalytics.gg and sportskeeda.com failed with DNS errors because those hosts are outside the session's allowed network. Primary pages (poe2db, poe2wiki, official forum patch notes) therefore could NOT be read in full. Findings below come from web-search result summaries, which are second-hand. Each one cites the page the search engine attributed it to. Base-orb rules that are widely known but that I could not re-verify this session are listed under **Inferences** and labelled "prior knowledge, unverified". A simulator spec should check every numeric value against poe2db.tw or the in-game tooltip before shipping.
>
> **Patch timeline found:** 0.3.0 "The Third Edict" / Rise of the Abyssal (Aug 2025) → 0.4.0 "The Last of the Druids" / Fate of the Vaal league (launched Dec 12, 2025; hotfix 0.4.0d on Jan 15, 2026) → 0.5.0 "Return of the Ancients" / Runes of Aldur league (May 29, 2026) → 0.5.5 Forbidden Rites event league → **1.0 full release reportedly slated for Dec 11, 2026, after the date of these notes**. No 0.6 exists.

## 1. Core currency orbs: exact effects, Greater/Perfect tiers and min mod levels

### Takeaway
Greater and Perfect versions of Exalted and Chaos guarantee that the *added* modifier is at least modifier level 35 (Greater) or 50 (Perfect). Since 0.5.0, Greater and Perfect Transmutation/Augmentation use 44 and 70; Greater was lowered from 55 to 44 in 0.5.0. The floor applies only to the mod being added. It does not upgrade existing mods or protect against the random removal a Chaos Orb does.

### Cited Findings
- Chaos Orb: the base orb can roll any tier; Greater Chaos guarantees min modifier level 35; Perfect Chaos guarantees min modifier level 50 — [getrankd.gg currency guide](https://www.getrankd.gg/games/path-of-exile-2/news/poe2-currency-guide-every-orb-explained); [timesaver.gg Greater & Perfect (0.5)](https://timesaver.gg/blog/poe2-greater-perfect-currency-guide)
- Exalted Orb (0.3.0 guide): Greater Exalted = min modifier level 35; Perfect Exalted = min modifier level 50 — [timesaver.gg Greater & Perfect (0.5)](https://timesaver.gg/blog/poe2-greater-perfect-currency-guide); [guides-factory currency guide](https://guides-factory.com/guides/poe2-currency-guide)
- The minimum-level floor applies only to the modifier being added. It does not upgrade existing mods or stop the random removal done by a Greater or Perfect Chaos — [timesaver.gg Greater & Perfect](https://timesaver.gg/blog/poe2-greater-perfect-currency-guide)
- Greater and Perfect Transmutation/Augmentation use min levels 44 and 70 — [timesaver.gg](https://timesaver.gg/blog/poe2-greater-perfect-currency-guide)
- 0.5.0 patch change: "Greater Orbs of Transmutation and Greater Orbs of Augmentation now have a minimum Modifier Level of 44 (previously 55)". Transmutation and Augmentation also drop noticeably less often in 0.5 — [mobalytics 0.5 patch notes hub](https://mobalytics.gg/poe-2/guides/0-5-patch-notes); [bugfree.gg 0.5.0 crafting changes](https://bugfree.gg/guides/poe2-crafting-changes-0-5-0)
- The ExileDesk Greater-vs-Perfect table has values that look wrong; the search summary flagged it as unreliable — [exiledesk](https://exiledesk.com/en/blog/greater-perfect-orb-difference/)
- 0.5.0: "Divine Orbs are now more common". This is tied to the Vaal corruption rework, where the numeric re-roll outcome now multiplies each mod value based on its current value — [mobalytics 0.5 hub](https://mobalytics.gg/poe-2/guides/0-5-patch-notes); [bugfree.gg](https://bugfree.gg/guides/poe2-crafting-changes-0-5-0)
- 0.5.0: The Exile's Pilfering Ring and the Tracking Scroll of Crafting now also track Hinekora's Lock and Fracturing Orb. This is a tracking change, not a mechanics change — [mobalytics 0.5 hub](https://mobalytics.gg/poe-2/guides/0-5-patch-notes)
- 0.5.0: the Recombinator is disabled for the Runes of Aldur league, and the Omen of Recombination was removed (existing ones are deleted on login) — [mobalytics 0.5 hub](https://mobalytics.gg/poe-2/guides/0-5-patch-notes); [domistae crafting codex](https://domistae.github.io/poe2-leveling/poe2_crafting_codex.html)
- Hinekora's Lock market snapshot: about 1,325 Divine in mid-July 2026, so it is extremely rare — [poe.ninja Runes of Aldur](https://poe.ninja/poe2/economy/runesofaldur/currency/hinekoras-lock); [timesaver Hinekora's Lock](https://timesaver.gg/blog/poe2-hinekoras-lock-price-guide)
- 0.4: Orb of Extraction extracts Socketables (runes, soul cores, etc.) from an item but destroys the item in the process — [sportskeeda 0.4 crafting items, via search](https://www.sportskeeda.com/mmo/path-exile-2-all-new-crafting-items-league-0-4-last-druids)

### Inferences
These are prior knowledge, unverified this session; confirm against poe2db before encoding.
- **Orb of Transmutation:** Normal → Magic, adds 1 random mod.
- **Orb of Augmentation:** adds 1 mod to a Magic item that has an open affix. Magic items hold at most 1 prefix and 1 suffix.
- **Regal Orb:** Magic → Rare, adds 1 mod and keeps the existing mods. Greater and Perfect Regal exist; their min levels were not confirmed this session (likely 35/50, by analogy to Exalted).
- **Exalted Orb:** adds 1 random mod to a Rare item with an open affix. A Rare holds at most 3 prefixes and 3 suffixes, so it cannot be exalted at 6 mods. The Exalted Orb is not consumed or applied on a full item.
- **Chaos Orb (PoE2):** removes 1 random mod and adds 1 random mod on a Rare item. It does not reroll the whole item, as it does in PoE1.
- **Orb of Alchemy:** Normal → Rare with 4 random mods.
- **Orb of Annulment:** removes 1 random mod from a Magic or Rare item. It has no Greater/Perfect tiers.
- **Divine Orb:** rerolls the numeric values of explicit mods within their tier ranges; it also works on Uniques.
- **Vaal Orb:** corrupts the item. After corruption, no further currency modification is possible, except where an exception applies (Architect's Orb, corruption omens).
- **Fracturing Orb:** permanently locks ("fractures") one random mod on a Rare item. It is believed to need at least 4 mods; this requirement is unconfirmed (see Gaps). A fractured mod can't be removed by Chaos or Annulment, and it still counts toward the affix limit.
- **Orb of Chance:** turns a Normal item into a Unique of that base, or destroys it. This was destroy-on-fail in early PoE2 and is unconfirmed for 0.5.
- **Mirror of Kalandra:** creates a mirrored (unmodifiable) copy.
- **Artificer's Orb:** adds a rune/socketable socket to armour or weapons.
- **Quality currencies:** Blacksmith's Whetstone (weapons), Armourer's Scrap (armour), Arcanist's Etcher (caster weapons), Glassblower's Bauble (flasks/charms), Gemcutter's Prism (gems). Greater/Perfect Jeweller's Orbs add support-gem sockets to skill gems.
- **Hinekora's Lock:** shows the outcome of the next currency used on the item before you commit.

### Gaps
- I could not open the poe2db per-item pages to quote exact tooltip text, so the item rules in the Inferences above are not cited.
- Exact Greater/Perfect Regal minimum levels are unconfirmed.
- Whether Greater/Perfect variants exist for any other orbs is unconfirmed.
- No source in the results described the Fracturing Orb's minimum-mod requirement or Orb of Chance changes in 0.4/0.5.

## 2. Essences

### Takeaway
Since 0.3.0, essences come in four tiers. Lesser, Normal and Greater upgrade a Magic item to Rare with a guaranteed mod. Perfect and corruption-derived essences instead remove a random mod from a Rare and add their guaranteed mod. The corrupted-only essences (Hysteria, Horror, Delirium, Insanity) are the high-value tier, but sources disagree on their item bases and effects.

### Cited Findings
- **Tiers (from the 0.3.0 rework):** Lesser, Normal, Greater, Perfect. Lesser, Normal and Greater upgrade Magic → Rare and add a guaranteed mod. Perfect and corruption-obtained essences remove a random mod and add a guaranteed new mod to a Rare item — [poe2wiki Essence](https://www.poe2wiki.net/wiki/Essence); [timesaver essence guide 0.5.4](https://timesaver.gg/blog/poe2-essence-guide); [poe2fun 0.3.0 essence guide](https://poe2fun.com/guides/poe2-essence-crafting-guide)
- **Corrupted essences** (sources conflict):
  - Hysteria: one source says Normal → Magic with an Item Rarity mod, on Helmets, Rings or Amulets only; another ties it to Quivers.
  - Delirium: Body Armour only; adds a random notable passive.
  - Horror: Gloves/Boots; increased effect of socketed items, given as 100% in one source and 60% in another.
  - Insanity: Belts; one source says it acts like a Vaal Orb but adds two corrupted mods.
  - Hysteria is reported as the most valuable, then Horror.
  - Sources: [Fextralife Essences](https://pathofexile2.wiki.fextralife.com/Essences); [mobalytics essence guide](https://mobalytics.gg/poe-2/guides/paintmasters-essence-farm); [timesaver](https://timesaver.gg/blog/poe2-essence-guide)
- **Getting corrupted essences:** use a Vaal Orb on an imprisoned essence monster before releasing it. This gives roughly a 1% chance per Vaal to upgrade the tier; using Vaal Orbs on Perfect essences is recommended — [mobalytics essence guide](https://mobalytics.gg/poe-2/guides/paintmasters-essence-farm)
- The wiki notes a change giving corruption-only essence mods a minimum level of 50. The result cited "2.4.0", which is likely a PoE1 change from poewiki.net, not PoE2 — [poewiki Essence](https://www.poewiki.net/wiki/Essence)
- The value of Perfect essences is disputed: one guide calls them extremely valuable for targeted crafting, another calls them a "troll" — [timesaver](https://timesaver.gg/blog/poe2-essence-guide); [p2pah](https://www.p2pah.com/blog/path-of-exile-2/1573-path-of-exile-2-complete-essence-guide.html)

### Inferences
- For a simulator: model a Lesser/Normal/Greater essence as Regal-with-forced-mod. Model Perfect and corrupted essences as Chaos-with-forced-added-mod, where the removal can be steered by Crystallisation omens (section 3).

### Gaps
- I could not get the full essence type list or the guaranteed mod per item class per tier. This lives on poe2db/poe2wiki essence pages, which were not fetchable here.

## 3. Omens (Ritual): full list and effects

### Takeaway
Omens are bought from Ritual (in endgame Rituals, 0.5.0 rewards are Uniques and Omens only). An omen sits in the inventory and is consumed automatically by the next matching currency use. Each one modifies how that currency behaves: which side it affects, how many mods, which tag, which mod gets removed, desecration pools, and so on.

### Cited Findings
- **Sinistral / Dextral Exaltation:** the next Exalted Orb adds only a prefix (Sinistral) or only a suffix (Dextral) — [mobalytics omen guide](https://mobalytics.gg/poe-2/guides/omen-crafting); [maxroll how to craft](https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2)
- **Greater Exaltation:** the next Exalted Orb adds two random mods. It stacks with Sinistral/Dextral to add two mods of the chosen side. One source's example reversed the sides; that is likely an error — [mobalytics](https://mobalytics.gg/poe-2/guides/omen-crafting); [timesaver omens 0.5](https://timesaver.gg/blog/poe2-omens-guide)
- **Homogenising Exaltation:** the next Exalted Orb adds a mod sharing a tag with an existing mod. Pairing it with Dextral Exaltation forces a tag-matched suffix. **Homogenising Coronation** is the Regal Orb equivalent — [stratlore omens](https://poe2.stratlore.com/en/items/omens/); [timesaver omens](https://timesaver.gg/blog/poe2-omens-guide)
- **Sinistral / Dextral Coronation:** forces the Regal-added mod onto the chosen side — [stratlore omens](https://poe2.stratlore.com/en/items/omens/)
- **Whittling:** applies to Chaos Orbs. The removed mod is the one with the lowest mod *level* (item level requirement), not necessarily the lowest tier — [dadsofexile omens 0.5](https://dadsofexile.com/omens); [timesaver omens](https://timesaver.gg/blog/poe2-omens-guide)
- **Sinistral / Dextral Erasure:** Chaos Orb omens. One 0.5 guide words it as "Sinistral Erasure removes a Suffix, Dextral removes a Prefix", which looks swapped relative to the naming convention, where Sinistral = prefix. Verify before use — [domistae crafting codex](https://domistae.github.io/poe2-leveling/poe2_crafting_codex.html)
- **Sinistral / Dextral Annulment:** the next Annulment removes only a prefix or only a suffix. This is listed in the same codex as making Annulment crafting deterministic — [domistae codex](https://domistae.github.io/poe2-leveling/poe2_crafting_codex.html)
- **Light:** the next Orb of Annulment removes only Desecrated mods — [game8 omen list](https://game8.co/games/Path-of-Exile-2/archives/491748); [mobalytics](https://mobalytics.gg/poe-2/guides/omen-crafting)
- **Sinistral / Dextral Crystallisation:** the next Perfect or Corrupted Essence removes only a prefix (Sinistral) or only a suffix (Dextral) — [game8 Sinistral Crystallisation](https://game8.co/games/Path-of-Exile-2/archives/550316); [game8 Dextral Crystallisation](https://game8.co/games/Path-of-Exile-2/archives/550315)
- **Omen of Corruption:** the next Vaal Orb always produces a change, removing the "no change" outcome. The probabilities of the other outcomes are unpublished — [rpgstash Omen of Corruption 0.3](https://www.rpgstash.com/blog/poe-2-omen-of-corruption-guide); [stratlore](https://poe2.stratlore.com/en/items/omens/)
- **Sanctification:** applies to a Divine Orb used on a Rare. It sets each mod's value to a random 80–120% of its normal value and blocks further crafting on the item — [stratlore omens](https://poe2.stratlore.com/en/items/omens/); [exilecrafter omens](https://exilecrafter.com/omens/)
- **Catalysing Exaltation:** the next Exalted Orb consumes all Catalyst quality to raise the chance of the matching mod type. The size of the weight shift is unpublished — [stratlore](https://poe2.stratlore.com/en/items/omens/); [exilecrafter](https://exilecrafter.com/omens/)
- **Abyss/desecration omens (from 0.3):**
  - Abyssal Echoes: lets you reroll the Well of Souls options once. One source says it shows 6 options instead of 3, so the sources conflict.
  - Sinistral / Dextral Necromancy: the next desecration adds only a prefix or only a suffix.
  - Sovereign: guarantees an Ulaman mod.
  - Liege: guarantees an Amanamu mod.
  - Blackblooded: guarantees a Kurgal mod. The Liege and Blackblooded descriptions each come from only one source.
  - Putrefaction: the next desecration replaces all mods, giving up to 6 desecrated mods, and corrupts the item.
  - Sources: [game8 omen list](https://game8.co/games/Path-of-Exile-2/archives/491748); [vulkk abyss mechanics](https://vulkk.com/2025/09/05/path-of-exile-2-abyss-league-mechanics-explained/); [game8 0.3 items](https://game8.co/games/Path-of-Exile-2/archives/550326)
- **Omen of Recombination:** removed in 0.5.0 — [mobalytics 0.5 hub](https://mobalytics.gg/poe-2/guides/0-5-patch-notes)
- **Source:** in endgame (as of 0.5.0) Ritual rewards are Uniques and Omens only. The 0.5.5 campaign Rituals drop no Omens — [switchblade Forbidden Rites](https://www.switchbladegaming.com/path-of-exile-2/forbidden-rites-event-explained/); [poe2path](https://poe2path.com/guides/poe2-0-5-5-forbidden-rites-guide/)

### Inferences
- Omen activation (prior knowledge, unverified): an omen must be in the main inventory to work. It is consumed on the next matching currency use, even if that use was not the one you intended. A simulator should model omens as "armed" modifiers on the next applicable action.
- "Erasure/Coronation" are two families: Erasure is for Chaos, Coronation is for Regal. The prompt's grouping does not name a single omen.

### Gaps
- No complete, verified omen list. Not covered: whether Homogenising Exaltation stacks with Greater Exaltation, Omen of Dextral/Sinistral Alchemy, any Omens of Exaltation added in 0.4/0.5, and Annulment omen interaction with fractured mods. dadsofexile.com/omens claims a "verified 0.5" list but could not be fetched.

## 4. Desecration / Abyss (0.3.0 "The Third Edict")

### Takeaway
Abyssal Bones, which drop from Abyss encounters, add an *unrevealed* desecrated mod to a specific item class. At the Well of Souls you reveal it by choosing 1 of 3 options; the Abyssal Echoes omen allows a reroll or more options. The Abyssal Lords (Kurgal, Amanamu, Ulaman) each have exclusive mod pools that the Blackblooded, Liege and Sovereign omens can force.

### Cited Findings
- Each Bone works on a specific item type and adds an Unrevealed Desecrated Modifier, which is revealed at the Well of Souls by choosing from 3 options — [poe2craft Abyss & Well of Souls](https://poe2craft.com/guides/abyss-well-of-souls); [game8 desecrated mods guide](https://game8.co/games/Path-of-Exile-2/archives/547417)
- Bones drop from Abyss encounters. There are three bone types by equipment category; "Gnawed Jawbone" is a named example. Preserved bones are usually the right choice for blocker strategies — [pcgamer Well of Souls](https://www.pcgamer.com/games/rpg/path-of-exile-2-well-of-souls-location/); [mobalytics abyss crafting](https://mobalytics.gg/poe-2/guides/abyss-crafting)
- The Well of Souls is in the Lightless Passage, off the Mastodon Badlands in Act 2 — [pcgamer](https://www.pcgamer.com/games/rpg/path-of-exile-2-well-of-souls-location/)
- 0.4: the Abyss crafting on Precursor Tablets was removed. Tablets are now modified with an Ancient Infuser instead (see section 5) — [sportskeeda 0.4 items, via search](https://www.sportskeeda.com/mmo/path-exile-2-all-new-crafting-items-league-0-4-last-druids)

### Inferences
- Prior knowledge, unverified: the bone families Jawbone, Rib and Collarbone map to weapons, armour and jewellery. The bone tiers Gnawed, Preserved and Ancient likely set a max or min mod level; Ancient bones have a min mod level of 40 or more, and Gnawed bones are capped for low-ilvl items. Desecrated mods occupy a normal prefix/suffix slot, so desecrating needs an open affix.

### Gaps
- No exact list of bone item-class mappings or tier level restrictions, and no desecrated mod pools per lord. Whether Abyss went core after 0.3 is unconfirmed; sources suggest the abyss and desecration crafting stayed.

## 5. Vaal/corruption, 0.4 Fate of the Vaal items, Runes/Soul Cores/Catalysts

### Takeaway
A Vaal Orb has about four outcome buckets: no change, a corruption enchant, socket change, or mod change/reroll. Odds are unofficial; some guides say about 25% each. 0.4.0 (Fate of the Vaal) added temple-sourced double-corruption tools. The Architect's Orb is a 50/50 between a second corruption and destroying the item. 0.5.0 reworked the "reroll" outcome to scale values multiplicatively.

### Cited Findings
- Vaal outcomes on gear: about 25% each across no change, corruption-only enchant, sockets, and affix changes. Unique items have their own table; one source gives an affix reroll range of 0.78x–1.22x — [timesaver Vaal guide 0.5](https://timesaver.gg/blog/poe2-vaal-orb-guide); [maxroll corruption outcomes](https://maxroll.gg/poe2/resources/corruption-outcomes); [u4n Vaal uniques](https://www.u4n.com/news/poe-2-vaal-orb-unique-items-outcome-chances-explained.html)
- A Vaal can add a socket to weapons or armour beyond the natural cap. For example, Morior Invictus can reach 5 sockets. Jewellery gets no socket result — [switchblade Vaal outcomes](https://www.switchbladegaming.com/path-of-exile-2/vaal-orb-outcomes/)
- 0.5.0: the corruption re-roll outcome now multiplies each mod value relative to its current value — [bugfree.gg 0.5.0](https://bugfree.gg/guides/poe2-crafting-changes-0-5-0)
- 0.4 Fate of the Vaal crafting items are corruption-themed and come only from the league mechanic (the Temple of Atziri):
  - **Architect's Orb:** modifies a corrupted equipment or jewel unpredictably, or destroys it. A 50% second corruption enchant vs. 50% destruction. It comes from a Tier 3 Corruption Chamber, and later also from Atziri's Royal Trove.
  - **Corruption Chamber:** re-corrupts an already corrupted item, with a 50% chance of destroying it.
  - **Ancient Infuser:** corrupts Precursor Tablets. Outcomes: add a mod beyond the limit, add up to 10 uses, transform the tablet to a random type with rerolled mods, or destroy it.
  - **Crystallised Corruption:** double corruption for skill gems.
  - Sources: [sportskeeda 0.4 items](https://www.sportskeeda.com/mmo/path-exile-2-all-new-crafting-items-league-0-4-last-druids); [timesaver double corruption 0.5.3](https://timesaver.gg/blog/poe2-double-corruption-guide); [mmojugg 10 Vaal currencies](https://www.mmojugg.com/news/poe-2-040-10-vaal-currencies-temple-crafting.html)
- Catalysts with the Catalysing Exaltation omen bias Exalted results (see section 3) — [stratlore](https://poe2.stratlore.com/en/items/omens/)
- 0.5.4: Orb of Sacrifice is mentioned as a new farm tied to Atziri. Its effect could not be verified — [timesaver Atziri guide](https://timesaver.gg/blog/poe2-atziri-the-red-queen-guide)

### Inferences
- Prior knowledge, unverified:
  - Catalysts add up to 20% quality to rings and amulets, which increases the magnitude of mods with the matching tag.
  - Runes, Soul Cores and Talismans are socketables placed into Artificer's Orb sockets. Their effects depend on the item class, and they can be removed only by overwriting, or by the Orb of Extraction (0.4+), which destroys the host item.
  - Distilled Emotions are used to anoint amulets with notables.
  - Idols: no information found.

### Gaps
- The source said "Mmojugg mentions 10 Vaal currencies in 0.4". I did not get the full list or their exact effects.
- No data on the exact Vaal odds from GGG; the percentages are community estimates.
- No detail found on Idols, Talismans or anoint mechanics.

## 6. Post-0.3 patches: 0.4, 0.5 (Runes of Aldur), 0.5.5 (Forbidden Rites), 1.0

### Takeaway
0.5.0 (May 29, 2026) added Verisium and Runeforging: an anvil that applies Runic Ward to gear and upgrades low-level Unique base types. It also removed the Recombinator and Omen of Recombination, made Divine Orbs more common, and lowered the Greater Transmutation/Augmentation floor to 44. Runes of Aldur reportedly went core in 0.5.5. The current state as of late Nov 2026 is 0.5.5; 1.0 is due Dec 11, 2026 and will add more crafting materials.

### Cited Findings
- 0.5.0 Verisium: a stackable crafting metal (stack size 1,000), dropped by monsters raised by Remnants — [official 0.5.0 patch notes](https://www.pathofexile.com/forum/view-thread/3932540); [maxroll Runes of Aldur](https://maxroll.gg/poe2/resources/runes-of-aldur-overview)
- Runeforging is unlocked in Act 1 via Farrow's quest, which opens the Verisium Anvil. Base Runeforging adds Runic Ward, an extra defensive buffer after Life, and lowers the item's base defences. Unique Verisium Runeforging (Act 3) upgrades the base type of Unique weapons and armour that drop below level 55 — [maxroll](https://maxroll.gg/poe2/resources/runes-of-aldur-overview); [timesaver runeforging](https://timesaver.gg/blog/poe2-runeforging-runes-of-aldur-guide)
- The crafting system lists 13 Runic Alloys, 13 Ancient Runes, 13 Mythical runes, Fluxes, meta runes and unique-destruction runes. Verify these counts; they come from a single source — [domistae codex](https://domistae.github.io/poe2-leveling/poe2_crafting_codex.html)
- One codex says Runes of Aldur went core in 0.5.5 (Verisium, Runeforging and the Anvil in all leagues). This is unconfirmed by the official notes — [domistae codex](https://domistae.github.io/poe2-leveling/poe2_crafting_codex.html)
- 0.5.5 Forbidden Rites event league: every campaign area has a Ritual granting currency and gear. Its crafting currency is reportedly the **Forgemark**, which removes a chosen mod on a rare and turns it into a random Fractured mod. This comes from a single source and is low confidence. The league ends at 1.0 — [poecurrency 0.5.5](https://www.poecurrency.com/news/poe-2-patch-0-5-5-forbidden-rites-league-currency-farming-master-mechanics-endgame-changes); [poe2path](https://poe2path.com/guides/poe2-0-5-5-forbidden-rites-guide/)
- 1.0 is slated for Dec 11, 2026, with Acts 5–6 and a "new material for reforging gear" from castle treasury rooms. No 0.6 is planned. Single tracker source — [joinkult patch tracker](https://joinkult.gg/games/path-of-exile-2/patches); [poetrades](https://poetrades.net/poe2-patch-notes/)

### Inferences
- A simulator targeting "current" rules should be versioned. 0.5.x rules will likely change on Dec 11, 2026, so design the rule engine to be data-driven.

### Gaps
- The full official 0.5.0 crafting section was not read directly. No verified details exist yet for the 1.0 crafting currencies. Forgemark needs confirmation.
