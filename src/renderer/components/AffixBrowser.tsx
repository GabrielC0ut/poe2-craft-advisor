import { useMemo, useState } from "react";
import { buildPool, type ItemState } from "../../engine";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import { ActionPicker, toAction, type ActionChoice } from "./ActionPicker";
import { PoolView } from "./PoolView";

const CLASS_ORDER = [
  "Helmet", "Body Armour", "Gloves", "Boots", "Shield", "Buckler", "Focus", "Amulet", "Ring", "Belt", "Quiver",
  "Wand", "Staff", "Sceptre", "Bow", "Crossbow", "Warstaff", "Spear", "Talisman", "One Hand Mace", "Two Hand Mace",
  "Flail", "Claw", "Dagger", "One Hand Sword", "Two Hand Sword", "One Hand Axe", "Two Hand Axe", "Jewel",
  "LifeFlask", "ManaFlask", "UtilityFlask",
];

export function AffixBrowser() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [baseId, setBaseId] = useState(() => gameData.findBase("Ancestral Tiara")?.id ?? gameData.raw.bases[0]!.id);
  const [ilvl, setIlvl] = useState(82);
  const [choice, setChoice] = useState<ActionChoice>({ presetId: "exalt", side: "" });

  const bases = useMemo(() => {
    const q = query.trim().toLowerCase();
    const seen = new Set<string>();
    return gameData.raw.bases
      .filter((b) => !q || b.name.toLowerCase().includes(q) || b.itemClass.toLowerCase().includes(q))
      .filter((b) => (seen.has(b.name) ? false : (seen.add(b.name), true)))
      .sort((a, b) => CLASS_ORDER.indexOf(a.itemClass) - CLASS_ORDER.indexOf(b.itemClass) || b.dropLevel - a.dropLevel);
  }, [query]);

  const base = gameData.basesById.get(baseId)!;
  const pool = useMemo(() => {
    const item: ItemState = {
      itemClass: base.itemClass, rarity: "Rare", name: null, baseName: base.name, baseId: base.id, itemLevel: ilvl,
      quality: 0, sockets: 0, corrupted: false, doubleCorrupted: false, sanctified: false, mirrored: false,
      fracturedItem: false, unidentified: false, implicits: [], enchants: [], runeLines: [], explicits: [],
      advanced: true, warnings: [],
    };
    return buildPool(gameData, base, item, toAction(choice));
  }, [base, ilvl, choice]);

  return (
    <div className="panel-stack">
      <p className="muted small">{t("browser.hint")}</p>
      <div className="picker">
        <label className="grow">
          <span>{t("browser.base")}</span>
          <input id="base-search" type="search" placeholder={t("browser.search")} value={query} onChange={(e) => setQuery(e.target.value)} />
          <select id="base" value={baseId} onChange={(e) => setBaseId(e.target.value)} size={6}>
            {bases.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} — {b.itemClass}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>
            {t("browser.ilvl")}: <b>{ilvl}</b>
          </span>
          <input id="ilvl" type="range" min={1} max={86} value={ilvl} onChange={(e) => setIlvl(Number(e.target.value))} />
        </label>
      </div>
      <ActionPicker value={choice} onChange={setChoice} filter={(p) => p.needs === "Rare"} />
      <PoolView pool={pool} />
    </div>
  );
}
