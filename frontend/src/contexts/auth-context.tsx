'use client'

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { AuthUser, LoginRequest, RegisterRequest } from '@/lib/auth';
import { getMe, login as loginApi, logout as logoutLocal, register as registerApi } from '@/lib/auth';
import { tokenStorage } from '@/lib/storage';

const DEMO_USER_KEY = 'creatorpay_demo_user';

function getDemoUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(DEMO_USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

function setDemoUser(user: AuthUser | null) {
  if (typeof window === 'undefined') return;
  if (!user) {
    window.localStorage.removeItem(DEMO_USER_KEY);
    return;
  }
  window.localStorage.setItem(DEMO_USER_KEY, JSON.stringify(user));
}

type AuthContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (req: LoginRequest) => Promise<void>;
  register: (req: RegisterRequest) => Promise<void>;
  demoLogin: () => void;
  logout: () => void;
  refreshMe: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshMe = async () => {
    const demo = getDemoUser();
    if (demo) {
      setUser(demo);
      return;
    }

    const access = tokenStorage.getAccessToken();
    if (!access) {
      setUser(null);
      return;
    }

    try {
      const me = await getMe();
      setUser(me);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        await refreshMe();
      } finally {
        setIsLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: !!user,
      login: async (req) => {
        setDemoUser(null);
        const u = await loginApi(req);
        setUser(u);
      },
      register: async (req) => {
        setDemoUser(null);
        const u = await registerApi(req);
        setUser(u);
      },
      demoLogin: () => {
        const demoUser: AuthUser = {
          id: 'demo-user',
          email: 'demo@creatorpay.com',
          firstName: 'Demo',
          lastName: 'User',
          role: 'creator',
        };
        setDemoUser(demoUser);
        setUser(demoUser);
      },
      logout: () => {
        logoutLocal();
        setDemoUser(null);
        setUser(null);
      },
      refreshMe,
    }),
    [user, isLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
