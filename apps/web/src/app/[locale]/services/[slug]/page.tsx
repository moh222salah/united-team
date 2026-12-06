import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, PageHero } from "@/components/Section";
import { Arrow } from "@/components/Seal";
import { services } from "@/lib/content";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export function generateStaticParams() {
  return ["ar", "en"].flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const ar = locale === "ar";
  return (
    <>
      <PageHero eyebrow={`${s.code} · ${s.std}`} title={s.title[locale]} text={s.summary[locale]} />
      <Container className="grid gap-12 py-20 lg:grid-cols-[1fr_340px]">
        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {s.points.map((p, i) => (
              <li key={i} className="card flex gap-3 p-5"><span className="mt-1 text-accent">◆</span><span className="leading-7">{p[locale]}</span></li>
            ))}
          </ul>
          {s.subs.length > 0 && (
            <>
              <h2 className="mb-6 mt-14 text-2xl font-extrabold">{ar ? "تفاصيل الخدمة" : "Service details"}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {s.subs.map((x) => (
                  <Link key={x.slug} href={`/${locale}/services/${s.slug}/${x.slug}`} className="card hover group block p-5">
                    <h3 className="font-bold">{x.title[locale]}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{x.desc[locale]}</p>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
        <aside className="card marks self-start p-7">
          <h2 className="text-xl font-extrabold">{ar ? "جاهز للبدء؟" : "Ready to start?"}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{ar ? "أرسل نطاق الخدمة ومتطلباتك الفنية لنوجّه طلبك للفريق المناسب." : "Send your service scope and technical requirements and we will route your request correctly."}</p>
          <Link href={`/${locale}/request-quotation`} className="btn btn-primary mt-6 w-full">{t("quote", locale)} <Arrow /></Link>
        </aside>
      </Container>
    </>
  );
}
