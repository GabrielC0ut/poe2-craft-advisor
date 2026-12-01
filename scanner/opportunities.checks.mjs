import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluateCrafts } from "./opportunities.mjs";

const context = { league: "Forbidden Rites", unit: "divine", checked: "2026-11-30T18:00:00Z" };
const materials = [{name: "Helmet", cost: 2}, {name: "Bow", cost: 1}];
const batch = {league: context.league, closedAt: "2026-11-29T12:00:00Z", recipe: "Bow",
  attempts: 5, basketsUsed: 6, otherCostsDivine: 4, revenueDivine: 20};

test("ranks completed batches, prices all attempts, and compares compatible history", () => {
  const previous = {...context, materials: [{name:"Bow", cost:1.25}]};
  const [bow, helmet] = evaluateCrafts(materials, [batch], previous, context);
  assert.equal(bow.profit, 2);
  assert.equal(bow.change, -0.25);
  assert.equal(helmet.profit, null);
});

test("old sales, mismatched leagues, unavailable prices and incompatible units cannot imply profit", () => {
  const stale = {...batch, closedAt:"2026-11-01T00:00:00Z"};
  const other = {...batch, league:"Standard"};
  for (const row of evaluateCrafts(materials, [stale, other], null, context))
    assert.equal(row.profit, null);
  const [missing] = evaluateCrafts([{name:"Bow",cost:null}], [batch], null, context);
  assert.equal(missing.profit, null);
  const [foreign] = evaluateCrafts([{name:"Bow",cost:3}], [batch],
    {...context, materials}, {...context, unit:"exalted"});
  assert.equal(foreign.change, null);
  assert.equal(foreign.profit, null);
});

test("invalid batches fail before publication; zero sale proceeds count as a loss", () => {
  assert.throws(() => evaluateCrafts(materials,[{...batch,attempts:0}],null,context));
  const [bow] = evaluateCrafts(materials,[{...batch,revenueDivine:0}],null,context);
  assert.equal(bow.profit, -2);
});
