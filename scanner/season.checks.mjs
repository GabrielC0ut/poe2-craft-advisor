import assert from "node:assert/strict";
import test from "node:test";
import { currentTradeLeague, matchRecipes, readSample } from "./season.mjs";

test("use the provider's first seasonal trade league even when an old league remains", () => {
  assert.equal(currentTradeLeague([{id:"New"}, {id:"Old"}]), "New");
  for (const id of ["Standard", "Hardcore", "HC New", "SSF New", ""]) {
    assert.throws(() => currentTradeLeague([{id}]));
  }
});

test("match skills to recipes without inventing sales or inferring a recipe from a unique", () => {
  const catalog = {bow:{name:"Bow",base:"Bow base",skills:["Ice Shot"]}, wand:{name:"Wand",base:"Wand base",skills:["Spark"]}};
  const materials = [{name:"Bow",cost:2,profit:null,attempts:0},{name:"Wand",cost:3,profit:1,attempts:5}];
  const skills = [{name:"Ice Shot",count:"9"}, {name:"Spark",count:"8"}];
  const usage = {status:"ready",skills,uniques:[{name:"Bow",count:"15"}]};
  const results = matchRecipes(usage, catalog, materials);
  assert.deepEqual(results.map(r=>r.id), ["wand","bow"]);
  assert.equal(results[1].profit, null);
  assert.deepEqual(results[1].matched, [skills[0]]);
  assert.deepEqual(matchRecipes({...usage,skills:[]}, catalog, materials), []);
  assert.deepEqual(matchRecipes({...usage,status:"different-league"}, catalog, materials), []);
});

test("accept season-matched equipped rares and reject stale, duplicate, or impossible counts", () => {
  const date = "2026-12-01T05:00:00Z";
  const feed = {league:"New", observedAt:date, sampleSize:10, rareBases:[{name:"Gold Ring",count:3}]};
  const usage = readSample(feed, "New", date);
  assert.equal(usage.rareBases[0].count, "3");
  const candidates = matchRecipes(usage, {ring:{name:"Ring",base:"Gold Ring",skills:[]}},
    [{name:"Ring",cost:null,profit:null,attempts:0}]);
  assert.equal(candidates[0].baseUsage.count, "3");
  assert.equal(candidates[0].profit, null);
  assert.equal(readSample(feed,"Next",date).status, "different-league");
  assert.throws(() => readSample(feed,"New","2026-12-04T00:00:00Z"));
  assert.throws(() => readSample({...feed,rareBases:[...feed.rareBases,...feed.rareBases]},"New",date));
  assert.throws(() => readSample({...feed,sampleSize:1},"New",date));
});
