import { useEffect, useMemo, useRef } from "react";
import { advise, costOfSteps, observeStep, filtersForItem, filtersForTarget, parseItemText, type ItemState } from "../engine";
import { gameData } from "./gameData";
import { autoCheck, marketKey, useMarket } from "./marketStore";
import { usePrices } from "./priceStore";
import { useTarget } from "./targetStore";
import { recordEvent, useJournal } from "./journalStore";
import { useSkipped } from "./skipStore";

/** Everything the guide needs for one copied item: parsed item, advice, prices, sell-vs-continue. */
export function useGuide(text: string, opts: { learn?: boolean } = {}) {
  const item: ItemState | null = useMemo(() => (text.trim() ? parseItemText(text, gameData) : null), [text]);
  const base = item?.baseId ? gameData.basesById.get(item.baseId) : undefined;
  const target = useTarget();
  const prices = usePrices();
  const { learned } = useJournal(); // re-advise when learned odds change
  const skipped = useSkipped(); // "I don't have this" items: advise another way
  const advice = useMemo(
    () => (item && target ? advise(gameData, item, target, prices, { avoid: skipped }) : null),
    [item, target, prices, learned, skipped],
  );

  // Learning: compare this copy with the previous one; if the advised action was used, log the result.
  const prevRef = useRef<{ item: ItemState; advice: typeof advice; target: typeof target } | null>(null);
  useEffect(() => {
    if (!item) return;
    const prev = prevRef.current;
    // Only when the goal is unchanged: advice made for another goal says nothing about this one.
    if (opts.learn && prev && prev.item !== item && prev.target === target && prev.advice?.verdict === "go" && prev.advice.steps[0]) {
      const ev = observeStep(gameData, prev.item, item, prev.advice.steps[0], target, prev.advice.chance, prices);
      if (ev) recordEvent(ev, prev.item, target?.name || item.baseName || "");
    }
    prevRef.current = { item, advice, target };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item, advice]);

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
