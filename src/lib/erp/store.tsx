import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { validateData } from "./calc";
import { seedData } from "./seed";
import type { AppData } from "./types";

const DATA_KEY = "pms_data_v1";
const AUTH_KEY = "pms_auth_v1";

export const DEMO_USER = "admin@parthmultiservices.com";
export const DEMO_PASSWORD = "Parth@123";

interface StoreValue {
  data: AppData;
  /** False until browser storage has been read, so screens can wait instead of flashing seed data. */
  ready: boolean;
  /** Applies a change. Returns an error message (and changes nothing) when it would break stock or payments. */
  update: (fn: (d: AppData) => AppData) => string | null;
  reset: () => void;
  loggedIn: boolean;
  login: (user: string, password: string, remember: boolean) => boolean;
  logout: () => void;
}

const Ctx = createContext<StoreValue | null>(null);

function readData(): AppData {
  const seed = seedData();
  try {
    const raw = window.localStorage.getItem(DATA_KEY);
    if (!raw) return seed;
    const parsed = JSON.parse(raw) as Partial<AppData>;
    return {
      ...seed,
      ...parsed,
      company: { ...seed.company, ...parsed.company },
      settings: { ...seed.settings, ...parsed.settings },
    };
  } catch {
    return seed;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(seedData);
  const [ready, setReady] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const ref = useRef(data);

  useEffect(() => {
    const d = readData();
    ref.current = d;
    setData(d);
    setLoggedIn(
      window.localStorage.getItem(AUTH_KEY) === "1" || window.sessionStorage.getItem(AUTH_KEY) === "1",
    );
    setReady(true);
  }, []);

  const commit = useCallback((next: AppData) => {
    ref.current = next;
    setData(next);
    try {
      window.localStorage.setItem(DATA_KEY, JSON.stringify(next));
    } catch {
      /* storage full or blocked: the session still works in memory */
    }
  }, []);

  const update = useCallback(
    (fn: (d: AppData) => AppData) => {
      const next = fn(ref.current);
      const error = validateData(next);
      if (error) return error;
      commit(next);
      return null;
    },
    [commit],
  );

  const reset = useCallback(() => commit(seedData()), [commit]);

  const login = useCallback((user: string, password: string, remember: boolean) => {
    if (user.trim().toLowerCase() !== DEMO_USER || password !== DEMO_PASSWORD) return false;
    (remember ? window.localStorage : window.sessionStorage).setItem(AUTH_KEY, "1");
    setLoggedIn(true);
    return true;
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(AUTH_KEY);
    window.sessionStorage.removeItem(AUTH_KEY);
    setLoggedIn(false);
  }, []);

  const value = useMemo(
    () => ({ data, ready, update, reset, loggedIn, login, logout }),
    [data, ready, update, reset, loggedIn, login, logout],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): StoreValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}
