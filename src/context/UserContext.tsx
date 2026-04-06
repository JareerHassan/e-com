"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { SavedAddress, UserProfile } from "@/types/commerce";

const SESSION_KEY = "lumina_user_session";
const PROFILE_KEY = "lumina_profile";
const ADDR_KEY = "lumina_addresses";

const DEFAULT_PROFILE: UserProfile = {
  name: "Ayesha Khan",
  email: "ayesha@example.com",
  phone: "+92 300 1234567",
};

function loadProfile(): UserProfile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) return JSON.parse(raw) as UserProfile;
  } catch {
    /* ignore */
  }
  return DEFAULT_PROFILE;
}

function loadAddresses(): SavedAddress[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ADDR_KEY);
    return raw ? (JSON.parse(raw) as SavedAddress[]) : [];
  } catch {
    return [];
  }
}

function isSessionActive(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(SESSION_KEY) === "1";
}

type UserContextValue = {
  isLoggedIn: boolean;
  profile: UserProfile;
  addresses: SavedAddress[];
  updateProfile: (p: UserProfile) => void;
  addAddress: (a: Omit<SavedAddress, "id">) => void;
  updateAddress: (id: string, a: Omit<SavedAddress, "id">) => void;
  deleteAddress: (id: string) => void;
  loginDemo: () => void;
  logout: () => void;
};

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  /** Match SSR + first client paint; sync from localStorage after mount (avoids hydration mismatch). */
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);

  useEffect(() => {
    queueMicrotask(() => {
      setIsLoggedIn(isSessionActive());
      setProfile(loadProfile());
      setAddresses(loadAddresses());
    });
  }, []);

  const persistProfile = useCallback((p: UserProfile) => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
    setProfile(p);
  }, []);

  const persistAddresses = useCallback((list: SavedAddress[]) => {
    localStorage.setItem(ADDR_KEY, JSON.stringify(list));
    setAddresses(list);
  }, []);

  const updateProfile = useCallback(
    (p: UserProfile) => {
      persistProfile(p);
    },
    [persistProfile]
  );

  const addAddress = useCallback(
    (a: Omit<SavedAddress, "id">) => {
      const id = `addr-${Date.now()}`;
      persistAddresses([...addresses, { ...a, id }]);
    },
    [addresses, persistAddresses]
  );

  const updateAddress = useCallback(
    (id: string, a: Omit<SavedAddress, "id">) => {
      persistAddresses(
        addresses.map((x) => (x.id === id ? { ...a, id } : x))
      );
    },
    [addresses, persistAddresses]
  );

  const deleteAddress = useCallback(
    (id: string) => {
      persistAddresses(addresses.filter((x) => x.id !== id));
    },
    [addresses, persistAddresses]
  );

  const loginDemo = useCallback(() => {
    localStorage.setItem(SESSION_KEY, "1");
    setIsLoggedIn(true);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setIsLoggedIn(false);
  }, []);

  const value = useMemo(
    () => ({
      isLoggedIn,
      profile,
      addresses,
      updateProfile,
      addAddress,
      updateAddress,
      deleteAddress,
      loginDemo,
      logout,
    }),
    [
      isLoggedIn,
      profile,
      addresses,
      updateProfile,
      addAddress,
      updateAddress,
      deleteAddress,
      loginDemo,
      logout,
    ]
  );

  return (
    <UserContext.Provider value={value}>{children}</UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
