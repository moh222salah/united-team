import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { dirOf, isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = { metadataBase: new URL(site.url), icons: { icon: "/site/assets/img/favicon.png" } };

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} dir={dirOf(locale)}>
      <head>
        <link rel="stylesheet" href="/site/assets/css/site.css" />
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js");window.UTIC_CONFIG={email:${JSON.stringify(site.email)},api:"/api/bff"}` }} />
      </head>
      <body>
        {children}
        <Script src="/site/assets/js/app.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
