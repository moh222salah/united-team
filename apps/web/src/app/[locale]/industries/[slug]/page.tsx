import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, PageHero } from "@/components/Section";
import { Arrow } from "@/components/Seal";
import { industries, services } from "@/lib/content";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export function generateStaticParams() {
  return ["ar", "en"].flatMap((locale) => industries.map((i) => ({ locale, slug: i.slug })));
}

export default async function IndustryPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const x = industries.find((i) => i.slug === slug);
  if (!x) notFound();
  return (
    <>
      <PageHero eyebrow={t("industries", locale)} title={x.title[locale]} text={x.detail[locale]} />
      <Container className="py-20">
        <h2 className="mb-6 text-2xl font-extrabold">{locale === "ar" ? "الخدمات ذات الصلة" : "Related services"}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 4).map((s) => (
            <Link key={s.slug} href={`/${locale}/services/${s.slug}`} className="card hover block p-6">
              <p className="font-mono text-xs text-accent">{s.std}</p>
              <h3 className="mt-2 font-bold">{s.title[locale]}</h3>
            </Link>
          ))}
        </div>
        <Link href={`/${locale}/request-quotation`} className="btn btn-primary mt-10">{t("quote", locale)} <Arrow /></Link>
      </Container>
    </>
  );
}
