"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import s from "./About.module.css";
import i from "./Inspection.module.css";
import m from "./Management.module.css";

const T = {
  en: {
    crumb: ["Home", "Services", "Management System Certification"], eyebrow: "Service 03 · Management System Certification", h1: "Certified to",
    lead: "Independent audits of how your organisation manages quality, the environment, occupational health and safety, and food safety.",
    cta: "Request a Quotation", see: "Compare the standards", illus: "Illustrative footage",
    overview: "Overview", recog: "Certification your customers recognise.", intro: "Management system certification looks at how your organisation runs its processes, responsibilities, risks and improvement. Unlike product certification, the audit covers the management system across your activities and sites, not one product.",
    quote: "The certification decision is taken independently of the audit team, based on the objective evidence collected.", by: "UTIC impartiality principle",
    standards: "Standards", four: "Four systems, one partner.", more: "Need more than one standard? Tell us which ones apply and we will review the scope.",
    std: [["Quality", "Consistent products and services, process control, customer satisfaction and continual improvement."], ["Environment", "Managing environmental aspects and impacts, compliance obligations and pollution prevention."], ["Health & safety", "Identifying and controlling workplace hazards to prevent injury and ill health."], ["Food safety", "Hazard control and traceability across the food chain, from ingredients to dispatch."]],
    how: "How it works", six: "Certification in six steps.", sixText: "Each step builds on the last, from choosing the standard to the independent certification decision and surveillance audits that follow.",
    steps: [["Choose the standard", "Define the standard and certification scope."], ["Connect with us", "Share your organisation and site details."], ["Initial review", "We review the scope and plan the audit."], ["Audit", "Auditors collect objective evidence on site."], ["Audit report", "Findings, and corrective actions where needed."], ["Certification", "Independent decision, then surveillance audits."]],
    ask: ["Tell us the standard.", "We'll plan the audit."], send: "For a scope enquiry, send us", list: ["The standard you need", "Your activities, products or services", "Number of sites and employees", "Any tender or customer clause that applies"],
  },
  ar: {
    crumb: ["الرئيسية", "الخدمات", "شهادات أنظمة الإدارة"], eyebrow: "الخدمة 03 · شهادات أنظمة الإدارة", h1: "شهادة",
    lead: "تدقيق مستقل لكيفية إدارة مؤسستك للجودة والبيئة والصحة والسلامة المهنية وسلامة الغذاء.",
    cta: "اطلب عرض سعر", see: "قارن المواصفات", illus: "لقطات توضيحية",
    overview: "نظرة عامة", recog: "شهادة يعترف بها عملاؤك.", intro: "تنظر شهادة نظام الإدارة في كيفية إدارة مؤسستك لعملياتها ومسؤولياتها ومخاطرها وتحسينها. وبخلاف شهادة المنتج، يغطي التدقيق نظام الإدارة عبر أنشطتك ومواقعك، لا منتجًا واحدًا.",
    quote: "يُتخذ قرار منح الشهادة باستقلال عن فريق التدقيق، استنادًا إلى الأدلة الموضوعية المجمعة.", by: "مبدأ الحياد في UTIC",
    standards: "المواصفات", four: "أربعة أنظمة، شريك واحد.", more: "تحتاج أكثر من مواصفة؟ أخبرنا بما ينطبق وسنراجع النطاق.",
    std: [["الجودة", "منتجات وخدمات متسقة، وضبط العمليات، ورضا العملاء، والتحسين المستمر."], ["البيئة", "إدارة الجوانب والآثار البيئية، والتزامات المطابقة، ومنع التلوث."], ["الصحة والسلامة", "تحديد مخاطر بيئة العمل وضبطها لمنع الإصابات واعتلال الصحة."], ["سلامة الغذاء", "ضبط المخاطر والتتبع عبر سلسلة الغذاء، من المكونات إلى الشحن."]],
    how: "كيف نعمل", six: "الشهادة في ست خطوات.", sixText: "كل خطوة تبني على سابقتها، من اختيار المواصفة إلى القرار المستقل وتدقيقات المراقبة اللاحقة.",
    steps: [["اختر المواصفة", "حدد المواصفة ونطاق الشهادة."], ["تواصل معنا", "شارك بيانات مؤسستك ومواقعك."], ["المراجعة الأولية", "نراجع النطاق ونخطط للتدقيق."], ["التدقيق", "يجمع المدققون الأدلة الموضوعية في الموقع."], ["تقرير التدقيق", "النتائج والإجراءات التصحيحية عند الحاجة."], ["منح الشهادة", "قرار مستقل، ثم تدقيقات مراقبة."]],
    ask: ["أخبرنا بالمواصفة.", "ونخطط للتدقيق."], send: "للاستفسار عن النطاق، أرسل لنا", list: ["المواصفة المطلوبة", "أنشطتك ومنتجاتك أو خدماتك", "عدد المواقع والموظفين", "أي شرط مناقصة أو عميل منطبق"],
  },
};
const ISO = ["9001", "14001", "45001", "22000"];
const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

