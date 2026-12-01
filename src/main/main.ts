/**
 * Electron main process.
 *
 * Runs in the background with a tray icon. Two windows:
 *  - the app window (Build, Recipes, Profit, Settings): closing it hides it, the app keeps running;
 *  - the overlay: a small always-on-top panel shown next to the cursor when you press Ctrl+D in game.
 *
 * GGG overlay rule: one game action and one clipboard read per manual key press, never polling.
 * Ctrl+D: hover an item in game and press it; the app sends one Ctrl+Alt+C and reads the item.
 * Ctrl+Shift+D: fallback that reads item text already in the clipboard.
 * Esc (while the overlay has focus) or clicking elsewhere hides the overlay.
 */
import { app, BrowserWindow, clipboard, globalShortcut, ipcMain, Menu, nativeImage, screen, shell, Tray } from "electron";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";
import { PriceService, fetchLeagues } from "./prices";
import { captureItem, releaseKey } from "./capture";
import { priceCheck, searchTrade, tradeCooldown, type PriceCheckRequest, type StatFilter } from "./trade";
import { APP_ICON, TRAY_ICON } from "./icon";
import { checkForUpdate, startUpdateChecks } from "./updater";

const CAPTURE_HOTKEY = "Control+D";
const HOTKEY = "CommandOrControl+Shift+D";
const OVERLAY_W = 440;
const OVERLAY_H = 640;

let win: BrowserWindow | null = null;
let overlay: BrowserWindow | null = null;
let tray: Tray | null = null;
let quitting = false;
let prices: PriceService | null = null;

const webPreferences = () => ({
  preload: path.join(__dirname, "preload.cjs"),
  contextIsolation: true,
  nodeIntegration: false,
  sandbox: true,
});

/** Links (trade site, videos) open in the player's normal browser, never inside the app. */
function externalLinks(w: BrowserWindow) {
  w.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) void shell.openExternal(url);
    return { action: "deny" };
  });
  w.webContents.on("will-navigate", (e, url) => {
    if (/^https?:\/\//.test(url) && !url.startsWith(process.env.VITE_DEV_SERVER_URL ?? "\u0000")) {
      e.preventDefault();
      void shell.openExternal(url);
    }
  });
}

function load(w: BrowserWindow, hash = "") {
  externalLinks(w);
  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) void w.loadURL(devUrl + hash);
  else void w.loadFile(path.join(__dirname, "..", "renderer", "index.html"), hash ? { hash: hash.slice(1) } : undefined);
}

function createAppWindow() {
  win = new BrowserWindow({
    width: 560,
    height: 860,
    minWidth: 380,
    backgroundColor: "#100d0a",
    title: "PoE2 Craft Advisor",
    icon: nativeImage.createFromDataURL(APP_ICON),
    autoHideMenuBar: true,
    show: true,
    webPreferences: webPreferences(),
  });
  load(win);
  // Closing the window keeps the app running in the tray (overlay still works).
  win.on("close", (e) => {
    if (!quitting) {
      e.preventDefault();
      win?.hide();
    }
  });
}

function createOverlay() {
  overlay = new BrowserWindow({
    width: OVERLAY_W,
    height: OVERLAY_H,
    show: false,
    frame: false,
    transparent: true,
    resizable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    fullscreenable: false,
    hasShadow: false,
    webPreferences: webPreferences(),
  });
  overlay.setAlwaysOnTop(true, "screen-saver");
  overlay.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  load(overlay, "#overlay");
  overlay.on("blur", () => overlay?.hide());
}

function showApp() {
  if (!win) createAppWindow();
  win!.show();
  win!.focus();
}

let toastTimer: NodeJS.Timeout | null = null;
const TOAST_W = 340;
const TOAST_H = 96;

/**
 * Currency stacks: a small notice next to the cursor that does NOT take focus, so the game
 * keeps receiving keys and the player can Ctrl+D the next stack right away. Fades out on its own.
 */
