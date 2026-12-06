import type { L } from "./i18n";

export type Sub = { slug: string; title: L; desc: L };
export type Service = {
  slug: string;
  code: string;
  std: string;
  title: L;
  summary: L;
  points: L[];
  subs: Sub[];
};

const s = (slug: string, en: string, ar: string, denLn: string, darLn: string): Sub => ({
  slug,
  title: { en, ar },
  desc: { en: denLn, ar: darLn },
});

const iso = (n: string, en: string, ar: string): Sub =>
  s(
    `iso-${n}`,
    `ISO ${n}`,
    `آيزو ${n}`,
    `${en}. Independent audit and certification of your management system against ISO ${n}.`,
    `${ar}. تدقيق مستقل ومنح شهادة لنظام الإدارة لديكم وفق المواصفة ISO ${n}.`
  );

export const services: Service[] = [
  {
    slug: "inspection",
    code: "01",
    std: "ISO/IEC 17020",
    title: { en: "Inspection", ar: "الفحص والتفتيش" },
    summary: {
      en: "Professional inspection services in accordance with ISO/IEC 17020.",
      ar: "خدمات فحص وتفتيش احترافية وفق المواصفة ISO/IEC 17020.",
    },
    points: [
      { en: "Independent, impartial third-party inspection", ar: "فحص مستقل ومحايد من طرف ثالث" },
      { en: "Qualified and competent inspectors", ar: "مفتشون مؤهلون ومختصون" },
      { en: "Clear, traceable inspection reports", ar: "تقارير فحص واضحة وقابلة للتتبّع" },
    ],
    subs: [
      s("lifting-equipment-inspection", "Lifting Equipment Inspection", "فحص معدات الرفع", "Thorough examination of cranes, hoists and lifting machinery.", "فحص شامل للرافعات والأوناش وآلات الرفع."),
      s("lifting-accessories-inspection", "Lifting Accessories Inspection", "فحص ملحقات الرفع", "Slings, shackles, hooks and other accessories checked for safe working load.", "فحص الأحبال والمشابك والخطاطيف وملحقات الرفع للتأكد من الحمل الآمن."),
      s("lifting-appliances-inspection", "Lifting Appliances Inspection", "فحص أجهزة الرفع", "Inspection of lifting appliances against applicable requirements.", "فحص أجهزة الرفع وفق المتطلبات المعمول بها."),
      s("earth-moving-equipment", "Earth Moving Equipment", "معدات الحفر والتحريك", "Condition and safety inspection of excavators, loaders and similar equipment.", "فحص الحالة والسلامة للحفارات والمعدات الثقيلة المماثلة."),
      s("scaffolding", "Scaffolding", "السقالات", "Inspection of scaffolding structures before and during use.", "فحص هياكل السقالات قبل الاستخدام وأثناءه."),
      s("pressure-equipment", "Pressure Equipment", "معدات الضغط", "Inspection of pressure vessels, boilers and associated systems.", "فحص أوعية الضغط والغلايات والأنظمة المرتبطة بها."),
      s("non-destructive-testing", "Non-Destructive Testing", "الفحص بالطرق غير الإتلافية", "NDT methods that assess integrity without damaging the asset.", "طرق فحص تقيّم سلامة الأصل دون إتلافه."),
      s("portable-appliances-testing", "Portable Appliances Testing", "فحص الأجهزة الكهربائية المتنقلة", "Electrical safety testing of portable appliances.", "اختبار السلامة الكهربائية للأجهزة المتنقلة."),
      s("pull-out-testing", "Pull Out Testing", "اختبار الاقتلاع", "Pull-out tests for anchors and fixings in construction works.", "اختبارات الاقتلاع للمثبّتات والأنكر في أعمال الإنشاء."),
      s("thermography-test", "Thermography Test", "الفحص بالتصوير الحراري", "Infrared thermography to detect thermal anomalies early.", "تصوير حراري بالأشعة تحت الحمراء لكشف الشذوذ الحراري مبكرًا."),
      s("racking-system-inspection", "Racking System Inspection", "فحص أنظمة الرفوف", "Inspection of warehouse racking for damage and load compliance.", "فحص رفوف المستودعات للتحقق من التلف ومطابقة الأحمال."),
      s("emergency-evacuation-plan", "Emergency Evacuation Plan", "خطة الإخلاء في الطوارئ", "Review and development support for emergency evacuation plans.", "مراجعة ودعم إعداد خطط الإخلاء في حالات الطوارئ."),
    ],
  },
  {
    slug: "product-certification",
    code: "02",
    std: "ISO/IEC 17065",
    title: { en: "Product Certification", ar: "اعتماد المنتجات" },
    summary: {
      en: "Product certification in accordance with ISO/IEC 17065.",
      ar: "منح شهادات المنتجات وفق المواصفة ISO/IEC 17065.",
    },
    points: [
      { en: "Evaluation against defined technical requirements", ar: "تقييم وفق متطلبات فنية محددة" },
      { en: "Transparent decision and surveillance process", ar: "عملية قرار ومتابعة شفافة" },
      { en: "Supports market access and customer confidence", ar: "تدعم الوصول للسوق وثقة العملاء" },
    ],
    subs: [
      s("certification-scope", "Certification Scope", "نطاق الاعتماد", "The product categories and requirements covered by UTIC certification.", "فئات المنتجات والمتطلبات التي يغطيها اعتماد UTIC."),
      s("certification-process", "Certification Process", "مراحل الاعتماد", "Application, evaluation, decision, issuance and surveillance.", "التقديم والتقييم والقرار والإصدار والمتابعة."),
      s("obligations-of-applicants-and-client", "Obligations of the Applicants and Client", "التزامات مقدّم الطلب والعميل", "What applicants and certified clients must do to obtain and keep certification.", "ما يجب على مقدّم الطلب والعميل الحاصل على الاعتماد الالتزام به."),
      s("rights-of-applicants-and-clients", "Rights of Applicants and Clients", "حقوق مقدّم الطلب والعميل", "Your rights, including confidentiality, impartiality, complaints and appeals.", "حقوقكم بما فيها السرية والحياد والشكاوى والتظلّم."),
    ],
  },
  {
    slug: "iso-certification-management-system",
    code: "03",
    std: "ISO/IEC 17021",
    title: { en: "ISO Management System Certification", ar: "شهادات أنظمة الإدارة (ISO)" },
    summary: {
      en: "ISO 9001, 14001, 45001, 50001, 13485, 14064 and 14067 certification pathways.",
      ar: "مسارات الاعتماد لمعايير ISO 9001 و14001 و45001 و50001 و13485 و14064 و14067.",
    },
    points: [
      { en: "Stage 1 and Stage 2 audits by competent auditors", ar: "تدقيق المرحلتين الأولى والثانية بواسطة مدققين مختصين" },
      { en: "Surveillance and recertification cycle", ar: "دورة متابعة وإعادة اعتماد" },
      { en: "Integrated audits across multiple standards", ar: "تدقيق متكامل لعدة معايير" },
    ],
    subs: [
      s("iso-certificates", "ISO Certificates", "شهادات ISO", "Overview of the ISO certificates UTIC issues and how they are maintained.", "نظرة على شهادات ISO التي تصدرها UTIC وكيفية الحفاظ عليها."),
      iso("9001", "Quality management", "إدارة الجودة"),
      iso("14001", "Environmental management", "الإدارة البيئية"),
      iso("45001", "Occupational health and safety", "الصحة والسلامة المهنية"),
      iso("50001", "Energy management", "إدارة الطاقة"),
      iso("13485", "Medical devices quality management", "إدارة جودة الأجهزة الطبية"),
      iso("14064", "Greenhouse gas quantification and verification", "قياس انبعاثات الغازات الدفيئة والتحقق منها"),
      iso("14067", "Carbon footprint of products", "البصمة الكربونية للمنتجات"),
      s("iso-certification-steps", "ISO Certification Steps", "خطوات الحصول على ISO", "From application and quotation to audit, decision and certificate issuance.", "من الطلب وعرض السعر حتى التدقيق والقرار وإصدار الشهادة."),
    ],
  },
  {
    slug: "calibration-testing",
    code: "04",
    std: "ISO/IEC 17025",
    title: { en: "Calibration & Testing", ar: "المعايرة والاختبار" },
    summary: {
      en: "Accuracy, reliability and compliance through calibration and testing in accordance with ISO/IEC 17025.",
      ar: "دقة وموثوقية ومطابقة عبر خدمات المعايرة والاختبار وفق ISO/IEC 17025.",
    },
    points: [
      { en: "Accurate measurements you can trust", ar: "قياسات دقيقة يمكن الوثوق بها" },
      { en: "Traceable results and clear certificates", ar: "نتائج قابلة للتتبّع وشهادات واضحة" },
    ],
    subs: [],
  },
  {
    slug: "proficiency-testing",
    code: "05",
    std: "ISO/IEC 17043",
    title: { en: "Proficiency Testing", ar: "اختبارات الكفاءة" },
    summary: {
      en: "Competence and comparison testing support for technical performance.",
      ar: "دعم اختبارات الكفاءة والمقارنة لقياس الأداء الفني.",
    },
    points: [
      { en: "Inter-laboratory comparison programmes", ar: "برامج مقارنة بين المختبرات" },
      { en: "Objective view of technical performance", ar: "رؤية موضوعية للأداء الفني" },
    ],
    subs: [],
  },
  {
    slug: "training",
    code: "06",
    std: "Training",
    title: { en: "Training", ar: "التدريب" },
    summary: {
      en: "Professional training programmes that strengthen readiness and continual improvement.",
      ar: "برامج تدريب احترافية تعزّز الجاهزية والتحسين المستمر.",
    },
    points: [
      { en: "Standards awareness and auditor skills", ar: "التوعية بالمعايير ومهارات التدقيق" },
      { en: "Practical, role-based programmes", ar: "برامج عملية مبنية على الأدوار" },
    ],
    subs: [],
  },
];

