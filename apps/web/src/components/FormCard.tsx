"use client";
import { useState } from "react";
import { t, type Locale } from "@/lib/i18n";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "url";
  required?: boolean;
  options?: string[];
};

export function FormCard({ type, locale, fields, title }: { type: "quotation" | "contact" | "partner" | "career"; locale: Locale; fields: Field[]; title?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setErrors({});
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch(`/api/bff/forms/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...body, locale }),
      });
      if (res.ok) {
        setState("ok");
        (e.target as HTMLFormElement).reset();
      } else {
        const j = await res.json().catch(() => ({}));
        setErrors(j.errors ?? {});
        setState("err");
      }
    } catch {
      setState("err");
    }
  }

  return (
    <form onSubmit={onSubmit} className="card marks space-y-5 p-6 sm:p-9" noValidate>
      {title && <h2 className="text-2xl font-extrabold">{title}</h2>}
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const wide = f.type === "textarea";
          return (
            <label key={f.name} className={`block ${wide ? "sm:col-span-2" : ""}`}>
              <span className="mb-1.5 block text-sm font-semibold">{f.label}{f.required && <span className="text-accent"> *</span>}</span>
              {f.type === "textarea" ? (
                <textarea name={f.name} required={f.required} rows={5} className="field" />
              ) : f.type === "select" ? (
                <select name={f.name} required={f.required} className="field" defaultValue="">
                  <option value="" disabled>{t("select", locale)}</option>
                  {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input name={f.name} type={f.type ?? "text"} required={f.required} className="field" dir={f.type === "email" || f.type === "tel" || f.type === "url" ? "ltr" : undefined} />
              )}
              {errors[f.name] && <span className="mt-1 block text-xs text-red-500">{errors[f.name][0]}</span>}
            </label>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="btn btn-primary disabled:opacity-60">
          {state === "sending" ? t("sending", locale) : t("send", locale)}
        </button>
        <p role="status" aria-live="polite" className={`text-sm ${state === "ok" ? "text-brand" : "text-red-500"}`}>
          {state === "ok" && t("sent", locale)}
          {state === "err" && t("failed", locale)}
        </p>
      </div>
    </form>
  );
}
