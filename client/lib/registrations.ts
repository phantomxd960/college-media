export interface Registrant { name: string; email?: string; college?: string; at: number }
const KEY = "event.registrations.v1";

function read(): Record<string, Registrant[]> {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function write(map: Record<string, Registrant[]>) {
  try { localStorage.setItem(KEY, JSON.stringify(map)); } catch {}
}
export function listRegistrations(eventId: string): Registrant[] {
  const map = read();
  return map[eventId] ?? [];
}
export function addRegistration(eventId: string, r: Registrant) {
  const map = read();
  const list = map[eventId] ?? [];
  // do not duplicate by email
  if (!list.some((x) => x.email && r.email && x.email.toLowerCase() === r.email.toLowerCase())) {
    map[eventId] = [...list, r];
    write(map);
  }
}
export function removeRegistration(eventId: string, email: string) {
  const map = read();
  const list = map[eventId] ?? [];
  map[eventId] = list.filter((x) => x.email?.toLowerCase() !== email.toLowerCase());
  write(map);
}
