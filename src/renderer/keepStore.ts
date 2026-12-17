/**
 * Per item class, per viewer: mod families the user wants to keep ("I want Strength on my amulets") and
 * families they don't need ("my resistances are capped").
 */
const KEEP = "improve.keep.v1";
const DROP = "improve.drop.v1";

type Store = Record<string, string[]>;

function load(key: string): Store {
  try {
    return (JSON.parse(localStorage.getItem(key) ?? "{}") as Store) ?? {};
  } catch {
    return {};
  }
}

function save(key: string, itemClass: string, family: string, on: boolean): string[] {
  const s = load(key);
  const cur = new Set(s[itemClass] ?? []);
  if (on) cur.add(family);
  else cur.delete(family);
  s[itemClass] = [...cur];
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {
    // storage unavailable: the choice lasts for this session only
  }
  return s[itemClass]!;
}

export function keptFamilies(itemClass: string): string[] {
  return load(KEEP)[itemClass] ?? [];
}

export function setKept(itemClass: string, family: string, on: boolean): string[] {
  return save(KEEP, itemClass, family, on);
}

export function droppedFamilies(itemClass: string): string[] {
  return load(DROP)[itemClass] ?? [];
}

export function setDropped(itemClass: string, family: string, on: boolean): string[] {
  return save(DROP, itemClass, family, on);
}
