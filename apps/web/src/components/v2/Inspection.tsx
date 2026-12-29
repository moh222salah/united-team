import Fill from "./Fill";
import s from "./About.module.css";
import i from "./Inspection.module.css";

const T = {
  en: {
    crumb: ["Home", "Services", "Inspection"], eyebrow: "Service 01 · Inspection", h1: ["Safe equipment.", "Documented."],
    lead: "Independent assessment of the equipment and installations your people rely on, to find unsafe conditions, damage or defects before they cause an incident.",
    cta: "Request a Quotation", see: "See what we inspect", report: ["Inspection report", "Sample", "Mobile crane · Site A", "Pass", "Next inspection due: recorded on report"],
    checks: ["Structure & boom", "Wire rope & hook block", "Safety devices & limits", "Load test"],
    marquee: ["Cranes & hoists", "Electric lifts (traction)", "Lifting accessories", "Earth-moving machinery", "Scaffolding", "Pressure equipment", "Racking systems", "NDT", "Trailers"],
    saso: ["Licensed by SASO for selected inspection fields.", "Licensed by the Saudi Standards, Metrology and Quality Organization (SASO) for selected inspection fields. Ask us whether your equipment falls within the licensed scope.", "SASO directory: INSP 0131"],
    overview: "Overview", statement: "We inspect on your site and report on every item, so you know what can stay in service and what needs attention.",
    about: "Inspection examines equipment, installations and facilities to assess their condition, safety and conformity with specified requirements. The method and acceptance criteria depend on the equipment type, the applicable standard and the approved technical scope.",
    send: "To scope your inspection, send us", list: ["A current equipment list or register", "Site location and number of items", "Manufacturer, model and any previous reports", "The standard or client requirement that applies", "Your target inspection date"],
    scope: "Scope", what: "What we inspect.", hover: "Twelve inspection fields, from lifting equipment to vehicle maintenance centres. Hover to open the main ones.",
    main: [["Lifting equipment", "Mobile and tower cranes, forklifts, hoists, winches and other lifting appliances."], ["Scaffolding", "Stability, base plates, bracing, couplers, working platforms and fall protection."], ["Trailers & semi-trailers", "Inspection of trailers and semi-trailers against the applicable requirements."], ["Vehicle maintenance & repair centres", "Inspection and classification of vehicle maintenance and repair centres."]],
    also: [["Lifting accessories", "Chains, wire ropes, slings, shackles and hooks checked for wear, deformation and missing ID."], ["Earth-moving machinery", "Excavators, bulldozers, loaders and graders: condition, safety devices and operation."], ["Non-destructive testing", "Visual, ultrasonic, magnetic particle and liquid penetrant testing of welds and components."], ["Electrical & thermal", "Portable appliance testing (PAT) and infrared thermography of panels and equipment."], ["Pull-out testing & evacuation plans", "Anchor pull-out capacity, and preparation or review of emergency evacuation plans."], ["Pressure equipment", "Boilers, air receivers, unfired pressure vessels, LPG tanks, storage tanks and piping."], ["Racking systems", "Warehouse racking uprights, beams, connectors, base fixings and impact damage."], ["Electric lifts (traction)", "Inspection of electric traction lifts."], ["Not sure it's in scope?", "Send the equipment details. We confirm before we quote."]],
    find: ["Find it before", "it fails."], ndt: "Visual, ultrasonic, magnetic particle and liquid penetrant testing reveals defects in welds and components that the eye alone can miss.",
    how: "How it works", from: "From enquiry to report or certificate.",
    steps: [["Enquiry", "Send your equipment list, site and requirement."], ["Technical review", "We confirm the scope, method and resources."], ["Quotation", "Scope, fees, timing and conditions, agreed upfront."], ["Site inspection", "Our inspectors assess each item on site."], ["Report or certificate", "A clear report per item, with findings and next due date."]],
    book: ["Send the equipment list.", "We'll send a clear quote."], illus: "Illustrative footage",
  },
  ar: {
    crumb: ["الرئيسية", "الخدمات", "التفتيش"], eyebrow: "الخدمة 01 · التفتيش", h1: ["معدات آمنة.", "وموثّقة."],
    lead: "تقييم مستقل للمعدات والتركيبات التي يعتمد عليها فريقك، لاكتشاف الحالات غير الآمنة أو التلف أو العيوب قبل أن تسبب حادثًا.",
    cta: "اطلب عرض سعر", see: "اعرف ما نفتشه", report: ["تقرير تفتيش", "نموذج", "رافعة متنقلة · الموقع أ", "مطابق", "موعد التفتيش القادم: يُسجل في التقرير"],
    checks: ["الهيكل وذراع الرفع", "الحبل السلكي وبكرة الخطاف", "أجهزة السلامة والمحددات", "اختبار الحمل"],
    marquee: ["الرافعات والأوناش", "المصاعد الكهربائية (الجر)", "ملحقات الرفع", "معدات تحريك التربة", "السقالات", "معدات الضغط", "أنظمة الأرفف", "الاختبارات غير الإتلافية", "المقطورات"],
    saso: ["مرخّصون من ساسو في مجالات تفتيش محددة.", "مرخّصون من الهيئة السعودية للمواصفات والمقاييس والجودة (ساسو) في مجالات تفتيش محددة. اسألنا إن كانت معداتك ضمن النطاق المرخّص.", "دليل ساسو: INSP 0131"],
    overview: "نظرة عامة", statement: "نفتش في موقعك ونقدّم تقريرًا عن كل عنصر، لتعرف ما يمكن أن يستمر في الخدمة وما يحتاج إلى معالجة.",
    about: "يفحص التفتيش المعدات والتركيبات والمنشآت لتقييم حالتها وسلامتها ومطابقتها للمتطلبات المحددة. تعتمد الطريقة ومعايير القبول على نوع المعدة والمواصفة المنطبقة والنطاق الفني المعتمد.",
    send: "لتحديد نطاق التفتيش، أرسل لنا", list: ["قائمة أو سجل المعدات الحالي", "موقع العمل وعدد العناصر", "الشركة المصنعة والطراز وأي تقارير سابقة", "المواصفة أو متطلب العميل المنطبق", "تاريخ التفتيش المستهدف"],
    scope: "النطاق", what: "ماذا نفتش.", hover: "اثنا عشر مجال تفتيش، من معدات الرفع إلى مراكز صيانة المركبات. مرّر المؤشر لفتح المجالات الرئيسية.",
    main: [["معدات الرفع", "الرافعات المتنقلة والبرجية والرافعات الشوكية والأوناش وسائر أجهزة الرفع."], ["السقالات", "الثبات وقواعد الارتكاز والدعامات والوصلات ومنصات العمل والحماية من السقوط."], ["المقطورات وأنصاف المقطورات", "تفتيش المقطورات وأنصاف المقطورات وفق المتطلبات المنطبقة."], ["مراكز صيانة وإصلاح المركبات", "تفتيش وتصنيف مراكز صيانة وإصلاح المركبات."]],
    also: [["ملحقات الرفع", "فحص السلاسل والحبال والأحزمة والشكالات والخطاطيف للتآكل والتشوه وغياب التعريف."], ["معدات تحريك التربة", "الحفارات والجرافات واللوادر: الحالة وأجهزة السلامة والتشغيل."], ["الاختبارات غير الإتلافية", "الفحص البصري والموجات فوق الصوتية والجسيمات المغناطيسية والسوائل المتغلغلة."], ["الكهرباء والتصوير الحراري", "اختبار الأجهزة المحمولة والتصوير الحراري للوحات والمعدات."], ["اختبار الشد وخطط الإخلاء", "قدرة تحمل المثبتات، وإعداد أو مراجعة خطط الإخلاء."], ["معدات الضغط", "الغلايات وخزانات الهواء وأوعية الضغط وخزانات الغاز والتخزين والأنابيب."], ["أنظمة الأرفف", "أعمدة وعوارض ووصلات وتثبيتات الأرفف وأضرار الصدمات."], ["المصاعد الكهربائية (الجر)", "تفتيش المصاعد الكهربائية العاملة بالجر."], ["لست متأكدًا من النطاق؟", "أرسل بيانات المعدة، ونؤكد قبل التسعير."]],
    find: ["اكتشف العيب", "قبل أن يتعطل."], ndt: "تكشف الاختبارات غير الإتلافية عيوب اللحامات والمكونات التي قد لا تراها العين.",
    how: "كيف نعمل", from: "من الاستفسار إلى التقرير أو الشهادة.",
    steps: [["الاستفسار", "أرسل قائمة المعدات والموقع والمتطلب."], ["المراجعة الفنية", "نؤكد النطاق والطريقة والموارد."], ["عرض السعر", "النطاق والرسوم والمدة والشروط متفق عليها مقدمًا."], ["التفتيش الميداني", "يقيّم مفتشونا كل عنصر في الموقع."], ["التقرير أو الشهادة", "تقرير واضح لكل عنصر بالنتائج وموعد الفحص القادم."]],
    book: ["أرسل قائمة المعدات.", "ونرسل لك عرضًا واضحًا."], illus: "لقطات توضيحية",
  },
};
const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;
const vid = (path: string) => `https://videos.pexels.com/video-files/${path}`;
const Film = ({ poster, src }: { poster: number; src: string }) => <video className={i.bg} autoPlay muted loop playsInline poster={px(poster)} src={vid(src)} />;

