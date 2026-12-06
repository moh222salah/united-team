import Link from "next/link";
import { Container, PageHero } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Arrow } from "@/components/Seal";
import { aboutPages } from "@/lib/content";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const ar = locale === "ar";
  return (
    <>
      <PageHero eyebrow={t("about", locale)} title={ar ? "الحياد والكفاءة والشفافية في كل قرار" : "Impartiality, competence and transparency in every decision"} text={ar ? "تعرّف على غايتنا وقيمنا وبيان الحياد وسياسة الرسوم الشفافة." : "Explore UTIC’s purpose, values, impartiality and transparent fee principles."} />
      <Container className="grid gap-5 py-20 md:grid-cols-2 lg:grid-cols-3">
        {aboutPages.map((a, i) => (
          <Reveal key={a.slug} delay={i * 60}>
            <Link href={`/${locale}/about/${a.slug}`} className="card marks hover group block h-full p-7">
              <span className="font-mono text-sm text-accent">0{i + 1}</span>
              <h2 className="mt-4 text-xl font-bold">{a.title[locale]}</h2>
              <p className="mt-3 line-clamp-3 leading-7 text-muted">{a.body[0][locale]}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">{t("learnMore", locale)} <Arrow /></span>
            </Link>
          </Reveal>
        ))}
      </Container>
    </>
  );
}
