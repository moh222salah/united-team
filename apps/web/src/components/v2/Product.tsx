import Fill from "./Fill";
import s from "./About.module.css";
import i from "./Inspection.module.css";
import c from "./Product.module.css";

const T = {
  en: {
    crumb: ["Home", "Services", "Product Certification"], eyebrow: "Service 02 · Product Certification", h1: ["Ready for the market.", "With proof."],
    lead: "Evidence that your product meets the technical regulation, standard or scheme your buyer and the market require, before it is placed on the market or supplied.",
    cta: "Request a Quotation", see: "See the 7 stages", cert: ["Certificate of conformity", "Demo · not a real certificate", "Sector", "Electrical", "Status", "Verifiable online"], illus: "Illustrative footage",
    chips: ["Building materials", "Doors & windows", "Textiles", "Footwear & leather", "Electrical & electronic equipment", "Batteries", "Machinery safety", "Pressure equipment", "Paints & adhesives", "Packaging, paper & cardboard", "Kitchen tools & appliances", "Auto spare parts", "PPE", "Child restraints & strollers"],
    overview: "Overview", statement: "A product is evaluated against its requirements. When it passes, a certificate of conformity is issued that buyers and regulators can verify.",
    about: "Product certification verifies that a product meets specified requirements, such as technical regulations, standards or the rules of a certification scheme. Manufacturers, importers and suppliers in Saudi Arabia use it to meet SASO and Gulf technical regulations for their product type.",
    send: "To start an application, send us", note: "4 items · we confirm scope before quoting", needs: ["Product name, model numbers, HS code and intended use", "Manufacturer and factory details", "The technical regulation or buyer requirement", "Available test reports and technical files"],
    proc: "Certification process", seven: ["Seven clear", "stages."], indep: "From application to surveillance. Every decision is made independently, by an authorised person, on the evidence.",
    steps: [["Application", "Product, manufacturer and technical data."], ["Review", "Complete, and within our scope."], ["Evaluation", "Documents, tests or inspection as the scheme requires."], ["Technical review", "Findings and evidence reviewed."], ["Decision", "Made independently by an authorised person."], ["Issuance", "Certificate issued once requirements are met."], ["Maintenance", "Surveillance where the scheme requires it."]],
    sectors: "Sectors & product categories", five: "Five sectors we certify.", incl: "Including products covered by Saudi technical regulations for building materials, textiles, electrical equipment, batteries, machinery safety, PPE and more.",
    bento: [["Construction & Building", "Building materials, doors and windows, and other construction products."], ["Chemical", "Paints, adhesives"], ["Textile", "Garments, footwear, leather"], ["Mechanical", "Machinery, auto spare parts"], ["Electrical", "Electronics, batteries"]],
    rulesLabel: "Certification rules", granted: "How certification is granted, and kept.",
    rules: [["Evaluation procedures", "Document review, on-site inspection, testing or other assessment methods, depending on the certification scheme, in line with procedures UTIC/P/7.4 and UTIC/P/7.5."], ["Rules for granting certification", "Granted only when all applicable requirements are fulfilled and the evaluation shows full compliance with the certification criteria."], ["Maintenance of certification", "Certified products are subject to periodic surveillance, where applicable, to confirm continued compliance."], ["Refusal of certification", "Certification may be refused if the product or applicant does not meet the required criteria during evaluation."], ["Scope extension or reduction", "Add or remove products, models or activities after a formal review."], ["Suspension", "Temporary, for non-compliance or misuse of the certificate."], ["Withdrawal", "If issues are not resolved during suspension, or for serious non-compliance."], ["Use of the certificate", "Only within its approved scope and validity, reproduced in full."]],
    start: ["Send the product details.", "We'll confirm the route."],
  },
  ar: {
    crumb: ["الرئيسية", "الخدمات", "شهادات المنتجات"], eyebrow: "الخدمة 02 · شهادات المنتجات", h1: ["جاهز للسوق.", "بالدليل."],
    lead: "دليل على أن منتجك يستوفي اللائحة الفنية أو المواصفة أو المخطط الذي يطلبه المشتري والسوق، قبل طرحه أو توريده.",
    cta: "اطلب عرض سعر", see: "المراحل السبع", cert: ["شهادة مطابقة", "نموذج · ليست شهادة حقيقية", "القطاع", "كهربائي", "الحالة", "قابلة للتحقق إلكترونيًا"], illus: "لقطات توضيحية",
    chips: ["مواد البناء", "الأبواب والنوافذ", "المنسوجات", "الأحذية والجلود", "المعدات الكهربائية والإلكترونية", "البطاريات", "سلامة الآلات", "معدات الضغط", "الدهانات واللواصق", "التغليف والورق والكرتون", "أدوات وأجهزة المطبخ", "قطع غيار السيارات", "معدات الوقاية الشخصية", "مقاعد وعربات الأطفال"],
    overview: "نظرة عامة", statement: "يُقيَّم المنتج مقابل متطلباته، وعند اجتيازه تصدر شهادة مطابقة يمكن للمشترين والجهات التنظيمية التحقق منها.",
    about: "تتحقق شهادة المنتج من استيفائه متطلبات محددة مثل اللوائح الفنية أو المواصفات أو قواعد مخطط الاعتماد. يستخدمها المصنّعون والمستوردون والموردون في السعودية لاستيفاء لوائح ساسو والخليج الفنية لنوع منتجهم.",
    send: "لبدء الطلب، أرسل لنا", note: "4 عناصر · نؤكد النطاق قبل التسعير", needs: ["اسم المنتج وأرقام الطرازات ورمز النظام المنسق والاستخدام المقصود", "بيانات الشركة المصنعة والمصنع", "اللائحة الفنية أو متطلب المشتري", "تقارير الاختبار والملفات الفنية المتاحة"],
    proc: "مسار الاعتماد", seven: ["سبع مراحل", "واضحة."], indep: "من الطلب إلى المراقبة. كل قرار يتخذه شخص مفوَّض باستقلالية بناءً على الأدلة.",
    steps: [["الطلب", "بيانات المنتج والمصنّع والبيانات الفنية."], ["المراجعة", "اكتمال الطلب ودخوله في نطاقنا."], ["التقييم", "مستندات أو اختبارات أو تفتيش حسب المخطط."], ["المراجعة الفنية", "مراجعة النتائج والأدلة."], ["القرار", "يتخذه شخص مفوَّض باستقلالية."], ["الإصدار", "تصدر الشهادة عند استيفاء المتطلبات."], ["المحافظة", "مراقبة دورية حيث يتطلب المخطط."]],
    sectors: "القطاعات وفئات المنتجات", five: "خمسة قطاعات نعتمدها.", incl: "تشمل منتجات تغطيها اللوائح الفنية السعودية لمواد البناء والمنسوجات والمعدات الكهربائية والبطاريات وسلامة الآلات ومعدات الوقاية وغيرها.",
    bento: [["التشييد والبناء", "مواد البناء والأبواب والنوافذ ومنتجات التشييد الأخرى."], ["الكيميائي", "الدهانات واللواصق"], ["النسيجي", "الملابس والأحذية والجلود"], ["الميكانيكي", "الآلات وقطع غيار السيارات"], ["الكهربائي", "الإلكترونيات والبطاريات"]],
    rulesLabel: "قواعد الاعتماد", granted: "كيف تُمنح الشهادة ويُحافظ عليها.",
    rules: [["إجراءات التقييم", "مراجعة المستندات أو التفتيش الميداني أو الاختبار أو طرق أخرى حسب المخطط، وفق الإجراءين UTIC/P/7.4 وUTIC/P/7.5."], ["قواعد المنح", "لا تُمنح إلا عند استيفاء جميع المتطلبات المنطبقة وإثبات التقييم للمطابقة الكاملة."], ["المحافظة على الشهادة", "تخضع المنتجات المعتمدة لمراقبة دورية حيثما ينطبق لتأكيد استمرار المطابقة."], ["رفض المنح", "يجوز الرفض إذا لم يستوفِ المنتج أو مقدم الطلب المعايير أثناء التقييم."], ["توسيع أو تقليص النطاق", "إضافة أو حذف منتجات أو طرازات أو أنشطة بعد مراجعة رسمية."], ["التعليق", "مؤقت، لعدم المطابقة أو إساءة استخدام الشهادة."], ["السحب", "عند عدم حل المشكلات أثناء التعليق، أو لعدم مطابقة جسيم."], ["استخدام الشهادة", "ضمن نطاقها وصلاحيتها فقط، وتُنسخ كاملة."]],
    start: ["أرسل بيانات المنتج.", "ونؤكد لك المسار."],
  },
};
const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;
const Film = ({ poster, src }: { poster: number; src: string }) => <video className={i.bg} autoPlay muted loop playsInline poster={px(poster)} src={`https://videos.pexels.com/video-files/${src}`} />;