export type Industry = { slug: string; title: L; summary: L; detail: L };
export const industries: Industry[] = [
  {
    slug: "chemical",
    title: { en: "Chemical", ar: "الكيميائي" },
    summary: { en: "Ensures products meet applicable safety, quality and regulatory requirements.", ar: "التأكد من مطابقة المنتجات لمتطلبات السلامة والجودة واللوائح المعمول بها." },
    detail: { en: "Through laboratory analysis and conformity assessment, we help chemical producers and importers demonstrate that their products comply with applicable safety, quality, and regulatory requirements.", ar: "من خلال التحليل المخبري وتقييم المطابقة، نساعد منتجي ومستوردي المواد الكيميائية على إثبات مطابقة منتجاتهم لمتطلبات السلامة والجودة واللوائح المعمول بها." },
  },
  {
    slug: "textile",
    title: { en: "Textile", ar: "المنسوجات" },
    summary: { en: "Inspection, testing and evaluation of textile products against quality standards.", ar: "فحص واختبار وتقييم منتجات المنسوجات وفق معايير الجودة." },
    detail: { en: "We provide inspection, testing, and evaluation services for textile products to verify compliance with quality standards and technical requirements, helping improve product quality and strengthen customer and consumer confidence.", ar: "نقدّم خدمات الفحص والاختبار والتقييم لمنتجات المنسوجات للتحقق من مطابقتها لمعايير الجودة والمتطلبات الفنية، بما يرفع جودة المنتج ويعزّز ثقة العملاء والمستهلكين." },
  },
  {
    slug: "construction-building",
    title: { en: "Construction and Building", ar: "الإنشاءات والبناء" },
    summary: { en: "Testing, inspection and certification to demonstrate compliance with Saudi regulations.", ar: "اختبار وفحص واعتماد لإثبات المطابقة للوائح والمعايير السعودية." },
    detail: { en: "We help organizations demonstrate compliance with Saudi regulations and standards through testing, inspection, and certification services, enabling market access and enhancing customer confidence.", ar: "نساعد الجهات على إثبات مطابقتها للوائح والمعايير السعودية عبر خدمات الاختبار والفحص والاعتماد، بما يتيح الوصول للسوق ويعزّز ثقة العملاء." },
  },
  {
    slug: "mechanical",
    title: { en: "Mechanical", ar: "الميكانيكي" },
    summary: { en: "Demonstrate compliance, improve product quality and access the market with confidence.", ar: "إثبات المطابقة وتحسين جودة المنتج والوصول للسوق بثقة." },
    detail: { en: "Helping organizations demonstrate compliance, improve product quality, and access the market with confidence across mechanical equipment and systems.", ar: "نساعد الجهات على إثبات المطابقة وتحسين جودة المنتجات والوصول للسوق بثقة في مجال المعدات والأنظمة الميكانيكية." },
  },
  {
    slug: "electrical",
    title: { en: "Electrical", ar: "الكهربائي" },
    summary: { en: "Support for electrical equipment, appliances and technical requirements.", ar: "دعم المعدات والأجهزة الكهربائية والمتطلبات الفنية." },
    detail: { en: "Support for electrical equipment, appliances, and technical requirements, from safety testing to certification.", ar: "دعم المعدات والأجهزة الكهربائية والمتطلبات الفنية، من اختبارات السلامة وحتى الاعتماد." },
  },
];

