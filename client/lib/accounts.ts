import { COLLEGES, getCollegeByName } from "@/data/colleges";

export type UserType = "student" | "organizer";

export interface BaseAccount {
  type: UserType;
  email: string;
  name: string; // full name or org contact name
  college: string; // free text
  location: string; // free text
  username?: string; // students only
  password: string; // For demo purposes only
  documentName?: string; // organizers only (uploaded file name)
  documentData?: string; // base64 data URL
  documentType?: string; // mime type
  verified?: boolean; // organizers need admin verification
}

const KEY = "accounts.v1";
const RESET_KEY = "resetCodes.v1";

export function readAccounts(): BaseAccount[] {
  try {
    const raw = localStorage.getItem(KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function writeAccounts(list: BaseAccount[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function startPasswordReset(email: string) {
  const code = generateOTP();
  try {
    const raw = localStorage.getItem(RESET_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    map[email.toLowerCase()] = code;
    localStorage.setItem(RESET_KEY, JSON.stringify(map));
    return code;
  } catch {
    return code;
  }
}

export function verifyPasswordReset(email: string, code: string, newPassword: string): boolean {
  try {
    const raw = localStorage.getItem(RESET_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    const expected = map[email.toLowerCase()];
    if (!expected || expected !== code) return false;
    const accounts = readAccounts();
    const idx = accounts.findIndex((a) => a.email.toLowerCase() === email.toLowerCase());
    if (idx === -1) return false;
    accounts[idx].password = newPassword;
    writeAccounts(accounts);
    delete map[email.toLowerCase()];
    localStorage.setItem(RESET_KEY, JSON.stringify(map));
    return true;
  } catch {
    return false;
  }
}

export function emailExists(email: string): boolean {
  return readAccounts().some((a) => a.email.toLowerCase() === email.toLowerCase());
}

export function usernameExists(username: string): boolean {
  return readAccounts().some((a) => a.username?.toLowerCase() === username.toLowerCase());
}

export function registerStudent(data: {
  email: string;
  name: string;
  username: string;
  college: string;
  location: string;
  password: string;
}): { ok: true } | { ok: false; error: string } {
  if (emailExists(data.email)) return { ok: false, error: "Email already registered" };
  if (usernameExists(data.username)) return { ok: false, error: "Username not available" };
  const list = readAccounts();
  const account: BaseAccount = {
    type: "student",
    email: data.email,
    name: data.name,
    username: data.username,
    college: data.college,
    location: data.location,
    password: data.password,
    verified: true,
  };
  writeAccounts([...list, account]);
  return { ok: true };
}

export function loginStudent(email: string, password: string): BaseAccount | null {
  const a = readAccounts().find((x) => x.type === "student" && x.email.toLowerCase() === email.toLowerCase());
  if (!a) return null;
  return a.password === password ? a : null;
}

export function registerOrganizer(data: {
  email: string;
  name: string; // contact person or org name
  college: string;
  location: string;
  password: string;
  documentName?: string;
  documentData?: string;
  documentType?: string;
}): { ok: true } | { ok: false; error: string } {
  if (emailExists(data.email)) return { ok: false, error: "Email already registered" };
  const list = readAccounts();
  const account: BaseAccount = {
    type: "organizer",
    email: data.email,
    name: data.name,
    college: data.college,
    location: data.location,
    password: data.password,
    documentName: data.documentName,
    documentData: data.documentData,
    documentType: data.documentType,
    verified: false,
  };
  writeAccounts([...list, account]);
  return { ok: true };
}

export function loginOrganizer(email: string, password: string): BaseAccount | null {
  const a = readAccounts().find((x) => x.type === "organizer" && x.email.toLowerCase() === email.toLowerCase());
  if (!a) return null;
  return a.password === password ? a : null;
}

export function getAccountByEmail(email: string): BaseAccount | undefined {
  return readAccounts().find((a) => a.email.toLowerCase() === email.toLowerCase());
}
export function setAccountVerified(email: string, value: boolean) {
  const list = readAccounts();
  const idx = list.findIndex((a) => a.email.toLowerCase() === email.toLowerCase());
  if (idx !== -1) {
    list[idx].verified = value;
    writeAccounts(list);
  }
}
export function listAccounts(): BaseAccount[] { return readAccounts(); }

export function getDocumentByEmail(email: string): { name?: string; data?: string; type?: string } {
  const acc = getAccountByEmail(email);
  if (!acc) return {};
  return { name: acc.documentName, data: acc.documentData, type: acc.documentType };
}

export function updateAccount(email: string, updates: Partial<BaseAccount>) {
  const list = readAccounts();
  const idx = list.findIndex((a) => a.email.toLowerCase() === email.toLowerCase());
  if (idx === -1) return false;
  const updated = { ...list[idx], ...updates };
  list[idx] = updated;
  writeAccounts(list);
  return true;
}

export const collegeNames = Object.values(COLLEGES).map((c) => c.name);
export function inferLocationFromCollege(college: string): string | undefined {
  return getCollegeByName(college)?.location;
}
