import { describe, expect, it } from "vitest";
import { currentChallengeLeague } from "../src/renderer/priceStore";

describe("current challenge league", () => {
  it("picks the softcore challenge league from poe.ninja's list", () => {
    const list = ["Conquerors of Wraeclast", "HC Conquerors of Wraeclast", "Standard", "Hardcore", "Early Access", "HC Early Access"];
    expect(currentChallengeLeague(list)).toBe("Conquerors of Wraeclast");
    expect(currentChallengeLeague(["Standard", "Hardcore", "HC Early Access"])).toBeNull();
  });
});
