"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Users, LogOut, Menu, X, ShieldCheck } from "./Icons";
import { useAuth } from "@/lib/auth-context";
import { UserPlus } from "lucide-react";

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { admin, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/leads", label: "Lead management", icon: Users },
    { href: "/admins/new", label: "Add admin", icon: UserPlus },
  ];
  async function exit() {
    await signOut();
    router.replace("/login");
  }
  return (
    <div className="min-h-screen bg-[#f6faf7]">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col border-r border-[#e7efe9] bg-white px-5 py-6 transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-soft">
            <span className="text-xl font-black">Q</span>
          </div>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-[#153b2a]">
              QuickCash
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[.2em] text-brand-600">
              Admin console
            </div>
          </div>
          <button
            className="ml-auto rounded-lg p-2 text-slate-400 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <X size={18} />
          </button>
        </div>
        <div className="mt-11 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">
          Workspace
        </div>
        <nav className="mt-3 space-y-1">
          {nav.map((item) => {
            const active =
              path === item.href ||
              (item.href === "/leads" && path.startsWith("/leads/"));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? "bg-brand-50 text-brand-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`}
              >
                <Icon size={18} />
                {item.label}
                {active && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-500" />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto rounded-2xl bg-[#f3faf5] p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-brand-800">
            <ShieldCheck size={15} /> Secure workspace
          </div>
          <p className="mt-2 text-[11px] leading-5 text-slate-500">
            Access to customer information is monitored. Keep account
            credentials private.
          </p>
        </div>
        <div className="mt-5 flex items-center gap-3 border-t border-slate-100 px-1 pt-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
            {admin?.email?.[0]?.toUpperCase() || "A"}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-bold text-slate-700">
              {admin?.email || "Administrator"}
            </div>
            <div className="text-[10px] text-slate-400">Admin account</div>
          </div>
          <button
            onClick={exit}
            title="Sign out"
            className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={17} />
          </button>
        </div>
      </aside>
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden"
        />
      )}
      <div className="lg:pl-[258px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#e7efe9] bg-white/90 px-5 backdrop-blur md:px-9">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={20} />
            </button>
            <div>
              <div className="text-sm font-bold text-slate-800">Operations</div>
              <div className="text-[11px] text-slate-400">
                QuickCash platform / Admin
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-[11px] font-semibold text-brand-700">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> API
            workspace
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-5 py-7 md:px-9 md:py-9">
          {children}
        </main>
      </div>
    </div>
  );
}
