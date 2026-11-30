import { contextBridge, ipcRenderer, type IpcRendererEvent } from "electron";

contextBridge.exposeInMainWorld("advisor", {
  onItemText(cb: (text: string) => void) {
    const listener = (_e: IpcRendererEvent, text: string) => cb(text);
    ipcRenderer.on("item-text", listener);
    return () => ipcRenderer.removeListener("item-text", listener);
  },
});

contextBridge.exposeInMainWorld("profitFeed", { latest: () => ipcRenderer.invoke("profit-snapshot") });
