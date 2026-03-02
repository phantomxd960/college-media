import { EVENTS } from "@/data/events";
import type { EventItem } from "@/components/EventCard";

const CUSTOM_KEY = "events.custom.v1";
const DELETED_KEY = "events.deleted.v1";
const SEQ_KEY = "events.seq.v1";

function readCustom(): EventItem[] {
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}
function writeCustom(list: EventItem[]) {
  try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(list)); } catch {}
}
function readDeleted(): Set<string> {
  try {
    const raw = localStorage.getItem(DELETED_KEY);
    const arr = raw ? (JSON.parse(raw) as string[]) : [];
    return new Set(arr);
  } catch {
    return new Set();
  }
}
function writeDeleted(set: Set<string>) {
  try { localStorage.setItem(DELETED_KEY, JSON.stringify(Array.from(set))); } catch {}
}

function nextId(): string {
  try {
    const n = parseInt(localStorage.getItem(SEQ_KEY) || "1000", 10);
    localStorage.setItem(SEQ_KEY, String(n + 1));
    return String(n);
  } catch {
    return String(Date.now());
  }
}

export function getAllEvents(): EventItem[] {
  const deleted = readDeleted();
  const base = EVENTS.filter((e) => !deleted.has(e.id));
  const custom = readCustom();
  // If custom has an id matching base, override it; otherwise add
  const map = new Map<string, EventItem>();
  for (const e of base) map.set(e.id, e);
  for (const e of custom) map.set(e.id, e);
  return Array.from(map.values());
}

export function getEventById(id: string): EventItem | undefined {
  return getAllEvents().find((e) => e.id === id);
}

export function listEventsByCollege(college: string): EventItem[] {
  return getAllEvents().filter((e) => e.college === college);
}

export function addEvent(e: Omit<EventItem, "id">): EventItem {
  const id = nextId();
  const ev: EventItem = { ...e, id };
  const custom = readCustom();
  writeCustom([...custom, ev]);
  return ev;
}

export function updateEvent(id: string, patch: Partial<EventItem>): EventItem | undefined {
  const custom = readCustom();
  const idx = custom.findIndex((x) => x.id === id);
  if (idx !== -1) {
    const updated = { ...custom[idx], ...patch } as EventItem;
    custom[idx] = updated;
    writeCustom(custom);
    return updated;
  }
  const base = EVENTS.find((x) => x.id === id);
  if (!base) return undefined;
  const merged = { ...base, ...patch } as EventItem;
  writeCustom([...custom, merged]);
  return merged;
}

export function deleteEvent(id: string) {
  const del = readDeleted();
  del.add(id);
  writeDeleted(del);
  const custom = readCustom().filter((e) => e.id !== id);
  writeCustom(custom);
}
