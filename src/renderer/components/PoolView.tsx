import { useMemo, useState } from "react";
import { displayModText, ladderKey, oneIn, type BaseItem, type PoolEntry, type PoolResult } from "../../engine";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";

type SideName = "prefix" | "suffix";

interface Family {
  key: string;
  side: SideName;
  entries: PoolEntry[]; // eligible tiers, best first
  blocked: PoolEntry[];
  chance: number;
  weight: number;
  label: string;
  tags: string[];
  crafts: string[]; // essences / alloys that guarantee this family on the base
}

/** Tags that say nothing useful to a player. */
const HIDDEN_TAGS = new Set(["", "default", "gem", "has_affliction_notable"]);

function groupFamilies(pool: PoolResult, crafts: Map<string, string[]>): Family[] {
  const map = new Map<string, Family>();
  for (const e of pool.entries) {
    const key = ladderKey(e.mod);
    let f = map.get(key);
    if (!f) {
      f = { key, side: e.mod.side as SideName, entries: [], blocked: [], chance: 0, weight: 0, label: "", tags: [], crafts: crafts.get(key) ?? [] };
      map.set(key, f);
    }
    if (e.excluded) f.blocked.push(e);
    else {
      f.entries.push(e);
      f.chance += e.probability ?? 0;
      f.weight += e.weight ?? 0;
    }
    for (const tag of e.mod.tags) if (!HIDDEN_TAGS.has(tag) && !f.tags.includes(tag)) f.tags.push(tag);
  }
  for (const f of map.values()) {
    f.entries.sort((a, b) => a.tier - b.tier);
    f.blocked.sort((a, b) => a.tier - b.tier);
    const best = f.entries[0] ?? f.blocked[0];
    f.label = best ? displayModText(best.mod.text).replace(/\n/g, " · ") : f.key;
  }
  return [...map.values()];
}

const pct = (x: number, digits = 1) => `${(x * 100).toFixed(digits)}%`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, " ");

