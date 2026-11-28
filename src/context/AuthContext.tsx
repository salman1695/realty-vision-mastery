"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

export type UserRole = "student" | "coach" | "admin";

export interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextValue {
  user: AuthUser | null;
  isHydrated: boolean;
  loginAs: (role: UserRole) => void;
  loginWithEmail: (email: string) => UserRole;
  logout: () => void;
}

const STORAGE_KEY = "rvm_auth_user";

const DEMO_PROFILES: Record<UserRole, AuthUser> = {
  student: {
    name: "Alex Rivera",
    email: "alex.rivera@realtyvision.academy",
    role: "student",
  },
  coach: {
    name: "Monique Carter",
    email: "monique@realtyvision.academy",
    role: "coach",
  },
  admin: {
    name: "Platform Director",
    email: "director@realtyvision.academy",
    role: "admin",
  },
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AuthUser;
        if (parsed && parsed.role && parsed.name) {
          setUser(parsed);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const persistUser = useCallback((nextUser: AuthUser | null) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const loginAs = useCallback(
    (role: UserRole) => {
      persistUser(DEMO_PROFILES[role]);
    },
    [persistUser]
  );

  const loginWithEmail = useCallback(
    (email: string): UserRole => {
      const normalized = email.trim().toLowerCase();
      if (normalized.includes("coach") || normalized.includes("monique")) {
        persistUser(DEMO_PROFILES.coach);
        return "coach";
      }
      if (normalized.includes("admin") || normalized.includes("director")) {
        persistUser(DEMO_PROFILES.admin);
        return "admin";
      }
      const customStudent: AuthUser = normalized
        ? {
            name: DEMO_PROFILES.student.name,
            email: normalized,
            role: "student",
          }
        : DEMO_PROFILES.student;
      persistUser(customStudent);
      return "student";
    },
    [persistUser]
  );

  const logout = useCallback(() => {
    persistUser(null);
  }, [persistUser]);

  return (
    <AuthContext.Provider
      value={{ user, isHydrated, loginAs, loginWithEmail, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
