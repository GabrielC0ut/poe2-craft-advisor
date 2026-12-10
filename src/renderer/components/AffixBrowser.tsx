import { useMemo, useState } from "react";
import { buildPool, type ItemState } from "../../engine";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import { BasePicker } from "./BasePicker";
import { ActionPicker, toAction, type ActionChoice } from "./ActionPicker";
import { PoolView } from "./PoolView";


export function AffixBrowser() {
  const { t } = useI18n();
  const [baseId, setBaseId] = useState(() => gameData.findBase("Ancestral Tiara")?.id ?? gameData.raw.bases[0]!.id);
  const [ilvl, setIlvl] = useState(82);
  const [choice, setChoice] = useState<ActionChoice>({ presetId: "exalt", side: "" });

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
      <BasePicker idPrefix="browse" baseId={baseId} onBase={setBaseId} ilvl={ilvl} onIlvl={setIlvl} />
      <ActionPicker value={choice} onChange={setChoice} filter={(p) => p.needs === "Rare"} />
      <PoolView pool={pool} base={base} />
    </div>
  );
}
