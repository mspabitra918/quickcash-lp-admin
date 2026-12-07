 "use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, ShieldCheck, ArrowRight, AlertCircle } from "lucide-react";
import { login } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const router=useRouter(); const { setAdmin }=useAuth();
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(e:FormEvent) { e.preventDefault(); setError(""); setBusy(true);
    try { await login(email.trim(),password); const {getMe}=await import("@/lib/api"); const me=await getMe(); setAdmin(me); router.replace("/dashboard"); }
    catch(err) { setError(err instanceof Error ? err.message : "Unable to sign in. Check your credentials."); }
    finally { setBusy(false); }
  }
  return <main className="flex min-h-screen bg-white">
    <section className="relative hidden w-[48%] flex-col justify-between overflow-hidden bg-[#104a32] p-12 text-white lg:flex">
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10"/><div className="absolute -bottom-40 -left-28 h-[520px] w-[520px] rounded-full border border-white/10"/>
      <div className="relative flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl font-black text-brand-700">Q</div><span className="text-xl font-extrabold">QuickCash</span></div>
      <div className="relative max-w-lg"><div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-brand-100"><ShieldCheck size={14}/> ADMIN OPERATIONS</div><h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight">Smarter lead<br/>management starts here.</h1><p className="mt-6 max-w-md text-base leading-7 text-emerald-100/80">A clear view of your pipeline, customer submissions and platform performance — all in one secure workspace.</p>
        <div className="mt-12 grid grid-cols-2 gap-4"><div className="rounded-2xl border border-white/15 bg-white/[.07] p-4"><div className="text-2xl font-bold">01</div><div className="mt-1 text-xs text-emerald-100/70">One connected workspace</div></div><div className="rounded-2xl border border-white/15 bg-white/[.07] p-4"><div className="text-2xl font-bold">24/7</div><div className="mt-1 text-xs text-emerald-100/70">Operational visibility</div></div></div>
      </div>
      <div className="relative text-xs text-emerald-100/60">© {new Date().getFullYear()} QuickCash. Secure administrator access.</div>
    </section>
    <section className="flex flex-1 items-center justify-center px-6 py-12">
      <div className="w-full max-w-[410px]"><div className="mb-10 flex items-center gap-3 lg:hidden"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-xl font-black text-white">Q</div><span className="text-lg font-extrabold">QuickCash</span></div>
        <div className="mb-8"><div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700"><LockKeyhole size={22}/></div><h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Welcome back</h2><p className="mt-2 text-sm text-slate-500">Sign in to your administrator account.</p></div>
        <form onSubmit={submit} className="space-y-5">
          <label className="block"><span className="mb-2 block text-xs font-bold text-slate-700">Email address</span><input type="email" required autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@quickcash.com" className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-50"/></label>
          <label className="block"><span className="mb-2 block text-xs font-bold text-slate-700">Password</span><input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-50"/></label>
          {error && <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-xs text-red-700"><AlertCircle size={16} className="mt-0.5 shrink-0"/>{error}</div>}
          <button disabled={busy} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 text-sm font-bold text-white shadow-lg shadow-brand-600/15 transition hover:bg-brand-700 disabled:cursor-wait disabled:opacity-60">{busy?"Signing in...":"Sign in securely"}{!busy&&<ArrowRight size={16}/>}</button>
        </form>
        <div className="mt-8 flex items-center justify-center gap-2 text-[11px] text-slate-400"><ShieldCheck size={14}/> Protected administrator access</div>
        <p className="mt-10 text-center text-[11px] leading-5 text-slate-400">Having trouble accessing your account? Contact your system administrator.</p>
      </div>
    </section>
  </main>;
}
