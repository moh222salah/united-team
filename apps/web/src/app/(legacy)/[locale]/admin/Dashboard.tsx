"use client";
import { useCallback, useEffect, useState } from "react";
import { t, type Locale } from "@/lib/i18n";

type Row = Record<string, any>;
type Tab = "submissions" | "certificates" | "articles";

async function call(path: string, init?: RequestInit) {
  const res = await fetch(`/api/bff/${path}`, { ...init, headers: { "Content-Type": "application/json", Accept: "application/json" } });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export function Dashboard({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("submissions");
  const [stats, setStats] = useState<Row | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState("");

  const load = useCallback(async (which: Tab) => {
    const r = await call(`admin/${which}`);
    if (r.status === 401) return setAuthed(false);
    setRows(r.data.data ?? []);
    const s = await call("admin/stats");
    if (s.ok) setStats(s.data);
    setAuthed(true);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch data on tab change
  useEffect(() => { load(tab); }, [tab, load]);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget).entries()));
    const res = await fetch("/api/auth/login", { method: "POST", body, headers: { "Content-Type": "application/json" } });
    if (res.ok) { setMsg(""); load(tab); } else setMsg(ar ? "بيانات الدخول غير صحيحة" : "Invalid credentials");
  }
  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); setAuthed(false); }

  async function setStatus(id: number, status: string) {
    await call(`admin/submissions/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    load(tab);
  }
  async function remove(id: number) {
    if (!confirm(ar ? "تأكيد الحذف؟" : "Delete this record?")) return;
    await call(`admin/${tab}/${id}`, { method: "DELETE" });
    load(tab);
  }
  async function create(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    const body = tab === "articles" ? { ...fd, is_published: true } : { ...fd, status: "active" };
    const r = await call(`admin/${tab}`, { method: "POST", body: JSON.stringify(body) });
    if (r.ok) { (e.target as HTMLFormElement).reset(); setMsg(""); load(tab); } else setMsg(JSON.stringify(r.data.errors ?? r.data.message));
  }

  if (authed === null) return <p className="text-muted">…</p>;

  if (!authed)
    return (
      <form onSubmit={login} className="card marks mx-auto max-w-md space-y-5 p-8">
        <h1 className="text-2xl font-extrabold">{ar ? "لوحة التحكم" : "Dashboard login"}</h1>
        <input name="email" type="email" dir="ltr" required placeholder={t("email", locale)} className="field" />
        <input name="password" type="password" dir="ltr" required placeholder={ar ? "كلمة المرور" : "Password"} className="field" />
        <button className="btn btn-primary w-full">{t("login", locale)}</button>
        {msg && <p className="text-sm text-red-500">{msg}</p>}
      </form>
    );

  const tabs: [Tab, string][] = [["submissions", ar ? "الطلبات" : "Requests"], ["certificates", ar ? "الشهادات" : "Certificates"], ["articles", ar ? "المقالات" : "Articles"]];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold">{ar ? "لوحة التحكم" : "Dashboard"}</h1>
        <div className="flex items-center gap-3">
          <a href={`/${locale}/admin/password`} className="text-sm text-muted underline">{ar ? "كلمة المرور" : "Password"}</a>
          <button onClick={logout} className="btn btn-ghost !py-2">{ar ? "خروج" : "Sign out"}</button>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[[ar ? "طلبات جديدة" : "New requests", stats.submissions_new], [ar ? "كل الطلبات" : "All requests", stats.submissions_total], [ar ? "الشهادات" : "Certificates", stats.certificates], [ar ? "المقالات" : "Articles", stats.articles]].map(([l, v]) => (
            <div key={String(l)} className="card p-5"><p className="font-mono text-3xl font-bold text-brand">{String(v)}</p><p className="text-xs text-muted">{String(l)}</p></div>
          ))}
        </div>
      )}

      <div className="flex gap-2 border-b border-line">
        {tabs.map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`-mb-px border-b-2 px-4 py-2 text-sm font-semibold ${tab === k ? "border-brand text-brand" : "border-transparent text-muted"}`}>{l}</button>
        ))}
      </div>

      {tab !== "submissions" && (
        <form onSubmit={create} className="card grid gap-3 p-5 md:grid-cols-3">
          {tab === "certificates" ? (
            <>
              <input name="number" required placeholder="UTIC-ISO-0001" dir="ltr" className="field" />
              <input name="holder_name" required placeholder="Holder (EN)" className="field" />
              <input name="holder_name_ar" placeholder="الجهة (AR)" className="field" />
              <input name="service" required placeholder="Service" className="field" />
              <input name="standard" required placeholder="ISO 9001:2015" dir="ltr" className="field" />
              <input name="issued_at" type="date" required className="field" />
              <input name="expires_at" type="date" className="field" />
              <input name="scope" placeholder="Scope (EN)" className="field" />
              <input name="scope_ar" placeholder="النطاق (AR)" className="field" />
            </>
          ) : (
            <>
              <input name="slug" required placeholder="slug-like-this" dir="ltr" className="field" />
              <input name="category" required placeholder="category" className="field" />
              <input name="title_en" required placeholder="Title (EN)" className="field" />
              <input name="title_ar" required placeholder="العنوان (AR)" className="field" />
              <input name="excerpt_en" required placeholder="Excerpt (EN)" className="field" />
              <input name="excerpt_ar" required placeholder="الملخص (AR)" className="field" />
              <textarea name="body_en" required placeholder="Body (EN)" className="field md:col-span-1" />
              <textarea name="body_ar" required placeholder="المحتوى (AR)" className="field md:col-span-1" />
            </>
          )}
          <button className="btn btn-primary md:col-span-1">{ar ? "إضافة" : "Add"}</button>
          {msg && <p className="text-sm text-red-500 md:col-span-3">{msg}</p>}
        </form>
      )}

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line align-top last:border-0">
                {tab === "submissions" && (
                  <>
                    <td className="p-4"><span className="eyebrow">{r.type}</span><p className="mt-1 font-bold">{r.name}</p><p dir="ltr" className="text-muted">{r.email} {r.phone}</p></td>
                    <td className="max-w-md p-4 leading-7">{r.message}{r.payload && <p className="mt-2 font-mono text-xs text-muted">{JSON.stringify(r.payload)}</p>}</td>
                    <td className="p-4">
                      <select value={r.status} onChange={(e) => setStatus(r.id, e.target.value)} className="field !py-2">
                        {["new", "in_review", "quoted", "closed"].map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                  </>
                )}
                {tab === "certificates" && (
                  <>
                    <td dir="ltr" className="p-4 font-mono font-bold">{r.number}</td>
                    <td className="p-4">{r.holder_name}<p className="text-muted">{r.standard}</p></td>
                    <td className="p-4">{r.status}</td>
                    <td className="p-4"><button onClick={() => remove(r.id)} className="text-red-500">{ar ? "حذف" : "Delete"}</button></td>
                  </>
                )}
                {tab === "articles" && (
                  <>
                    <td dir="ltr" className="p-4 font-mono">{r.slug}</td>
                    <td className="p-4">{r.title_en}<p className="text-muted">{r.title_ar}</p></td>
                    <td className="p-4"><button onClick={() => remove(r.id)} className="text-red-500">{ar ? "حذف" : "Delete"}</button></td>
                  </>
                )}
              </tr>
            ))}
            {rows.length === 0 && <tr><td className="p-6 text-center text-muted">—</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
