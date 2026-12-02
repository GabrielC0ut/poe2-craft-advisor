/**
 * Items the player said "I don't have" in the guide. The advisor skips steps that use them and
 * suggests another way. Stored locally; cleared with "undo" in the guide.
 */
import { useEffect, useState } from "react";

const KEY = "skipped-items";
const EVENT = "skipped-changed";

export function loadSkipped(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function save(list: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* keep in memory only */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function skipItem(name: string) {
  const l = loadSkipped();
  if (!l.includes(name)) save([...l, name]);
}

export function unskipAll() {
  save([]);
}

window.addEventListener("storage", (e) => {
  if (e.key === KEY) window.dispatchEvent(new Event(EVENT));
});

export function useSkipped(): string[] {
  const [l, setL] = useState(loadSkipped);
  useEffect(() => {
    const on = () => setL(loadSkipped());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return l;
}
