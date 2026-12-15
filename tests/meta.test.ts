import { describe, it, expect } from "vitest";
import { audienceShare } from "../src/engine/recipes";

// poe.ninja, Conquerors of Wraeclast (Dec 2026): the 1.0 ascendancies must count toward demand.
const LADDER = [
  { class: "Master at Arms", percentage: 19 },
  { class: "Infiltrator", percentage: 12 },
  { class: "Acolyte of Chayula", percentage: 10 },
  { class: "Infernalist", percentage: 7 },
  { class: "Deadeye", percentage: 7 },
  { class: "Assassin", percentage: 7 },
  { class: "Abyssal Lich", percentage: 1 },
  { class: "Some Future Class", percentage: 2 },
];

describe("audience share", () => {
  it("counts 1.0 and unknown classes as attack users", () => {
    expect(audienceShare("attack", LADDER)).toBe(19 + 12 + 7 + 7 + 2);
  });
  it("keeps casters separate", () => {
    expect(audienceShare("caster", LADDER)).toBe(10 + 7 + 1);
  });
  it("bow and all", () => {
    expect(audienceShare("bow", LADDER)).toBe(7);
    expect(audienceShare("all", LADDER)).toBe(100);
  });
});
