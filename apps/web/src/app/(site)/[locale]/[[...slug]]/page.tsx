import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages, routes } from "@/generated/pages";
import { isLocale, locales } from "@/lib/i18n";
import About from "@/components/v2/About";
import Inspection from "@/components/v2/Inspection";
import Product from "@/components/v2/Product";
import Management from "@/components/v2/Management";
import Training from "@/components/v2/Training";
import Industries from "@/components/v2/Industries";
import Contact from "@/components/v2/Contact";
import Verify from "@/components/v2/Verify";
import Complaints from "@/components/v2/Complaints";

const redesigned = { about: About, inspection: Inspection, "product-certification": Product, "management-systems": Management, training: Training, industries: Industries, contact: Contact, verify: Verify, complaints: Complaints };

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
  if (key in redesigned) {
    const Body = redesigned[key as keyof typeof redesigned];
    // Keep the shared header and footer; only the page body is redesigned.
    const html = pages[locale][key].html;
    const part = (from: string, to: number) => ({ __html: html.slice(html.indexOf(from), to) });
    return (
      <div data-page={key}>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={part('<a class="skip"', html.indexOf("<main"))} />
        <main id="main"><Body locale={locale as "en" | "ar"} /></main>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={part("<footer", html.indexOf("</footer>") + 9)} />
      </div>
    );
  }
  return <div dangerouslySetInnerHTML={{ __html: pages[locale][key].html }} />;
}
