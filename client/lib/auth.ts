import { useEffect, useState } from "react";

const TOKEN_KEY = "authToken";
const USER_KEY = "authUser";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: "STUDENT" | "ORGANIZER";
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setAuth(token: string, user: AuthUser) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  window.dispatchEvent(new StorageEvent("storage", { key: USER_KEY }));
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new StorageEvent("storage", { key: USER_KEY }));
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(getUser());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === USER_KEY) {
        setUser(getUser());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return {
    user,
    logout,
  };
}
