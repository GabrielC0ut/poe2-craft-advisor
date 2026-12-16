import { saveSearch } from "../savedSearches";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { formatPrice, type ItemState } from "../../engine";
import { sameStat, type ListingItem } from "../../engine/tradeQuery";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { savedLeague, usePrices } from "../priceStore";
import { CurrencyIcon } from "./Icons";

interface Row {
  line: string;
  value: number | null; // rolled value on the item (avg for "# to #")
  min: number | null;
  enabled: boolean;
}
interface Listing {
  amount: number;
  currency: string;
  divine: number | null;
  indexed: string;
  instant: boolean;
  online: "online" | "afk" | "offline";
  itemLevel: number | null;
  item?: ListingItem | null;
}

/** Hover preview of a listed item, compared line by line with the player's item. */
function ListingTip({ it, mine, x, y }: { it: ListingItem; mine: ItemState; x: number; y: number }) {
  const { t } = useI18n();
  const myLines = mine.explicits.filter((m) => !m.unrevealed).flatMap((m) => m.lines);
  const theirs = [...it.fractured, ...it.explicits, ...it.desecrated, ...it.crafted];
  const onlyMine = myLines.filter((l) => !sameStat(l, theirs));
  const W = Math.min(340, window.innerWidth - 16);
  const left = Math.max(8, Math.min(x + 16, window.innerWidth - W - 8));
  // Below the cursor when it fits, else above it; never off screen.
  const ref = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  useLayoutEffect(() => setH(ref.current?.offsetHeight ?? 0));
  const top = y + 12 + h <= window.innerHeight - 8 ? y + 12 : Math.max(8, y - 12 - h);
  /** Just the numbers of my line ("20", "+52"), short enough to sit next to theirs. */
  const nums = (l: string) => (l.replace(/\([^)]*\)/g, "").match(/[+-]?\d+(?:\.\d+)?/g) ?? []).join("–");
  const mod = (l: string, kind: string, i: number) => {
    const my = sameStat(l, myLines);
    return (
      <div key={`${kind}${i}`} className={`tip-mod ${kind}${my ? " have" : " extra"}`}>
        {l}
        {my && <span className="muted"> ({t("pc.tip.yours")} {nums(my) || "✓"})</span>}
      </div>
    );
  };
  return (
    <div ref={ref} className="pc-tip" style={{ left, top, width: W, visibility: h ? "visible" : "hidden" }} role="tooltip">
      <div className={`tip-head r-${it.rarity.toLowerCase()}`}>
        {it.name && <div>{it.name}</div>}
        <div>{it.typeLine}</div>
      </div>
      <div className="tip-sec muted small">
        {it.ilvl !== null && <div>{t("pc.tip.ilvl")}: {it.ilvl}</div>}
        {it.properties.map((p, i) => <div key={i}>{p}</div>)}
      </div>
      {[...it.enchants, ...it.runes, ...it.implicits].length > 0 && (
        <div className="tip-sec">{[...it.enchants, ...it.runes, ...it.implicits].map((l, i) => <div key={i} className="tip-mod implicit">{l}</div>)}</div>
      )}
      <div className="tip-sec">
        {it.fractured.map((l, i) => mod(l, "fractured", i))}
        {it.explicits.map((l, i) => mod(l, "explicit", i))}
        {it.desecrated.map((l, i) => mod(l, "desecrated", i))}
        {it.crafted.map((l, i) => mod(l, "crafted", i))}
      </div>
      {it.corrupted && <div className="tip-sec stop">{t("pc.tip.corrupted")}</div>}
      {onlyMine.length > 0 && (
        <div className="tip-sec small">
          <b>{t("pc.tip.onlyMine")}</b>
          {onlyMine.map((l, i) => <div key={i} className="tip-mod mine">{l.replace(/\([^)]*\)/g, "")}</div>)}
        </div>
      )}
      <div className="tip-legend muted small">{t("pc.tip.legend")}</div>
    </div>
  );
}
type Answer =
  | { ok: true; total: number; listings: Listing[]; median: number | null; url: string; unmatched: string[]; cached: boolean }
  | { ok: false; error: string; cooldown?: number };

const MODES = { exact: 1, close: 0.9, similar: 0.8, base: 0 } as const;
type Mode = keyof typeof MODES;

function valueOf(line: string): number | null {
  const nums = [...line.replace(/\([^)]*\)/g, "").matchAll(/-?\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));
  if (!nums.length) return null;
  return nums.length === 2 ? (nums[0]! + nums[1]!) / 2 : nums[0]!;
}

