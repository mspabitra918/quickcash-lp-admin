import type { DashboardStats } from "./types";

export function normalizeDashboard(input: any): DashboardStats {
  const d = input?.stats || input?.dashboard || input?.data?.stats || input?.data || input || {};
  const totalLeads = Number(d.totalLeads ?? d.total_leads ?? d.total ?? d.leadsCount ?? 0);
  const todayLeads = Number(d.todayLeads ?? d.today_leads ?? d.today ?? 0);
  const duplicateLeads = Number(d.duplicateLeads ?? d.duplicate_leads ?? d.duplicates ?? 0);
  const consentRate = Number(d.consentRate ?? d.consent_rate ?? 0);
  return { ...d, totalLeads, todayLeads, duplicateLeads, consentRate, recentLeads: d.recentLeads || d.recent_leads || [] };
}
export function titleCase(value?: string) {
  if (!value) return "—";
  return value.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}
export function formatDate(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? value : d.toLocaleString(undefined, { dateStyle:"medium", timeStyle:"short" });
}
