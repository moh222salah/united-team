"use client";
import { useEffect, useRef, useState } from "react";
import { t, type Locale } from "@/lib/i18n";

type Result = {
  valid: boolean; status?: string; number?: string; holder_name?: string; holder_name_ar?: string | null;
  service?: string; standard?: string; scope?: string | null; scope_ar?: string | null; issued_at?: string; expires_at?: string | null;
};
type Stage = "idle" | "input" | "check" | "done";

const RE = /^[A-Z0-9][A-Z0-9\-/ ]{5,39}$/i;
const L = {
  en: { title: "Certificate verification", s: ["Number", "Checking", "Result"], hint0: "Type the number exactly as printed on the certificate.", bad: "Use letters, digits and dashes (at least 6 characters).", ok: "Looks right. Press Enter to verify.", go: "Verify now",
    c: ["Checking number format", "Searching the UTIC record", "Preparing your result"], validT: "Certificate confirmed", invT: "No match found", failT: "Service unavailable",
    failP: "We couldn't reach the verification service. Please try again or contact us.", invP: "No certificate matches this number. Check it and try again, or contact our team.", again: "Check another", close: "Close" },
  ar: { title: "التحقق من الشهادة", s: ["الرقم", "الفحص", "النتيجة"], hint0: "اكتب الرقم تمامًا كما هو مطبوع على الشهادة.", bad: "استخدم حروفًا وأرقامًا وشرطات (6 خانات على الأقل).", ok: "يبدو صحيحًا. اضغط Enter للتحقق.", go: "تحقق الآن",
    c: ["فحص صيغة الرقم", "البحث في سجل UTIC", "تجهيز النتيجة"], validT: "تم تأكيد الشهادة", invT: "لا توجد نتيجة مطابقة", failT: "الخدمة غير متاحة",
    failP: "تعذّر الوصول إلى خدمة التحقق. حاول مرة أخرى أو تواصل معنا.", invP: "لا توجد شهادة مطابقة لهذا الرقم. راجعه وحاول مجددًا أو تواصل مع فريقنا.", again: "تحقق من رقم آخر", close: "إغلاق" },
};

export function VerifyBox({ locale }: { locale: Locale; compact?: boolean }) {
  const l = L[locale];
  const [num, setNum] = useState("");
  const [stage, setStage] = useState<Stage>("idle");
  const [step, setStep] = useState(0);
  const [res, setRes] = useState<Result | null>(null);
  const [kind, setKind] = useState<"ok" | "bad" | "fail">("ok");
  const inp = useRef<HTMLInputElement>(null);
  const run = useRef(0);
  const open = stage !== "idle";
  const valid = RE.test(num.trim());

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", k); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (stage === "input") { const i = inp.current; if (i) { i.focus(); const n = i.value.length; i.setSelectionRange(n, n); } } }, [stage]);

  function close() { run.current++; setStage("idle"); setNum(""); setRes(null); }

  async function go() {
    const v = num.trim();
    if (!RE.test(v)) return;
    const my = ++run.current;
    setStage("check"); setStep(0); setRes(null);
    const call = fetch(`/api/bff/certificates/verify/${encodeURIComponent(v)}`).then(async (r) => (r.status === 404 ? "none" : r.ok ? ((await r.json()) as Result) : "fail")).catch(() => "fail" as const);
    for (let i = 1; i <= 3; i++) { await new Promise((r) => setTimeout(r, 320)); if (my !== run.current) return; setStep(i); }
    const out = await call;
    if (my !== run.current) return;
    if (out === "fail") setKind("fail");
    else if (out === "none" || !out.valid) { setKind("bad"); if (out !== "none") setRes(out); }
    else { setKind("ok"); setRes(out); }
    setStage("done");
  }

  const row = (k: string, v?: string | null) => v ? (
    <div className="flex justify-between gap-4 border-b border-white/10 py-2 text-sm last:border-0"><dt className="opacity-70">{k}</dt><dd className="text-end font-semibold">{v}</dd></div>
  ) : null;

  return (
    <div className="card marks p-6">
      <form onSubmit={(e) => { e.preventDefault(); if (num.trim()) setStage("input"); }} className="flex flex-col gap-3 sm:flex-row">
        <input value={num} onChange={(e) => { setNum(e.target.value.toUpperCase()); if (e.target.value.trim()) setStage("input"); }} dir="ltr" placeholder={t("certNumber", locale)} aria-label={t("certNumber", locale)} className="field font-mono" />
        <button className="btn btn-primary shrink-0">{t("verifyShort", locale)}</button>
      </form>

      {open && (
        <div className="vm" role="dialog" aria-modal="true" aria-label={l.title} onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="vm-card">
            <button type="button" className="vm-x" aria-label={l.close} onClick={close}>×</button>
            <h2 className="!text-lg font-semibold">{l.title}</h2>
            <ol className="vm-steps">
              {l.s.map((x, i) => <li key={x} className={(stage === "input" ? 0 : stage === "check" ? 1 : 2) === i ? "on" : (stage === "input" ? 0 : stage === "check" ? 1 : 2) > i ? "done" : ""}>{x}</li>)}
            </ol>

            {stage === "input" && (
              <div>
                <input ref={inp} className="vm-in" value={num} maxLength={40} autoComplete="off" spellCheck={false} placeholder="UTIC-0000-0000"
                  onChange={(e) => setNum(e.target.value.toUpperCase())} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); go(); } }} />
                <p className={`mt-3 min-h-6 text-sm ${num.trim().length > 5 && !valid ? "text-[#ffb4a8]" : valid ? "text-[#7ff0d2]" : "opacity-80"}`} aria-live="polite">{valid ? l.ok : num.trim().length > 5 ? l.bad : l.hint0}</p>
                <button type="button" className="btn btn-primary mt-4 w-full" onClick={go} disabled={!valid}>{l.go}</button>
              </div>
            )}

            {stage === "check" && (
              <ul className="vm-chk">
                {l.c.map((x, i) => <li key={x} className={step > i ? "ok" : step === i ? "run" : ""}><i />{x}</li>)}
              </ul>
            )}

            {stage === "done" && (
              <div className={`text-center vm-${kind}`}>
                <div className="vm-badge">{kind === "ok" ? "✓" : "!"}</div>
                <h3 className="text-2xl">{kind === "ok" ? l.validT : kind === "bad" ? l.invT : l.failT}</h3>
                {kind !== "ok" && <p className="mx-auto mt-2 max-w-md opacity-85">{kind === "fail" ? l.failP : l.invP}</p>}
                <div className="mt-3 inline-block rounded-xl border border-dashed border-[#e3b24c99] px-4 py-2 font-bold tracking-wider text-[#f6dd9c]" dir="ltr">{num.trim()}</div>
                {res && kind === "ok" && (
                  <dl className="vm-dl">
                    {row(t("holder", locale), locale === "ar" ? res.holder_name_ar || res.holder_name : res.holder_name)}
                    {row(t("standard", locale), res.standard)}
                    {row(t("scope", locale), locale === "ar" ? res.scope_ar || res.scope : res.scope)}
                    {row(t("issued", locale), res.issued_at)}
                    {row(t("expires", locale), res.expires_at)}
                    {row(t("status", locale), res.status)}
                  </dl>
                )}
                <div className="mt-5 flex justify-center gap-3">
                  <button type="button" className="btn btn-primary" onClick={() => { setNum(""); setRes(null); setStage("input"); }}>{l.again}</button>
                  <button type="button" className="btn btn-ghost !border-white/25 !text-white" onClick={close}>{l.close}</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