function ago(iso: string, lang: string): string {
  const s = (Date.parse(iso) - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto", style: "short" });
  const a = Math.abs(s);
  if (a < 3600) return rtf.format(Math.round(s / 60), "minute");
  if (a < 86400) return rtf.format(Math.round(s / 3600), "hour");
  return rtf.format(Math.round(s / 86400), "day");
}

/** Price check like the popular overlays: pick mods and minimums, see real listings. */
export function PriceCheck({ item, compact = false }: { item: ItemState; compact?: boolean }) {
  const { t, lang } = useI18n();
  const prices = usePrices();
  const [mode, setMode] = useState<Mode>("close");
  const [listing, setListing] = useState<"securable" | "online" | "any">("securable");
  const [missing, setMissing] = useState(true);
  const [pseudo, setPseudo] = useState(true);
  const [ilvl, setIlvl] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ans, setAns] = useState<Answer | null>(null);
  const [tip, setTip] = useState<{ i: number; x: number; y: number } | null>(null);

  const initial = useMemo<Row[]>(
    () =>
      item.explicits
        .filter((m) => !m.unrevealed)
        .flatMap((m) => m.lines.map((line) => ({ line, value: valueOf(line), min: null, enabled: !m.crafted || true }))),
    [item],
  );
  const [rows, setRows] = useState<Row[]>(initial);
  useEffect(() => {
    setRows(initial.map((r) => ({ ...r, min: r.value === null ? null : Math.floor(r.value * MODES[mode]) })));
    setAns(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initial]);
  const applyMode = (m: Mode) => {
    setMode(m);
    if (m === "base") setIlvl(true); // a crafting base is priced by base type + item level
    setRows((rs) => rs.map((r) => ({ ...r, min: r.value === null ? null : Math.floor(r.value * MODES[m]) })));
  };

  const buildReq = () => ({
      baseName: item.baseName ?? "",
      stats: mode === "base" ? [] : rows.map((r) => ({ line: r.line, min: r.min, max: null, enabled: r.enabled })),
      listing,
      itemLevelMin: ilvl || mode === "base" ? item.itemLevel : null,
      corrupted: item.corrupted ? "any" : "false",
      missing: missing && rows.filter((r) => r.enabled).length >= 3 ? 1 : 0,
      pseudoRes: pseudo,
  });
  const run = async () => {
    if (!window.advisor?.priceCheck || !item.baseName) return;
    setBusy(true);
    const res = (await window.advisor.priceCheck(savedLeague(), buildReq())) as Answer;
    setAns(res);
    setBusy(false);
  };
  const [savedMsg, setSavedMsg] = useState(false);

  const fmt = (n: number | null) => (n === null ? "—" : prices ? formatPrice(n, prices) : `${n.toFixed(2)} div`);

  return (
    <section className={`card pc${compact ? " compact" : ""}`}>
      <h3>{t("pc.title")}</h3>
      <div className="pc-opts">
        <div className="segmented" role="radiogroup">
          {(Object.keys(MODES) as Mode[]).map((m) => (
            <button key={m} className={mode === m ? "on" : ""} onClick={() => applyMode(m)} title={t(`pc.mode.${m}.d` as StringKey)}>
              {t(`pc.mode.${m}` as StringKey)}
            </button>
          ))}
        </div>
        <select value={listing} onChange={(e) => setListing(e.target.value as typeof listing)} aria-label={t("pc.listing")}>
          <option value="securable">{t("pc.instant")}</option>
          <option value="online">{t("pc.online")}</option>
          <option value="any">{t("pc.any")}</option>
        </select>
      </div>
      {mode === "base" ? <p className="muted small">{t("pc.baseHint")}</p> : <ul className="pc-rows">
        {rows.map((r, i) => (
          <li key={i} className={r.enabled ? "" : "off"}>
            <label className="pc-check">
              <input type="checkbox" checked={r.enabled} onChange={(e) => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, enabled: e.target.checked } : x)))} />
              <span className="pc-line">{r.line.replace(/\([^)]*\)/g, "")}</span>
            </label>
            {r.value !== null && (
              <input
                className="pc-min"
                type="number"
                value={r.min ?? ""}
                aria-label={t("pc.min")}
                onChange={(e) => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, min: e.target.value === "" ? null : Number(e.target.value) } : x)))}
              />
            )}
          </li>
        ))}
      </ul>}
      <div className="pc-flags small">
        <label><input type="checkbox" checked={pseudo} onChange={(e) => setPseudo(e.target.checked)} /> {t("pc.pseudo")}</label>
        <label><input type="checkbox" checked={missing} onChange={(e) => setMissing(e.target.checked)} /> {t("pc.missing")}</label>
        {item.itemLevel !== null && (
          <label><input type="checkbox" checked={ilvl} onChange={(e) => setIlvl(e.target.checked)} /> {t("pc.ilvl").replace("{n}", String(item.itemLevel))}</label>
        )}
      </div>
      <div className="row-actions">
        <button className="primary" onClick={() => void run()} disabled={busy || !window.advisor?.priceCheck}>
          {busy ? t("pc.searching") : t("pc.search")}
        </button>
        {!window.advisor?.priceCheck && <span className="muted small">{t("pop.desktopOnly")}</span>}
        {item.baseName && (
          <button
            onClick={() => {
              saveSearch({ name: `${item.name ?? item.baseName} (${t(`pc.mode.${mode}` as StringKey)})`, baseName: item.baseName!, req: buildReq() });
              setSavedMsg(true);
            }}
          >
            {savedMsg ? "✓" : t("saved.save")}
          </button>
        )}
      </div>
      {ans && !ans.ok && (
        <p className="bad small">{ans.error.includes("rate-limited") ? t("pc.rate").replace("{s}", String(ans.cooldown ?? 60)) : t("pc.error")}</p>
      )}
      {ans && ans.ok && (
        <>
          <div className="pc-summary">
            <span>{t("pc.cheapest")} <b>{fmt(ans.listings.find((l) => l.divine !== null)?.divine ?? null)}</b></span>
            <span>{t("pc.typical")} <b>{fmt(ans.median)}</b></span>
            {(() => {
              const p = ans.listings.map((l) => l.divine).filter((x): x is number => x !== null).sort((a, b) => a - b);
              if (p.length < 2) return null;
              const lo = p[Math.floor(p.length * 0.1)]!;
              const hi = p[Math.min(p.length - 1, Math.floor(p.length * 0.6))]!;
              const spread = hi / Math.max(lo, 1e-9);
              const rel = p.length >= 8 && spread < 2 ? "high" : p.length >= 4 && spread < 4 ? "medium" : "low";
              return (
                <span>
                  {t("pc.range")} <b>{fmt(lo)} – {fmt(hi)}</b> <span className={`pill rel-${rel}`}>{t(`pc.rel.${rel}` as StringKey)}</span>
                </span>
              );
            })()}
            <span className="muted">{t("pc.forSale").replace("{n}", String(ans.total))}{ans.cached ? ` · ${t("pc.cached")}` : ""}</span>
            <a href={ans.url} target="_blank" rel="noreferrer">{t("pc.open")}</a>
          </div>
          {ans.unmatched.length > 0 && <p className="muted small">{t("pc.unmatched")}: {ans.unmatched.join(" · ")}</p>}
          {ans.listings.length === 0 ? (
            <p className="muted small">{t("pc.none")}</p>
          ) : (
            <ul className="pc-list">
              {ans.listings.slice(0, compact ? 8 : 20).map((l, i) => (
                <li
                  key={i}
                  className={l.item ? "has-tip" : undefined}
                  onMouseEnter={(e) => l.item && setTip({ i, x: e.clientX, y: e.clientY })}
                  onMouseMove={(e) => l.item && setTip({ i, x: e.clientX, y: e.clientY })}
                  onMouseLeave={() => setTip(null)}
                >
                  <span className="pc-price">
                    <CurrencyIcon name={l.currency} prices={prices} size={20} />
                    <b>{l.amount}</b>
                    {l.currency !== "Divine Orb" && l.divine !== null && <span className="muted small">≈ {fmt(l.divine)}</span>}
                  </span>
                  <span className="muted small">{ago(l.indexed, lang)}</span>
                  {l.instant && <span className="tag good">{t("pc.instantTag")}</span>}
                  <span className={`dot ${l.online}`} title={t(`pc.st.${l.online}` as StringKey)} />
                  {l.itemLevel !== null && <span className="muted small">ilvl {l.itemLevel}</span>}
                </li>
              ))}
            </ul>
          )}
          {tip && ans.listings[tip.i]?.item && <ListingTip it={ans.listings[tip.i]!.item!} mine={item} x={tip.x} y={tip.y} />}
          {ans.listings.some((l) => l.item) && <p className="muted small">{t("pc.tip.hint")}</p>}
        </>
      )}
    </section>
  );
}
