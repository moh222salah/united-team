import { notFound } from "next/navigation";
import { Container, PageHero } from "@/components/Section";
import { fallbackArticles, type Article } from "@/lib/content";
import { apiGet } from "@/lib/api";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export const dynamicParams = true;

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const a = (await apiGet<Article>(`articles/${slug}`)) ?? fallbackArticles.find((x) => x.slug === slug);
  if (!a) notFound();
  const ar = locale === "ar";
  const body = (ar ? a.body_ar : a.body_en) ?? (ar ? a.excerpt_ar : a.excerpt_en);
  return (
    <>
      <PageHero eyebrow={`${t("insights", locale)} · ${a.category}`} title={ar ? a.title_ar : a.title_en} text={ar ? a.excerpt_ar : a.excerpt_en} />
      <Container className="max-w-3xl py-20">
        <article className="space-y-6 text-lg leading-9">
          {body.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>)}
        </article>
      </Container>
    </>
  );
}
