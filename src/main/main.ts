/**
 * Electron main process.
 *
 * GGG overlay rule: read the clipboard only once per manual key press, never poll.
 * Current flow: the player presses Ctrl+Alt+C in game (the game copies the item), then
 * the app hotkey (Ctrl+Shift+D) makes the app read the clipboard once and show the item.
 * Phase 7 replaces this with a single hotkey that sends one Ctrl+Alt+C itself.
 */
import { app, BrowserWindow, clipboard, globalShortcut, ipcMain } from "electron";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";

const HOTKEY = "CommandOrControl+Shift+D";
let win: BrowserWindow | null = null;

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
    const {stdout} = await promisify(execFile)("gh", [
      "api", "--hostname", "github.com", "-H", "Accept: application/vnd.github.raw+json",
      "repos/GabrielC0ut/poe2-craft-advisor/contents/latest.json?ref=profit-snapshots"
    ], {timeout: 15000, windowsHide: true});
    return JSON.parse(stdout);
  });
  createWindow();
  globalShortcut.register(HOTKEY, () => {
    if (!win) return;
    const text = clipboard.readText(); // one read per key press
    if (text.includes("Item Class:")) {
      win.webContents.send("item-text", text);
      win.showInactive();
    }
  });
  ipcMain.handle("app-version", () => app.getVersion());
});

app.on("will-quit", () => globalShortcut.unregisterAll());
app.on("window-all-closed", () => app.quit());
