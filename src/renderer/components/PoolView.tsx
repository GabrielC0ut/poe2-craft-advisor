import { useMemo, useState } from "react";
import { displayModText, ladderKey, oneIn, type PoolEntry, type PoolResult } from "../../engine";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";

interface Family {
  key: string;
  side: "prefix" | "suffix";
  entries: PoolEntry[]; // eligible tiers, best first
  blocked: PoolEntry[];
  chance: number;
  label: string;
}

function groupFamilies(pool: PoolResult): Family[] {
  const map = new Map<string, Family>();
  for (const e of pool.entries) {
    const key = ladderKey(e.mod);
    let f = map.get(key);
    if (!f) {
      f = { key, side: e.mod.side, entries: [], blocked: [], chance: 0, label: "" };
      map.set(key, f);
    }
    if (e.excluded) f.blocked.push(e);
    else {
      f.entries.push(e);
      f.chance += e.probability ?? 0;
    }
  }
  for (const f of map.values()) {
    f.entries.sort((a, b) => a.tier - b.tier);
    f.blocked.sort((a, b) => a.tier - b.tier);
    const best = f.entries[0] ?? f.blocked[0];
    f.label = best ? displayModText(best.mod.text).replace(/\n/g, " · ") : f.key;
  }
  return [...map.values()];
}

export function PoolView({ pool }: { pool: PoolResult }) {
  const { t } = useI18n();
  const [showBlocked, setShowBlocked] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const families = useMemo(() => groupFamilies(pool), [pool]);
  const eligible = families.filter((f) => f.entries.length).sort((a, b) => b.chance - a.chance);
  const blocked = families.filter((f) => !f.entries.length);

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

  return (
    <div className="pool">
      <p className="muted small">{pool.weightsKnown ? t("pool.weightsSource") : t("pool.weightsUnknown")}</p>
      {eligible.length === 0 && <p>{t("pool.none")}</p>}
      <ul className="families">
        {eligible.map((f) => (
          <li key={f.key} className={`family ${f.side}`}>
            <button className="family-row" onClick={() => setOpen(open === f.key ? null : f.key)} aria-expanded={open === f.key}>
              <span className={`side-badge ${f.side}`}>{f.side === "prefix" ? "P" : "S"}</span>
              <span className="family-text">{f.label}</span>
              <span className="family-chance">
                <b>{(f.chance * 100).toFixed(1)}%</b>
                <small>{oneIn(f.chance)}</small>
              </span>
              <span className="bar" aria-hidden="true">
                <span style={{ width: `${Math.min(100, f.chance * 100 * 4)}%` }} />
              </span>
            </button>
            {open === f.key && (
              <table className="tiers">
                <tbody>
                  {f.entries.map((e) => (
                    <tr key={e.mod.id}>
                      <td className="tier">T{e.tier}</td>
                      <td>{displayModText(e.mod.text).replace(/\n/g, " · ")}</td>
                      <td className="num">ilvl {e.mod.level}</td>
                      <td className="num">{((e.probability ?? 0) * 100).toFixed(2)}%</td>
                    </tr>
                  ))}
                  {f.blocked.map((e) => (
                    <tr key={e.mod.id} className="blocked-tier">
                      <td className="tier">T{e.tier}</td>
                      <td>{displayModText(e.mod.text).replace(/\n/g, " · ")}</td>
                      <td className="num">ilvl {e.mod.level}</td>
                      <td className="num small">{t(`reason.${e.excluded}` as StringKey)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </li>
        ))}
      </ul>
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
