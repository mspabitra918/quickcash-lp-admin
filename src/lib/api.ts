import type { Admin, Lead, LeadPage } from "./types";

const BASE = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:7001"
).replace(/\/$/, "");
let accessToken: string | null = null;
let refreshPromise: Promise<boolean> | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}
export function getAccessToken() {
  return accessToken;
}

async function rawRequest(
  path: string,
  init: RequestInit = {},
  token = accessToken,
) {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type"))
    headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(`${BASE}${path}`, {
    ...init,
    headers,
    credentials: "include",
    cache: "no-store",
  });
}

async function refreshSession(): Promise<boolean> {
  if (refreshPromise) return refreshPromise;
  refreshPromise = (async () => {
    try {
      const res = await rawRequest(
        "/api/v1/admin/refresh",
        { method: "POST" },
        null,
      );
      if (!res.ok) return false;
      const data = await res.json();
      const token =
        data.accessToken ||
        data.access_token ||
        data.token ||
        data.data?.accessToken ||
        data.data?.access_token;
      if (token) setAccessToken(token);
      return Boolean(token) || res.ok;
    } catch {
      return false;
    } finally {
      refreshPromise = null;
    }
  })();
  return refreshPromise;
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response = await rawRequest(path, init);
  if (
    response.status === 401 &&
    !path.endsWith("/refresh") &&
    !path.endsWith("/login")
  ) {
    const refreshed = await refreshSession();
    if (refreshed) response = await rawRequest(path, init);
  }
  const text = await response.text();
  let body: any = {};
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { message: text };
  }
  if (!response.ok)
    throw new Error(
      body.message || body.error || `Request failed (${response.status})`,
    );
  return body as T;
}

export async function registerAdmin(email: string, password: string) {
  return api("/api/v1/admin/register", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function login(email: string, password: string) {
  const data: any = await api("/api/v1/admin/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const token =
    data.accessToken ||
    data.access_token ||
    data.token ||
    data.data?.accessToken ||
    data.data?.access_token;
  if (token) setAccessToken(token);
  return data;
}
export async function logout() {
  try {
    await api("/api/v1/admin/logout", { method: "POST" });
  } finally {
    setAccessToken(null);
  }
}
export async function getMe(): Promise<Admin> {
  const data: any = await api("/api/v1/admin/me");
  return (
    data.admin ||
    data.user ||
    data.data?.admin ||
    data.data?.user ||
    data.data ||
    data
  );
}
export async function getDashboard() {
  return api<any>("/api/v1/admin/dashboard");
}

export function buildLeadQuery(filters: {
  page: number;
  limit: number;
  search: string;
  state: string;
  loanPurpose: string;
  duplicate: string;
}) {
  const p = new URLSearchParams({
    page: String(filters.page),
    limit: String(filters.limit),
  });
  if (filters.search) p.set("search", filters.search);
  if (filters.state) p.set("state", filters.state);
  if (filters.loanPurpose) p.set("loanPurpose", filters.loanPurpose);
  if (filters.duplicate) p.set("isDuplicate", filters.duplicate);
  return p.toString();
}
export async function getLeads(
  filters: Parameters<typeof buildLeadQuery>[0],
): Promise<LeadPage> {
  const data: any = await api(`/api/v1/admin/leads?${buildLeadQuery(filters)}`);
  return {
    leads: data.leads || data.data?.leads || data.data || [],
    total: data.total ?? data.data?.total ?? 0,
    page: data.page ?? filters.page,
    limit: data.limit ?? filters.limit,
  };
}
export async function getLead(id: string): Promise<Lead> {
  const data: any = await api(`/api/v1/admin/leads/${encodeURIComponent(id)}`);
  return data.lead || data.data?.lead || data.data || data;
}
