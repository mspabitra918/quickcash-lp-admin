"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Admin } from "./types";
import {
  getMe,
  getAccessToken,
  setAccessToken,
  logout as apiLogout,
} from "./api";

type AuthValue = {
  admin: Admin | null;
  loading: boolean;
  setAdmin: (a: Admin | null) => void;
  signOut: () => Promise<void>;
};
const Context = createContext<AuthValue | null>(null);
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        // The refresh cookie can restore a session after a page reload.
        if (!getAccessToken()) {
          const { api } = await import("./api");
          try {
            await api("/api/v1/admin/refresh", { method: "POST" });
          } catch {}
        }
        const me = await getMe();
        if (alive) setAdmin(me);
      } catch {
        setAccessToken(null);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);
  const signOut = async () => {
    try {
      await apiLogout();
    } finally {
      setAdmin(null);
      setAccessToken(null);
    }
  };
  return (
    <Context.Provider value={{ admin, loading, setAdmin, signOut }}>
      <AuthRouteGuard>{children}</AuthRouteGuard>
    </Context.Provider>
  );
}
function AuthRouteGuard({ children }: { children: React.ReactNode }) {
  const { admin, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/login";
  const shouldRedirect = !loading && (admin ? isLoginPage : !isLoginPage);

  useEffect(() => {
    if (shouldRedirect) router.replace(admin ? "/dashboard" : "/login");
  }, [admin, router, shouldRedirect]);

  if (loading || shouldRedirect) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6faf7] text-sm text-slate-500">
        Checking administrator access...
      </main>
    );
  }
  return <>{children}</>;
}
export function useAuth() {
  const value = useContext(Context);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
