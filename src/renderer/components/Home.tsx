import { Wallet } from "./Wallet";
import { useAllRecipes } from "../customRecipes";
import { CurrencyIcon } from "./Icons";
import { BaseIcon } from "./Icons";
import { useRef, useState } from "react";
import { displayModText, formatPrice } from "../../engine";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { exportJournal, importJournal, resetJournal, setSold, useJournal } from "../journalStore";
import { usePrices } from "../priceStore";
import { useTarget } from "../targetStore";

function Keys({ keys }: { keys: string[] }) {
  return (
    <span className="keys">
      {keys.map((k, i) => (
        <span key={k}>
          {i > 0 && "+"}
          <kbd>{k}</kbd>
        </span>
      ))}
    </span>
  );
}

const GLOSS_ICON: Partial<Record<string, string>> = {
  omen: "Omen of Light",
  fractured: "Fracturing Orb",
  desecrated: "Preserved Rib",
  essence: "Greater Essence of the Body",
  chance: "Exalted Orb",
};
const GLOSSARY = ["tier", "sides", "omen", "fractured", "desecrated", "essence", "luck", "chance"] as const;

/** Start tab: how the app works in 3 steps, the current goal, and what the app has learned. */
export function Home({ go }: { go: (tab: "build" | "item" | "recipes" | "profit") => void }) {
  const { t, lang } = useI18n();
  const target = useTarget();
  const all = useAllRecipes();
  const prices = usePrices();
  const { journal, learned } = useJournal();
  const [msg, setMsg] = useState("");
  const file = useRef<HTMLInputElement>(null);
  const base = target ? gameData.basesById.get(target.baseId) : undefined;
  const sessions = journal.sessions;
  const spent = sessions.reduce((s, x) => s + x.spent, 0);
  const sold = sessions.reduce((s, x) => s + (x.soldFor ?? 0), 0);
  const soldSpent = sessions.filter((x) => x.soldFor !== null).reduce((s, x) => s + x.spent, 0);
  const div = (n: number) => (prices ? formatPrice(n, prices) : `${n.toFixed(2)} div`);
  const pct = (n: number) => `${Math.round(n * 100)}%`;

  const download = () => {
    const blob = new Blob([exportJournal()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "craft-journal.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const upload = async (f: File | undefined) => {
    if (!f) return;
    try {
      const n = importJournal(await f.text());
      setMsg(t("home.imported").replace("{n}", String(n)));
    } catch {
      setMsg(t("home.importBad"));
    }
  };

  return (
    <div className="panel-stack">
      <section className="card steps-card">
        <h3>{t("home.how")}</h3>
        <ol className="steps">
          <li>
            <b>{t("home.step1")}</b>
            <span className="muted small">{t("home.step1d")}</span>
            <span className="row-actions">
              <button className="primary" onClick={() => go("recipes")}>{t("home.useRecipe")}</button>
              <button onClick={() => go("build")}>{t("home.design")}</button>
            </span>
          </li>
          <li>
            <b>
              {t("home.step2")} <Keys keys={["Ctrl", "D"]} />
            </b>
            <span className="muted small">{t("home.step2d")}</span>
          </li>
          <li>
            <b>{t("home.step3")}</b>
            <span className="muted small">{t("home.step3d")}</span>
          </li>
        </ol>
      </section>

      <section className="card">
        <h3>{t("home.goal")}</h3>
        {target && base ? (
          <>
            <p className="goal-line">
              <BaseIcon id={base.id} size={40} />
              <b>{target.name || base.name}</b> <span className="muted">· {base.name} · {t("browser.ilvl")} {target.itemLevel}</span>
            </p>
            {(() => {
              const r = all.find((x) => x.id === target.recipeId);
              return r?.idea ? <p className="recipe-idea small">{lang === "pt-BR" ? r.idea.pt : r.idea.en}</p> : null;
            })()}
            <ul className="goal-mods">
              {target.mods.map((m) => (
                <li key={m.family}>
                  <span className={`side-badge ${m.side}`}>{m.side === "prefix" ? "P" : "S"}</span>
                  {m.label} <span className="muted small">T1–T{m.maxTier}{m.required ? "" : ` · ${t("build.optional")}`}</span>
                </li>
              ))}
            </ul>
            <span className="row-actions">
              <button onClick={() => go("build")}>{t("home.editGoal")}</button>
              <button onClick={() => go("item")}>{t("home.openGuide")}</button>
            </span>
          </>
        ) : (
          <p className="muted small">{t("home.noGoal")}</p>
        )}
      </section>

      <Wallet />

      <section className="card">
        <h3>{t("home.learned")}</h3>
        <p className="muted small">{t("home.learnedHow")}</p>
        {journal.events.length === 0 ? (
          <p className="muted small">{t("home.nothingYet")}</p>
        ) : (
          <>
            <div className="stat-row">
              <div className="stat"><b>{journal.events.length}</b><span>{t("home.actions")}</span></div>
              <div className="stat"><b>{sessions.length}</b><span>{t("home.crafts")}</span></div>
              {learned.judged > 0 && (
                <div className="stat">
                  <b>{pct(learned.actualHits / learned.judged)}</b>
                  <span>{t("home.hitRate").replace("{p}", pct(learned.predictedHits / learned.judged))}</span>
                </div>
              )}
              <div className="stat"><b>{div(spent)}</b><span>{t("home.spent")}</span></div>
              {sold > 0 && (
                <div className={`stat ${sold - soldSpent >= 0 ? "ok" : "bad"}`}>
                  <b>{div(sold - soldSpent)}</b>
                  <span>{t("home.profit")}</span>
                </div>
              )}
            </div>
            {learned.top.length > 0 && (
              <>
                <h4 className="sub">{t("home.corrections")}</h4>
                <ul className="corrections">
                  {learned.top.map((c) => {
                    const m = gameData.modsById.get(c.modId);
                    return (
                      <li key={c.key}>
                        <span className="family-text">{m ? displayModText(m.text).replace(/\n/g, " · ") : c.modId}</span>
                        <span className={c.mult > 1 ? "ok" : "bad"}>
                          {c.mult > 1 ? "▲" : "▼"} ×{c.mult.toFixed(2)}
                        </span>
                        <span className="muted small">
                          {t("home.seen").replace("{a}", String(c.seen)).replace("{b}", c.expected.toFixed(1))}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
            <h4 className="sub">{t("home.recent")}</h4>
            <ul className="sessions">
              {sessions.slice(0, 8).map((s) => (
                <li key={s.id}>
                  <span>
                    <b>{s.label || s.baseName}</b>
                    <span className="muted small"> · {s.actions} {t("home.actions")} · {div(s.spent)}</span>
                  </span>
                  <label className="sold">
                    <span className="muted small">{t("home.soldFor")}</span>
                    <input
                      type="number"
                      min={0}
                      step={0.1}
                      placeholder="div"
                      defaultValue={s.soldFor ?? ""}
                      onBlur={(e) => setSold(s.id, e.target.value === "" ? null : Number(e.target.value))}
                    />
                  </label>
                </li>
              ))}
            </ul>
          </>
        )}
        <span className="row-actions">
          <button onClick={download} disabled={!journal.events.length}>{t("home.export")}</button>
          <button onClick={() => file.current?.click()}>{t("home.import")}</button>
          <input ref={file} type="file" accept="application/json" hidden onChange={(e) => void upload(e.target.files?.[0])} />
          {journal.events.length > 0 && (
            <button className="linkish" onClick={() => confirm(t("home.resetAsk")) && resetJournal()}>{t("home.reset")}</button>
          )}
          {msg && <span className="small">{msg}</span>}
        </span>
      </section>

      <details className="card glossary">
        <summary>{t("home.glossary")}</summary>
        <dl>
          {GLOSSARY.map((g) => (
            <div key={g}>
              <dt className="pop-title">
                {GLOSS_ICON[g] && <CurrencyIcon name={GLOSS_ICON[g]!} prices={prices} size={22} />}
                {t(`gloss.${g}` as StringKey)}
              </dt>
              <dd>{t(`gloss.${g}.d` as StringKey)}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
