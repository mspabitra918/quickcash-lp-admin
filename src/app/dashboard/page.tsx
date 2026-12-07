 "use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Shell } from "@/components/Shell";
import { getDashboard } from "@/lib/api";
import { normalizeDashboard } from "@/lib/normalize";
import type { DashboardStats } from "@/lib/types";
import { Activity, ArrowUpRight, BadgeCheck, Clock3, RefreshCw, Users, AlertCircle } from "@/components/Icons";
import Link from "next/link";

function Metric({label,value,sub,icon:Icon}:{label:string;value:string;sub:string;icon:any}) { return <div className="rounded-2xl border border-[#e8f0ea] bg-white p-5 shadow-soft"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-500">{label}</span><div className="rounded-xl bg-brand-50 p-2.5 text-brand-700"><Icon size={18}/></div></div><div className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">{value}</div><div className="mt-1 text-[11px] text-slate-400">{sub}</div></div>; }
export default function DashboardPage() {
 const router=useRouter(); const [stats,setStats]=useState<DashboardStats|null>(null); const [loading,setLoading]=useState(true); const [error,setError]=useState("");
 async function load(){setLoading(true);setError("");try{setStats(normalizeDashboard(await getDashboard()));}catch(e){setError(e instanceof Error?e.message:"Unable to load dashboard");}finally{setLoading(false);}}
 useEffect(()=>{load();},[]);
 return <Shell><div className="flex flex-wrap items-end justify-between gap-4"><div><div className="text-xs font-bold uppercase tracking-[.16em] text-brand-600">Overview</div><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Dashboard</h1><p className="mt-1 text-sm text-slate-500">Monitor your lead activity and platform health.</p></div><button onClick={load} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 hover:border-brand-200 hover:text-brand-700"><RefreshCw size={14} className={loading?"animate-spin":""}/> Refresh data</button></div>
 {error&&<div className="mt-6 flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"><AlertCircle size={17}/>{error}</div>}
 <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
  <Metric label="Total leads" value={loading?"—":stats?.totalLeads.toLocaleString()??"0"} sub="All submitted records" icon={Users}/>
  <Metric label="Leads today" value={loading?"—":stats?.todayLeads.toLocaleString()??"0"} sub="Created since midnight" icon={Activity}/>
  <Metric label="Duplicate leads" value={loading?"—":stats?.duplicateLeads.toLocaleString()??"0"} sub="Flagged by the platform" icon={Clock3}/>
  <Metric label="Consent rate" value={loading?"—":`${stats?.consentRate??0}%`} sub="Reported by backend" icon={BadgeCheck}/>
 </div>
 <div className="mt-7 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
  <section className="rounded-2xl border border-[#e8f0ea] bg-white p-6 shadow-soft"><div className="flex items-center justify-between"><div><h2 className="font-bold text-slate-900">Lead activity</h2><p className="mt-1 text-xs text-slate-400">Latest records from your backend</p></div><Link href="/leads" className="flex items-center gap-1 text-xs font-bold text-brand-700 hover:text-brand-800">View all <ArrowUpRight size={14}/></Link></div>
   {loading?<div className="py-16 text-center text-sm text-slate-400">Loading recent activity...</div>:stats?.recentLeads?.length?<div className="mt-5 divide-y divide-slate-100">{stats.recentLeads.slice(0,5).map((lead:any)=><div key={lead.id} className="flex items-center gap-3 py-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">{lead.firstName?.[0]}{lead.lastName?.[0]}</div><div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold text-slate-700">{lead.firstName} {lead.lastName}</div><div className="truncate text-xs text-slate-400">{lead.email}</div></div><div className="text-right"><div className="text-xs font-semibold text-slate-600">{lead.state||"—"}</div><div className="text-[10px] text-slate-400">{lead.isDuplicate?"Duplicate":"New lead"}</div></div></div>)}</div>:<div className="py-16 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-400"><Users size={20}/></div><p className="mt-3 text-sm font-semibold text-slate-600">No recent leads to show</p><p className="mt-1 text-xs text-slate-400">New submissions will appear here.</p></div>}
  </section>
  <section className="rounded-2xl bg-[#104a32] p-6 text-white shadow-soft"><div className="flex items-center gap-2 text-emerald-200"><BadgeCheck size={17}/><span className="text-xs font-bold uppercase tracking-wider">Workspace status</span></div><h2 className="mt-5 text-2xl font-extrabold">Everything in<br/>one clear view.</h2><p className="mt-3 text-sm leading-6 text-emerald-100/75">Review customer submissions, check consent records and follow lead activity from the admin workspace.</p><Link href="/leads" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-brand-800 hover:bg-emerald-50">Explore leads <ArrowUpRight size={15}/></Link><div className="mt-10 flex items-center justify-between border-t border-white/15 pt-4 text-[11px] text-emerald-100/60"><span>QuickCash Admin</span><span>Connected API</span></div></section>
 </div>
 </Shell>;
}
