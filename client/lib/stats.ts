export interface EventStats { views: number; saved: number; registered: number; shared: number }
const KEY = "event.stats.v1";

function read(): Record<string, EventStats> {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {} as Record<string, EventStats>;
  }
}
function write(map: Record<string, EventStats>) {
  try { localStorage.setItem(KEY, JSON.stringify(map)); } catch {}
}
function ensure(map: Record<string, EventStats>, id: string) {
  if (!map[id]) map[id] = { views: 0, saved: 0, registered: 0, shared: 0 };
}
export function increment(id: string, field: keyof EventStats, delta = 1) {
  const map = read();
  ensure(map, id);
  map[id][field] += delta;
  write(map);
}
export function getStats(id: string): EventStats {
  const map = read();
  ensure(map, id);
  return map[id];
}
export function getStatsForCollege(college: string, events: { id: string; college: string }[]) {
  const map = read();
  const ids = events.filter((e) => e.college === college).map((e) => e.id);
  const total: EventStats = { views: 0, saved: 0, registered: 0, shared: 0 };
  for (const id of ids) {
    const s = map[id];
    if (!s) continue;
    total.views += s.views;
    total.saved += s.saved;
    total.registered += s.registered;
    total.shared += s.shared;
  }
  return total;
}
