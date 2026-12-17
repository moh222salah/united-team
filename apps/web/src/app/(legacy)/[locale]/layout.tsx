import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../../fonts.css";
import "../../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Spotlight } from "@/components/Spotlight";
import { dirOf, isLocale, locales, t } from "@/lib/i18n";
import { site } from "@/lib/site";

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
    alternates: { canonical: `/${locale}`, languages: { ar: "/ar", en: "/en" } },
    openGraph: { title, description: locale === "ar" ? "ضمان مستقل وثقة فنية." : "Independent assurance. Technical confidence.", siteName: site.short, locale: locale === "ar" ? "ar_SA" : "en_US", type: "website" },
  };
}

const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light'}catch(e){}})()`;

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/fraunces-latin-wght-normal.woff2" />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/instrument-sans-latin-wght-normal.woff2" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name.en, alternateName: ["UTIC", site.name.ar], url: site.url, email: site.email, telephone: site.phone.replace(/\s/g, ""), address: { "@type": "PostalAddress", addressLocality: "Najran", addressCountry: "SA" }, sameAs: site.socials.map((x) => x.href) }) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brandink">{t("skip", locale)}</a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <Spotlight />
      </body>
    </html>
  );
}
