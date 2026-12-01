import { useEffect, useMemo } from "react";
import { advise, costOfSteps, filtersForItem, filtersForTarget, parseItemText, type ItemState } from "../engine";
import { gameData } from "./gameData";
import { autoCheck, marketKey, useMarket } from "./marketStore";
import { usePrices } from "./priceStore";
import { useTarget } from "./targetStore";

/** Everything the guide needs for one copied item: parsed item, advice, prices, sell-vs-continue. */
export function useGuide(text: string) {
  const item: ItemState | null = useMemo(() => (text.trim() ? parseItemText(text, gameData) : null), [text]);
  const base = item?.baseId ? gameData.basesById.get(item.baseId) : undefined;
  const target = useTarget();
  const prices = usePrices();
  const advice = useMemo(() => (item && target ? advise(gameData, item, target, prices) : null), [item, target, prices]);

  const itemFilters = useMemo(() => (item && item.rarity === "Rare" ? filtersForItem(item) : []), [item]);
  const targetBaseName = target ? gameData.basesById.get(target.baseId)?.name ?? "" : "";
  const targetFilters = useMemo(() => (target ? filtersForTarget(gameData, target) : []), [target]);
  useEffect(() => {
    if (item?.baseName && itemFilters.length && advice?.verdict === "go") autoCheck(item.baseName, itemFilters);
    if (targetBaseName && targetFilters.length && advice?.verdict === "go") autoCheck(targetBaseName, targetFilters);
  }, [item, itemFilters, targetBaseName, targetFilters, advice?.verdict]);
  const nowAns = useMarket(item?.baseName ? marketKey(item.baseName, itemFilters) : "");
  const targetAns = useMarket(marketKey(targetBaseName, targetFilters));
  const sell = useMemo(() => {
    const now = nowAns && nowAns.ok ? nowAns.median : null;
    const done = targetAns && targetAns.ok ? targetAns.median : null;
    if (!advice || advice.verdict !== "go" || advice.chance === null || now === null || done === null || !prices) return { now, done, keep: null, sellBetter: false };
    const cost = costOfSteps(advice.steps, prices).divine ?? 0;
    const keep = advice.chance * done + (1 - advice.chance) * now - cost;
    return { now, done, keep, sellBetter: keep < now };
  }, [nowAns, targetAns, advice, prices]);

  return { item, base, target, prices, advice, sell, itemFilters };
}
