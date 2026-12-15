/**
 * End-to-end check of the goal (recipe) flow between the app window and the Ctrl+D overlay, on the
 * real Electron app. Run: npm run test:e2e  (Linux without a display: xvfb-run -a npm run test:e2e).
 * Needs Playwright (npm i -D playwright, or a global install) and a build (npm run build).
 */
const { _electron } = require("playwright");
const path = require("path");
const os = require("os");
const ROOT = path.resolve(__dirname, "..", "..");
const fs = require("fs");
const fx = fs.readFileSync(path.join(ROOT, "tests/fixtures/ee2-items.ts"), "utf8");
const T = (n) => fx.match(new RegExp(`export const ${n} = \`([\\s\\S]*?)\`;`))[1];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), "advisor-e2e-"));
  const app = await _electron.launch({ executablePath: require("electron"), args: ["--no-sandbox", `--user-data-dir=${userData}`, ROOT] });
  await sleep(3000);
  const pages = app.windows();
  const ov = pages.find((p) => p.url().includes("#overlay"));
  const main = pages.find((p) => !p.url().includes("#overlay"));
  for (const p of [ov, main]) p.on("pageerror", (e) => console.log("PAGEERROR", p === ov ? "overlay" : "app", e.message));
  // Same as main.ts showOverlay: send the text, show, focus; then blur hides it.
  const ctrlD = async (text) => {
    await app.evaluate(({ BrowserWindow }, text) => {
      const w = BrowserWindow.getAllWindows().find((w) => w.webContents.getURL().includes("#overlay"));
      const m = BrowserWindow.getAllWindows().find((w) => !w.webContents.getURL().includes("#overlay"));
      w.webContents.send("item-text", text); m.webContents.send("item-text-quiet", text); w.show(); w.focus();
    }, text);
    await sleep(900);
  };
  const hideOv = () => app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows().find((w) => w.webContents.getURL().includes("#overlay")).hide());
  const state = async (label) => {
    const s = await ov.evaluate(() => ({
      tab: document.querySelector(".ov-tabs .on")?.textContent ?? null,
      guide: document.querySelector(".guide-head b")?.textContent ?? null,
      noTarget: !!document.querySelector(".ov-body .notice") && document.querySelector(".ov-body .notice").textContent.slice(0, 40),
      improve: !!document.querySelector(".improve"),
    }));
    let craftGuide = null;
    if (s.tab && s.tab !== "Crafting") { await ov.locator(".ov-tabs button").first().click(); await sleep(200); craftGuide = await ov.evaluate(() => (document.querySelector(".guide-head b")?.textContent ?? "") + " / " + (document.querySelector(".guide")?.className ?? "") + " " + (document.querySelector(".guide p, .guide .verdict")?.textContent ?? "").slice(0, 80)); await ov.locator(".ov-tabs button").nth(1).click(); }
    s.craftTab = craftGuide;
    const appGuide = await main.evaluate(() => document.querySelector(".guide-head b")?.textContent ?? null);
    console.log(label.padEnd(44), JSON.stringify(s), "| app:", appGuide);
    return s;
  };
  const tabBtn = (i) => main.locator("header.topbar nav button").nth(i);
  const useRecipe = async (idx) => {
    await tabBtn(4).click(); await sleep(300);
    const art = main.locator("article.card.recipe").nth(idx);
    const name = await art.locator(".recipe-head b").textContent();
    if (!(await art.locator("button.primary").count())) await art.locator(".recipe-head").click();
    await art.locator("button.primary").click(); await sleep(400);
    return name;
  };
  const recipeNames = await (async () => { await tabBtn(4).click(); await sleep(300); return main.locator("article.card.recipe .recipe-head b").allTextContents(); })();
  console.log("recipes:", recipeNames.length, recipeNames.slice(0, 6));
  const bow = T("RareItem"), ring = T("RareWithImplicit"), xbow = T("HighDamageRareItem");
  let fails = 0;
  const expect = async (label, want) => {
    const s = await state(label);
    const ok = Object.entries(want).every(([k, v]) => (v instanceof RegExp ? v.test(String(s[k])) : s[k] === v));
    if (!ok) fails++;
    console.log(ok ? "   PASS" : "   FAIL want " + JSON.stringify(want, (k, v) => (v instanceof RegExp ? String(v) : v)));
  };
  const idx = (re) => recipeNames.findIndex((n) => re.test(n));
  const bowR = idx(/(^|[^s])bow/i), helmR = idx(/helmet/i), ringR = idx(/ring/i);
  await ctrlD(bow); await expect("1 no goal, bow", { tab: "Improve" }); await hideOv();
  await useRecipe(helmR); await ctrlD(bow); await expect("2 helmet goal, same bow -> improve", { tab: "Improve", craftTab: /helmet/i }); await hideOv();
  const bn = await useRecipe(bowR); await ctrlD(bow); await expect("3 bow goal, same bow (reported bug)", { tab: "Crafting", guide: bn }); await hideOv();
  const bowR2 = recipeNames.findIndex((n, i) => i !== bowR && /(^|[^s])bow/i.test(n));
  if (bowR2 >= 0) { const n2 = await useRecipe(bowR2); await ctrlD(bow); await expect("4 other bow goal, same bow", { tab: "Crafting", guide: n2 }); await hideOv(); }
  await ctrlD(bow); await ov.locator(".ov-tabs button").last().click(); await sleep(200); await hideOv();
  await useRecipe(bowR); await ctrlD(bow); await expect("5 user was on price tab, goal changed", { tab: "Crafting", guide: bn }); await hideOv();
  await useRecipe(bowR); await useRecipe(bowR); await ctrlD(bow); await expect("6 same goal saved twice", { tab: "Crafting", guide: bn }); await hideOv();
  await ctrlD(ring); await expect("7 bow goal, ring copied -> improve", { tab: "Improve" }); await hideOv();
  if (ringR >= 0) { const rn = await useRecipe(ringR); await ctrlD(ring); await expect("8 ring goal, ring", { tab: "Crafting", guide: rn }); await hideOv(); }
  await ctrlD(xbow); await expect("9 strong crossbow, ring goal", { tab: "Improve" }); await hideOv();
  await tabBtn(1).click(); await sleep(300);
  const clear = main.locator("button", { hasText: /Clear|Limpar/ }).first();
  if (await clear.count()) { await clear.click(); await sleep(300); }
  await ctrlD(ring); await expect("10 goal cleared, same ring", { tab: "Improve", guide: null }); await hideOv();
  // Overlay open while goal changes in the app (no new Ctrl+D): goal must follow.
  await useRecipe(bowR); await ctrlD(bow); await useRecipe(helmR);
  await expect("11 goal changed while overlay open", { craftTab: new RegExp(recipeNames[helmR].slice(0, 12)) }); await hideOv();
  // Storage event lost: write localStorage directly from main process without event, then Ctrl+D.
  await main.evaluate((n) => { const t = JSON.parse(localStorage.getItem("target")); t.name = n; localStorage.setItem("target", JSON.stringify(t)); }, "Renamed goal X");
  await ctrlD(bow); await expect("12 goal edited (event path) + same item", { craftTab: /Renamed goal X/ }); await hideOv();
  await ov.reload(); await sleep(1500);
  await ctrlD(bow); await expect("13 after overlay reload", { craftTab: /Renamed goal X/ }); await hideOv();
  console.log(fails ? fails + " FAILED" : "ALL PASSED");
  process.exitCode = fails ? 1 : 0;
  await app.close();
})().catch((e) => { console.error(e); process.exit(1); });
