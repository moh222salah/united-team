"use client";
import { useState } from "react";
import { t, type Locale } from "@/lib/i18n";

type Result = {
  valid: boolean; status?: string; number?: string; holder_name?: string; holder_name_ar?: string | null;
  service?: string; standard?: string; scope?: string | null; scope_ar?: string | null; issued_at?: string; expires_at?: string | null;
};

export function VerifyBox({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const [num, setNum] = useState("");
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState<Result | null>(null);
  const [missing, setMissing] = useState(false);

  async function check(e: React.FormEvent) {
    e.preventDefault();
    if (!num.trim()) return;
    setLoading(true); setRes(null); setMissing(false);
    try {
      const r = await fetch(`/api/bff/certificates/verify/${encodeURIComponent(num.trim())}`);
      if (r.status === 404) setMissing(true);
      else if (r.ok) setRes(await r.json());
      else setMissing(true);
    } catch { setMissing(true); }
    setLoading(false);
  }

  const row = (k: string, v?: string | null) => v ? (
    <div className="flex justify-between gap-4 border-b border-line py-2 text-sm last:border-0"><dt className="text-muted">{k}</dt><dd className="text-end font-semibold">{v}</dd></div>
  ) : null;

  return (
    <div className="card marks p-6">
      <form onSubmit={check} className="flex flex-col gap-3 sm:flex-row">
        <input value={num} onChange={(e) => setNum(e.target.value)} dir="ltr" placeholder={t("certNumber", locale)} aria-label={t("certNumber", locale)} className="field font-mono" />
        <button className="btn btn-primary shrink-0" disabled={loading}>{loading ? t("checking", locale) : t("verifyShort", locale)}</button>
      </form>
      <div aria-live="polite">
        {missing && <p className="mt-4 rounded-xl bg-accentsoft p-3 text-sm font-semibold">{t("notFoundCert", locale)}</p>}
        {res && (
          <div className="mt-5">
            <p className={`mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${res.valid ? "bg-brandsoft text-brand" : "bg-accentsoft text-accent"}`}>
              <span className="h-2 w-2 rounded-full bg-current" />{res.valid ? t("valid", locale) : t("notValid", locale)}
            </p>
            {!compact && (
              <dl>
                {row(t("certNumber", locale), res.number)}
                {row(t("holder", locale), locale === "ar" ? res.holder_name_ar || res.holder_name : res.holder_name)}
                {row(t("standard", locale), res.standard)}
                {row(t("scope", locale), locale === "ar" ? res.scope_ar || res.scope : res.scope)}
                {row(t("issued", locale), res.issued_at)}
                {row(t("expires", locale), res.expires_at)}
                {row(t("status", locale), res.status)}
              </dl>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
