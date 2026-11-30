# PoE2 Craft Advisor — app idea (working spec)

Status: idea phase, no code yet. Last updated 2026-11-30.
Grounding research: `reports/PoE2 crafting deep dive.md` (also the claude.ai doc "PoE2 crafting deep dive").

## Who and where
- For: the user and their friends (small private group, non-commercial).
- Form: Windows desktop **overlay** on top of PoE2 (Electron, same pattern as Exiled Exchange 2).
- No server needed: each PC fetches prices and data itself.

## Core modes
1. **Planner**: pick the item you want, then get the optimal route (steps, currencies, omens, odds, expected cost, risk).
2. **Live advisor**: press the hotkey on an item in game (one Ctrl+Alt+C, one clipboard read). It shows the next best action, continue / sell / stop / gamble, and an updated route.
3. **Affix browser**: for any base and item level, every prefix and suffix that can roll, its tiers, estimated weight, and what blocks what (mod groups, crafted/desecrated limits, omen restrictions).
4. **Profit calculator**: cost to craft vs market value, expected profit, chance of loss, and comparison with buying the finished item.
5. **Recipe library**: the best known crafting methods per item type (from YouTubers and guides), encoded as step templates the planner can run and price.

## Target definition (requested 2026-11-30)
- Each target mod has a **tier tolerance** (e.g. "T1 ideal, T2 OK, T3 acceptable").
- Mods are **must-have** or **nice-to-have**.
- The planner shows a **cost vs quality ladder**: exact item, close (T2), good enough (T3). Each rung shows chance per attempt and expected cost, so a player chasing a very hard item can settle for something close.
- The live advisor respects the tolerance: once the item meets the chosen rung, it says stop.

## In-game design (chosen 2026-11-30)
- Answer card next to the item (mock-ups: `docs/design/overlay-mockups.html`, option A).
- Order: verdict with colour → short reason → "Do this" (items to use) → target mod → chance in plain words with a bar → sell now vs average if you keep going.
- No repeated mods (the game shows them); ranges, sources and other routes behind "Why?" and "Other options"; price age in the footer.

## Craft difficulty (requested 2026-11-30)
- Every route and opportunity shows how luck-based it is (Deterministic, Low luck, Medium luck, Gamble, Lottery) and how hard it is to execute (Easy to Expert).
- Shows median attempts, bad-luck attempts and cost, and capital at risk per attempt.
- Players can filter for easy, low-luck crafts or sort by profit per unit of risk.

## Engine principles (from research)
- Rules are data (versioned rule packs), not code. 1.0 lands Dec 11, 2026.
- Structure comes from RePoE (exact). Weights come from community estimates (poe2db / Krakenbul) and are shown as ranges.
- Unknown odds (Vaal, Chance, Well of Souls, omen stacking) are shown as break-even probabilities.
- Every price shows its source, the Exalted per Divine rate and its age.
- Stop rule: continue only if E[value after step] − step cost > sell value now; ignore sunk cost.

## Decisions (2026-11-30)
- UI in English and Portuguese.
- Profit Finder scans shared between friends.
- Repo stays public; no keys or personal data in it.
- Real currency icons, loaded from GGG's image server and cached on each PC.
- Owner tests each Windows build in game.

## Open questions
- Which build or slots matter most to the group first?
