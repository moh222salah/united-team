"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo, Arrow } from "./Seal";
import { ThemeToggle } from "./ThemeToggle";
import { LangSwitch } from "./LangSwitch";
import { aboutPages, industries, services } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

type Item = { href: string; label: string; children?: { href: string; label: string }[] };

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const p = `/${locale}`;
  const nav: Item[] = [
    { href: p, label: t("home", locale) },
    { href: `${p}/about`, label: t("about", locale), children: aboutPages.map((a) => ({ href: `${p}/about/${a.slug}`, label: a.title[locale] })) },
    { href: `${p}/services`, label: t("services", locale), children: services.map((s) => ({ href: `${p}/services/${s.slug}`, label: s.title[locale] })) },
    { href: `${p}/industries`, label: t("industries", locale), children: industries.map((i) => ({ href: `${p}/industries/${i.slug}`, label: i.title[locale] })) },
    { href: `${p}/accreditations`, label: t("accreditations", locale) },
    { href: `${p}/insights`, label: t("insights", locale) },
    {
      href: `${p}/contact`, label: t("contact", locale),
      children: [
        { href: `${p}/request-quotation`, label: t("quote", locale) },
        { href: `${p}/partner`, label: t("partner", locale) },
        { href: `${p}/careers`, label: t("careers", locale) },
      ],
    },
  ];

  return (
    <header className="site-hd sticky top-0 z-50">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href={p} className="flex items-center gap-3" aria-label={site.name[locale]}>
          <Logo />
          <span className="leading-tight">
            <span className="block font-[family-name:var(--font-display)] text-xl font-bold tracking-wide">{site.short}</span>
            <span className="hidden text-[9px] uppercase tracking-[0.16em] opacity-65 xl:block">{locale === "ar" ? "التفتيش والمطابقة" : "Inspection & Certification"}</span>
          </span>
        </Link>

        <nav className="mx-auto hidden items-center min-[880px]:flex" aria-label="Main">
          {nav.map((n) => (
            <div key={n.href} className="group relative">
              <Link href={n.href} className="navlink flex items-center whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium transition xl:px-3 xl:text-sm">
                {n.label}
                {n.children && <span className="ms-1 text-[10px] opacity-60">▾</span>}
              </Link>
              {n.children && (
                <div className="invisible absolute start-0 top-full w-72 translate-y-2 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="card marks p-2 !bg-[#052d2c] !border-white/15 text-[#eef6f3]">
                    {n.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-white/10 hover:text-[#f6dd9c]">{c.label}</Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch locale={locale} />
          <ThemeToggle locale={locale} />
          <Link href={`${p}/verify`} className="hidden whitespace-nowrap rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold hover:bg-white/10 min-[1100px]:inline-flex">{t("verifyShort", locale)}</Link>
          <Link href={`${p}/request-quotation`} className="btn btn-primary hidden whitespace-nowrap !px-4 !py-1.5 !text-[13px] min-[1100px]:inline-flex">{t("quote", locale)} <Arrow /></Link>
          <button onClick={() => setOpen(true)} aria-label={t("menu", locale)} className="grid h-9 w-9 place-items-center rounded-xl border border-white/25 bg-white/10 min-[880px]:hidden">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-bg text-ink min-[880px]:hidden" role="dialog" aria-modal="true">
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <span className="flex items-center gap-3 font-extrabold"><Logo />{site.short}</span>
            <button onClick={() => setOpen(false)} aria-label={t("close", locale)} className="grid h-10 w-10 place-items-center rounded-full border border-line">✕</button>
          </div>
          <div className="space-y-1 px-6 py-6">
            {nav.map((n) => (
              <div key={n.href} className="border-b border-line py-3">
                <Link href={n.href} onClick={() => setOpen(false)} className="text-xl font-bold">{n.label}</Link>
                {n.children && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {n.children.map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="flex gap-3 pt-6">
              <Link href={`${p}/request-quotation`} onClick={() => setOpen(false)} className="btn btn-primary flex-1">{t("quote", locale)}</Link>
              <Link href={`${p}/verify`} onClick={() => setOpen(false)} className="btn btn-ghost flex-1">{t("verifyShort", locale)}</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