export default function Inspection({ locale }: { locale: "en" | "ar" }) {
  const t = T[locale];
  const quote = `/${locale}/request-quotation`;
  return (
    <div className={s.page}>
      <section className={`${i.hero} ${i.grid}`}>
        <Film poster={9805551} src="38272668/16250401_1920_1080_30fps.mp4" /><span className={s.scan} />
        <div className={`${s.wrap} ${i.split}`}>
          <div>
            <small><a href={`/${locale}`}>{t.crumb[0]}</a> / {t.crumb[1]} / {t.crumb[2]}</small>
            <p className={s.eyebrow}>{t.eyebrow}</p>
            <h1>{t.h1[0]}<br /><i>{t.h1[1]}</i></h1>
            <p>{t.lead}</p>
            <div className={i.actions}><a className={i.btn} href={quote}>{t.cta}</a><a href="#scope">{t.see} ↓</a></div>
            <small>{t.illus}</small>
          </div>
          <span className={i.cue} aria-hidden />
          <aside className={i.report}>
            <small>{t.report[0]} · {t.report[1]}</small><strong>{t.report[2]}</strong>
            {t.checks.map((c) => <div key={c}><span>{c}</span><b>{t.report[3]}</b></div>)}
            <small>{t.report[4]}</small>
          </aside>
        </div>
      </section>
      <div className={i.strip}><div className={i.track}>{[...t.marquee, ...t.marquee].map((m, n) => <span key={n}>{m} ◆</span>)}</div></div>
      <section className={i.saso}><div className={`${s.wrap} ${s.row}`}><div><h2>{t.saso[0]}</h2><p>{t.saso[1]}</p></div><a href="https://saso.gov.sa/en/about/sectors/product-safety/Documents/Inspection-and-Examination-EN.pdf#page=44" target="_blank" rel="noreferrer">{t.saso[2]}</a></div></section>
      <section className={`${s.wrap} ${s.pad} ${i.cols}`}>
        <div><p className={s.eyebrow}>{t.overview}</p><h2 className={i.statement}><Fill text={t.statement} /></h2><p>{t.about}</p></div>
        <div className={i.ask}><h3>{t.send}</h3><ul>{t.list.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>
      <section id="scope" className={i.dark}>
        <div className={`${s.wrap} ${i.head}`}><p className={s.eyebrow}>{t.scope}</p><h2>{t.what}</h2><p>{t.hover}</p></div>
        <div className={i.panels}>{t.main.map(([h, p], n) => (
          <article key={h} tabIndex={0}>
            <img src={px([9805551, 33998571, 30536324, 8986105][n])} alt="" loading="lazy" />
            <div><b>0{n + 1}</b><h3>{h}</h3><p>{p}</p></div>
          </article>
        ))}</div>
      </section>
      <section className={`${s.alt} ${s.pad}`}><div className={`${s.wrap} ${i.tiles}`}>{t.also.map(([h, p], n) => <a key={h} href={quote} className={s.reveal}><b>{String(n + 5).padStart(2, "0")}</b><h3>{h}</h3><p>{p}</p></a>)}</div></section>
      <section className={i.band}>
        <Film poster={36778676} src="32243438/13751412_1920_1080_50fps.mp4" />
        <div className={s.wrap}><h2>{t.find[0]}<br /><i>{t.find[1]}</i></h2><p>{t.ndt}</p><small>{t.illus}</small></div>
      </section>
      <section className={`${s.alt} ${s.pad}`}>
        <div className={s.wrap}><p className={s.eyebrow}>{t.how}</p><h2>{t.from}</h2>
          <ol className={i.steps}>{t.steps.map(([h, p], n) => <li key={h} className={s.reveal}><b>0{n + 1}</b><h3>{h}</h3><p>{p}</p></li>)}</ol>
        </div>
      </section>
      <section className={i.band}>
        <img className={i.bg} src={px(33998571)} alt="" loading="lazy" />
        <div className={s.wrap}><h2>{t.book[0]}<br /><i>{t.book[1]}</i></h2><div className={i.actions}><a className={i.btn} href={quote}>{t.cta}</a><a href="mailto:quality@utic-sa.com">quality@utic-sa.com</a></div></div>
      </section>
    </div>
  );
}
