/**
 * "Add a modifier" actions players use, mapped to pool settings.
 * Values from docs/CRAFTING_RULES.md §2 and §5 (patch 0.5.5).
 */
import type { AddAction } from "./pool";

export interface CurrencyPreset {
  id: string;
  /** i18n key for the label */
  label: string;
  action: Omit<AddAction, "side">;
  /** Rarity the item must have before using it. */
  needs: "Magic" | "Rare" | "Normal";
}

export const CURRENCY_PRESETS: CurrencyPreset[] = [
  { id: "aug", label: "currency.aug", action: { domain: "item", resultRarity: "Magic" }, needs: "Magic" },
  { id: "aug_greater", label: "currency.aug_greater", action: { domain: "item", minModLevel: 44, resultRarity: "Magic" }, needs: "Magic" },
  { id: "aug_perfect", label: "currency.aug_perfect", action: { domain: "item", minModLevel: 70, resultRarity: "Magic" }, needs: "Magic" },
  { id: "regal", label: "currency.regal", action: { domain: "item" }, needs: "Magic" },
  { id: "regal_greater", label: "currency.regal_greater", action: { domain: "item", minModLevel: 35 }, needs: "Magic" },
  { id: "regal_perfect", label: "currency.regal_perfect", action: { domain: "item", minModLevel: 50 }, needs: "Magic" },
  { id: "exalt", label: "currency.exalt", action: { domain: "item" }, needs: "Rare" },
  { id: "exalt_greater", label: "currency.exalt_greater", action: { domain: "item", minModLevel: 35 }, needs: "Rare" },
  { id: "exalt_perfect", label: "currency.exalt_perfect", action: { domain: "item", minModLevel: 50 }, needs: "Rare" },
  { id: "bone_preserved", label: "currency.bone_preserved", action: { domain: "desecrated" }, needs: "Rare" },
  { id: "bone_ancient", label: "currency.bone_ancient", action: { domain: "desecrated", minModLevel: 40 }, needs: "Rare" },
];
