/**
 * Electron main process.
 *
 * GGG overlay rule: read the clipboard only once per manual key press, never poll.
 * Ctrl+D: hover an item in game and press it; the app sends one Ctrl+Alt+C and reads the item.
 * Ctrl+Shift+D: fallback that reads item text already in the clipboard.
 */
import { app, BrowserWindow, clipboard, globalShortcut, ipcMain } from "electron";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";
import { PriceService, fetchLeagues } from "./prices";
import { captureItem, releaseKey } from "./capture";
import { searchTrade, type StatFilter } from "./trade";

/** One key: hover an item in game and press it (sends Ctrl+Alt+C once, reads the item). */
const CAPTURE_HOTKEY = "Control+D";
/** Fallback: read whatever item text is already in the clipboard. */
const HOTKEY = "CommandOrControl+Shift+D";
let win: BrowserWindow | null = null;
let prices: PriceService | null = null;

function createWindow() {
  win = new BrowserWindow({
    width: 520,
    height: 820,
    minWidth: 380,
    backgroundColor: "#100d0a",
    title: "PoE2 Craft Advisor",
    autoHideMenuBar: true,
    alwaysOnTop: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) void win.loadURL(devUrl);
  else void win.loadFile(path.join(__dirname, "..", "renderer", "index.html"));
}

app.whenReady().then(() => {
  ipcMain.handle("profit-snapshot", async () => {
    // Public repo: read the snapshot directly (works without the gh CLI); gh as fallback.
    const sources: Array<[string, Record<string, string>]> = [
      ["https://raw.githubusercontent.com/GabrielC0ut/poe2-craft-advisor/profit-snapshots/latest.json", {}],
      [
        "https://api.github.com/repos/GabrielC0ut/poe2-craft-advisor/contents/latest.json?ref=profit-snapshots",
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
      ["api", "--hostname", "github.com", "-H", "Accept: application/vnd.github.raw+json", "repos/GabrielC0ut/poe2-craft-advisor/contents/latest.json?ref=profit-snapshots"],
      { timeout: 15000, windowsHide: true },
    );
    return JSON.parse(stdout);
  });
  createWindow();
  globalShortcut.register(CAPTURE_HOTKEY, () => {
    releaseKey("D");
    void captureItem(["Ctrl"]).then((text) => {
      if (text && win) {
        win.webContents.send("item-text", text);
        win.showInactive();
      }
    });
  });
  globalShortcut.register(HOTKEY, () => {
    if (!win) return;
    const text = clipboard.readText(); // one read per key press
    if (text.includes("Item Class:")) {
      win.webContents.send("item-text", text);
      win.showInactive();
    }
  });
  ipcMain.handle("app-version", () => app.getVersion());
  // Wide layout: widen the window for two columns (keeps the height the player chose).
  ipcMain.handle("window:wide", (_e, wide: boolean) => {
    if (!win) return;
    const [w, h] = win.getSize();
    const target = wide ? Math.max(w ?? 0, 1040) : Math.min(w ?? 520, 560);
    if (target !== w) win.setSize(target, h ?? 820);
  });

  // Prices: fetched here (main process) so the page itself never talks to other sites.
  prices = new PriceService("Forbidden Rites", (snap) => win?.webContents.send("prices", snap));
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
  ipcMain.handle("trade:search", (_e, league: string, baseName: string, filters: StatFilter[]) =>
    searchTrade(league, baseName, filters, prices?.current ?? null).then(
      (r) => ({ ok: true as const, ...r }),
      (e: unknown) => ({ ok: false as const, error: String(e) }),
    ),
  );
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
  prices?.stop();
});
app.on("window-all-closed", () => app.quit());
