import assert from "node:assert/strict";
import test from "node:test";
import { currentTradeLeague, matchRecipes } from "./season.mjs";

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
