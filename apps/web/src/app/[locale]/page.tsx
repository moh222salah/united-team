import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { Seal, Arrow } from "@/components/Seal";
import { SectionHead, Container } from "@/components/Section";
import { VerifyBox } from "@/components/VerifyBox";
import { Faq } from "@/components/Faq";
import { HeroSlider } from "@/components/HeroSlider";
import { Framework } from "@/components/Framework";
import { ProcessExperience } from "@/components/ProcessExperience";
import { capabilities } from "@/lib/home";
import { industries, principles, services, fallbackArticles, type Article } from "@/lib/content";
import { apiGet } from "@/lib/api";
import { isLocale, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const p = `/${locale}`;
  const ar = locale === "ar";
  const articles = ((await apiGet<Article[]>("articles")) ?? fallbackArticles).slice(0, 3);

  const standards = ["ISO/IEC 17020", "ISO/IEC 17065", "ISO/IEC 17025", "ISO/IEC 17021", "ISO 9001", "ISO 14001", "ISO 45001", "ISO 50001", "ISO 13485", "ISO 14064", "ISO 14067"];

  return (
    <>
      <HeroSlider locale={locale} />

      <section className="standards-band" aria-label="Standards">
        <div className="standards-band-label">{ar ? "مرجعيات فنية" : "TECHNICAL REFERENCES"}</div>
        <div className="standards-band-track">
          {[...standards, ...standards].map((standard, index) => <span key={`${standard}-${index}`}><i />{standard}</span>)}
        </div>
      </section>

      <section className="services-section py-24">
        <Container>
          <SectionHead eyebrow={t("services", locale)} title={ar ? "ماذا نقدّم لعملائنا" : "What we do for our customers"} text={ar ? "جهة طرف ثالث تحمي العاملين والمنشآت من الحوادث الناتجة عن القصور الفني والمهني." : "A third-party organization protecting employees and facilities from accidents that result from technical and professional inaccuracy."} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 60}>
                <Link href={`${p}/services/${service.slug}`} className="card marks hover spot group flex h-full flex-col p-7">
                  <div className="chead"><span className="ico">{service.code}</span><h3 className="text-xl">{service.title[locale]}</h3></div>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-ink/70" dir="ltr">{service.std}</p>
                  <p className="mt-3 flex-1 leading-7 text-muted">{service.summary[locale]}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">{t("learnMore", locale)} <Arrow className="transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="deep py-24 capabilities-section">
        <Container>
          <Reveal className="max-w-3xl">
            <span className="eyebrow">{ar ? "العمق الفني" : "Technical depth"}</span>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">{ar ? "التفاصيل التي تصنع نتيجة يمكن الاعتماد عليها." : "The details behind a dependable result."}</h2>
            <p className="mt-4 text-lg leading-8">{ar ? "يتحدد المسار الفني المناسب وفق الأصل أو المنتج أو النشاط والمتطلبات المطبقة." : "The right technical route depends on the asset, product, activity and applicable requirements."}</p>
            <p className="mt-5 rounded-2xl border border-[#e3b24c55] bg-[#e3b24c12] p-4 text-sm leading-7">{ar ? "يجب دائمًا تأكيد نطاق الخدمة الدقيق والمعيار المطبق وحالة الموافقة الحالية قبل إصدار الطلب." : "Always confirm the exact service scope, applicable standard and current approval status before placing an order."}</p>
          </Reveal>
          <Reveal><ul className="caps">{capabilities.map((capability) => (<li key={capability.n}><span className="cn">{capability.n}</span><h3>{capability.t[locale]}</h3><p>{capability.p[locale]}</p></li>))}</ul></Reveal>
        </Container>
      </section>

      <section className="industries-section border-y border-line bg-bg2 py-24">
        <Container>
          <SectionHead eyebrow={t("industries", locale)} title={ar ? "القطاعات التي نخدمها" : "Industries we serve"} text={ar ? "منظمة تركّز على العميل وتعتمد التقنية، تخدم القطاعات الصناعية والتجارية." : "A customer-focused, technology-driven organization serving industrial and commercial sectors."} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={index * 50}>
                <Link href={`${p}/industries/${industry.slug}`} className="card hover spot group block h-full p-6">
                  <div className="mb-5 h-1 w-10 rounded bg-accent transition-all group-hover:w-20" />
                  <h3 className="text-lg font-bold">{industry.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{industry.summary[locale]}</p>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={250}>
              <Link href={`${p}/request-quotation`} className="card hover flex h-full flex-col justify-between p-6 !text-white" style={{ background: "linear-gradient(135deg,#06403d,#0b7a68)" }}>
                <h3 className="text-lg font-bold">{ar ? "قطاع آخر؟" : "Another sector?"}</h3>
                <p className="mt-2 text-sm opacity-90">{ar ? "شاركنا قطاعك ونطاق الخدمة للمراجعة الفنية." : "Share your sector and service scope for technical review."}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">{t("quote", locale)} <Arrow /></span>
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="deep py-24 registration-section">
        <Container className="reg">
          <Reveal className="reg-card">
            <span className="text-xs uppercase tracking-[0.16em] text-[#f6dd9c]">{ar ? "المواصفات السعودية · مرجع السجل المنشور" : "SASO · Published directory reference"}</span>
            <b className="reg-no">0131</b>
            <span className="text-sm">United Team for Inspection &amp; Certification</span>
          </Reveal>
          <Reveal delay={100}>
            <span className="eyebrow">{ar ? "التسجيل والنطاق" : "Registration & scope"}</span>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">{ar ? "مرجع يمكن التحقق منه ونطاق محدد." : "A verifiable reference. A defined scope."}</h2>
            <p className="mt-5 text-lg leading-8">{ar ? "تظهر UTIC في دليل الهيئة السعودية للمواصفات للشركات المسجلة في مجال التفتيش والتصديق تحت المرجع INSP 0131. ويتضمن القيد المنشور تصنيفات خدمية محددة، ولا ينبغي تفسيره باعتباره اعتمادًا شاملًا لكل خدمات UTIC." : "UTIC appears in the Saudi Standards (SASO) directory of registered inspection and certification companies under reference INSP 0131. The published entry displays specific service classifications. It should not be interpreted as blanket accreditation for every service offered by UTIC."}</p>
            <ul className="reg-chips"><li>{ar ? "تصنيف مراكز صيانة وإصلاح المركبات" : "Classification of vehicle maintenance and repair centres"}</li><li>{ar ? "المقطورات ونصف المقطورات" : "Trailers and semi-trailers"}</li></ul>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href="https://saso.gov.sa/en/about/sectors/product-safety/Documents/Inspection-and-Examination-EN.pdf#page=44" target="_blank" rel="noopener noreferrer" className="btn btn-primary">{ar ? "عرض السجل الرسمي" : "View official directory"} <Arrow /></a>
              <Link href={`${p}/accreditations`} className="btn uh-glass">{t("viewAll", locale)}</Link>
            </div>
            <p className="mt-3 text-sm opacity-75">{ar ? "تحقق من النطاق الحالي لدى الجهة المختصة." : "Confirm current scope with the relevant authority."}</p>
          </Reveal>
        </Container>
      </section>

      <section className="principles-section border-y border-line bg-bg2 py-24">
        <Container>
          <SectionHead center eyebrow={ar ? "لماذا UTIC" : "Why UTIC"} title={ar ? "المبادئ وراء نجاحنا" : "The principles behind our success"} text={ar ? "نذهب أبعد من الامتثال، لنكون معيارك للتميّز." : "We go beyond compliance — your benchmark for excellence."} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle, index) => (
              <Reveal key={index} delay={index * 70}>
                <div className="card spot h-full p-7">
                  <div className="chead"><span className="ico">0{index + 1}</span><h3 className="text-xl">{principle.title[locale]}</h3></div>
                  <p className="mt-4 leading-7 text-muted">{principle.text[locale]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="process-section py-24">
        <Container>
          <SectionHead eyebrow={ar ? "تعاقد شفاف" : "A transparent engagement"} title={ar ? "من أول تواصل إلى نتيجة موثقة." : "From first conversation to documented result."} text={ar ? "رحلة فنية مترابطة تعرض مراحل العمل ومخرجاتها بوضوح، من فهم الاحتياج حتى تسليم النتيجة." : "A connected technical journey that makes every stage and its output clear, from the first conversation to the documented result."} />
          <Reveal><ProcessExperience locale={locale} /></Reveal>
        </Container>
      </section>

      <section className="framework-section py-24">
        <Container>
          <SectionHead eyebrow={ar ? "إطار UTIC للتأكيد" : "The UTIC assurance framework"} title={ar ? "الثقة تُبنى من خلال منهج فني منضبط." : "Confidence is built through a disciplined technical approach."} text={ar ? "يساعد الإطار الواضح على إبقاء كل مهمة مركزة على المتطلبات والأدلة والتقييم المحايد والنتائج المفيدة." : "A clear framework helps every engagement stay focused on requirements, evidence, impartial evaluation and useful outcomes."} />
          <Reveal><Framework locale={locale} /></Reveal>
        </Container>
      </section>

      <section className="insights-section border-t border-line py-24">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <SectionHead eyebrow={t("insights", locale)} title={ar ? "معرفة تبني الثقة" : "Knowledge that builds trust"} />
            <Link href={`${p}/insights`} className="btn btn-ghost mb-12">{t("viewAll", locale)}</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {articles.map((article, index) => (
              <Reveal key={article.slug} delay={index * 80}>
                <Link href={`${p}/insights/${article.slug}`} className="card hover block h-full p-7">
                  <span className="eyebrow">{article.category}</span>
                  <h3 className="mt-4 text-xl font-bold">{ar ? article.title_ar : article.title_en}</h3>
                  <p className="mt-3 leading-7 text-muted">{ar ? article.excerpt_ar : article.excerpt_en}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Faq locale={locale} />

      <section className="closing-section pb-4">
        <Container>
          <Reveal className="relative overflow-hidden rounded-[28px] border border-line p-10 sm:p-16">
            <div className="deep absolute inset-0" />
            <div className="blueprint absolute inset-0 opacity-30" />
            <div className="relative grid items-center gap-8 text-white md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-3xl font-extrabold sm:text-5xl">{ar ? "الخدمة الفنية المناسبة تبدأ بمحادثة صحيحة." : "The right technical service begins with the right conversation."}</h2>
                <p className="mt-4 max-w-2xl opacity-90">{ar ? "أخبرنا بنوع الخدمة والنطاق والتعقيد والمواقع والمتطلبات الفنية لنراجع طلبك ونقدّم عرضًا واضحًا." : "Share your service type, scope, complexity, sites and technical requirements so UTIC can review and provide a clear quotation."}</p>
              </div>
              <Link href={`${p}/request-quotation`} className="btn btn-primary">{ar ? "ناقش متطلباتك" : "Discuss your requirements"} <Arrow /></Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
