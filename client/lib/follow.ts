import { useEffect, useState } from "react";

export interface FollowedCollege { slug: string; name: string }
const KEY = "followedColleges";

function read(): FollowedCollege[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function write(list: FollowedCollege[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
}

export function toggleFollow(college: FollowedCollege) {
  const list = read();
  const exists = list.find((c) => c.slug === college.slug);
  const next = exists ? list.filter((c) => c.slug !== college.slug) : [...list, college];
  write(next);
  window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
}

export function useFollowedColleges() {
  const [list, setList] = useState<FollowedCollege[]>([]);
  useEffect(() => {
    const load = () => setList(read());
    load();
    const onStorage = (e: StorageEvent) => { if (!e.key || e.key === KEY) load(); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return { list, toggle: toggleFollow };
}
