import { BaseIcon } from "./Icons";
import { useMemo, useState } from "react";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import { LevelInput } from "./LevelInput";

const CLASS_ORDER = [
  "Helmet", "Body Armour", "Gloves", "Boots", "Shield", "Buckler", "Focus", "Amulet", "Ring", "Belt", "Quiver",
  "Wand", "Staff", "Sceptre", "Bow", "Crossbow", "Warstaff", "Spear", "Talisman", "One Hand Mace", "Two Hand Mace",
  "Flail", "Claw", "Dagger", "One Hand Sword", "Two Hand Sword", "One Hand Axe", "Two Hand Axe", "Jewel",
  "LifeFlask", "ManaFlask", "UtilityFlask",
];

export function BasePicker({
  baseId,
  onBase,
  ilvl,
  onIlvl,
  idPrefix,
}: {
  baseId: string;
  onBase: (id: string) => void;
  ilvl: number;
  onIlvl: (n: number) => void;
  idPrefix: string;
}) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const bases = useMemo(() => {
    const q = query.trim().toLowerCase();
    const seen = new Set<string>();
    return gameData.raw.bases
      .filter((b) => !q || b.name.toLowerCase().includes(q) || b.itemClass.toLowerCase().includes(q))
      .filter((b) => (seen.has(b.name) ? false : (seen.add(b.name), true)))
      .sort((a, b) => CLASS_ORDER.indexOf(a.itemClass) - CLASS_ORDER.indexOf(b.itemClass) || b.dropLevel - a.dropLevel);
  }, [query]);
  return (
    <div className="picker">
      <label className="grow">
        <span>{t("browser.base")}</span>
        <input id={`${idPrefix}-search`} type="search" placeholder={t("browser.search")} value={query} onChange={(e) => setQuery(e.target.value)} />
        <select id={`${idPrefix}-base`} value={baseId} onChange={(e) => onBase(e.target.value)} size={6}>
          {bases.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name} — {b.itemClass}
            </option>
          ))}
        </select>
      </label>
      <BaseIcon id={baseId} size={56} />
      <label>
        <span>{t("browser.ilvl")}</span>
        <LevelInput id={`${idPrefix}-ilvl`} value={ilvl} onChange={onIlvl} />
      </label>
    </div>
  );
}
