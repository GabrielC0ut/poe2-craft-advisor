import { describe, expect, it } from "vitest";
import { currentChallengeLeague } from "../src/renderer/priceStore";

describe("current challenge league", () => {
  it("picks the softcore challenge league from poe.ninja's list", () => {
    const list = ["Conquerors of Wraeclast", "HC Conquerors of Wraeclast", "Standard", "Hardcore", "Early Access", "HC Early Access"];
    expect(currentChallengeLeague(list)).toBe("Conquerors of Wraeclast");
    expect(currentChallengeLeague(["Standard", "Hardcore", "HC Early Access"])).toBeNull();
  });
});

import { toDivineUnit } from "../src/main/priceFetch";
describe("poe.ninja reference currency", () => {
  it("handles divine-quoted leagues", () => {
    expect(toDivineUnit({ primary: "divine", rates: { exalted: 908, chaos: 5 } })).toEqual({ divinePerPrimary: 1, exaltedPerDivine: 908 });
  });
  it("handles exalted-quoted leagues (Conquerors of Wraeclast)", () => {
    const u = toDivineUnit({ primary: "exalted", rates: { divine: 0.02, chaos: 0.45 } })!;
    expect(u.divinePerPrimary).toBe(0.02);
    expect(u.exaltedPerDivine).toBeCloseTo(50);
  });
  it("skips empty overviews", () => {
    expect(toDivineUnit({ primary: "chaos", rates: {} })).toBeNull();
  });
});
