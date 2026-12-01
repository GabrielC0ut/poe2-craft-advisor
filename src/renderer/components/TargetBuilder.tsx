import { useMemo, useState } from "react";
import { displayModText, familiesForBase, validateTarget, type Target, type TargetMod } from "../../engine";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { loadTarget, saveTarget } from "../targetStore";
import { BasePicker } from "./BasePicker";
import { RoutePlanner } from "./RoutePlanner";

export function TargetBuilder() {
  const { t } = useI18n();
  const initial = loadTarget();
  const [name, setName] = useState(initial?.name ?? "");
  const [baseId, setBaseId] = useState(initial?.baseId ?? gameData.findBase("Ancestral Tiara")?.id ?? gameData.raw.bases[0]!.id);
  const [ilvl, setIlvl] = useState(initial?.itemLevel ?? 82);
  const [mods, setMods] = useState<TargetMod[]>(initial?.baseId === baseId ? initial.mods : []);
  const [filter, setFilter] = useState("");
  const [saved, setSaved] = useState(false);
  const [basePrice, setBasePrice] = useState<number | undefined>(initial?.basePrice);

  const base = gameData.basesById.get(baseId)!;
  const families = useMemo(() => {
    const all = [
      ...familiesForBase(gameData, base, ilvl, "item"),
      ...familiesForBase(gameData, base, ilvl, "desecrated"),
      ...familiesForBase(gameData, base, ilvl, "crafted").map((f) => ({ ...f, family: f.family, crafted: true as const })),
    ];
    const q = filter.trim().toLowerCase();
    return all.filter((f) => !q || displayModText(f.label).toLowerCase().includes(q));
  }, [base, ilvl, filter]);

  const target: Target = { name, baseId, itemLevel: ilvl, mods, ...(mods.some((m) => m.start) && basePrice ? { basePrice } : {}) };
  const problems = validateTarget(gameData, base, target);

  function toggle(family: string, side: "prefix" | "suffix", label: string, tiers: number) {
    setSaved(false);
    setMods((cur) =>
      cur.some((m) => m.family === family)
        ? cur.filter((m) => m.family !== family)
        : [...cur, { family, side, maxTier: Math.min(2, tiers), required: true, label: displayModText(label).replace(/\n/g, " · ") }],
    );
  }
  function update(family: string, patch: Partial<TargetMod>) {
    setSaved(false);
    setMods((cur) => cur.map((m) => (m.family === family ? { ...m, ...patch } : m)));
  }

  const sections: Array<{ title: string; list: typeof families }> = [
    { title: t("build.prefixes"), list: families.filter((f) => f.side === "prefix" && !f.family.startsWith("desecrated|") && !("crafted" in f)) },
    { title: t("build.suffixes"), list: families.filter((f) => f.side === "suffix" && !f.family.startsWith("desecrated|") && !("crafted" in f)) },
    { title: t("build.crafted"), list: families.filter((f) => "crafted" in f) },
    { title: t("build.desecrated"), list: families.filter((f) => f.family.startsWith("desecrated|")) },
  ];
  const countP = mods.filter((m) => m.side === "prefix").length;
  const countS = mods.filter((m) => m.side === "suffix").length;

  return (
    <div className="panel-stack">
      <p className="muted small">{t("build.intro")}</p>
      <h3 className="step-h"><span className="step-num">1</span>{t("build.step1")}</h3>
      <label className="field">
        <span>{t("build.name")}</span>
        <input id="target-name" type="text" value={name} placeholder={t("build.namePlaceholder")} onChange={(e) => { setName(e.target.value); setSaved(false); }} />
      </label>
      <BasePicker
        idPrefix="build"
        baseId={baseId}
        onBase={(id) => { setBaseId(id); setMods([]); setSaved(false); }}
        ilvl={ilvl}
        onIlvl={(n) => { setIlvl(n); setSaved(false); }}
      />

      <h3 className="step-h"><span className="step-num">2</span>{t("build.step2")}</h3>
      <p className="muted small">{t("build.step2d")}</p>
      <section className="card selected-card">
        <h3>
          {t("build.selected")} <span className="muted">· {t("build.prefixes")} {countP}/{base.maxPrefixes} · {t("build.suffixes")} {countS}/{base.maxSuffixes}</span>
        </h3>
        {mods.length === 0 && <p className="muted small">{t("build.none")}</p>}
        <ul className="target-list">
          {mods.map((m) => {
            const tiers = gameData.ladders(base).get(m.family)?.filter((x) => x.level <= ilvl).length ?? 1;
            return (
              <li key={m.family}>
                <span className={`side-badge ${m.side}`}>{m.side === "prefix" ? "P" : "S"}</span>
                <span className="family-text">{m.label}</span>
                <select aria-label={t("build.tier")} value={m.maxTier} onChange={(e) => update(m.family, { maxTier: Number(e.target.value) })}>
                  {Array.from({ length: tiers }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n === 1 ? t("build.tierOnly") : t("build.tierUpTo").replace("{n}", String(n))}
                    </option>
                  ))}
                </select>
                <button className={`chip-toggle ${m.required ? "on" : ""}`} onClick={() => update(m.family, { required: !m.required })}>
                  {m.required ? t("build.required") : t("build.optional")}
                </button>
                <button
                  className={`chip-toggle ${m.start ? "on" : ""}`}
                  title={t("build.start.hint")}
                  onClick={() => {
                    const next = m.start === undefined ? "bought" : m.start === "bought" ? "fractured" : undefined;
                    update(m.family, { start: next });
                  }}
                >
                  {t(m.start === "bought" ? "build.start.bought" : m.start === "fractured" ? "build.start.fractured" : "build.start.none")}
                </button>
                <button className="icon-btn" aria-label="remove" onClick={() => toggle(m.family, m.side, m.label, tiers)}>
                  ×
                </button>
              </li>
            );
          })}
        </ul>
        {mods.some((m) => m.start) && (
          <label className="base-price small">
            <span>{t("build.basePrice")}</span>
            <input type="number" min={0} step={0.1} placeholder="div" value={basePrice ?? ""} onChange={(e) => { setBasePrice(e.target.value === "" ? undefined : Number(e.target.value)); setSaved(false); }} />
            <span className="muted">{t("build.basePriceHint")}</span>
          </label>
        )}
        {problems.length > 0 && (
          <ul className="warnings inline">
            {problems.map((p) => {
              const [k, extra] = p.split(":");
              return (
                <li key={p}>
                  {t(`build.problem.${k}` as StringKey)} {extra}
                </li>
              );
            })}
          </ul>
        )}
        <p className="muted small"><span className="step-num sm">3</span>{t("build.step3d")}</p>
        <div className="row-actions">
          <button className="primary" disabled={!mods.length || problems.length > 0} onClick={() => { saveTarget(target); setSaved(true); }}>
            {t("build.save")}
          </button>
          <button onClick={() => { setMods([]); saveTarget(null); setSaved(false); }}>{t("build.clear")}</button>
          {saved && <span className="ok small">{t("build.saved")}</span>}
        </div>
      </section>
      {mods.length > 0 && problems.length === 0 && <RoutePlanner target={target} />}

      <input id="mod-filter" type="search" placeholder={t("build.filter")} value={filter} onChange={(e) => setFilter(e.target.value)} />
      {sections.map((s) =>
        s.list.length ? (
          <section key={s.title} className="card">
            <h3>{s.title}</h3>
            <ul className="families">
              {s.list.map((f) => {
                const on = mods.some((m) => m.family === f.family);
                return (
                  <li key={f.family} className="family">
                    <label className="pick-row">
                      <input type="checkbox" checked={on} onChange={() => toggle(f.family, f.side, f.label, f.tiers.length)} />
                      <span className={`side-badge ${f.side}`}>{f.side === "prefix" ? "P" : "S"}</span>
                      <span className="family-text">{displayModText(f.label).replace(/\n/g, " · ")}</span>
                      <span className="muted small">{"source" in f && f.source ? f.source : `T1–T${f.tiers.length}`}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null,
      )}
    </div>
  );
}
