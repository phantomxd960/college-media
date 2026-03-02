import { COLLEGES, type College } from "@/data/colleges";

const KEY = "college.overrides.v1";

type Override = Partial<Pick<College, "description" | "image" | "name" | "location">> & { slug: string };

function read(): Record<string, Override> {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
function write(map: Record<string, Override>) { try { localStorage.setItem(KEY, JSON.stringify(map)); } catch {} }

export function getCollegeOverride(slug: string): Override | undefined { return read()[slug]; }
export function setCollegeOverride(slug: string, patch: Override) { const m = read(); m[slug] = { ...(m[slug]||{ slug }), ...patch }; write(m); }
export function getMergedCollege(slug: string): College | undefined {
  const base = COLLEGES[slug];
  const o = read()[slug];
  if (base && o) return { ...base, ...o };
  if (base) return base;
  if (o) {
    return {
      slug,
      name: (o as any).name || slug,
      description: (o as any).description || "",
      location: (o as any).location || "",
      image: (o as any).image || "",
    } as College;
  }
  return undefined;
}
