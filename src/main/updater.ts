/**
 * Self-update for the portable exe.
 *
 * On start (and every 6 hours) the app reads version.json from the "latest" GitHub release.
 * If it is newer, the player is asked. On yes: the new exe is downloaded next to the current
 * one, a tiny script waits for the app to close, swaps the files and starts the new version.
 */
import { app, dialog, type BrowserWindow } from "electron";
import { spawn } from "node:child_process";
import { createWriteStream } from "node:fs";
import { rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

const BASE = "https://github.com/GabrielC0ut/poe2-craft-advisor/releases/latest/download/";
const CHECK_EVERY = 6 * 3600_000;

interface Latest {
  version: string;
  notes?: string;
}

/** True when version a is newer than b (numeric dotted versions). */
export function isNewer(a: string, b: string): boolean {
  const pa = a.split(".").map((x) => parseInt(x, 10) || 0);
  const pb = b.split(".").map((x) => parseInt(x, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d !== 0) return d > 0;
  }
  return false;
}

let busy = false;
let skipped: string | null = null;

async function fetchLatest(): Promise<Latest | null> {
  try {
    const res = await fetch(BASE + "version.json", { signal: AbortSignal.timeout(15000), headers: { "User-Agent": "poe2-craft-advisor" } });
    if (!res.ok) return null;
    const j = (await res.json()) as Latest;
    return typeof j.version === "string" ? j : null;
  } catch {
    return null;
  }
}

/** Checks for an update and asks the player. `manual` also reports "up to date" and errors. */
export async function checkForUpdate(parent: BrowserWindow | null, manual = false): Promise<void> {
  const exe = process.env.PORTABLE_EXECUTABLE_FILE; // set by the portable launcher
  if (busy || !app.isPackaged) return;
  busy = true;
  try {
    const latest = await fetchLatest();
    const current = app.getVersion();
    if (!latest) {
      if (manual) void dialog.showMessageBox({ type: "warning", message: "Could not check for updates.", detail: "No connection to GitHub. Try again later." });
      return;
    }
    if (!isNewer(latest.version, current) || (!manual && skipped === latest.version)) {
      if (manual) void dialog.showMessageBox({ type: "info", message: `You have the latest version (${current}).` });
      return;
    }
    const opts = {
      type: "question" as const,
      buttons: ["Update now", "Later"],
      defaultId: 0,
      cancelId: 1,
      title: "PoE2 Craft Advisor",
      message: `A new version is available: ${latest.version} (you have ${current}).`,
      detail: (latest.notes ? latest.notes + "\n\n" : "") + "Update now? The app restarts in a few seconds. Your goals, recipes and craft journal are kept.",
    };
    const { response } = parent ? await dialog.showMessageBox(parent, opts) : await dialog.showMessageBox(opts);
    if (response !== 0) {
      skipped = latest.version;
      return;
    }
    if (process.platform !== "win32") {
      void dialog.showMessageBox({ type: "info", message: "Download the new version from the project page.", detail: BASE + "PoE2-Craft-Advisor-Setup.exe" });
      return;
    }
    if (exe) await installPortableUpdate(exe);
    else await installInstalledUpdate();
  } catch (e) {
    void dialog.showMessageBox({ type: "error", message: "The update failed.", detail: String(e) + "\n\nYou can download it from the project page instead." });
  } finally {
    busy = false;
  }
}

/**
 * electron-updater is CommonJS with `autoUpdater` as a getter: a native `import()` (esbuild keeps
 * it for external packages) only exposes it on `default` (0.2.88 bug: "setting 'autoDownload'").
 */
export function pickAutoUpdater<T>(mod: { autoUpdater?: T; default?: { autoUpdater?: T } }): T | undefined {
  return mod.autoUpdater ?? mod.default?.autoUpdater;
}

/** Installed copy (setup exe): electron-updater downloads the new installer and restarts silently. */
async function installInstalledUpdate() {
  try {
    const autoUpdater = pickAutoUpdater(await import("electron-updater"));
    if (!autoUpdater) throw Error("electron-updater not available");
    autoUpdater.autoDownload = false;
    autoUpdater.autoInstallOnAppQuit = true;
    const res = await autoUpdater.checkForUpdates();
    if (!res?.isUpdateAvailable) return;
    await autoUpdater.downloadUpdate();
    autoUpdater.quitAndInstall(true, true);
  } catch {
    // Fallback: download the installer and run it silently; it replaces this copy and restarts.
    await runSetupInstaller();
  }
}

async function runSetupInstaller() {
  const file = path.join(app.getPath("temp"), "PoE2-Craft-Advisor-Setup.exe");
  const res = await fetch(BASE + "PoE2-Craft-Advisor-Setup.exe", { headers: { "User-Agent": "poe2-craft-advisor" } });
  if (!res.ok || !res.body) throw Error("Download failed: HTTP " + res.status);
  await pipeline(Readable.fromWeb(res.body as import("node:stream/web").ReadableStream), createWriteStream(file));
  // One-click NSIS: /S installs silently over the current copy, --force-run starts the app after.
  spawn(file, ["/S", "--force-run"], { detached: true, stdio: "ignore", windowsHide: true }).unref();
  app.exit(0);
}

/**
 * Portable copy: download the new exe next to the current one, then a hidden PowerShell waits
 * for this app and its portable launcher to exit, swaps the file (retrying while Windows still
 * holds it) and starts the new version. No console window is shown.
 */
async function installPortableUpdate(exe: string) {
  const dir = path.dirname(exe);
  const tmp = path.join(dir, path.basename(exe, ".exe") + ".update.tmp");
  const ready = path.join(dir, path.basename(exe, ".exe") + ".update.exe");
  const res = await fetch(BASE + "PoE2-Craft-Advisor.exe", { headers: { "User-Agent": "poe2-craft-advisor" } });
  if (!res.ok || !res.body) throw Error("Download failed: HTTP " + res.status);
  await pipeline(Readable.fromWeb(res.body as import("node:stream/web").ReadableStream), createWriteStream(tmp));
  await rm(ready, { force: true });
  await rename(tmp, ready);
  const q = (p: string) => p.replace(/'/g, "''");
  const script = path.join(dir, "poe2-craft-advisor-update.ps1");
  await writeFile(
    script,
    [
      `$ids = @(${process.pid}, ${process.ppid})`,
      "foreach ($id in $ids) { Wait-Process -Id $id -Timeout 60 -ErrorAction SilentlyContinue }",
      "for ($i = 0; $i -lt 30; $i++) {",
      `  try { Move-Item -LiteralPath '${q(ready)}' -Destination '${q(exe)}' -Force -ErrorAction Stop; break } catch { Start-Sleep -Milliseconds 500 }`,
      "}",
      `Start-Process -FilePath '${q(exe)}'`,
      "Remove-Item -LiteralPath $MyInvocation.MyCommand.Path -Force",
    ].join("\r\n"),
  );
  spawn("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-WindowStyle", "Hidden", "-File", script], {
    detached: true,
    stdio: "ignore",
    windowsHide: true,
  }).unref();
  app.exit(0);
}

export function startUpdateChecks(getWindow: () => BrowserWindow | null) {
  setTimeout(() => void checkForUpdate(getWindow()), 5000);
  setInterval(() => void checkForUpdate(getWindow()), CHECK_EVERY);
}
