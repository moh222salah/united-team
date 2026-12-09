import Link from "next/link";
import { Container, PageHero } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { fallbackArticles, type Article } from "@/lib/content";
import { apiGet } from "@/lib/api";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function Insights({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const ar = locale === "ar";
  const articles = (await apiGet<Article[]>("articles")) ?? fallbackArticles;
  return (
    <>
      <PageHero eyebrow={t("insights", locale)} title={ar ? "معايير وقواعد وإرشادات واضحة" : "Clear standards, rules and guidance"} text={ar ? "كل ما يلزمك لفهم عملية الاعتماد وحقوقك والتزاماتك." : "Everything you need to understand certification, your rights and your obligations."} />
      <Container className="grid gap-5 py-20 md:grid-cols-2">
        {articles.map((a, i) => (
          <Reveal key={a.slug} delay={i * 60}>
            <Link href={`/${locale}/insights/${a.slug}`} className="card marks hover block h-full p-8">
              <span className="eyebrow">{a.category}</span>
              <h2 className="mt-4 text-2xl font-extrabold">{ar ? a.title_ar : a.title_en}</h2>
              <p className="mt-3 leading-8 text-muted">{ar ? a.excerpt_ar : a.excerpt_en}</p>
            </Link>
          </Reveal>
        ))}
      </Container>
    </>
  );
}
