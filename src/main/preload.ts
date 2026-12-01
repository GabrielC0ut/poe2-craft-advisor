import { contextBridge, ipcRenderer, type IpcRendererEvent } from "electron";

contextBridge.exposeInMainWorld("advisor", {
  onItemText(cb: (text: string) => void) {
    const listener = (_e: IpcRendererEvent, text: string) => cb(text);
    ipcRenderer.on("item-text", listener);
    return () => ipcRenderer.removeListener("item-text", listener);
  },
  onItemTextQuiet(cb: (text: string) => void) {
    const listener = (_e: IpcRendererEvent, text: string) => cb(text);
    ipcRenderer.on("item-text-quiet", listener);
    return () => ipcRenderer.removeListener("item-text-quiet", listener);
  },
  onOpenTab(cb: (tab: string) => void) {
    const listener = (_e: IpcRendererEvent, tab: string) => cb(tab);
    ipcRenderer.on("open-tab", listener);
    return () => ipcRenderer.removeListener("open-tab", listener);
  },
  hideOverlay: () => ipcRenderer.invoke("overlay:hide"),
  openApp: (tab?: string) => ipcRenderer.invoke("app:open", tab),
  onPrices(cb: (snap: unknown) => void) {
    const listener = (_e: IpcRendererEvent, snap: unknown) => cb(snap);
    ipcRenderer.on("prices", listener);
    return () => ipcRenderer.removeListener("prices", listener);
  },
  getPrices: () => ipcRenderer.invoke("prices:get"),
  refreshPrices: () => ipcRenderer.invoke("prices:refresh"),
  setLeague: (league: string) => ipcRenderer.invoke("prices:setLeague", league),
  getLeagues: () => ipcRenderer.invoke("leagues:get"),
  metaClasses: (league: string) => ipcRenderer.invoke("meta:classes", league),
  checkUpdate: () => ipcRenderer.invoke("update:check"),
  appVersion: () => ipcRenderer.invoke("app-version") as Promise<string>,
  setWide: (wide: boolean) => ipcRenderer.invoke("window:wide", wide),
  priceCheck: (league: string, req: unknown) => ipcRenderer.invoke("trade:priceCheck", league, req),
  tradeCooldown: () => ipcRenderer.invoke("trade:cooldown") as Promise<number>,
  searchTrade: (league: string, baseName: string, filters: unknown) => ipcRenderer.invoke("trade:search", league, baseName, filters),
});

contextBridge.exposeInMainWorld("profitFeed", {
  latest: () => ipcRenderer.invoke("profit-snapshot"),
  history: () => ipcRenderer.invoke("profit-history"),
  share: () => ipcRenderer.invoke("profit-share"),
});
