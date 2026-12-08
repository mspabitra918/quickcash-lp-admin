"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { getLeads } from "@/lib/api";
import { formatDate, titleCase } from "@/lib/normalize";
import type { Lead } from "@/lib/types";
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  AlertCircle,
  ArrowUpRight,
} from "@/components/Icons";
export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]),
    [total, setTotal] = useState(0),
    [page, setPage] = useState(1),
    [search, setSearch] = useState(""),
    [query, setQuery] = useState(""),
    [state, setState] = useState(""),
    [purpose, setPurpose] = useState(""),
    [duplicate, setDuplicate] = useState(""),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  const limit = 25;
  async function load() {
    setLoading(true);
    setError("");
    try {
      const result = await getLeads({
        page,
        limit,
        search: query,
        state,
        loanPurpose: purpose,
        duplicate,
      });
      setLeads(result.leads);
      setTotal(result.total);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load leads");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, [page, query, state, purpose, duplicate]);
  function applySearch(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);
    setQuery(search.trim());
  }
  const pages = Math.max(1, Math.ceil(total / limit));
  return (
    <Shell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-[.16em] text-brand-600">
            Workspace / Leads
          </div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            Lead management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Search, review and inspect customer submissions.
          </p>
        </div>
        <div className="rounded-xl border border-brand-100 bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700">
          {total.toLocaleString()} total records
        </div>
      </div>
      <section className="mt-7 rounded-2xl border border-[#e8f0ea] bg-white p-5 shadow-soft md:p-6">
        <div className="flex flex-col gap-3 xl:flex-row">
          <form onSubmit={applySearch} className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email or phone..."
              className="h-11 w-full rounded-xl border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
            />
          </form>
          <div className="flex flex-wrap gap-2">
            <select
              value={state}
              onChange={(e) => {
                setPage(1);
                setState(e.target.value);
              }}
              className="h-11 min-w-[110px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-brand-500"
            >
              <option value="">All states</option>
              {[
                "AL",
                "AK",
                "AZ",
                "AR",
                "CA",
                "CO",
                "CT",
                "DE",
                "FL",
                "GA",
                "HI",
                "ID",
                "IL",
                "IN",
                "IA",
                "KS",
                "KY",
                "LA",
                "ME",
                "MD",
                "MA",
                "MI",
                "MN",
                "MS",
                "MO",
                "MT",
                "NE",
                "NV",
                "NH",
                "NJ",
                "NM",
                "NY",
                "NC",
                "ND",
                "OH",
                "OK",
                "OR",
                "PA",
                "RI",
                "SC",
                "SD",
                "TN",
                "TX",
                "UT",
                "VT",
                "VA",
                "WA",
                "WV",
                "WI",
                "WY",
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select
              value={purpose}
              onChange={(e) => {
                setPage(1);
                setPurpose(e.target.value);
              }}
              className="h-11 min-w-[145px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-brand-500"
            >
              <option value="">All purposes</option>
              {[
                "debt_consolidation",
                "rent_utilities",
                "moving",
                "medical",
                "auto",
                "other",
              ].map((p) => (
                <option key={p} value={p}>
                  {titleCase(p)}
                </option>
              ))}
            </select>
            <select
              value={duplicate}
              onChange={(e) => {
                setPage(1);
                setDuplicate(e.target.value);
              }}
              className="h-11 min-w-[125px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 outline-none focus:border-brand-500"
            >
              <option value="">All records</option>
              <option value="false">Unique only</option>
              <option value="true">Duplicates</option>
            </select>
            <button
              onClick={load}
              className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              <RefreshCw size={14} /> Refresh
            </button>
          </div>
        </div>
        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-700">
            <AlertCircle size={15} />
            {error}
          </div>
        )}
        <div className="scrollbar-thin mt-5 overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50/70 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <th className="px-4 py-3">Lead</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Loan purpose</th>
                <th className="px-4 py-3">Submitted</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-16 text-center text-sm text-slate-400"
                  >
                    Loading lead records...
                  </td>
                </tr>
              ) : leads.length ? (
                leads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="group transition hover:bg-[#f9fcfa]"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[11px] font-bold text-brand-700">
                          {lead.firstName?.[0]}
                          {lead.lastName?.[0]}
                        </div>
                        <div className="min-w-0">
                          <div className="max-w-[220px] truncate text-xs font-bold text-slate-700">
                            {lead.firstName} {lead.lastName}
                          </div>
                          <div className="max-w-[220px] truncate text-[11px] text-slate-400">
                            {lead.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      {lead.phoneE164 || "—"}
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      {lead.state || "—"} {lead.zip}
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      {titleCase(lead.loanPurpose)}
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-500">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="px-4 py-4">
                      {lead.isDuplicate ? (
                        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700">
                          Duplicate
                        </span>
                      ) : (
                        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-700">
                          Unique
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={`/leads/${lead.id}`}
                        aria-label="View lead"
                        className="inline-flex rounded-lg p-2 text-slate-400 hover:bg-brand-50 hover:text-brand-700"
                      >
                        <ArrowUpRight size={16} />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-4 py-16 text-center">
                    <div className="text-sm font-semibold text-slate-600">
                      No leads found
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      Try adjusting your search or filters.
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="text-[11px] text-slate-400">
            Showing {total === 0 ? 0 : (page - 1) * limit + 1}–
            {Math.min(page * limit, total)} of {total.toLocaleString()} leads
          </div>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => p - 1)}
              className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 disabled:opacity-40"
            >
              <ChevronLeft size={14} /> Previous
            </button>
            <span className="px-2 text-xs font-semibold text-slate-500">
              Page {page} of {pages}
            </span>
            <button
              disabled={page >= pages || loading}
              onClick={() => setPage((p) => p + 1)}
              className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 disabled:opacity-40"
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>
    </Shell>
  );
}
