"use client";

import { useState } from "react";
import { Shell } from "@/components/Shell";
import { registerAdmin } from "@/lib/api";
import { AlertCircle } from "@/components/Icons";
import { UserPlus, CheckCircle2, Eye, EyeOff, ShieldCheck } from "lucide-react";

export default function AddAdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setError("Please enter an email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await registerAdmin(trimmedEmail, password);
      setSuccess(`Admin account created for ${trimmedEmail}.`);
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to register admin");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Shell>
      {/* Header matching LeadsPage */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-[.16em] text-brand-600">
            Workspace / Admins
          </div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            Add admin user
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Register a new administrator with full workspace access.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-brand-100 bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700">
          <ShieldCheck size={14} />
          Role: Administrator
        </div>
      </div>

      {/* Main Card matching LeadsPage */}
      <section className="mt-7 max-w-2xl rounded-2xl border border-[#e8f0ea] bg-white p-5 shadow-soft md:p-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-sm font-bold text-slate-800">
            Account credentials
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Enter the email and password for the new admin account.
          </p>
        </div>

        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-xs font-medium text-red-700">
            <AlertCircle size={15} className="shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <div className="mt-5 flex items-center gap-2 rounded-lg border border-brand-100 bg-brand-50 p-3 text-xs font-semibold text-brand-700">
            <CheckCircle2 size={15} className="shrink-0" />
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500"
            >
              Email address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@quickcash.com"
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  className="h-11 w-full rounded-xl border border-slate-200 pl-3.5 pr-10 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-confirm"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500"
              >
                Confirm password
              </label>
              <input
                id="admin-confirm"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setEmail("");
                setPassword("");
                setConfirmPassword("");
                setError("");
                setSuccess("");
              }}
              className="h-11 rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
            >
              Clear
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex h-11 items-center gap-2 rounded-xl bg-brand-600 px-5 text-xs font-bold text-white transition hover:bg-brand-700 disabled:opacity-50"
            >
              <UserPlus size={15} />
              {loading ? "Registering..." : "Create admin"}
            </button>
          </div>
        </form>
      </section>
    </Shell>
  );
}
