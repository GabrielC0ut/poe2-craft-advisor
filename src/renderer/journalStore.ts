/**
 * Craft journal: every real action the player takes while following the guide, plus finished
 * crafts and what they sold for. The app learns mod odds from it (engine/learn.ts) and shows the
 * player's real profit. Stored locally; export/import lets friends pool their results.
 */
import { useEffect, useState } from "react";
import { learnFrom, sameItem, type CraftEvent, type ItemState, type Learned } from "../engine";
import { gameData } from "./gameData";

export interface CraftSession {
  id: string;
  label: string;
  baseName: string;
  start: number;
  end: number;
  actions: number;
  hits: number;
  /** Divine spent on logged actions. */
  spent: number;
  soldFor: number | null;
}

interface Journal {
  events: CraftEvent[];
  sessions: CraftSession[];
}

const KEY = "craftJournal";
const EVENT = "journal-changed";
const MAX_EVENTS = 5000;

function load(): Journal {
  try {
    const j = JSON.parse(localStorage.getItem(KEY) ?? "null") as Journal | null;
    return j && Array.isArray(j.events) ? { events: j.events, sessions: j.sessions ?? [] } : { events: [], sessions: [] };
  } catch {
    return { events: [], sessions: [] };
  }
}

function save(j: Journal) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ events: j.events.slice(-MAX_EVENTS), sessions: j.sessions.slice(0, 300) }));
  } catch {
    /* storage full or blocked: keep in memory only */
  }
  applyLearning(j);
  window.dispatchEvent(new Event(EVENT));
}

let learned: Learned = learnFrom([]);
function applyLearning(j: Journal) {
  learned = learnFrom(j.events);
  gameData.setWeightAdjust(learned.adjust);
}
applyLearning(load());
// Another window (overlay vs app) wrote the journal: pick up its learning too.
window.addEventListener("storage", (e) => {
  if (e.key === KEY) {
    applyLearning(load());
    window.dispatchEvent(new Event(EVENT));
  }
});

/** Adds one observed action; starts a new craft session when the item is a different one. */
export function recordEvent(ev: CraftEvent, prev: ItemState, label: string) {
  const j = load();
  j.events.push(ev);
  const cur = j.sessions[0];
  const last = j.events.length > 1 ? j.events[j.events.length - 2] : null;
  const continuing = cur && cur.soldFor === null && last && last.baseId === ev.baseId && ev.ts - cur.end < 3 * 3600_000 && prev.baseName === cur.baseName;
  const s: CraftSession = continuing
    ? cur!
    : { id: `c${ev.ts}`, label, baseName: prev.baseName ?? "", start: ev.ts, end: ev.ts, actions: 0, hits: 0, spent: 0, soldFor: null };
  s.end = ev.ts;
  s.actions++;
  if (ev.hit) s.hits++;
  s.spent += ev.cost ?? 0;
  if (!continuing) j.sessions.unshift(s);
  save(j);
}

export function setSold(id: string, divine: number | null) {
  const j = load();
  const s = j.sessions.find((x) => x.id === id);
  if (s) s.soldFor = divine;
  save(j);
}

export function exportJournal(): string {
  return JSON.stringify(load());
}

/** Merges a friend's journal (events deduplicated by time + base + step). */
export function importJournal(json: string): number {
  const other = JSON.parse(json) as Journal;
  const j = load();
  const seen = new Set(j.events.map((e) => `${e.ts}|${e.baseId}|${e.step}`));
  let n = 0;
  for (const e of other.events ?? []) {
    const k = `${e.ts}|${e.baseId}|${e.step}`;
    if (!seen.has(k)) {
      j.events.push(e);
      seen.add(k);
      n++;
    }
  }
  j.events.sort((a, b) => a.ts - b.ts);
  save(j);
  return n;
}

export function resetJournal() {
  save({ events: [], sessions: [] });
}

export { sameItem };

/** Journal + what was learned from it, live. */
export function useJournal(): { journal: Journal; learned: Learned } {
  const [state, setState] = useState(() => ({ journal: load(), learned }));
  useEffect(() => {
    const on = () => setState({ journal: load(), learned });
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return state;
}