export type AboutPage = { slug: string; title: L; body: L[] };
export const aboutPages: AboutPage[] = [
  { slug: "vision", title: { en: "Vision", ar: "الرؤية" }, body: [{ en: "To be the most trusted conformity assessment partner in the region, known for impartial judgement and technical excellence.", ar: "أن نكون الشريك الأكثر ثقة في تقييم المطابقة بالمنطقة، ومعروفين بالحياد والتميّز الفني." }] },
  { slug: "mission", title: { en: "Mission", ar: "الرسالة" }, body: [{ en: "To deliver impartial, competent and transparent inspection and certification services that protect people, assets and the environment.", ar: "تقديم خدمات فحص واعتماد محايدة وكفؤة وشفافة تحمي الأفراد والأصول والبيئة." }] },
  { slug: "values", title: { en: "Values", ar: "القيم" }, body: [
    { en: "Impartiality — independence, objectivity and fairness in every activity.", ar: "الحياد — الاستقلالية والموضوعية والعدالة في كل نشاط." },
    { en: "Transparency — openness, clarity and accountability in processes and decisions.", ar: "الشفافية — الوضوح والمساءلة في العمليات والقرارات." },
    { en: "Integrity — honesty, ethics and professionalism in every action.", ar: "النزاهة — الأمانة والأخلاق والمهنية في كل تصرّف." },
    { en: "Competence — technical expertise, skill and continual development.", ar: "الكفاءة — الخبرة الفنية والمهارة والتطوير المستمر." },
  ] },
  { slug: "impartiality-statement", title: { en: "Impartiality Statement", ar: "بيان الحياد" }, body: [{ en: "UTIC is committed to impartiality. Commercial, financial or other pressures must never compromise the objectivity of any inspection or certification decision.", ar: "تلتزم UTIC بالحياد. ولا يجوز لأي ضغوط تجارية أو مالية أو غيرها أن تمسّ موضوعية أي قرار فحص أو اعتماد." }] },
  { slug: "fees-pricing-policy", title: { en: "Fees & Pricing Policy", ar: "سياسة الرسوم والأسعار" }, body: [{ en: "Fees are based on the actual scope, complexity, sites and resources required, and are communicated in a clear written quotation before work begins.", ar: "تُحدَّد الرسوم بحسب النطاق الفعلي والتعقيد والمواقع والموارد المطلوبة، وتُبلَّغ في عرض سعر مكتوب وواضح قبل بدء العمل." }] },
  { slug: "complaints-and-appeals-process", title: { en: "Complaints and Appeals Process", ar: "إجراءات الشكاوى والتظلّم" }, body: [{ en: "Any client or stakeholder may submit a complaint or appeal. Each case is received, reviewed independently of those involved, and answered in writing.", ar: "يحق لأي عميل أو طرف معني تقديم شكوى أو تظلّم. تُستلم كل حالة وتُراجع بمعزل عن المعنيين بها ويُرد عليها كتابةً." }] },
];

