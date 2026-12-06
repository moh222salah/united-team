import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { dirOf, isLocale, locales, t } from "@/lib/i18n";
import { site } from "@/lib/site";

const main = localFont({
  src: [
    { path: "../../fonts/alexandria-arabic-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../../fonts/alexandria-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-main",
  display: "swap",
});
const code = localFont({
  src: "../../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-code",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title = `${site.short} — ${site.name[locale]}`;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.short}` },
    description:
      locale === "ar"
        ? "خدمات الفحص والتفتيش واعتماد المنتجات وشهادات ISO والمعايرة والتدريب وفق أعلى المعايير الدولية."
        : "Inspection, product certification, ISO certification, calibration, testing and training to the highest international standards.",
    alternates: { languages: { ar: "/ar", en: "/en" } },
    openGraph: { title, siteName: site.short, locale: locale === "ar" ? "ar_SA" : "en_US", type: "website" },
  };
}

const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light'}catch(e){}})()`;

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning className={`${main.variable} ${code.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brandink">{t("skip", locale)}</a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
