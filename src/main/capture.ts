/**
 * One-key item capture, the same way Exiled Exchange 2 does it (MIT):
 * on the app hotkey, send ONE Ctrl+Alt+C to the game (advanced item text),
 * wait briefly for the game to fill the clipboard, read it, restore the old clipboard.
 * One game action per manual key press, as GGG's tool policy requires.
 */
import { clipboard } from "electron";

type Hook = typeof import("uiohook-napi");
let hook: Hook | null = null;
function loadHook(): Hook | null {
  if (hook) return hook;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    hook = require("uiohook-napi") as Hook;
  } catch (e) {
    console.warn("uiohook-napi unavailable: one-key capture disabled", e);
  }
  return hook;
}

const POLL_DELAY = 48;
const POLL_LIMIT = 500;
const isItem = (t: string) => t.includes("Item Class:") && t.includes("--------");

/** Modifier keys the player is holding as part of the app hotkey (not re-sent). */
export function sendCopyKeys(heldMods: Array<"Ctrl" | "Alt" | "Shift">): boolean {
  const h = loadHook();
  if (!h) return false;
  const { uIOhook, UiohookKey } = h;
  const mods = (["Ctrl", "Alt"] as const).filter((k) => !heldMods.includes(k));
  const code = { Ctrl: UiohookKey.Ctrl, Alt: UiohookKey.Alt } as const;
  for (const k of mods) uIOhook.keyToggle(code[k], "down");
  uIOhook.keyTap(UiohookKey.C);
  setTimeout(() => {
    for (const k of [...mods].reverse()) uIOhook.keyToggle(code[k], "up");
  }, 10);
  return true;
}

/** Releases the non-modifier key of the app hotkey so the game doesn't see it held. */
export function releaseKey(key: string): void {
  const h = loadHook();
  const code = h?.UiohookKey[key as keyof typeof h.UiohookKey];
  if (h && typeof code === "number") h.uIOhook.keyToggle(code, "up");
}

let busy: Promise<string | null> | null = null;

export function captureItem(heldMods: Array<"Ctrl" | "Alt" | "Shift">): Promise<string | null> {
  if (busy) return busy;
  const before = clipboard.readText();
  if (isItem(before)) clipboard.writeText("");
  if (!sendCopyKeys(heldMods)) return Promise.resolve(null);
  busy = new Promise((resolve) => {
    let elapsed = 0;
    const poll = () => {
      const now = clipboard.readText();
      if (isItem(now)) {
        clipboard.writeText(isItem(before) ? "" : before);
        busy = null;
        resolve(now);
      } else if ((elapsed += POLL_DELAY) < POLL_LIMIT) setTimeout(poll, POLL_DELAY);
      else {
        clipboard.writeText(isItem(before) ? "" : before);
        busy = null;
        resolve(null);
      }
    };
    setTimeout(poll, POLL_DELAY);
  });
  return busy;
}
