import { useEffect, useState } from "react";

export function useIdSet(key: string) {
  const [setData, setSetData] = useState<Set<string>>(new Set());
  const load = () => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setSetData(new Set(JSON.parse(raw)));
      else setSetData(new Set());
    } catch { setSetData(new Set()); }
  };
  useEffect(() => {
    load();
    const onStorage = (e: StorageEvent) => { if (!e.key || e.key === key) load(); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);
  const remove = (id: string) => {
    const next = new Set(setData);
    next.delete(id);
    try { localStorage.setItem(key, JSON.stringify(Array.from(next))); } catch {}
    setSetData(next);
    window.dispatchEvent(new StorageEvent("storage", { key }));
  };
  return { ids: setData, remove };
}
