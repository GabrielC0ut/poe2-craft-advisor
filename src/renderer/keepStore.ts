/** Mod families the user wants to keep, per item class ("I want Strength on my amulets"). Per viewer. */
const KEY = "improve.keep.v1";

type Store = Record<string, string[]>;

function load(): Store {
  try {
    return (JSON.parse(localStorage.getItem(KEY) ?? "{}") as Store) ?? {};
  } catch {
    return {};
  }
}

export function keptFamilies(itemClass: string): string[] {
  return load()[itemClass] ?? [];
}

export function setKept(itemClass: string, family: string, on: boolean): string[] {
  const s = load();
  const cur = new Set(s[itemClass] ?? []);
  if (on) cur.add(family);
  else cur.delete(family);
  s[itemClass] = [...cur];
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // storage unavailable: the choice lasts for this session only
  }
  return s[itemClass]!;
}
