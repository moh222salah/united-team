import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { Seal, Arrow } from "@/components/Seal";
import { SectionHead, Container } from "@/components/Section";
import { VerifyBox } from "@/components/VerifyBox";
import { Faq } from "@/components/Faq";
import { industries, principles, services, steps, fallbackArticles, type Article } from "@/lib/content";
import { apiGet } from "@/lib/api";
import { isLocale, t } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const p = `/${locale}`;
  const ar = locale === "ar";
  const articles = ((await apiGet<Article[]>("articles")) ?? fallbackArticles).slice(0, 3);

  const stats = [
    { n: "6", l: ar ? "خطوط خدمة" : "Service lines" },
    { n: "25+", l: ar ? "خدمة فرعية" : "Specialised services" },
    { n: "5", l: ar ? "قطاعات صناعية" : "Industry sectors" },
    { n: "4", l: ar ? "مبادئ حاكمة" : "Governing principles" },
  ];
  const standards = ["ISO/IEC 17020", "ISO/IEC 17065", "ISO/IEC 17025", "ISO/IEC 17021", "ISO 9001", "ISO 14001", "ISO 45001", "ISO 50001", "ISO 13485", "ISO 14064", "ISO 14067"];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="blueprint absolute inset-0" />
        <div className="glow absolute inset-0" />
        <Container className="relative grid items-center gap-14 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <span className="eyebrow">{ar ? "خدمات تقييم المطابقة والتأكيد" : "Conformity Assessment & Assurance"}</span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {ar ? (<>الدقة في الجودة،<br /><span className="text-brand">والثقة في النتائج.</span></>) : (<>Precision in quality.<br /><span className="text-brand">Confidence in results.</span></>)}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted">
              {ar
                ? "نقدّم خدمات الفحص واعتماد المنتجات وشهادات ISO والمعايرة والاختبار واختبارات الكفاءة والتدريب وفق أعلى المعايير الدولية."
                : "We provide inspection, product certification, ISO certification, calibration, testing, proficiency testing and training according to the highest international standards."}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={`${p}/request-quotation`} className="btn btn-primary">{t("quote", locale)} <Arrow /></Link>
              <Link href={`${p}/contact`} className="btn btn-ghost">{ar ? "تواصل مع UTIC" : "Contact UTIC"}</Link>
            </div>
            <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.l}>
                  <dt className="font-mono text-3xl font-bold text-brand">{s.n}</dt>
                  <dd className="mt-1 text-xs text-muted">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Reveal className="relative">
            <div className="absolute -top-10 end-0 hidden opacity-90 sm:block"><Seal size={180} /></div>
            <div className="relative pt-16 sm:pt-24">
              <p className="eyebrow mb-3">{t("verify", locale)}</p>
              <VerifyBox locale={locale} compact />
              <p className="mt-3 text-xs text-muted">{ar ? "أدخل رقم الشهادة للتأكد من صلاحيتها لحظيًا." : "Enter a certificate number to confirm its validity instantly."}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* STANDARDS MARQUEE */}
      <section className="border-b border-line bg-bg2 py-5" aria-label="Standards">
        <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-mono text-xs text-muted">
          {standards.map((s) => <span key={s} className="whitespace-nowrap">◆ {s}</span>)}
        </Container>
      </section>

      {/* SERVICES */}
      <section className="py-24">
        <Container>
          <SectionHead eyebrow={t("services", locale)} title={ar ? "ماذا نقدّم لعملائنا" : "What we do for our customers"} text={ar ? "جهة طرف ثالث تحمي العاملين والمنشآت من الحوادث الناتجة عن القصور الفني والمهني." : "A third-party organization protecting employees and facilities from accidents that result from technical and professional inaccuracy."} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 60}>
                <Link href={`${p}/services/${s.slug}`} className="card marks hover group flex h-full flex-col p-7">
                  <div className="flex items-center justify-between font-mono text-xs text-muted">
                    <span className="text-3xl font-bold text-brand/90">{s.code}</span><span>{s.std}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{s.title[locale]}</h3>
                  <p className="mt-3 flex-1 leading-7 text-muted">{s.summary[locale]}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">{t("learnMore", locale)} <Arrow className="transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* INDUSTRIES */}
      <section className="border-y border-line bg-bg2 py-24">
        <Container>
          <SectionHead eyebrow={t("industries", locale)} title={ar ? "القطاعات التي نخدمها" : "Industries we serve"} text={ar ? "منظمة تركّز على العميل وتعتمد التقنية، تخدم القطاعات الصناعية والتجارية." : "A customer-focused, technology-driven organization serving industrial and commercial sectors."} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((x, i) => (
              <Reveal key={x.slug} delay={i * 50}>
                <Link href={`${p}/industries/${x.slug}`} className="card hover group block h-full p-6">
                  <div className="mb-5 h-1 w-10 rounded bg-accent transition-all group-hover:w-20" />
                  <h3 className="text-lg font-bold">{x.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{x.summary[locale]}</p>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={250}>
              <Link href={`${p}/request-quotation`} className="card hover flex h-full flex-col justify-between bg-brand p-6 !text-brandink" style={{ background: "var(--brand)" }}>
                <h3 className="text-lg font-bold">{ar ? "قطاع آخر؟" : "Another sector?"}</h3>
                <p className="mt-2 text-sm opacity-90">{ar ? "شاركنا قطاعك ونطاق الخدمة للمراجعة الفنية." : "Share your sector and service scope for technical review."}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">{t("quote", locale)} <Arrow /></span>
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ACCREDITATION */}
      <section className="py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">{t("accreditations", locale)}</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{ar ? "ثقة معتمدة للتأكيد الفني" : "Accredited confidence for technical assurance"}</h2>
            <p className="mt-5 text-lg leading-8 text-muted">{ar ? "تدعم الاعتمادات المعترف بها خدمات تقييم المطابقة في UTIC، وتعزّز الحياد والكفاءة الفنية وموثوقية الأداء." : "Recognised accreditation supports UTIC’s conformity assessment services, reinforcing impartiality, technical competence and dependable delivery."}</p>
            <Link href={`${p}/accreditations`} className="btn btn-ghost mt-8">{t("viewAll", locale)} <Arrow /></Link>
          </Reveal>
          <Reveal delay={120} className="card marks relative grid place-items-center overflow-hidden p-10">
            <div className="blueprint absolute inset-0 opacity-70" />
            <Seal size={260} className="relative" />
          </Reveal>
        </Container>
      </section>

      {/* PRINCIPLES */}
      <section className="border-y border-line bg-bg2 py-24">
        <Container>
          <SectionHead center eyebrow={ar ? "لماذا UTIC" : "Why UTIC"} title={ar ? "المبادئ وراء نجاحنا" : "The principles behind our success"} text={ar ? "نذهب أبعد من الامتثال، لنكون معيارك للتميّز." : "We go beyond compliance — your benchmark for excellence."} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((x, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="card h-full p-7">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold">{x.title[locale]}</h3>
                  <p className="mt-2 leading-7 text-muted">{x.text[locale]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="py-24">
        <Container>
          <SectionHead eyebrow={ar ? "كيف نعمل" : "How it works"} title={ar ? "ابدأ طلبك" : "Start your request"} text={ar ? "اختر الخدمة وسيقدّم فريقنا عرض السعر." : "Choose the required service and our team will provide a quotation."} />
          <ol className="grid gap-5 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={i} delay={i * 90}>
                <li className="relative border-t-2 border-brand pt-6">
                  <span className="absolute -top-[9px] start-0 h-4 w-4 rounded-full border-2 border-brand bg-bg" />
                  <span className="font-mono text-4xl font-bold text-brand/30">0{i + 1}</span>
                  <h3 className="mt-3 text-lg font-bold">{s.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{s.text[locale]}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* INSIGHTS */}
      <section className="border-t border-line py-24">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <SectionHead eyebrow={t("insights", locale)} title={ar ? "معرفة تبني الثقة" : "Knowledge that builds trust"} />
            <Link href={`${p}/insights`} className="btn btn-ghost mb-12">{t("viewAll", locale)}</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 80}>
                <Link href={`${p}/insights/${a.slug}`} className="card hover block h-full p-7">
                  <span className="eyebrow">{a.category}</span>
                  <h3 className="mt-4 text-xl font-bold">{ar ? a.title_ar : a.title_en}</h3>
                  <p className="mt-3 leading-7 text-muted">{ar ? a.excerpt_ar : a.excerpt_en}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Faq locale={locale} />

      {/* CTA */}
      <section className="pb-4">
        <Container>
          <Reveal className="relative overflow-hidden rounded-[28px] border border-line p-10 sm:p-16" >
            <div className="absolute inset-0" style={{ background: "var(--brand)" }} />
            <div className="blueprint absolute inset-0 opacity-30" />
            <div className="relative grid items-center gap-8 text-brandink md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-3xl font-extrabold sm:text-5xl">{ar ? "اطلب عرض سعر وفق نطاق خدمتك الفعلي" : "Request a quotation based on your actual scope"}</h2>
                <p className="mt-4 max-w-2xl opacity-90">{ar ? "أخبرنا بنوع الخدمة والنطاق والتعقيد والمواقع والمتطلبات الفنية لنراجع طلبك ونقدّم عرضًا واضحًا." : "Share your service type, scope, complexity, sites and technical requirements so UTIC can review and provide a clear quotation."}</p>
              </div>
              <Link href={`${p}/request-quotation`} className="btn btn-accent">{t("quote", locale)} <Arrow /></Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
