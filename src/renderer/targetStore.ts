import { useEffect, useState } from "react";
import type { Target } from "../engine";

const KEY = "target";
const EVENT = "target-changed";

export function loadTarget(): Target | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Target) : null;
  } catch {
    return null;
  }
}

export function saveTarget(t: Target | null): void {
  try {
    if (t) localStorage.setItem(KEY, JSON.stringify(t));
    else localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable: target lives only in memory */
  }
  memory = t;
  window.dispatchEvent(new Event(EVENT));
}

let memory: Target | null = null;

// Other windows (the in-game overlay) see the new target as soon as one is saved.
window.addEventListener("storage", (e) => {
  if (e.key === KEY) window.dispatchEvent(new Event(EVENT));
});

/**
 * Re-reads the saved goal. The overlay calls this on every Ctrl+D so a goal changed in the app
 * is used even if the cross-window "storage" event was missed (hidden/throttled window).
 */
export function refreshTarget(): void {
  window.dispatchEvent(new Event(EVENT));
}

/** Current target, shared between tabs. */
export function useTarget(): Target | null {
  const [t, setT] = useState<Target | null>(() => loadTarget() ?? memory);
  useEffect(() => {
    const on = () =>
      setT((cur) => {
        const next = loadTarget() ?? memory;
        return JSON.stringify(next) === JSON.stringify(cur) ? cur : next;
      });
    window.addEventListener(EVENT, on);
    window.addEventListener("focus", on);
    return () => {
      window.removeEventListener(EVENT, on);
      window.removeEventListener("focus", on);
    };
  }, []);
  return t;
}
