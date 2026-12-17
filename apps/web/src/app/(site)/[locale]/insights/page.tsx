import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages } from "@/generated/pages";
import { articles, withArticles } from "@/lib/insights-html";
import { isLocale } from "@/lib/i18n";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, description } = pages[locale].insights;
  return { title: { absolute: title }, description, alternates: { canonical: `/${locale}/insights`, languages: { ar: "/ar/insights", en: "/en/insights" } } };
}

export default async function InsightsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <div dangerouslySetInnerHTML={{ __html: withArticles(locale, await articles()) }} />;
}
