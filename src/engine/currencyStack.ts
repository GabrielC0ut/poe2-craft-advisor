/**
 * Reads a copied currency stack: "Rarity: Currency" + name + "Stack Size: 1,234/5,000".
 * Returns null for anything else.
 */
export function parseCurrencyStack(text: string): { name: string; qty: number } | null {
  const lines = text.split(/\r?\n/).map((l) => l.trim());
  const rarity = lines.find((l) => l.startsWith("Rarity:"));
  if (!rarity || !/Currency/i.test(rarity)) return null;
  const name = lines[lines.indexOf(rarity) + 1];
  const stack = lines.find((l) => l.startsWith("Stack Size:"));
  if (!name || !stack) return null;
  const m = /Stack Size:\s*([\d.,\s]+)\s*\//.exec(stack);
  if (!m) return null;
  const qty = Number(m[1]!.replace(/[^\d]/g, ""));
  return Number.isFinite(qty) && qty > 0 ? { name, qty } : null;
}
