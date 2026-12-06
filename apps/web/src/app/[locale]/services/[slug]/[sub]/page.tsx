import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, PageHero } from "@/components/Section";
import { Arrow } from "@/components/Seal";
import { services } from "@/lib/content";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export function generateStaticParams() {
  return ["ar", "en"].flatMap((locale) => services.flatMap((s) => s.subs.map((x) => ({ locale, slug: s.slug, sub: x.slug }))));
}

export default async function SubService({ params }: { params: Promise<{ locale: string; slug: string; sub: string }> }) {
  const locale = await getLocale(params);
  const { slug, sub } = await params;
  const s = services.find((x) => x.slug === slug);
  const item = s?.subs.find((x) => x.slug === sub);
  if (!s || !item) notFound();
  return (
    <>
      <PageHero eyebrow={`${s.title[locale]} · ${s.std}`} title={item.title[locale]} text={item.desc[locale]} />
      <Container className="grid gap-10 py-20 lg:grid-cols-[1fr_320px]">
        <div className="card marks p-8 text-lg leading-9">
          <p>{item.desc[locale]}</p>
          <p className="mt-4 text-muted">{locale === "ar" ? "للحصول على نطاق وجدول وتسعير دقيق، أرسل متطلباتك الفنية وسنراجعها ونرد بعرض واضح." : "For an exact scope, timeline and price, send your technical requirements and we will review them and reply with a clear quotation."}</p>
          <Link href={`/${locale}/request-quotation`} className="btn btn-primary mt-8">{t("quote", locale)} <Arrow /></Link>
        </div>
        <aside className="space-y-2 self-start">
          {s.subs.map((x) => (
            <Link key={x.slug} href={`/${locale}/services/${s.slug}/${x.slug}`} className={`block rounded-xl border px-4 py-3 text-sm font-medium transition ${x.slug === sub ? "border-brand bg-brandsoft text-brand" : "border-line hover:border-brand"}`}>{x.title[locale]}</Link>
          ))}
        </aside>
      </Container>
    </>
  );
}
