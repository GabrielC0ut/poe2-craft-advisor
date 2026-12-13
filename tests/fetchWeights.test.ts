import { describe, it, expect } from "vitest";
import { extractModsView } from "../scripts/fetch-weights";

describe("poe2db ModsView extraction", () => {
  it("reads the table object, strings with braces included", () => {
    const html = `<script>new ModsView({"opt":{"ItemClassesCode":"TowerShield"},"normal":[{"str":"a } b"}]});</script>`;
    expect(extractModsView(html)).toEqual({ opt: { ItemClassesCode: "TowerShield" }, normal: [{ str: "a } b" }] });
  });

  it("treats an empty table (Crest_Shields in 1.0) and a missing one as no table", () => {
    expect(extractModsView("<script>new ModsView([]);</script>")).toBeNull();
    expect(extractModsView("<html></html>")).toBeNull();
  });
});