export default function Product({ locale }: { locale: "en" | "ar" }) {
  const t = T[locale];
  const quote = `/${locale}/request-quotation`;
  return (
    <div className={s.page}>
      <section className={`${s.wrap} ${c.hero}`}>
        <div>
          <small><a href={`/${locale}`}>{t.crumb[0]}</a> / {t.crumb[1]} / {t.crumb[2]}</small>
          <p className={s.eyebrow}>{t.eyebrow}</p>
          <h1>{t.h1[0]}<br /><i>{t.h1[1]}</i></h1>
          <p>{t.lead}</p>
          <div className={i.actions}><a className={c.btn} href={quote}>{t.cta}</a><a href="#process">{t.see} ↓</a></div>
        </div>
        <div>
          <div className={c.media}><Film poster={5953716} src="38855473/16516891_720_1280_30fps.mp4" /><span className={s.scan} /><small>{t.illus}</small></div>
          <aside className={c.cert}>
            <b>{t.cert[0]}</b><mark>{t.cert[1]}</mark><strong dir="ltr">UTIC-PC-2026-0418</strong>
            <dl><div><dt>{t.cert[2]}</dt><dd>{t.cert[3]}</dd></div><div><dt>{t.cert[4]}</dt><dd>{t.cert[5]}</dd></div></dl>
          </aside>
        </div>
      </section>
      <div className={c.chips}>{[t.chips.slice(0, 7), t.chips.slice(7)].map((row, r) => <div key={r} className={i.track} style={r ? { animationDirection: "reverse" } : undefined}>{[...row, ...row].map((x, n) => <span key={n}>{x}</span>)}</div>)}</div>
      <section className={`${s.wrap} ${s.pad}`}>
        <div className={c.center}><p className={s.eyebrow}>{t.overview}</p><h2 className={i.statement}><Fill text={t.statement} /></h2><p>{t.about}</p></div>
        <h3>{t.send}</h3><small>{t.note}</small>
        <ol className={c.needs}>{t.needs.map((x, n) => <li key={x} className={s.reveal}><b>0{n + 1}</b>{x}</li>)}</ol>
      </section>
      <section id="process" className={c.process}>
        <div className={c.intro}>
          <Film poster={34718930} src="37533331/15902763_1920_1080_24fps.mp4" />
          <span className={s.scan} />
          <div><p className={s.eyebrow}>{t.proc}</p><h2>{t.seven[0]}<br /><i>{t.seven[1]}</i></h2><p>{t.indep}</p><small>{t.illus}</small></div>
        </div>
        <ol>{t.steps.map(([h, p], n) => <li key={h} className={s.reveal}><b>{n + 1}</b><div><h3>{h}</h3><p>{p}</p></div></li>)}</ol>
      </section>
      <section className={`${s.alt} ${s.pad}`}>
        <div className={s.wrap}>
          <p className={s.eyebrow}>{t.sectors}</p><h2>{t.five}</h2><p>{t.incl}</p>
          <div className={c.bento}>{t.bento.map(([h, p], n) => <a key={h} href={quote}><img src={px([13281427, 3735732, 6717035, 7568421, 34054464][n])} alt="" loading="lazy" /><span><b>0{n + 1}</b><h3>{h}</h3><em>{p}</em></span></a>)}</div>
        </div>
      </section>
      <section className={`${c.rules} ${s.pad}`}>
        <div className={s.wrap}><p className={s.eyebrow}>{t.rulesLabel}</p><h2>{t.granted}</h2>
          <div>{t.rules.map(([h, p], n) => <article key={h} className={s.reveal}><b>{n + 1}</b><h3>{h}</h3><p>{p}</p></article>)}</div>
        </div>
      </section>
      <section className={i.band}>
        <img className={i.bg} src={px(5953716)} alt="" loading="lazy" />
        <div className={s.wrap}><h2>{t.start[0]}<br /><i>{t.start[1]}</i></h2><div className={i.actions}><a className={i.btn} href={quote}>{t.cta}</a><a href="mailto:quality@utic-sa.com">quality@utic-sa.com</a></div></div>
      </section>
    </div>
  );
}
