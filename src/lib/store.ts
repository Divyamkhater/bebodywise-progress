"use client";
// Everything lives on this device: state in localStorage, photos in IndexedDB. Only the AI check sends photos out.
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { State } from "./state";

const KEY = "companion.state.v2";
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => { listeners.delete(cb); window.removeEventListener("storage", cb); };
};

// undefined while rendering on the server (loading), null when the customer hasn't onboarded yet.
export function useStore() {
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(KEY), () => undefined);
  const state = useMemo<State | null | undefined>(() => {
    if (raw === undefined) return undefined;
    try { return JSON.parse(raw ?? "null"); } catch { return null; }
  }, [raw]);
  const save = useCallback((next: State | null) => {
    if (next) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
    listeners.forEach((l) => l());
  }, []);
  return { state, save };
}

// ---- photos (IndexedDB) ----
const db = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open("companion", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("photos");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>) {
  const d = await db();
  return new Promise<T>((resolve, reject) => {
    const r = fn(d.transaction("photos", mode).objectStore("photos"));
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

export const putPhoto = (id: string, dataUrl: string) => tx("readwrite", (s) => s.put(dataUrl, id));
export const clearPhotos = () => tx("readwrite", (s) => s.clear());

export function usePhoto(id?: string) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    if (id) tx<string | undefined>("readonly", (s) => s.get(id)).then(setUrl);
  }, [id]);
  return url;
}

// Resize to max 768px JPEG so photos stay small on device and under the API size cap.
export async function resize(file: File, max = 768): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.82);
}

export const toImage = (dataUrl: string) => ({ data: dataUrl.split(",")[1], mimeType: "image/jpeg" });
