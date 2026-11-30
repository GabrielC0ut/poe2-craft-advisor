import { contextBridge, ipcRenderer, type IpcRendererEvent } from "electron";

contextBridge.exposeInMainWorld("advisor", {
  onItemText(cb: (text: string) => void) {
    const listener = (_e: IpcRendererEvent, text: string) => cb(text);
    ipcRenderer.on("item-text", listener);
    return () => ipcRenderer.removeListener("item-text", listener);
  },
  onPrices(cb: (snap: unknown) => void) {
    const listener = (_e: IpcRendererEvent, snap: unknown) => cb(snap);
    ipcRenderer.on("prices", listener);
    return () => ipcRenderer.removeListener("prices", listener);
  },
  getPrices: () => ipcRenderer.invoke("prices:get"),
  refreshPrices: () => ipcRenderer.invoke("prices:refresh"),
  setLeague: (league: string) => ipcRenderer.invoke("prices:setLeague", league),
  getLeagues: () => ipcRenderer.invoke("leagues:get"),
});

contextBridge.exposeInMainWorld("profitFeed", { latest: () => ipcRenderer.invoke("profit-snapshot") });
