"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Shell } from "@/components/Shell";
import { getLead } from "@/lib/api";
import { formatDate, titleCase } from "@/lib/normalize";
import type { Lead } from "@/lib/types";
import {
  ArrowLeft,
  AlertCircle,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  XCircle,
} from "@/components/Icons";

function Field({ label, value }: { label: string; value: unknown }) {
  return (
    <div className="min-w-0">
      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </div>
      <div className="mt-1 break-words text-sm font-semibold text-slate-700">
        {value === undefined || value === null || value === ""
          ? "—"
          : String(value)}
      </div>
    </div>
  );
}
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#e8f0ea] bg-white p-5 shadow-soft md:p-6">
      <h2 className="mb-5 text-sm font-extrabold text-slate-900">{title}</h2>
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
        {children}
      </div>
    </section>
  );
}
function Consent({ label, value }: { label: string; value: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-3">
      <span className="text-xs font-semibold text-slate-600">{label}</span>
      <span
        className={`flex items-center gap-1 text-[11px] font-bold ${value ? "text-brand-700" : "text-red-600"}`}
      >
        {value ? <CheckCircle2 size={14} /> : <XCircle size={14} />}{" "}
        {value ? "Accepted" : "Not accepted"}
      </span>
    </div>
  );
}
export default function LeadDetailPage() {
  const params = useParams<{ id: string }>();
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    getLead(params.id)
      .then(setLead)
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Unable to load lead"),
      )
      .finally(() => setLoading(false));
  }, [params.id]);

  // Helper to format digits into (XXX) XXX-XXXX
  const formatUSPhone = (value: string) => {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("1") && digits.length > 10) {
      digits = digits.slice(1);
    }
    digits = digits.slice(0, 10);

    if (digits.length === 0) return "";
    if (digits.length <= 3) return `+1 (${digits}`;
    if (digits.length <= 6)
      return `+1 (${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `+1 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };
  return (
    <Shell>
      <Link
        href="/leads"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-700"
      >
        <ArrowLeft size={15} /> Back to leads
      </Link>
      {loading ? (
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-16 text-center text-sm text-slate-400">
          Loading lead details...
        </div>
      ) : error ? (
        <div className="mt-8 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={17} />
          {error}
        </div>
      ) : (
        lead && (
          <>
            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-[.16em] text-brand-600">
                  Lead profile
                </div>
                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
                  {lead.firstName} {lead.lastName}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  {lead.email} · {formatUSPhone(lead.phoneE164)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {lead.isDuplicate ? (
                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                    Duplicate record
                  </span>
                ) : (
                  <span className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">
                    Unique lead
                  </span>
                )}
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-semibold text-slate-500">
                  ID · {lead.id.slice(0, 8)}…
                </span>
              </div>
            </div>
            <div className="mt-7 grid gap-5">
              <Section title="Applicant information">
                <Field label="First name" value={lead.firstName} />
                <Field label="Last name" value={lead.lastName} />
                <Field label="Email address" value={lead.email} />
                <Field
                  label="Phone number"
                  value={formatUSPhone(lead.phoneE164)}
                />
                <Field label="Date of birth" value={lead.dob} />
                <Field
                  label="Monthly income"
                  value={
                    (lead.monthly_income ?? lead.monthlyIncome !== undefined)
                      ? `$${Number(lead.monthly_income ?? lead.monthlyIncome).toLocaleString()}`
                      : undefined
                  }
                />
                <Field label="ZIP code" value={lead.zip} />
                <Field label="State" value={lead.state} />
                <Field
                  label="Employment type"
                  value={titleCase(lead.employmentType)}
                />
                <Field
                  label="Housing status"
                  value={titleCase(lead.housingStatus)}
                />
                <Field
                  label="Loan purpose"
                  value={titleCase(lead.loanPurpose)}
                />
              </Section>
              <Section title="Consent & permissions">
                <div className="sm:col-span-2 xl:col-span-3 grid gap-3 sm:grid-cols-3">
                  <Consent
                    label="Terms & privacy"
                    value={lead.termsPrivacyConsent}
                  />
                  <Consent
                    label="Email communications"
                    value={lead.emailConsent}
                  />
                  <Consent label="TCPA consent" value={lead.tcpaConsent} />
                </div>
                <Field label="Consent version" value={lead.consentVersion} />
                <Field
                  label="Consent timestamp"
                  value={formatDate(lead.consentTimestamp)}
                />
                <Field label="Form version" value={lead.formVersion} />
                <div className="sm:col-span-2 xl:col-span-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Consent text snapshot
                  </div>
                  <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-50 p-3 text-[11px] leading-5 text-slate-600">
                    {JSON.stringify(lead.consentText || {}, null, 2)}
                  </pre>
                </div>
              </Section>
              <Section title="Marketing attribution">
                <Field label="UTM source" value={lead.utmSource} />
                <Field label="UTM medium" value={lead.utmMedium} />
                <Field label="UTM campaign" value={lead.utmCampaign} />
                <Field label="List ID" value={lead.listId} />
                <Field label="Session ID" value={lead.sid} />
                <Field label="Click ID" value={lead.cid} />
                <Field label="Page URL" value={lead.pageUrl} />
                <Field label="Referrer" value={lead.referrer} />
              </Section>
              <Section title="Submission metadata">
                <Field label="Submitted" value={formatDate(lead.createdAt)} />
                <Field
                  label="Last updated"
                  value={formatDate(lead.updatedAt)}
                />
                <Field label="IP address" value={lead.ipAddress} />
                <div className="sm:col-span-2 xl:col-span-3">
                  <Field label="Browser / user agent" value={lead.userAgent} />
                </div>
                <Field label="Email hash" value={lead.emailHash} />
                <Field label="Phone hash" value={lead.phoneHash} />
              </Section>
            </div>
          </>
        )
      )}
    </Shell>
  );
}
