import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, PageHero } from "@/components/Section";
import { aboutPages } from "@/lib/content";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export function generateStaticParams() {
  return ["ar", "en"].flatMap((locale) => aboutPages.map((a) => ({ locale, slug: a.slug })));
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const page = aboutPages.find((a) => a.slug === slug);
  if (!page) notFound();
  return (
    <>
      <PageHero eyebrow={t("about", locale)} title={page.title[locale]} />
      <Container className="grid gap-12 py-20 lg:grid-cols-[1fr_320px]">
        <article className="space-y-6 text-lg leading-9">
          {page.body.map((b, i) => <p key={i}>{b[locale]}</p>)}
        </article>
        <aside className="space-y-2 self-start">
          {aboutPages.map((a) => (
            <Link key={a.slug} href={`/${locale}/about/${a.slug}`} className={`block rounded-xl border px-4 py-3 text-sm font-medium transition ${a.slug === slug ? "border-brand bg-brandsoft text-brand" : "border-line hover:border-brand"}`}>{a.title[locale]}</Link>
          ))}
        </aside>
      </Container>
    </>
  );
}