function showCurrencyToast(text: string) {
  if (!overlay) createOverlay();
  const cursor = screen.getCursorScreenPoint();
  const area = screen.getDisplayNearestPoint(cursor).workArea;
  let x = cursor.x + 24;
  if (x + TOAST_W > area.x + area.width) x = cursor.x - TOAST_W - 24;
  const y = Math.min(Math.max(area.y, cursor.y - TOAST_H - 12), area.y + area.height - TOAST_H);
  overlay!.setBounds({ x: Math.max(area.x, x), y, width: TOAST_W, height: TOAST_H });
  overlay!.webContents.send("item-text", text);
  overlay!.showInactive();
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    if (overlay && !overlay.isFocused()) overlay.hide();
  }, 2500);
}

/** Shows the overlay next to the cursor (kept on the same screen). */
function showOverlay(text: string) {
  if (/^Rarity:\s*Currency/m.test(text) && /^Stack Size:/m.test(text)) return showCurrencyToast(text);
  if (toastTimer) clearTimeout(toastTimer);
  if (!overlay) createOverlay();
  const cursor = screen.getCursorScreenPoint();
  const area = screen.getDisplayNearestPoint(cursor).workArea;
  let x = cursor.x + 24;
  if (x + OVERLAY_W > area.x + area.width) x = cursor.x - OVERLAY_W - 24;
  const y = Math.min(Math.max(area.y, cursor.y - 120), area.y + area.height - OVERLAY_H);
  overlay!.setBounds({ x: Math.max(area.x, x), y, width: OVERLAY_W, height: OVERLAY_H });
  overlay!.webContents.send("item-text", text);
  win?.webContents.send("item-text-quiet", text); // keep the app's Item tab in sync without jumping
  overlay!.show();
  overlay!.focus(); // focus so Esc works; clicking back into the game hides it
}

function createTray() {
  tray = new Tray(nativeImage.createFromDataURL(TRAY_ICON));
  tray.setToolTip("PoE2 Craft Advisor — Ctrl+D on an item in game");
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: "Open PoE2 Craft Advisor", click: showApp },
      { label: "Check for updates", click: () => void checkForUpdate(win, true) },
      { label: `Version ${app.getVersion()}`, enabled: false },
      { type: "separator" },
      {
        label: "Quit",
        click: () => {
          quitting = true;
          app.quit();
        },
      },
    ]),
  );
  tray.on("click", showApp);
}

// Only one copy of the app may run (a second launch just opens the window).
if (!app.requestSingleInstanceLock()) app.quit();
app.on("second-instance", showApp);

