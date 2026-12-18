import { startSavedChecks } from "./savedSearches";
import { useEffect, useState } from "react";
import { AffixBrowser } from "./components/AffixBrowser";
import { ItemPanel } from "./components/ItemPanel";
import { Settings } from "./components/Settings";
import { TargetBuilder } from "./components/TargetBuilder";
import { useI18n } from "./i18n/i18n";
import { useLayout } from "./layoutStore";

import { ProfitFeed } from "./components/ProfitFeed";
import { RecipesTab } from "./components/RecipesTab";
import { FarmTab } from "./components/FarmTab";
import { Home } from "./components/Home";
import { loadTarget } from "./targetStore";

type Tab = "home" | "profit" | "build" | "item" | "price" | "recipes" | "farm" | "browser" | "settings";

const TABS: Tab[] = ["home", "build", "item", "price", "recipes", "profit", "farm", "browser", "settings"];

export function App() {
  const { t } = useI18n();
  const [tab, setTab] = useState<Tab>(() => (loadTarget() ? "item" : "home"));
  const layout = useLayout();
  useEffect(() => {
    void window.advisor?.setWide?.(layout.wide);
  }, [layout.wide]);
  // Ctrl+D opens the guide, unless the player is on the price check tab.
  useEffect(() => window.advisor?.onItemText(() => setTab((cur) => (cur === "price" ? "price" : "item"))), []);
  useEffect(() => startSavedChecks(), []);
  useEffect(() => window.advisor?.onOpenTab?.((k) => setTab(k as Tab)), []);
  return (
    <div className={`app${layout.wide ? " wide" : ""}${layout.compact ? " compact" : ""}`}>
      <header className="topbar">
        <h1>{t("app.title")}</h1>
        <nav role="tablist">
          {TABS.map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
              {t(`tab.${k}`)}
            </button>
          ))}
        </nav>
      </header>
      <main>
        <div hidden={tab !== "item" && tab !== "price"}>
          <ItemPanel mode={tab === "price" ? "price" : "craft"} />
        </div>
        {tab === "home" && <Home go={setTab} />}
        {tab === "build" && <TargetBuilder />}
        {tab === "recipes" && <RecipesTab onUse={() => setTab("item")} />}
        {tab === "browser" && <AffixBrowser />}
        {tab === "profit" && <ProfitFeed onUse={() => setTab("item")} />}
        {tab === "farm" && <FarmTab />}
        {tab === "settings" && <Settings />}
      </main>
    </div>
  );
}
