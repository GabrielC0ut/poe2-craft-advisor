import type { Recipe } from "../engine";

const KEY = "customRecipes";
const EVENT = "custom-recipes-changed";

export function loadCustomRecipes(): Recipe[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Recipe[];
  } catch {
    return [];
  }
}

export function saveCustomRecipe(r: Recipe): void {
  const list = loadCustomRecipes().filter((x) => x.id !== r.id);
  try {
    localStorage.setItem(KEY, JSON.stringify([r, ...list]));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function deleteCustomRecipe(id: string): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(loadCustomRecipes().filter((x) => x.id !== id)));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT));
}

export const CUSTOM_RECIPES_EVENT = EVENT;

import { useEffect, useState } from "react";
import { activeRecipes } from "../engine";

/** Built-in recipes plus the player's saved optimizer routes. */
export function useAllRecipes(): Recipe[] {
  const [custom, setCustom] = useState<Recipe[]>(loadCustomRecipes);
  useEffect(() => {
    const on = () => setCustom(loadCustomRecipes());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return [...custom, ...activeRecipes()];
}
