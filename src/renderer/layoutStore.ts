import { useEffect, useState } from "react";

export interface Layout {
  /** Two columns side by side (guide left, item + odds right). */
  wide: boolean;
  /** Tighter spacing and smaller text. */
  compact: boolean;
}

const KEY = "layout";
const EVENT = "layout-changed";

function load(): Layout {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null") as Layout | null;
    if (v) return { wide: !!v.wide, compact: !!v.compact };
  } catch {
    /* ignore */
  }
  return { wide: false, compact: false };
}

export function setLayout(l: Layout): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(l));
  } catch {
    /* ignore */
  }
  void window.advisor?.setWide?.(l.wide);
  window.dispatchEvent(new Event(EVENT));
}

export function useLayout(): Layout {
  const [l, setL] = useState<Layout>(load);
  useEffect(() => {
    const on = () => setL(load());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return l;
}
