import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages, routes } from "@/generated/pages";
import { isLocale, locales } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string; slug?: string[] }> };

const find = (path: string) => Object.keys(routes).find((key) => routes[key] === path);
const pathOf = (slug?: string[]) => (slug?.length ? "/" + slug.join("/") : "");

export function generateStaticParams() {
  return locales.flatMap((locale) => Object.values(routes).map((path) => ({ locale, slug: path.split("/").filter(Boolean) })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const key = find(pathOf(slug));
  if (!isLocale(locale) || !key) return {};
  const { title, description } = pages[locale][key];
  const path = routes[key];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/${locale}${path}`, languages: { ar: `/ar${path}`, en: `/en${path}` } },
  };
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  const key = find(pathOf(slug));
  if (!isLocale(locale) || !key) notFound();
  return <div dangerouslySetInnerHTML={{ __html: pages[locale][key].html }} />;
}
