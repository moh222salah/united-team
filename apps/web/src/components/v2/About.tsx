import Link from "next/link";
import s from "./About.module.css";

const T = {
  en: {
    home: "Home", about: "About UTIC", tag: "Independent third party", h1: ["Beyond", "compliance"], sub: "Your benchmark for excellence.",
    lead: "United Team for Inspection and Certification Services is an independent third-party body providing inspection, product certification, management system certification and training.",
    services: ["Inspection", "Product Certification", "Management System Certification", "Training"], illus: "Illustrative footage",
    who: "Who we are", rely: ["A third party", "you can", "rely on."],
    p1: "We help manufacturers, contractors, importers and laboratories show that their products, equipment, processes and management systems meet the technical, quality, safety and regulatory requirements that apply to them.",
    p2: "As a third party, we are independent of the organisations we assess. Every finding rests on objective evidence, the applicable requirement and the agreed scope of service.",
    vm: [["Vision", "To be a globally recognised leader in conformity assessment and quality assurance, setting the benchmark for trust, excellence and technical integrity."], ["Mission", "To create value for our clients through impartial, reliable services that ensure compliance, reduce risk and support continual improvement."]],
    values: "Our values", four: "Four principles. One name.", letters: "U, T, I, C. The letters of our name are the principles behind every decision we make.",
    utic: [["Unbiased", "Complete independence, objectivity and fairness in all our activities."], ["Transparency", "Openness, clarity and accountability in our processes and decisions."], ["Integrity", "Honesty, ethics and professionalism in every action we take."], ["Competence", "The highest level of technical expertise, kept current through continual development."]],
    policies: "Policies", stay: "How we stay impartial.",
    pol: [["Impartiality Statement", "No commercial, financial or other pressure is allowed to compromise our results.", "Read the statement"], ["Fees & Pricing Policy", "Fees are fair, transparent and non-discriminatory, based on service type, scope, number of sites and resources. You receive a quotation before work starts.", "Read the policy"], ["Complaints & Appeals", "Submit a complaint or appeal against a decision and a UTIC representative will contact you directly to handle it under our procedure.", "Submit a complaint or appeal"]],
    where: "Where we work", reach: "Multinational reach. One standard of work.", based: "Based in Saudi Arabia and Egypt, working with multinational clients wherever their projects, products and sites are.",
    cities: ["Saudi Arabia", "Egypt"], cta: "Request a Quotation", ctaText: "Tell us what needs assessing and which requirement applies. You receive a written quotation before any work starts.",
  },
  ar: {
    home: "الرئيسية", about: "عن الشركة", tag: "طرف ثالث مستقل", h1: ["أبعد من", "المطابقة"], sub: "معيارك للتميّز.",
    lead: "الفريق المتحد لخدمات التفتيش وإصدار الشهادات جهة طرف ثالث مستقلة تقدّم التفتيش، وشهادات المنتجات، وشهادات أنظمة الإدارة، والتدريب.",
    services: ["التفتيش", "شهادات المنتجات", "شهادات أنظمة الإدارة", "التدريب"], illus: "لقطات توضيحية",
    who: "من نحن", rely: ["طرف ثالث", "يمكنك", "الاعتماد عليه."],
    p1: "نساعد المصنّعين والمقاولين والمستوردين والمختبرات على إثبات أن منتجاتهم ومعداتهم وعملياتهم وأنظمة إدارتهم تستوفي المتطلبات الفنية ومتطلبات الجودة والسلامة والمتطلبات التنظيمية المنطبقة عليها.",
    p2: "بصفتنا طرفًا ثالثًا، نحن مستقلون عن الجهات التي نقيّمها. كل نتيجة تستند إلى دليل موضوعي والمتطلب المنطبق ونطاق الخدمة المتفق عليه.",
    vm: [["الرؤية", "أن نكون رائدين معترفًا بنا عالميًا في تقييم المطابقة وضمان الجودة، ونضع معيار الثقة والتميّز والنزاهة الفنية."], ["الرسالة", "أن نصنع قيمة لعملائنا عبر خدمات محايدة وموثوقة تضمن المطابقة وتقلل المخاطر وتدعم التحسين المستمر."]],
    values: "قيمنا", four: "أربعة مبادئ. اسم واحد.", letters: "U وT وI وC: حروف اسمنا هي المبادئ وراء كل قرار نتخذه.",
    utic: [["الحياد", "استقلال وموضوعية وإنصاف كامل في جميع أنشطتنا."], ["الشفافية", "وضوح وانفتاح ومساءلة في عملياتنا وقراراتنا."], ["النزاهة", "أمانة وأخلاقيات ومهنية في كل إجراء."], ["الكفاءة", "أعلى مستوى من الخبرة الفنية، محدّثة بالتطوير المستمر."]],
    policies: "السياسات", stay: "كيف نحافظ على حيادنا.",
    pol: [["بيان الحياد", "لا نسمح لأي ضغط تجاري أو مالي أو غيره بالمساس بنتائجنا.", "اقرأ البيان"], ["سياسة الرسوم والتسعير", "الرسوم عادلة وشفافة وغير تمييزية، وتُحدد حسب نوع الخدمة والنطاق وعدد المواقع والموارد. تستلم عرض سعر قبل بدء العمل.", "اقرأ السياسة"], ["الشكاوى والاستئنافات", "قدّم شكوى أو استئنافًا على قرار، وسيتواصل معك ممثل UTIC مباشرة لمعالجته وفق إجراءاتنا.", "قدّم شكوى أو استئنافًا"]],
    where: "أين نعمل", reach: "انتشار متعدد الجنسيات. معيار عمل واحد.", based: "مقرّنا في السعودية ومصر، ونعمل مع عملاء متعددي الجنسيات أينما كانت مشاريعهم ومنتجاتهم ومواقعهم.",
    cities: ["المملكة العربية السعودية", "مصر"], cta: "اطلب عرض سعر", ctaText: "أخبرنا بما يحتاج إلى تقييم والمتطلب المنطبق. تستلم عرض سعر مكتوبًا قبل بدء أي عمل.",
  },
};
const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;
const links = ["/about/impartiality-statement", "/about/fees-pricing-policy", "/about/complaints-and-appeals-process"];

