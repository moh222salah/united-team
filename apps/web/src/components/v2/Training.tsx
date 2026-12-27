import Link from "next/link";
import s from "./About.module.css";
import i from "./Inspection.module.css";
import c from "./Training.module.css";

const T = {
  en: {
    crumb: ["Home", "Services", "Training"], eyebrow: "Service 04", title: "Training", cta: "Request a course outline", browse: "Browse courses", illus: "Illustrative footage",
    lead: "Awareness, Internal Auditor, Lead Implementer and Lead Auditor courses for ISO 9001, 14001, 45001 and 22000, plus integrated management system auditor courses.",
    badge: "courses across 4 ISO standards",
    names: ["Awareness Training", "Internal Auditor", "Lead Implementer", "Lead Auditor"],
    choose: "Choosing a course", who: ["Who will join the audit team?", "Who will lead it?"], start: "Start with what each colleague will do when they return. Someone joining an internal audit team needs a different course from the person leading an audit.",
    single: "Single-standard courses · ISO 9001, 14001, 45001 & 22000",
    levels: [["Understand", "Duration on request", "For staff who need to understand the standard and their part in it."], ["Audit", "2 days", "For staff joining your internal audit programme."], ["Implement", "Duration on request", "For those who will plan and put the management system in place."], ["Lead", "5 days", "For those who will plan and lead audits."]],
    ims: "Integrated management systems", one: ["Four standards.", "One course."], together: "If your team works across quality, environment, health and safety and food safety, an integrated course covers them together.",
    integrated: [["Integrated · Audit", "3 days", "Integrated Management System – Internal Auditor", "Audit quality, environment, occupational health and safety and food safety together, in one integrated system."], ["Integrated · Lead", "6 days", "Integrated Management System – Lead Auditor", "Plan and lead integrated audits across all four standards."]],
    send: "To request a course outline, send us", reply: "We reply with an outline and dates", needs: ["The standard or standards", "The roles you are planning for", "Your team's current audit experience", "Number of participants and preferred dates"],
    more: "More courses coming", plan: ["Plan your team's", "next course."], tell: "Tell us the standard and the roles you are planning for. We'll send a course outline.",
  },
  ar: {
    crumb: ["الرئيسية", "الخدمات", "التدريب"], eyebrow: "الخدمة 04", title: "التدريب", cta: "اطلب مخطط الدورة", browse: "تصفح الدورات", illus: "لقطات توضيحية",
    lead: "دورات التوعية والمدقق الداخلي ومسؤول التطبيق الرئيسي ورئيس المدققين لمواصفات ISO 9001 و14001 و45001 و22000، إضافة إلى دورات تدقيق أنظمة الإدارة المتكاملة.",
    badge: "دورات عبر 4 مواصفات ISO",
    names: ["دورة التوعية", "المدقق الداخلي", "مسؤول التطبيق الرئيسي", "رئيس المدققين"],
    choose: "اختيار الدورة", who: ["من سينضم إلى فريق التدقيق؟", "ومن سيقوده؟"], start: "ابدأ بما سيفعله كل زميل بعد عودته. من ينضم إلى فريق التدقيق الداخلي يحتاج دورة مختلفة عمن يقود التدقيق.",
    single: "دورات المواصفة الواحدة · ISO 9001 و14001 و45001 و22000",
    levels: [["الفهم", "المدة حسب الطلب", "للموظفين الذين يحتاجون إلى فهم المواصفة ودورهم فيها."], ["التدقيق", "يومان", "لمن ينضم إلى برنامج التدقيق الداخلي."], ["التطبيق", "المدة حسب الطلب", "لمن سيخطط لنظام الإدارة ويطبقه."], ["القيادة", "5 أيام", "لمن سيخطط للتدقيق ويقوده."]],
    ims: "أنظمة الإدارة المتكاملة", one: ["أربع مواصفات.", "دورة واحدة."], together: "إذا كان فريقك يعمل عبر الجودة والبيئة والصحة والسلامة وسلامة الغذاء، فالدورة المتكاملة تغطيها معًا.",
    integrated: [["متكاملة · تدقيق", "3 أيام", "نظام الإدارة المتكامل – مدقق داخلي", "دقق الجودة والبيئة والصحة والسلامة المهنية وسلامة الغذاء معًا في نظام متكامل واحد."], ["متكاملة · قيادة", "6 أيام", "نظام الإدارة المتكامل – رئيس مدققين", "خطط وقُد تدقيقات متكاملة عبر المواصفات الأربع."]],
    send: "لطلب مخطط الدورة، أرسل لنا", reply: "نرد بالمخطط والمواعيد", needs: ["المواصفة أو المواصفات", "الأدوار التي تخطط لها", "خبرة فريقك الحالية في التدقيق", "عدد المشاركين والمواعيد المفضلة"],
    more: "دورات أخرى قريبًا", plan: ["خطط لدورة فريقك", "القادمة."], tell: "أخبرنا بالمواصفة والأدوار التي تخطط لها، وسنرسل مخطط الدورة.",
  },
};
const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export default function Training({ locale }: { locale: "en" | "ar" }) {
  const t = T[locale];
  const quote = `/${locale}/request-quotation`;
  return (
    <div className={s.page}>
      <section className={c.dots}>
        <div className={`${s.wrap} ${c.hero}`}>
          <div>
            <small><Link href={`/${locale}`}>{t.crumb[0]}</Link> / {t.crumb[1]} / {t.crumb[2]}</small>
            <p className={s.eyebrow}>{t.eyebrow}</p>
            <h1>{t.title}<i>.</i></h1>
            <p>{t.lead}</p>
            <div className={i.actions}><Link className={c.btn} href={quote}>{t.cta}</Link><a href="#courses">{t.browse} ↓</a></div>
          </div>
          <div className={c.collage}>
            <figure><video autoPlay muted loop playsInline poster={px(39204813)} src="https://videos.pexels.com/video-files/9034418/9034418-hd_1280_720_24fps.mp4" /></figure>
            <figure><img src={px(6326056)} alt="" /></figure>
            <figure><img src={px(18999475)} alt="" /></figure>
            <p><b>6</b>{t.badge}</p>
            <small>{t.illus}</small>
          </div>
        </div>
      </section>
      <div className={c.outline}><div className={i.track}>{[...t.names, ...t.names].map((x, n) => <span key={n}>{x} ·</span>)}</div></div>
      <section id="courses" className={`${s.wrap} ${s.pad}`}>
        <div className={s.two}><div><p className={s.eyebrow}>{t.choose}</p><h2>{t.who[0]} <i>{t.who[1]}</i></h2></div><p>{t.start}</p></div>
        <h3 className={c.single}>{t.single}</h3>
        <div className={c.levels}>{t.levels.map(([role, dur, p], n) => <article key={role} className={s.reveal}><b>{role}</b><h3>{t.names[n]}</h3><span>{dur}</span><p>{p}</p></article>)}</div>
      </section>
      <section className={`${c.ims} ${s.pad}`}>
        <div className={s.wrap}>
          <div className={s.two}><div><p className={s.eyebrow}>{t.ims}</p><h2>{t.one[0]}<br /><i>{t.one[1]}</i></h2></div><p>{t.together}</p></div>
          <div className={c.cards}>{t.integrated.map(([kind, dur, h, p]) => <article key={h} className={s.reveal}><b>{kind}</b><span>{dur}</span><h3>{h}</h3><p>{p}</p><div>{["9001", "14001", "45001", "22000"].map((x) => <em key={x} dir="ltr">ISO {x}</em>)}</div></article>)}</div>
        </div>
      </section>
      <section className={c.send}>
        <div className={s.wrap}><h3>{t.send}</h3><small>{t.reply}</small><ol>{t.needs.map((x, n) => <li key={x}><b>0{n + 1}</b>{x}</li>)}</ol></div>
      </section>
      <section className={c.next}>
        <p className={s.eyebrow}>{t.more}</p><h2>{t.plan[0]}<br /><i>{t.plan[1]}</i></h2><p>{t.tell}</p>
        <div className={i.actions}><Link className={c.btn} href={quote}>{t.cta}</Link><a href="mailto:quality@utic-sa.com">quality@utic-sa.com</a></div>
      </section>
    </div>
  );
}
