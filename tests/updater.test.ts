import { describe, it, expect, vi } from "vitest";
vi.mock("electron", () => ({ app: {}, dialog: {} }));
import { isNewer, pickAutoUpdater } from "../src/main/updater";

describe("self-update", () => {
  it("finds electron-updater's autoUpdater through a native import() (0.2.88 bug)", async () => {
    // Native dynamic import of the CommonJS package: the getter export is only on `default`.
    const real = (await import(/* @vite-ignore */ "electron-updater" + "")) as Record<string, unknown> & { default: object };
    expect(Object.getOwnPropertyNames(real.default)).toContain("autoUpdater");
    const fake = { checkForUpdates: () => null };
    expect(pickAutoUpdater({ default: { autoUpdater: fake } })).toBe(fake);
    expect(pickAutoUpdater({ autoUpdater: fake })).toBe(fake);
    expect(pickAutoUpdater({})).toBeUndefined();
  });

  it("compares versions numerically", () => {
    expect(isNewer("0.2.89", "0.2.88")).toBe(true);
    expect(isNewer("0.2.100", "0.2.99")).toBe(true);
    expect(isNewer("0.2.88", "0.2.88")).toBe(false);
  });
});
