import { useMemo, useState } from "react";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { LevelInput } from "./LevelInput";
import { BaseIcon } from "./Icons";

/** Item-type groups for the filter chips (each shows the icon of its newest base). */
export const GROUPS: Array<{ key: string; classes: string[] }> = [
  { key: "helmet", classes: ["Helmet"] },
  { key: "body", classes: ["Body Armour"] },
  { key: "gloves", classes: ["Gloves"] },
  { key: "boots", classes: ["Boots"] },
  { key: "offhand", classes: ["TowerShield", "CrestShield", "Targe", "Shield", "Buckler", "Focus", "Quiver"] },
  { key: "amulet", classes: ["Amulet"] },
  { key: "ring", classes: ["Ring"] },
  { key: "belt", classes: ["Belt"] },
  { key: "caster", classes: ["Wand", "Staff", "Sceptre"] },
  { key: "ranged", classes: ["Bow", "Crossbow"] },
  { key: "melee", classes: ["Warstaff", "Spear", "Talisman", "One Hand Mace", "Two Hand Mace", "Flail", "Claw", "Dagger", "TrapTool", "One Hand Sword", "Two Hand Sword", "One Hand Axe", "Two Hand Axe"] },
  { key: "jewel", classes: ["Jewel"] },
  { key: "flask", classes: ["LifeFlask", "ManaFlask", "UtilityFlask"] },
];
const ORDER = GROUPS.flatMap((g) => g.classes);

/** Game data class ids that read badly as labels. */
const CLASS_LABEL: Record<string, string> = {
  TowerShield: "Tower Shield", CrestShield: "Crest Shield", TrapTool: "Trap", Warstaff: "Quarterstaff",
  LifeFlask: "Life Flask", ManaFlask: "Mana Flask", UtilityFlask: "Charm",
};
export const classLabel = (c: string | undefined) => (c ? (CLASS_LABEL[c] ?? c) : "");

/** Attribute requirement of armour and shield bases, from their tags (e.g. str_int_armour). */
const ATTRS = ["str", "dex", "int", "str_dex", "str_int", "dex_int", "str_dex_int"] as const;
type Attr = (typeof ATTRS)[number];
function attrOf(tags: string[]): Attr | null {
  for (const t of tags) {
    const m = /^((?:str|dex|int)(?:_(?:dex|int))*)_(?:armour|shield)$/.exec(t);
    if (m && (ATTRS as readonly string[]).includes(m[1]!)) return m[1] as Attr;
  }
  return null;
}
const MAX_SHOWN = 60;

/** Search + type chips + card grid of bases with their art; item level next to it. */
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
  const [group, setGroup] = useState<string | null>(null);
  const [attr, setAttr] = useState<Attr | null>(null);
  const [open, setOpen] = useState(false);
  const selected = gameData.basesById.get(baseId);

  const groupIcon = useMemo(() => {
    const m = new Map<string, string>();
    for (const g of GROUPS) {
      const b = gameData.raw.bases.filter((x) => g.classes.includes(x.itemClass) && x.art).sort((a, c) => c.dropLevel - a.dropLevel)[0];
      if (b) m.set(g.key, b.id);
    }
    return m;
  }, []);

  const bases = useMemo(() => {
    const q = query.trim().toLowerCase();
    const classes = group ? GROUPS.find((g) => g.key === group)!.classes : null;
    const seen = new Set<string>();
    return gameData.raw.bases
      .filter((b) => ORDER.includes(b.itemClass))
      .filter((b) => !classes || classes.includes(b.itemClass))
      .filter((b) => !attr || attrOf(b.tags) === attr)
      .filter((b) => !q || b.name.toLowerCase().includes(q) || b.itemClass.toLowerCase().includes(q))
      .filter((b) => (seen.has(b.name) ? false : (seen.add(b.name), true)))
      .sort((a, b) => ORDER.indexOf(a.itemClass) - ORDER.indexOf(b.itemClass) || b.dropLevel - a.dropLevel);
  }, [query, group, attr]);

  return (
    <div className="base-picker">
      <div className="bp-top">
        <button type="button" className="bp-selected" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          <BaseIcon id={baseId} size={56} />
          <span className="bp-sel-text">
            <span className="muted small">{t("browser.base")}</span>
            <b>{selected?.name ?? "—"}</b>
            <span className="muted small">
              {classLabel(selected?.itemClass)} · {t("bp.level")} {selected?.dropLevel}
            </span>
          </span>
          <span className="bp-change">{open ? t("bp.close") : t("bp.change")}</span>
        </button>
        <label className="bp-ilvl">
          <span>{t("browser.ilvl")}</span>
          <LevelInput id={`${idPrefix}-ilvl`} value={ilvl} onChange={onIlvl} />
        </label>
      </div>
      {open && (
        <div className="bp-panel">
          <input
            id={`${idPrefix}-search`}
            type="search"
            autoFocus
            placeholder={t("browser.search")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="bp-groups" role="radiogroup">
            <button type="button" className={`bp-chip${group === null ? " on" : ""}`} onClick={() => setGroup(null)}>
              {t("bp.all")}
            </button>
            {GROUPS.map((g) => (
              <button
                type="button"
                key={g.key}
                className={`bp-chip${group === g.key ? " on" : ""}`}
                onClick={() => setGroup(group === g.key ? null : g.key)}
                title={t(`bp.g.${g.key}` as StringKey)}
              >
                {groupIcon.get(g.key) && <BaseIcon id={groupIcon.get(g.key)} size={22} />}
                <span>{t(`bp.g.${g.key}` as StringKey)}</span>
              </button>
            ))}
          </div>
          <div className="bp-groups" role="radiogroup" aria-label={t("bp.attr")}>
            <span className="muted small">{t("bp.attr")}</span>
            {ATTRS.map((a) => (
              <button type="button" key={a} className={`bp-chip attr ${a}${attr === a ? " on" : ""}`} onClick={() => setAttr(attr === a ? null : a)}>
                {t(`bp.a.${a}` as StringKey)}
              </button>
            ))}
          </div>
          <ul className="bp-grid" id={`${idPrefix}-base`}>
            {bases.slice(0, MAX_SHOWN).map((b) => (
              <li key={b.id}>
                <button
                  type="button"
                  className={`bp-card${b.id === baseId ? " on" : ""}`}
                  onClick={() => {
                    onBase(b.id);
                    setOpen(false);
                  }}
                >
                  <BaseIcon id={b.id} size={44} />
                  <span className="bp-name">{b.name}</span>
                  <span className="muted small">
                    {classLabel(b.itemClass)} · {b.dropLevel}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {bases.length > MAX_SHOWN && <p className="muted small">{t("bp.more").replace("{n}", String(bases.length - MAX_SHOWN))}</p>}
          {bases.length === 0 && <p className="muted small">{t("bp.none")}</p>}
        </div>
      )}
    </div>
  );
}
