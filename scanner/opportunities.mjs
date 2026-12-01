const DAY = 86_400_000;

// Each record covers a completed batch, including failed and unsold attempts.
export function evaluateCrafts(materials, sales, previous, {league, unit, checked}) {
  const now = Date.parse(checked);
  const validNames = new Set(materials.map(row => row.name));
  if (!Array.isArray(sales)) throw Error("sales.json must contain an array");
  const eligible = sales.filter(batch => {
    if (batch.league !== league) return false;
    const date = Date.parse(batch.closedAt);
    const amounts = [batch.revenueDivine, batch.otherCostsDivine, batch.basketsUsed];
    if (!validNames.has(batch.recipe) || !Number.isFinite(date) || date > now ||
        !Number.isSafeInteger(batch.attempts) || batch.attempts <= 0 ||
        !amounts.every(n => Number.isFinite(n) && n >= 0) || batch.basketsUsed <= 0)
      throw Error("Invalid completed batch for " + batch.recipe);
    return now - date <= 7 * DAY;
  });
  const prior = previous?.league === league && previous.unit === unit ? previous : null;
  const evaluated = materials.map(row => {
    const old = prior?.materials.find(r => r.name === row.name);
    const change = old?.cost != null && row.cost != null ? row.cost - old.cost : null;
    const batches = eligible.filter(b => b.recipe === row.name);
    const attempts = batches.reduce((sum,b) => sum + b.attempts, 0);
    let profit = null;
    if (attempts && unit === "divine" && row.cost != null) {
      const net = batches.reduce((sum,b) =>
        sum + b.revenueDivine - b.otherCostsDivine - b.basketsUsed * row.cost, 0);
      profit = net / attempts;
    }
    const lastSaleBatch = batches.map(b => b.closedAt).sort((a,b) => Date.parse(b) - Date.parse(a))[0] ?? null;
    return {...row, change, attempts, profit, lastSaleBatch};
  });
  return evaluated.sort((a,b) => {
    if (a.profit === null) return b.profit === null ? 0 : 1;
    return b.profit === null ? -1 : b.profit - a.profit;
  });
}