export default function Management({ locale }: { locale: "en" | "ar" }) {
  const t = T[locale];
  const quote = `/${locale}/request-quotation`;
  const [on, setOn] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setOn((on + 1) % ISO.length), 6000);
    return () => clearTimeout(id);
  }, [on, paused]);
  return (
    <div className={s.page}>
      <section className={`${i.hero} ${m.hero}`}>
        <video className={i.bg} autoPlay muted loop playsInline poster={px(8729931)} src="https://videos.pexels.com/video-files/8454311/8454311-hd_2048_1080_25fps.mp4" />
        <span className={s.scan} />
        <div className={`${s.wrap} ${m.center}`}>
          <small><Link href={`/${locale}`}>{t.crumb[0]}</Link> / {t.crumb[1]} / {t.crumb[2]}</small>
          <p className={s.eyebrow}>{t.eyebrow}</p>
          <h1>{t.h1}<br /><i dir="ltr">ISO <span className={m.cyc}><span>{[...ISO, ISO[0]].map((x, n) => <b key={n}>{x}</b>)}</span></span></i></h1>
          <p>{t.lead}</p>
          <div className={m.pills}>{ISO.map((x, n) => <span key={x}><bdi>ISO {x}</bdi> · {t.std[n][0]}</span>)}</div>
          <div className={i.actions}><Link className={i.btn} href={quote}>{t.cta}</Link><a href="#standards">{t.see} ↓</a></div>
          <small>{t.illus}</small>
        </div>
      </section>
      <section className={`${s.wrap} ${s.pad} ${m.over}`}>
        <div><p className={s.eyebrow}>{t.overview}</p><h3>{t.recog}</h3></div>
        <div><p className={`${m.big} ${s.reveal}`}>{t.intro}</p><blockquote className={s.reveal}>{t.quote}<cite>{t.by}</cite></blockquote></div>
      </section>
      <section id="standards" className={`${s.wrap} ${s.pad}`}>
        <p className={s.eyebrow}>{t.standards}</p><h2>{t.four}</h2>
        <div className={m.tabs} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <div>
            {ISO.map((x, n) => <button key={x} type="button" aria-pressed={on === n} onClick={() => setOn(n)} onMouseEnter={() => setOn(n)}><b>{x}</b><span>{t.std[n][0]}</span></button>)}
            <p>{t.more}</p>
          </div>
          <figure key={on}>
            <img src={px([5953716, 35105433, 28196491, 5953796][on])} alt="" />
            <figcaption><small><bdi>ISO {ISO[on]}</bdi> · {t.std[on][0]}</small>{t.std[on][1]}</figcaption>
          </figure>
        </div>
      </section>
      <section className={`${s.alt} ${s.pad}`}>
        <div className={s.wrap}><p className={s.eyebrow}>{t.how}</p><h2>{t.six}</h2><p>{t.sixText}</p>
          <ol className={m.stair}>{t.steps.map(([h, p], n) => <li key={h} className={s.reveal}><b>0{n + 1}</b><h3>{h}</h3><p>{p}</p></li>)}</ol>
        </div>
      </section>
      <section className={i.band}>
        <img className={i.bg} src={px(8729931)} alt="" loading="lazy" />
        <div className={`${s.wrap} ${m.enquiry}`}>
          <div><h2>{t.ask[0]}<br /><i>{t.ask[1]}</i></h2><a href="mailto:quality@utic-sa.com">quality@utic-sa.com</a></div>
          <div className={m.card}><b>{t.send}</b><ul>{t.list.map((x) => <li key={x}>{x}</li>)}</ul><Link className={i.btn} href={quote}>{t.cta}</Link></div>
        </div>
      </section>
    </div>
  );
}