export function PoolView({ pool, base }: { pool: PoolResult; base?: BaseItem | null }) {
  const { t } = useI18n();
  const [showBlocked, setShowBlocked] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");

  const crafts = useMemo(() => {
    const m = new Map<string, string[]>();
    if (!base) return m;
    for (const c of gameData.craftsForBase(base)) {
      const k = ladderKey(c.mod);
      const list = m.get(k) ?? [];
      if (!list.includes(c.item)) list.push(c.item);
      m.set(k, list);
    }
    const rank = (n: string) => (/^Perfect/.test(n) ? 0 : /^Greater/.test(n) ? 1 : /^Lesser/.test(n) ? 3 : 2);
    for (const list of m.values()) list.sort((a, b) => rank(a) - rank(b));
    return m;
  }, [base]);

  const families = useMemo(() => groupFamilies(pool, crafts), [pool, crafts]);
  const eligibleAll = families.filter((f) => f.entries.length);
  const sideTotal: Record<SideName, number> = { prefix: 0, suffix: 0 };
  for (const f of eligibleAll) sideTotal[f.side] += f.chance;

  const allTags = useMemo(() => {
    const count = new Map<string, number>();
    for (const f of families) if (f.entries.length) for (const tg of f.tags) count.set(tg, (count.get(tg) ?? 0) + 1);
    return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k);
  }, [families]);

  const q = query.trim().toLowerCase();
  const matches = (f: Family) =>
    (!tag || f.tags.includes(tag)) && (!q || f.label.toLowerCase().includes(q) || f.crafts.some((c) => c.toLowerCase().includes(q)));
  const eligible = eligibleAll.filter(matches).sort((a, b) => b.chance - a.chance);
  const blocked = families.filter((f) => !f.entries.length && matches(f));
  const shown = eligible.reduce((s, f) => s + f.chance, 0);

  if (!pool.check.legal) {
    return (
      <div className="notice bad">
        <b>{t("pool.illegal")}</b>
        <ul>
          {pool.check.reasons.map((r) => (
            <li key={r}>{t(`check.${r.split(":")[0]}` as StringKey)}</li>
          ))}
        </ul>
      </div>
    );
  }

  const renderFamily = (f: Family) => {
    const sideShare = sideTotal[f.side] ? f.chance / sideTotal[f.side] : 0;
    return (
      <li key={f.key} className={`family ${f.side}`}>
        <button className="family-row" onClick={() => setOpen(open === f.key ? null : f.key)} aria-expanded={open === f.key}>
          <span className={`side-badge ${f.side}`}>{f.side === "prefix" ? "P" : "S"}</span>
          <span className="family-text">
            {f.label}
            {(f.tags.length > 0 || f.crafts.length > 0) && (
              <span className="family-meta">
                {f.tags.slice(0, 4).map((tg) => (
                  <span key={tg} className="mod-tag">{cap(tg)}</span>
                ))}
                {f.crafts.slice(0, 2).map((c) => (
                  <span key={c} className="mod-tag craft" title={t("pool.craftHint")}>{c}</span>
                ))}
              </span>
            )}
          </span>
          <span className="family-chance">
            <b>{pct(f.chance)}</b>
            <small title={t("pool.sideShareHint")}>
              {f.side === "prefix" ? "P" : "S"} {pct(sideShare, 0)} · {oneIn(f.chance)}
            </small>
          </span>
          <span className="bar" aria-hidden="true">
            <span style={{ width: `${Math.min(100, f.chance * 100 * 4)}%` }} />
          </span>
        </button>
        {open === f.key && (
          <table className="tiers">
            <thead>
              <tr>
                <th>{t("pool.tier")}</th>
                <th>{t("pool.mod")}</th>
                <th className="num">iLvl</th>
                <th className="num">{t("pool.weight")}</th>
                <th className="num">{t("pool.chance")}</th>
              </tr>
            </thead>
            <tbody>
              {f.entries.map((e) => (
                <tr key={e.mod.id}>
                  <td className="tier">T{e.tier}</td>
                  <td>{displayModText(e.mod.text).replace(/\n/g, " · ")}</td>
                  <td className="num">{e.mod.level}</td>
                  <td className="num">{e.weight == null || e.weightIsPlaceholder ? "?" : e.weight}</td>
                  <td className="num">{pct(e.probability ?? 0, 2)}</td>
                </tr>
              ))}
              {f.blocked.map((e) => (
                <tr key={e.mod.id} className="blocked-tier">
                  <td className="tier">T{e.tier}</td>
                  <td>{displayModText(e.mod.text).replace(/\n/g, " · ")}</td>
                  <td className="num">{e.mod.level}</td>
                  <td className="num" colSpan={2}>
                    <small>{t(`reason.${e.excluded}` as StringKey)}</small>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </li>
    );
  };

  return (
    <div className="pool">
      <p className="muted small">{pool.weightsKnown ? t("pool.weightsSource") : t("pool.weightsUnknown")}</p>

      <div className="pool-split" aria-label={t("pool.split")}>
        <span className="pool-split-bar">
          <span className="prefix" style={{ width: pct(sideTotal.prefix) }} />
          <span className="suffix" style={{ width: pct(sideTotal.suffix) }} />
        </span>
        <span className="small">
          <b className="txt-prefix">{t("item.prefixes")} {pct(sideTotal.prefix, 0)}</b>
          {" · "}
          <b className="txt-suffix">{t("item.suffixes")} {pct(sideTotal.suffix, 0)}</b>
        </span>
      </div>

      <div className="pool-filters">
        <input type="search" value={query} placeholder={t("pool.search")} onChange={(e) => setQuery(e.target.value)} />
        <select value={tag} onChange={(e) => setTag(e.target.value)} aria-label={t("pool.tag")}>
          <option value="">{t("pool.allTags")}</option>
          {allTags.map((tg) => (
            <option key={tg} value={tg}>{cap(tg)}</option>
          ))}
        </select>
      </div>
      {(q || tag) && eligible.length > 0 && (
        <p className="small muted">
          {t("pool.matchTotal")}: <b>{pct(shown)}</b> · {oneIn(shown)}
        </p>
      )}

      {eligible.length === 0 && <p>{t("pool.none")}</p>}
      <ul className="families">{eligible.map(renderFamily)}</ul>
      {blocked.length > 0 && (
        <div className="blocked">
          <label className="check">
            <input type="checkbox" checked={showBlocked} onChange={(e) => setShowBlocked(e.target.checked)} />
            {t("pool.showBlocked")} ({blocked.length})
          </label>
          {showBlocked && (
            <ul className="families">
              {blocked.map((f) => (
                <li key={f.key} className="family blocked-family">
                  <span className={`side-badge ${f.side}`}>{f.side === "prefix" ? "P" : "S"}</span>
                  <span className="family-text">{f.label}</span>
                  <span className="small muted">{t(`reason.${f.blocked[0]!.excluded}` as StringKey)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
