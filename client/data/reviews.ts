export interface Review {
  id: string;
  eventId: string;
  collegeSlug: string;
  reviewerName: string;
  reviewerCollege: string;
  text: string;
  rating: number; // 1-5
  createdAt: number;
}

const KEY = "reviews";

function readAll(): Review[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as Review[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function writeAll(reviews: Review[]) {
  try { localStorage.setItem(KEY, JSON.stringify(reviews)); } catch {}
}

export function getReviewsByEvent(eventId: string): Review[] {
  return readAll().filter((r) => r.eventId === eventId).sort((a,b)=>b.createdAt-a.createdAt);
}

export function getReviewsForCollege(collegeSlug: string): Review[] {
  return readAll().filter((r) => r.collegeSlug === collegeSlug).sort((a,b)=>b.createdAt-a.createdAt);
}

export function addReview(review: Omit<Review, "id"|"createdAt">) {
  const all = readAll();
  const r: Review = { id: crypto.randomUUID(), createdAt: Date.now(), ...review };
  all.push(r);
  writeAll(all);
  return r;
}

export function getAverageRatingForEvent(eventId: string): number | null {
  const list = getReviewsByEvent(eventId);
  if (list.length === 0) return null;
  return list.reduce((s, r) => s + r.rating, 0) / list.length;
}

export function getAverageRatingForCollege(collegeSlug: string): number | null {
  const list = getReviewsForCollege(collegeSlug);
  if (list.length === 0) return null;
  return list.reduce((s, r) => s + r.rating, 0) / list.length;
}
