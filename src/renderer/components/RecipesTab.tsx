import { BaseIcon, MaterialIcons } from "./Icons";
import { useState } from "react";
import { costOfSteps, filtersForTarget, formatPrice, recipeToTarget, type Recipe } from "../../engine";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { usePrices } from "../priceStore";
import { saveTarget } from "../targetStore";
import { deleteCustomRecipe, useAllRecipes } from "../customRecipes";
import { MarketCheck } from "./MarketCheck";

export function LuckChips({ r }: { r: Recipe }) {
  const { t } = useI18n();
  return (
    <span className="chips">
      <span className={`pill luck-${r.luck}`}>{t(`luck.${r.luck}` as StringKey)}</span>
      <span className="pill">{t(`tech.${r.technique}` as StringKey)}</span>
      <span className="pill muted">{t(`conf.${r.confidence}` as StringKey)}</span>
    </span>
  );
}

export function RecipesTab({ onUse }: { onUse: () => void }) {
  const { t, lang } = useI18n();
  const prices = usePrices();
  const all = useAllRecipes();
  const [open, setOpen] = useState<string | null>(all[0]?.id ?? null);
  return (
    <div className="panel-stack">
      <p className="muted small">{t("recipes.intro")}</p>
      {all.map((r) => {
        const { target } = recipeToTarget(gameData, r);
        const mat = costOfSteps([{ key: "reveal", omens: r.materials }], prices);
        const isOpen = open === r.id;
        return (
          <article key={r.id} className="card recipe">
            <button className="recipe-head" onClick={() => setOpen(isOpen ? null : r.id)} aria-expanded={isOpen}>
              <BaseIcon name={r.base} />
              <span className="grow-text">
                <b>{r.name}</b>
                <span className="small muted"> · {r.base} · ilvl {r.itemLevel}</span>
              </span>
              <LuckChips r={r} />
            </button>
            {r.idea && <p className={`recipe-idea small${isOpen ? "" : " clamp"}`}>{lang === "pt-BR" ? r.idea.pt : r.idea.en}</p>}
            {isOpen && (
              <>
                <ol className="recipe-steps">
                  {r.steps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
                <dl className="facts">
                  <dt>{t("recipes.materials")}</dt>
                  <dd>
                    {mat.divine !== null && prices ? formatPrice(mat.divine, prices) : "—"}{" "}
                    <MaterialIcons names={r.materials} prices={prices} />
                  </dd>
                  <dt>{t("recipes.sell")}</dt>
                  <dd>{r.sell}</dd>
                  <dt>{t("recipes.source")}</dt>
                  <dd>
                    <a href={r.sourceUrl} target="_blank" rel="noreferrer">
                      {r.source}
                    </a>
                  </dd>
                </dl>
                <div className="row-actions">
                  <button
                    className="primary"
                    disabled={!target}
                    onClick={() => {
                      if (target) {
                        saveTarget(target);
                        onUse();
                      }
                    }}
                  >
                    {t("recipes.use")}
                  </button>
                  {target && <MarketCheck baseName={r.base} filters={filtersForTarget(gameData, target)} prices={prices} />}
                  {r.customTarget && (
                    <button className="ghost" onClick={() => deleteCustomRecipe(r.id)}>
                      {t("recipes.delete")}
                    </button>
                  )}
                </div>
              </>
            )}
          </article>
        );
      })}
    </div>
  );
}
