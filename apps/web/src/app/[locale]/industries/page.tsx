import Link from "next/link";
import { Container, PageHero } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Arrow } from "@/components/Seal";
import { industries } from "@/lib/content";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export default async function Industries({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const ar = locale === "ar";
  return (
    <>
      <PageHero eyebrow={t("industries", locale)} title={ar ? "القطاعات التي ندعمها" : "Sectors we support"} text={ar ? "نربط احتياجات الفحص والاعتماد لديك بالمسار الفني الصحيح." : "Align your inspection or certification needs with the right technical path."} />
      <Container className="grid gap-5 py-20 md:grid-cols-2">
        {industries.map((x, i) => (
          <Reveal key={x.slug} delay={i * 50}>
            <Link href={`/${locale}/industries/${x.slug}`} className="card marks hover group block h-full p-8">
              <h2 className="text-2xl font-extrabold">{x.title[locale]}</h2>
              <p className="mt-3 leading-8 text-muted">{x.detail[locale]}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">{t("learnMore", locale)} <Arrow /></span>
            </Link>
          </Reveal>
        ))}
      </Container>
    </>
  );
}
