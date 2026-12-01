# Tasks and questions for ChatGPT (Dec 2026, patch 0.5.5)

Context: read `README.md`, `docs/CRAFTING_RULES.md`, `docs/research/TECHNIQUES.md` and `src/engine/recipes.ts` first.
Rules for every answer: PoE2 only (not PoE1), patch 0.5.x, give a source link per fact (poe2db, patch notes, a dated video with timestamp), and mark anything unconfirmed. Don't change engine code; write findings to a new file under `docs/research/gpt/` and open a pull request.

## 1. Confirm mechanics the simulator guesses (highest value)

1. **Catalysing Exaltation:** how much does catalyst quality multiply the weight of matching mods? Is it linear with quality (20% → ×1.2? ×2?) or capped? How many catalysts give 20% quality on a ring or amulet in 0.5.5?
2. **Fracturing Orb:** which mods can be chosen? Can crafted (essence) or desecrated mods be fractured? Can unrevealed ones?
3. **Greater/Perfect Chaos Orb:** the minimum mod level of the added mod. Is it 35/50 like Exalts? Does the minimum also apply to the removed mod?
4. **Greater/Perfect Regal Orb:** same question for minimum mod level.
5. **Well of Souls:** how are the 3 reveal options weighted? Can the 3 options be duplicates of one family?
6. **Essence tiers:** for each Greater Essence on armour, jewellery and weapons, which tier does it add at item level 82?
7. **Item level:** the lowest item level that allows T1 for life, resistances, movement speed, spell damage and +levels, per slot.

## 2. Recipes to add (league start for 1.0 and 0.5.5)

For each recipe give: base and item level, target mods with acceptable tiers, numbered steps (currency + omens), what to do on a miss, typical cost and sell price, source link with date.

1. Two **cheap league-start** crafts per slot: weapon, body armour, helmet, boots, gloves, ring, amulet, belt. Must work with under 5 div.
2. Three **mid-budget** crafts (10–50 div) that creators reported as profitable in 0.5.5.
3. Channel to check (Portuguese): https://www.youtube.com/@ChibaTTV (most recent uploads are PoE1 or 1.0 prep, so only use PoE2 crafting videos).

## 3. 1.0 patch watch (after Dec 11)

When the 1.0 patch notes are out, list every change that affects crafting:
- currencies, omens, essences, bones, catalysts, fracturing;
- 5-mod jewels (rumoured removal);
- base item changes.

Map each change to the rule in `docs/CRAFTING_RULES.md` and the recipe in `recipes.ts` it breaks.

## 4. Price checker review

Compare our price check (`src/main/trade.ts`, `src/renderer/components/PriceCheck.tsx`) with Exiled Exchange 2. List the features we lack that matter most to a player pricing a rare, ranked by usefulness. Examples to check: pseudo life, "% of roll" per mod, a tier filter, socket/quality filters, bulk currency exchange prices.

## 5. Questions

- Is there a public, allowed source of PoE2 trade **sales** (not listings) data?
- Which build planners or sites publish which gear the most popular PoE2 builds wear (per slot, with mods), in a way we may read?