export const steps: { title: L; text: L }[] = [
  { title: { en: "Choose the service area", ar: "اختر مجال الخدمة" }, text: { en: "Find the right service for your business and begin your journey toward quality, safety and compliance.", ar: "حدّد الخدمة المناسبة لنشاطك وابدأ رحلتك نحو الجودة والسلامة والمطابقة." } },
  { title: { en: "Share the technical scope", ar: "شارك النطاق الفني" }, text: { en: "Describe your technical requirements so we can identify the most suitable scope of work.", ar: "صِف متطلباتك الفنية لنحدّد النطاق الأنسب للعمل." } },
  { title: { en: "Review & assignment", ar: "المراجعة والإسناد" }, text: { en: "Our experts review your request and assign it to the appropriate technical team.", ar: "يراجع خبراؤنا طلبك ويُسنَد إلى الفريق الفني المناسب." } },
  { title: { en: "Receive a clear quotation", ar: "استلم عرض سعر واضحًا" }, text: { en: "Get a detailed quotation with scope, timeline and pricing.", ar: "احصل على عرض تفصيلي بالنطاق والمدة والسعر." } },
];

export const principles: { title: L; text: L }[] = [
  { title: { en: "Impartiality", ar: "الحياد" }, text: { en: "Independence, objectivity and fairness in all activities.", ar: "استقلالية وموضوعية وعدالة في جميع الأنشطة." } },
  { title: { en: "Transparency", ar: "الشفافية" }, text: { en: "Openness, clarity and accountability in processes and decisions.", ar: "وضوح ومساءلة في العمليات والقرارات." } },
  { title: { en: "Integrity", ar: "النزاهة" }, text: { en: "Honesty, ethics and professionalism in every action.", ar: "أمانة وأخلاق ومهنية في كل تصرّف." } },
  { title: { en: "Competence", ar: "الكفاءة" }, text: { en: "Technical expertise, skill and continual development.", ar: "خبرة فنية ومهارة وتطوير مستمر." } },
];

