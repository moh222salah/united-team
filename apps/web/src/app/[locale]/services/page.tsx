import Link from "next/link";
import { Container, PageHero } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Arrow } from "@/components/Seal";
import { services } from "@/lib/content";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export default async function Services({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const ar = locale === "ar";
  return (
    <>
      <PageHero eyebrow={t("services", locale)} title={ar ? "خدمات فنية مبنية على التأكيد والثقة" : "Technical services built for assurance"} text={ar ? "ست خطوط خدمة تغطي الفحص والاعتماد والمعايرة والتدريب." : "Six service lines covering inspection, certification, calibration and training."} />
      <Container className="space-y-6 py-20">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={i * 40}>
            <div className="card marks grid gap-8 p-8 lg:grid-cols-[260px_1fr]">
              <div>
                <span className="chead"><span className="ico">{s.code}</span></span>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-accent" dir="ltr">{s.std}</p>
              </div>
              <div>
                <h2 className="text-2xl font-extrabold"><Link href={`/${locale}/services/${s.slug}`} className="hover:text-brand">{s.title[locale]}</Link></h2>
                <p className="mt-2 leading-8 text-muted">{s.summary[locale]}</p>
                {s.subs.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.subs.map((x) => (
                      <Link key={x.slug} href={`/${locale}/services/${s.slug}/${x.slug}`} className="rounded-full border border-line px-3 py-1.5 text-xs text-muted transition hover:border-brand hover:text-brand">{x.title[locale]}</Link>
                    ))}
                  </div>
                )}
                <Link href={`/${locale}/services/${s.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">{t("learnMore", locale)} <Arrow /></Link>
              </div>
            </div>
          </Reveal>
        ))}
      </Container>
    </>
  );
}
