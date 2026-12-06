import Link from "next/link";
import { Logo } from "./Seal";
import { aboutPages, industries, services } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const p = `/${locale}`;
  const col = (title: string, links: { href: string; label: string }[]) => (
    <div>
      <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-accent">{title}</h3>
      <ul className="space-y-2.5 text-sm text-muted">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="transition hover:text-brand">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="relative mt-24 border-t border-line bg-bg2">
      <div className="ruler absolute inset-x-0 top-0" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3"><Logo /><span className="text-lg font-extrabold">{site.short}</span></div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted">{site.name[locale]}</p>
          <p className="mt-2 text-sm font-semibold text-brand">{locale === "ar" ? "الدقة في الجودة، والثقة في النتائج." : "Precision in Quality, Confidence in Results."}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {site.socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-3 py-1.5 text-xs text-muted transition hover:border-brand hover:text-brand">{s.name}</a>
            ))}
          </div>
        </div>
        {col(t("services", locale), services.map((s) => ({ href: `${p}/services/${s.slug}`, label: s.title[locale] })))}
        {col(t("industries", locale), industries.map((i) => ({ href: `${p}/industries/${i.slug}`, label: i.title[locale] })))}
        {col(t("about", locale), aboutPages.map((a) => ({ href: `${p}/about/${a.slug}`, label: a.title[locale] })))}
        {col(t("contact", locale), [
          { href: `${p}/contact`, label: t("contact", locale) },
          { href: `${p}/request-quotation`, label: t("quote", locale) },
          { href: `${p}/partner`, label: t("partner", locale) },
          { href: `${p}/careers`, label: t("careers", locale) },
          { href: `${p}/verify`, label: t("verify", locale) },
        ])}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} {site.name[locale]} — {t("rights", locale)}</span>
          <span dir="ltr" className="font-mono">{site.phone} · {site.email}</span>
        </div>
      </div>
    </footer>
  );
}
