import { fallbackArticles } from "@/lib/content";
import { pages } from "@/generated/pages";
import { type Locale } from "@/lib/i18n";
import { getArticle, listArticles } from "@/lib/store";

export type Row = { slug: string; category: string; title_ar: string; title_en: string; excerpt_ar: string; excerpt_en: string; body_ar?: string; body_en?: string };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pick = (r: Row, locale: Locale) => (locale === "ar" ? { title: r.title_ar, excerpt: r.excerpt_ar, body: r.body_ar } : { title: r.title_en, excerpt: r.excerpt_en, body: r.body_en });

export async function articles(): Promise<Row[]> {
  try {
    const rows = await listArticles();
    return rows.length ? rows : fallbackArticles;
  } catch {
    return fallbackArticles;
  }
}

export async function article(slug: string): Promise<Row | null> {
  try {
    return (await getArticle(slug)) ?? fallbackArticles.find((a) => a.slug === slug) ?? null;
  } catch {
    return fallbackArticles.find((a) => a.slug === slug) ?? null;
  }
}

export function withArticles(locale: Locale, rows: Row[]) {
  const html = pages[locale].insights.html;
  const cards = rows.map((r) => {
    const p = pick(r, locale);
    return `<div class="ic"><span class="ic-cat">${esc(r.category)}</span><h2 class="ic-title">${esc(p.title)}</h2><p class="ic-text">${esc(p.excerpt)}</p><a class="ic-link" href="/${locale}/insights/${encodeURIComponent(r.slug)}">${locale === "ar" ? "اقرأ المقال ←" : "Read article →"}</a></div>`;
  }).join("");
  return html.replace('<footer class="ft">', `<section class="band"><div class="wrap cards">${cards}</div></section><footer class="ft">`);
}

export function articlePage(locale: Locale, r: Row) {
  const p = pick(r, locale);
  const body = (p.body ?? p.excerpt).split(/\n{2,}/).map((x) => `<p>${esc(x)}</p>`).join("");
  const home = locale === "ar" ? "الرئيسية" : "Home";
  const main = `<section class="ph"><div class="ph-in"><div class="ph-crumb"><a href="/${locale}">${home}</a><span class="ph-sep">/</span><a href="/${locale}/insights">${locale === "ar" ? "مقالات" : "Insights"}</a></div><div class="ph-eyebrow"><span class="ph-rule"></span><span class="ph-label">${esc(r.category)}</span></div><h1 class="ph-title">${esc(p.title)}</h1><p class="ph-intro">${esc(p.excerpt)}</p></div></section><section class="band"><div class="wrap article">${body}</div></section>`;
  return pages[locale].insights.html.replace(/<main id="main">[\s\S]*<\/main>/, `<main id="main">${main}</main>`);
}
