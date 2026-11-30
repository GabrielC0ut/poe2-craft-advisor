/** Pure fetch helpers for poe.ninja PoE2 prices (no Electron imports, testable in Node). */
import type { PriceSnapshot } from "../engine/prices";

const TYPES = ["Currency", "Essences", "Ritual", "Abyss", "Breach", "Fragments", "Verisium", "Delirium", "Runes"];
const UA = "poe2-craft-advisor/0.1 (fan tool; github.com/GabrielC0ut/poe2-craft-advisor)";
export async function fetchLeagues(): Promise<string[]> {
  const res = await fetch("https://poe.ninja/poe2/api/economy/leagues", { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`leagues: HTTP ${res.status}`);
  const list = (await res.json()) as Array<{ id: string }>;
  return list.map((l) => l.id);
}

export async function fetchPrices(league: string): Promise<PriceSnapshot> {
  const snap: PriceSnapshot = {
    league,
    fetchedAt: new Date().toISOString(),
    exaltedPerDivine: 0,
    source: "poe.ninja",
    items: { "Divine Orb": { divine: 1, image: null } },
  };
  for (const type of TYPES) {
    const url = `https://poe.ninja/poe2/api/economy/exchange/current/overview?league=${encodeURIComponent(league)}&type=${type}`;
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (!res.ok) continue;
    const d = (await res.json()) as any;
    if (d?.core?.primary !== "divine") continue; // empty or unexpected unit
    if (d.core.rates?.exalted) snap.exaltedPerDivine = d.core.rates.exalted;
    const names = new Map<string, { name: string; image: string | null }>();
    for (const it of d.items ?? []) names.set(it.id, { name: it.name, image: it.image ?? null });
    for (const it of d.core.items ?? []) if (!names.has(it.id)) names.set(it.id, { name: it.name, image: it.image ?? null });
    for (const line of d.lines ?? []) {
      const meta = names.get(line.id);
      if (meta && typeof line.primaryValue === "number") snap.items[meta.name] = { divine: line.primaryValue, image: meta.image };
    }
    const divineMeta = names.get("divine");
    if (divineMeta?.image) snap.items["Divine Orb"] = { divine: 1, image: divineMeta.image };
  }
  if (!snap.exaltedPerDivine) throw new Error("no price data");
  return snap;
}

