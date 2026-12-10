import type { User } from "@/types";

const TOKEN_KEY = "ragent_token";
const USER_KEY = "ragent_user";
const THEME_KEY = "ragent_theme";

function safeGet(key: string, session = false) {
  try {
    return (session ? window.sessionStorage : window.localStorage).getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string, session = false) {
  try {
    (session ? window.sessionStorage : window.localStorage).setItem(key, value);
  } catch {
    return;
  }
}

function safeRemove(key: string, session = false) {
  try {
    (session ? window.sessionStorage : window.localStorage).removeItem(key);
  } catch {
    return;
  }
}

export const storage = {
  getToken(): string | null {
    return safeGet(TOKEN_KEY, true) ?? safeGet(TOKEN_KEY);
  },
  setToken(token: string, remember = true) {
    safeRemove(TOKEN_KEY);
    safeRemove(TOKEN_KEY, true);
    safeRemove(USER_KEY);
    safeRemove(USER_KEY, true);
    safeSet(TOKEN_KEY, token, !remember);
  },
  clearToken() {
    safeRemove(TOKEN_KEY);
    safeRemove(TOKEN_KEY, true);
  },
  getUser(): User | null {
    const raw = safeGet(USER_KEY, Boolean(safeGet(TOKEN_KEY, true)));
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  },
  setUser(user: User) {
    safeSet(USER_KEY, JSON.stringify(user), Boolean(safeGet(TOKEN_KEY, true)));
  },
  clearUser() {
    safeRemove(USER_KEY);
    safeRemove(USER_KEY, true);
  },
  clearAuth() {
    safeRemove(TOKEN_KEY);
    safeRemove(TOKEN_KEY, true);
    safeRemove(USER_KEY);
    safeRemove(USER_KEY, true);
  },
  getTheme(): string | null {
    return safeGet(THEME_KEY);
  },
  setTheme(theme: string) {
    safeSet(THEME_KEY, theme);
  }
};