app.whenReady().then(() => {
  /** Reads a file from the shared profit-snapshots branch (raw → API → GitHub CLI). */
  const snapshotFile = async (file: string): Promise<unknown> => {
    const sources: Array<[string, Record<string, string>]> = [
      [`https://raw.githubusercontent.com/GabrielC0ut/poe2-craft-advisor/profit-snapshots/${file}`, {}],
      [
        `https://api.github.com/repos/GabrielC0ut/poe2-craft-advisor/contents/${file}?ref=profit-snapshots`,
        { Accept: "application/vnd.github.raw+json", "User-Agent": "poe2-craft-advisor" },
      ],
    ];
    for (const [url, headers] of sources) {
      try {
        const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
        if (res.ok) return await res.json();
      } catch {
        /* try the next source */
      }
    }
    const { stdout } = await promisify(execFile)(
      "gh",
      ["api", "--hostname", "github.com", "-H", "Accept: application/vnd.github.raw+json", `repos/GabrielC0ut/poe2-craft-advisor/contents/${file}?ref=profit-snapshots`],
      { timeout: 20000, windowsHide: true, maxBuffer: 64 * 1024 * 1024 },
    );
    return JSON.parse(stdout);
  };
  ipcMain.handle("profit-snapshot", () => snapshotFile("latest.json"));
  ipcMain.handle("profit-history", () => snapshotFile("history.json"));

  // "Snapshot now": run the shared scanner on GitHub so the result is saved for everyone.
  // Needs GitHub CLI signed in with access to the repo; otherwise the snapshot stays local.
  ipcMain.handle("profit-share", async () => {
    try {
      await promisify(execFile)(
        "gh",
        ["api", "--hostname", "github.com", "-X", "POST", "repos/GabrielC0ut/poe2-craft-advisor/actions/workflows/profit-scanner.yml/dispatches", "-f", "ref=main"],
        { timeout: 20000, windowsHide: true },
      );
      return { ok: true as const };
    } catch (e) {
      const msg = String((e as { stderr?: string }).stderr || e);
      return { ok: false as const, reason: /ENOENT|not recognized|not found/i.test(msg) ? "no-gh" : /401|403|auth|login/i.test(msg) ? "no-access" : "failed" };
    }
  });

  createAppWindow();
  createOverlay();
  createTray();
  startUpdateChecks(() => win);

  globalShortcut.register(CAPTURE_HOTKEY, () => {
    releaseKey("D");
    void captureItem(["Ctrl"]).then((text) => {
      if (text) showOverlay(text);
    });
  });
  globalShortcut.register(HOTKEY, () => {
    const text = clipboard.readText(); // one read per key press
    if (text.includes("Item Class:")) showOverlay(text);
  });

  ipcMain.handle("app-version", () => app.getVersion());
  ipcMain.handle("update:check", () => checkForUpdate(win, true));
  ipcMain.handle("overlay:hide", () => overlay?.hide());
  ipcMain.handle("app:open", (_e, tab?: string) => {
    showApp();
    if (tab) win?.webContents.send("open-tab", tab);
    overlay?.hide();
  });
  ipcMain.handle("window:wide", (_e, wide: boolean) => {
    if (!win) return;
    const [w, h] = win.getSize();
    const target = wide ? Math.max(w ?? 0, 1040) : Math.min(w ?? 560, 600);
    if (target !== w) win.setSize(target, h ?? 860);
  });

  // Prices: fetched here (main process) so pages never talk to other sites themselves.
  prices = new PriceService("Forbidden Rites", (snap) => {
    win?.webContents.send("prices", snap);
    overlay?.webContents.send("prices", snap);
  });
  ipcMain.handle("prices:get", () => prices?.current ?? null);
  ipcMain.handle("prices:refresh", () => prices?.refresh() ?? null);
  ipcMain.handle("prices:setLeague", (_e, league: string) => prices?.setLeague(league));
  ipcMain.handle("leagues:get", async () => {
    try {
      return await fetchLeagues();
    } catch {
      return [];
    }
  });
  prices.start();
  // Class popularity for the chosen league (poe.ninja builds), cached 30 min.
  let classCache: { at: number; league: string; rows: unknown[] } | null = null;
  ipcMain.handle("meta:classes", async (_e, league: string) => {
    if (classCache && classCache.league === league && Date.now() - classCache.at < 30 * 60_000) return classCache.rows;
    try {
      const res = await fetch("https://poe.ninja/poe2/api/data/build-index-state", {
        headers: { "User-Agent": "poe2-craft-advisor" },
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) return [];
      const j = (await res.json()) as { leagueBuilds?: Array<{ leagueName: string; total: number; statistics: unknown[] }> };
      const lb = j.leagueBuilds?.find((l) => l.leagueName === league) ?? j.leagueBuilds?.[0];
      const rows = lb?.statistics ?? [];
      classCache = { at: Date.now(), league, rows };
      return rows;
    } catch {
      return [];
    }
  });
  ipcMain.handle("trade:priceCheck", (_e, league: string, req: PriceCheckRequest) =>
    priceCheck(league, req, prices?.current ?? null).then(
      (r) => ({ ok: true as const, ...r }),
      (e: unknown) => ({ ok: false as const, error: String(e), cooldown: tradeCooldown() }),
    ),
  );
  ipcMain.handle("trade:cooldown", () => tradeCooldown());
  ipcMain.handle("trade:search", (_e, league: string, baseName: string, filters: StatFilter[]) =>
    searchTrade(league, baseName, filters, prices?.current ?? null).then(
      (r) => ({ ok: true as const, ...r }),
      (e: unknown) => ({ ok: false as const, error: String(e) }),
    ),
  );
});

app.on("before-quit", () => {
  quitting = true;
});
app.on("will-quit", () => {
  globalShortcut.unregisterAll();
  prices?.stop();
});
// Keep running in the tray when windows are closed.
app.on("window-all-closed", () => {
  /* stay alive */
});