export type Article = { slug: string; category: string; title_ar: string; title_en: string; excerpt_ar: string; excerpt_en: string; body_ar?: string; body_en?: string };
export const fallbackArticles: Article[] = [
  { slug: "certification-rules", category: "trust", title_en: "Certification Rules", title_ar: "قواعد منح الشهادات", excerpt_en: "How UTIC grants, maintains, suspends and withdraws certificates.", excerpt_ar: "كيف تمنح UTIC الشهادات وتحافظ عليها وتعلّقها وتسحبها." },
  { slug: "standards-regulations", category: "standards", title_en: "Standards & Regulations", title_ar: "المعايير واللوائح", excerpt_en: "The international standards and Saudi regulations behind our services.", excerpt_ar: "المعايير الدولية واللوائح السعودية التي تستند إليها خدماتنا." },
  { slug: "product-certification-process", category: "process", title_en: "Product Certification Process", title_ar: "مراحل إصدار شهادة المنتج", excerpt_en: "From application and evaluation to decision and surveillance.", excerpt_ar: "من تقديم الطلب والتقييم حتى القرار والمتابعة." },
  { slug: "client-rights-obligations", category: "trust", title_en: "Client Rights & Obligations", title_ar: "حقوق العملاء والتزاماتهم", excerpt_en: "What clients can expect from UTIC and what UTIC expects from clients.", excerpt_ar: "ما يتوقعه العميل من UTIC وما تتوقعه UTIC من العميل." },
];

export const faqs: { q: L; a: L }[] = [
  { q: { en: "How do I request a quotation?", ar: "كيف أطلب عرض سعر؟" }, a: { en: "Use the Request Quotation page. Describe the service, scope, sites and standard involved and our technical team will reply with a quotation based on your actual scope.", ar: "استخدم صفحة طلب عرض السعر وصِف الخدمة والنطاق والمواقع والمعيار المعني، وسيرد فريقنا الفني بعرض سعر مبني على نطاقك الفعلي." } },
  { q: { en: "What is the difference between inspection and certification?", ar: "ما الفرق بين التفتيش والاعتماد؟" }, a: { en: "Inspection examines a specific item, installation or activity against requirements at a point in time. Certification confirms that a product, process, service or management system conforms to a standard and keeps conforming, usually through periodic surveillance.", ar: "التفتيش يفحص عنصرًا أو تركيبًا أو نشاطًا محددًا وفق المتطلبات في لحظة معينة، أما الاعتماد فيؤكد مطابقة منتج أو عملية أو خدمة أو نظام إدارة لمعيار واستمرار هذه المطابقة، عادةً بمتابعة دورية." } },
  { q: { en: "Which ISO management system standards can you certify?", ar: "ما معايير ISO لأنظمة الإدارة التي يمكنكم اعتمادها؟" }, a: { en: "ISO 9001, 14001, 45001, 50001, 13485, 14064 and 14067.", ar: "ISO 9001 و14001 و45001 و50001 و13485 و14064 و14067." } },
  { q: { en: "How can I check that a certificate is genuine?", ar: "كيف أتأكد أن الشهادة أصلية؟" }, a: { en: "Enter the certificate number on the Verify page. If a certificate cannot be confirmed, contact us and we will check it for you.", ar: "أدخل رقم الشهادة في صفحة التحقق. وإن تعذّر التأكد منها فتواصل معنا وسنتحقق لك." } },
  { q: { en: "How do you keep decisions impartial?", ar: "كيف تحافظون على حياد قراراتكم؟" }, a: { en: "Assessment and final decision are separated, and we do not offer services that would compromise independence. Complaints and appeals can be raised at any time.", ar: "نفصل بين التقييم والقرار النهائي، ولا نقدّم خدمات تمس الاستقلالية، ويمكن رفع الشكاوى والتظلمات في أي وقت." } },
  { q: { en: "Can you train my team?", ar: "هل تدرّبون فريقي؟" }, a: { en: "Yes. We run courses on standards, auditing, inspection and laboratory practice. Tell us your team's level and goals and we will propose a programme.", ar: "نعم، نقدّم دورات في المواصفات والتدقيق والتفتيش وممارسات المختبرات. أخبرنا بمستوى فريقك وأهدافه وسنقترح برنامجًا مناسبًا." } },
];