const Label = ({ children }: { children: string }) => <p className={s.eyebrow}>{children}</p>;

export default function About({ locale }: { locale: "en" | "ar" }) {
  const t = T[locale];
  return (
    <div className={s.page}>
      <section className={s.hero}>
        <div className={s.wrap}>
          <div className={s.row}><span><Link href={`/${locale}`}>{t.home}</Link> / {t.about}</span><b className={s.tag}>{t.tag}</b></div>
          <h1>{t.h1[0]}<br />{t.h1[1]}<i>.</i></h1>
          <div className={s.two}><strong>{t.sub}</strong><p>{t.lead}</p></div>
        </div>
        <div className={s.media}>
          <video autoPlay muted loop playsInline poster={px(28196491)} src="https://videos.pexels.com/video-files/8964933/8964933-hd_1920_1080_25fps.mp4" />
          <span className={s.scan} />
          <div className={s.wrap}>{t.services.map((x) => <span key={x}>{x}</span>)}<small>{t.illus}</small></div>
        </div>
      </section>
      <section className={`${s.wrap} ${s.pad} ${s.two}`}>
        <div><Label>{t.who}</Label><h2 className={s.big}>{t.rely[0]}<br />{t.rely[1]} <i>{t.rely[2]}</i></h2></div>
        <div className={s.reveal}><p>{t.p1}</p><p>{t.p2}</p></div>
      </section>
      <section className={s.vm}>{t.vm.map(([h, p]) => <div key={h} className={s.reveal}><h2>{h}</h2><p>{p}</p></div>)}</section>
      <section className={`${s.wrap} ${s.pad}`}>
        <Label>{t.values}</Label><h2>{t.four}</h2><p>{t.letters}</p>
        <div className={s.values}>{t.utic.map(([h, p], i) => <div key={h}><span aria-hidden dir="ltr">{"UTIC"[i]}</span><h3>{h}</h3><p>{p}</p></div>)}</div>
      </section>
      <section className={`${s.alt} ${s.pad}`}>
        <div className={s.wrap}>
          <Label>{t.policies}</Label><h2>{t.stay}</h2>
          <div className={s.pol}>{t.pol.map(([h, p, a], i) => <Link key={h} href={`/${locale}${links[i]}`} className={s.reveal}><h3>{h}</h3><p>{p}</p><b>{a}</b></Link>)}</div>
        </div>
      </section>
      <section className={`${s.wrap} ${s.pad}`}>
        <Label>{t.where}</Label><h2>{t.reach}</h2><p>{t.based}</p><a className={s.mail} href="mailto:quality@utic-sa.com">quality@utic-sa.com</a>
        <div className={s.cities}>{[39470846, 36224723].map((id, i) => <figure key={id}><img src={px(id)} alt={t.cities[i]} loading="lazy" /><figcaption>{t.cities[i]}</figcaption></figure>)}</div>
      </section>
      <section className={s.cta}>
        <div className={s.marq} aria-hidden>{[0, 1, 2, 3].map((i) => <span key={i}>{t.cta}</span>)}</div>
        <div className={`${s.wrap} ${s.row}`}><p>{t.ctaText}</p><Link href={`/${locale}/request-quotation`}>{t.cta}</Link></div>
      </section>
    </div>
  );
}
