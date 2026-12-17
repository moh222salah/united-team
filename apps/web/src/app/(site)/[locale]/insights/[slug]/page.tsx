import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { article, articlePage } from "@/lib/insights-html";
import { isLocale } from "@/lib/i18n";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = isLocale(locale) ? await article(slug) : null;
  if (!a) return {};
  return { title: { absolute: `${locale === "ar" ? a.title_ar : a.title_en} | United Team (UTIC)` }, description: locale === "ar" ? a.excerpt_ar : a.excerpt_en };
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const a = await article(slug);
  if (!a) notFound();
  return <div dangerouslySetInnerHTML={{ __html: articlePage(locale, a) }} />;
}
