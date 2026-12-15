import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { iconUrl } from "../src/engine/prices";

describe("currency icons", () => {
  it("uses poe.ninja's full asset URLs as they are, and old poecdn paths with the host", () => {
    const full = "https://assets.poe.ninja/poe2/items/stackablecurrency/currencyupgradetorare.webp";
    expect(iconUrl({ divine: 1, image: full })).toBe(full);
    expect(iconUrl({ divine: 1, image: "/gen/image/abc.png" })).toBe("https://web.poecdn.com/gen/image/abc.png");
    expect(iconUrl({ divine: 1, image: null })).toBeNull();
  });
  it("the page allows loading images from every host iconUrl can return", () => {
    const html = readFileSync("src/renderer/index.html", "utf8");
    for (const host of ["https://assets.poe.ninja", "https://web.poecdn.com", "https://cdn.poe2db.tw"]) expect(html).toContain(host);
  });
});
