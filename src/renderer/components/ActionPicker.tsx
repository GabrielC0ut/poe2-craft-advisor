import { stepItemName } from "../../engine";
import { usePrices } from "../priceStore";
import { CurrencyIcon } from "./Icons";
import { CURRENCY_PRESETS, type AddAction, type CurrencyPreset } from "../../engine";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";

export interface ActionChoice {
  presetId: string;
  side: "" | "prefix" | "suffix";
}

export function toAction(choice: ActionChoice): AddAction {
  const preset = CURRENCY_PRESETS.find((p) => p.id === choice.presetId) ?? CURRENCY_PRESETS[6]!;
  return { ...preset.action, ...(choice.side ? { side: choice.side } : {}) };
}

export function ActionPicker({
  value,
  onChange,
  filter,
}: {
  value: ActionChoice;
  onChange: (v: ActionChoice) => void;
  filter?: (p: CurrencyPreset) => boolean;
}) {
  const { t } = useI18n();
  const prices = usePrices();
  const presets = CURRENCY_PRESETS.filter(filter ?? (() => true));
  return (
    <div className="picker">
      {stepItemName(value.presetId) && <CurrencyIcon name={stepItemName(value.presetId)!} prices={prices} size={36} />}
      <label>
        <span>{t("pool.currency")}</span>
        <select id="currency" value={value.presetId} onChange={(e) => onChange({ ...value, presetId: e.target.value })}>
          {presets.map((p) => (
            <option key={p.id} value={p.id}>
              {t(p.label as StringKey)}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>{t("pool.omen")}</span>
        <select id="omen" value={value.side} onChange={(e) => onChange({ ...value, side: e.target.value as ActionChoice["side"] })}>
          <option value="">{t("pool.omen.none")}</option>
          <option value="prefix">{t("pool.omen.prefix")}</option>
          <option value="suffix">{t("pool.omen.suffix")}</option>
        </select>
      </label>
    </div>
  );
}
