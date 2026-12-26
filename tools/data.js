/* Content model. Every collection carries both languages; index.html carries the English copy of static strings (UI.ar holds their Arabic). */
(function () {
  var L = function (en, ar) { return { en: en, ar: ar }; };

  var inspection = [
    L("Lifting Equipment", "معدات الرفع"), L("Lifting Accessories", "ملحقات الرفع"), L("Lifting Appliances", "أجهزة الرفع"),
    L("Earth Moving Equipment", "معدات الحفر والتسوية"), L("Scaffolding", "السقالات"), L("Pressure Equipment", "معدات الضغط"),
    L("Non-Destructive Testing", "الفحص بدون إتلاف"), L("Portable Appliances Testing", "فحص الأجهزة المحمولة"), L("Pull Out Testing", "اختبار الشد (Pull Out)"),
    L("Thermography Test", "الفحص بالتصوير الحراري"), L("Racking System Inspection", "تفتيش أنظمة الرفوف"), L("Emergency Evacuation Plan", "خطة الإخلاء في الطوارئ")
  ];
  var product = [
    L("Certification Scope", "نطاق الاعتماد"), L("Certification Process", "مراحل الاعتماد"),
    L("Obligations of the Applicants and Client", "التزامات مقدّمي الطلب والعميل"), L("Rights of Applicants and Clients", "حقوق مقدّمي الطلب والعملاء")
  ];
  var iso = [
    L("ISO Certificates", "شهادات ISO"), L("ISO 9001 · Quality", "ISO 9001 · الجودة"), L("ISO 14001 · Environment", "ISO 14001 · البيئة"),
    L("ISO 45001 · Health & Safety", "ISO 45001 · الصحة والسلامة"), L("ISO 50001 · Energy", "ISO 50001 · الطاقة"), L("ISO 13485 · Medical Devices", "ISO 13485 · الأجهزة الطبية"),
    L("ISO 14064 · GHG", "ISO 14064 · الغازات الدفيئة"), L("ISO 14067 · Carbon Footprint", "ISO 14067 · البصمة الكربونية"), L("ISO Certification Steps", "خطوات الاعتماد (ISO)")
  ];

  window.UTIC_DATA = {
    services: [
      { id: "inspection", n: "01", std: "ISO/IEC 17020", icon: "i-inspect", size: "xl",
        t: L("Inspection", "التفتيش"),
        p: L("Independent inspection of lifting, pressure and earth-moving equipment, scaffolding, racking and more, against applicable codes and requirements.", "تفتيش مستقل لمعدات الرفع والضغط والحفر والسقالات وأنظمة الرفوف وغيرها وفق الأكواد والاشتراطات المعمول بها."),
        subs: inspection },
      { id: "product", n: "02", std: "ISO/IEC 17065", icon: "i-badge", size: "m",
        t: L("Product Certification", "اعتماد المنتجات"),
        p: L("Evaluation and certification of products, processes and services against standards and technical regulations.", "تقييم واعتماد المنتجات والعمليات والخدمات وفق المواصفات واللوائح الفنية."),
        subs: product },
      { id: "iso", n: "03", std: "ISO 9001 · 14001 · 45001 · 50001 · 13485 · 14064 · 14067", icon: "i-shield", size: "dark",
        t: L("ISO Certification Management System", "اعتماد أنظمة الإدارة (ISO)"),
        p: L("Certification of quality, environmental, health and safety, energy, medical-device and greenhouse-gas management systems.", "اعتماد أنظمة إدارة الجودة والبيئة والصحة والسلامة والطاقة والأجهزة الطبية والغازات الدفيئة."),
        subs: iso },
      { id: "calibration", n: "04", std: "ISO/IEC 17025", icon: "i-gauge", size: "m",
        t: L("Calibration & Testing", "المعايرة والاختبار"),
        p: L("Traceable calibration and reliable laboratory testing that give measurements you can stand behind.", "معايرة قابلة للتتبع واختبارات مخبرية موثوقة تمنحك قياسات تستطيع الدفاع عنها."),
        subs: [L("Traceable calibration", "معايرة قابلة للتتبع"), L("Laboratory testing", "اختبارات مخبرية"), L("Test reports", "تقارير الاختبار")] },
      { id: "proficiency", n: "05", std: "PT", icon: "i-flask", size: "m",
        t: L("Proficiency Testing", "اختبارات الكفاءة"),
        p: L("Inter-laboratory comparison programmes that let laboratories benchmark performance and prove ongoing competence.", "برامج مقارنة بين المختبرات تتيح قياس الأداء وإثبات الكفاءة المستمرة."),
        subs: [L("Inter-laboratory comparisons", "مقارنات بين المختبرات"), L("Performance benchmarking", "قياس الأداء")] },
      { id: "training", n: "06", std: "ACADEMY", icon: "i-cap", size: "m",
        t: L("Training", "التدريب"),
        p: L("Practical courses on standards, auditing, inspection and laboratory practice for teams building in-house competence.", "دورات عملية في المواصفات والتدقيق والتفتيش وممارسات المختبرات لفرق تبني كفاءتها الداخلية."),
        subs: [L("Standards awareness", "التوعية بالمواصفات"), L("Internal auditor courses", "دورات المدقق الداخلي"), L("Inspection & lab practice", "التفتيش وممارسات المختبر")] }
    ],

    industries: [
      { id: "chemical", icon: "i-flask", t: L("Chemical", "الكيماويات"),
        p: L("Assurance for chemical products and the facilities that make, store and move them, from raw-material conformity to safe handling.", "ضمان للمنتجات الكيماوية والمنشآت التي تنتجها وتخزّنها وتنقلها، من مطابقة المواد الخام إلى سلامة التداول."),
        c: [L("Product & raw-material testing", "اختبار المنتجات والمواد الخام"), L("Storage & handling inspection", "تفتيش التخزين والتداول"), L("Management-system certification", "اعتماد أنظمة الإدارة")] },
      { id: "textile", icon: "i-layers", t: L("Textile", "المنسوجات"),
        p: L("Conformity evidence for fibres, fabrics and finished goods that must satisfy buyers, regulators and end users.", "أدلة مطابقة للألياف والأقمشة والمنتجات النهائية التي يجب أن ترضي المشتري والجهة التنظيمية والمستخدم."),
        c: [L("Fabric & garment testing", "اختبار الأقمشة والملابس"), L("Product certification", "اعتماد المنتجات"), L("Quality-system certification", "اعتماد أنظمة الجودة")] },
      { id: "construction", icon: "i-build", t: L("Construction & Building", "الإنشاءات والمباني"),
        p: L("Independent checks on materials, equipment and installations so projects are safe, compliant and to specification.", "فحوص مستقلة للمواد والمعدات والتركيبات لتكون المشاريع آمنة ومطابقة ومنفّذة وفق المواصفات."),
        c: [L("Construction-material testing", "اختبار مواد البناء"), L("Lifting & scaffolding inspection", "تفتيش الرفع والسقالات"), L("Health & safety certification", "اعتماد الصحة والسلامة")] },
      { id: "mechanical", icon: "i-cog", t: L("Mechanical", "الميكانيكا"),
        p: L("Inspection, calibration and certification for machinery, pressure and lifting equipment and the plants that depend on them.", "تفتيش ومعايرة واعتماد للآلات ومعدات الضغط والرفع والمصانع التي تعتمد عليها."),
        c: [L("Equipment inspection", "تفتيش المعدات"), L("Instrument calibration", "معايرة الأجهزة"), L("Product certification", "اعتماد المنتجات")] },
      { id: "electrical", icon: "i-bolt", t: L("Electrical", "الكهرباء"),
        p: L("Verification of electrical products and installations against safety and performance requirements, backed by traceable measurement.", "التحقق من المنتجات والتركيبات الكهربائية وفق متطلبات السلامة والأداء بقياس قابل للتتبع."),
        c: [L("Electrical product testing", "اختبار المنتجات الكهربائية"), L("Portable appliance testing", "فحص الأجهزة المحمولة"), L("Thermography", "التصوير الحراري")] },
      { id: "request", icon: "i-plus", t: L("Sector request", "طلب قطاع"),
        p: L("Your sector isn't listed? Tell us about your product, process or site and we will say honestly whether and how we can help.", "قطاعك غير مدرج؟ أخبرنا عن منتجك أو عمليتك أو موقعك وسنوضح لك بصراحة إن كان بإمكاننا المساعدة وكيف."),
        c: [L("Scoping consultation", "استشارة تحديد النطاق")] }
    ],

    about: [
      { id: "vision", t: L("Vision", "الرؤية"), p: L("To be the region's most trusted name in conformity assessment, where a UTIC mark is accepted without second questions.", "أن نكون الاسم الأكثر ثقة في تقييم المطابقة بالمنطقة، بحيث يُقبل ختم UTIC دون أسئلة إضافية.") },
      { id: "mission", t: L("Mission", "الرسالة"), p: L("To give organizations independent, accurate and timely assurance that helps them meet requirements, reduce risk and compete with confidence.", "أن نمنح المنشآت ضمانًا مستقلًا ودقيقًا وفي الوقت المناسب يساعدها على استيفاء المتطلبات وتقليل المخاطر والمنافسة بثقة.") },
      { id: "values", t: L("Values", "القيم"), p: L("Impartiality, transparency, integrity and competence guide every assessment we perform and every decision we take.", "الحياد والشفافية والنزاهة والكفاءة هي ما يوجّه كل تقييم نجريه وكل قرار نتخذه.") },
      { id: "impartiality", t: L("Impartiality Statement", "بيان الحياد"), p: L("Our decisions rest on evidence and the applicable standard, never on commercial, financial or personal pressure. Assessment and final decision are separated, and we do not offer services that would compromise independence.", "قراراتنا تستند إلى الأدلة والمعيار المطبّق، وليس إلى أي ضغط تجاري أو مالي أو شخصي. نفصل بين التقييم والقرار النهائي ولا نقدّم خدمات تمس الاستقلالية.") },
      { id: "fees", t: L("Fees & Pricing Policy", "سياسة الرسوم والأسعار"), p: L("Fees are quoted from your actual service scope, with no hidden steps. Share the technical scope and receive a clear quotation covering scope, timeline and price.", "تُحدَّد الرسوم من نطاق خدمتك الفعلي دون خطوات خفية. شارك النطاق الفني لتصلك عرض سعر واضح يغطي النطاق والمدة والسعر.") },
      { id: "complaints", t: L("Complaints and Appeals Process", "إجراءات الشكاوى والتظلمات"), p: L("Anyone may raise a complaint or appeal a decision at any time. Each is acknowledged, reviewed independently of the people involved, and answered in writing.", "يحق لأي طرف رفع شكوى أو التظلم من قرار في أي وقت. يتم استلامها ومراجعتها بمعزل عن المعنيين بها والرد كتابيًا.") }
    ],

    principles: [
      { t: L("Impartiality", "الحياد"), p: L("Evidence and the standard decide, never commercial or personal pressure.", "الأدلة والمعيار هما من يقرر، وليس أي ضغط تجاري أو شخصي."), icon: "i-scale" },
      { t: L("Transparency", "الشفافية"), p: L("Clients see the scope, the method and the basis of every decision.", "يرى العميل النطاق والمنهجية وأساس كل قرار."), icon: "i-eye" },
      { t: L("Integrity", "النزاهة"), p: L("We report what we find and protect client confidentiality.", "نُبلغ بما نجده ونحمي سرية العميل."), icon: "i-lock" },
      { t: L("Competence", "الكفاءة"), p: L("Qualified assessors, calibrated equipment, controlled methods.", "مقيّمون مؤهلون ومعدات معايَرة وأساليب مضبوطة."), icon: "i-star" }
    ],

    steps: [
      { t: L("Understand", "فهم الاحتياج"), p: L("Discuss the item, location, objective and applicable requirements.", "مناقشة العنصر والموقع والهدف والمتطلبات المطبقة.") },
      { t: L("Define", "تحديد النطاق"), p: L("Confirm scope, method, information and any prerequisites.", "تأكيد النطاق والمنهج والمعلومات والمتطلبات المسبقة.") },
      { t: L("Coordinate", "التنسيق"), p: L("Align timing, access, contacts and required documentation.", "تنسيق المواعيد وإمكانية الوصول وجهات الاتصال والمستندات المطلوبة.") },
      { t: L("Evaluate", "التقييم الفني"), p: L("Perform the agreed technical activities and record relevant evidence.", "تنفيذ الأنشطة الفنية المتفق عليها وتسجيل الأدلة ذات الصلة.") },
      { t: L("Report", "إصدار النتائج"), p: L("Communicate the outcome, scope and applicable limitations.", "توضيح النتيجة والنطاق والحدود المطبقة.") }
    ],

    insights: [
      { tag: L("Guide", "دليل"), href: "#faq", t: L("Inspection, testing or certification: which route do you need?", "التفتيش أم الاختبار أم التصديق: أي مسار تحتاج؟"), p: L("Understand what each activity demonstrates and how to define your requirement.", "افهم ما الذي يثبته كل نشاط وكيف تحدد متطلباتك بدقة.") },
      { tag: L("Preparation", "الاستعداد"), href: "#process", t: L("Preparing for a product certification evaluation", "الاستعداد لتقييم تصديق المنتجات"), p: L("Bring the product details, applicable regulation, technical file and relevant test information together.", "جهّز بيانات المنتج واللائحة المطبقة والملف الفني ومعلومات الاختبارات ذات الصلة.") },
      { tag: L("Technical note", "معلومة فنية"), href: "#contact", t: L("Why traceability matters in measurement", "لماذا تهم قابلية التتبّع في القياس؟"), p: L("Clear records and traceable calibration strengthen confidence in measurement results.", "السجلات الواضحة والمعايرة القابلة للتتبّع تعززان الثقة في نتائج القياس.") },
      { tag: L("Trust", "ثقة"), href: "#commitments", t: L("How impartiality is kept in practice", "كيف يُحفظ الحياد عمليًا"), p: L("Separation of assessment and decision, explained.", "الفصل بين التقييم والقرار، موضحًا.") }
    ],

    capabilities: [
      { n: "01–04", t: L("Lifting & access equipment", "معدات الرفع والوصول"), p: L("Lifting equipment, lifting accessories, lifting appliances and earth-moving equipment.", "معدات الرفع وملحقات الرفع وأجهزة الرفع ومعدات تحريك التربة.") },
      { n: "05–08", t: L("Structures & pressure systems", "المنشآت وأنظمة الضغط"), p: L("Scaffolding, pressure equipment, racking systems and related installation checks.", "السقالات ومعدات الضغط وأنظمة الأرفف وفحوصات التركيبات ذات الصلة.") },
      { n: "09–12", t: L("Testing & diagnostics", "الاختبارات والتشخيص الفني"), p: L("Non-destructive testing, portable appliance testing, pull-out testing and thermography.", "الاختبارات غير الإتلافية واختبارات الأجهزة المحمولة واختبارات الاقتلاع والتصوير الحراري.") },
      { n: "ISO", t: L("Management-system standards", "معايير أنظمة الإدارة"), p: L("ISO 9001, 14001, 45001, 50001, 13485, 14064 and 14067 are referenced in UTIC's published service information.", "تشير معلومات خدمات UTIC المنشورة إلى ISO 9001 و14001 و45001 و50001 و13485 و14064 و14067.") }
    ],

    framework: [
      { k: L("Scope", "النطاق"), icon: "i-target", t: L("Defined requirements", "متطلبات محددة"), p: L("Clarify the applicable criteria, boundaries, locations and intended use before work begins.", "تحديد المعايير المطبقة والحدود والمواقع والغرض من الخدمة قبل بدء العمل.") },
      { k: L("Method", "المنهج"), icon: "i-gauge", t: L("Suitable methods", "منهجيات مناسبة"), p: L("Select an appropriate technical route and evaluation method for the specific scope.", "اختيار المسار الفني وطريقة التقييم المناسبة لنطاق العمل المحدد.") },
      { k: L("Evidence", "الدليل"), icon: "i-doc", t: L("Traceable evidence", "أدلة قابلة للتتبع"), p: L("Maintain clear records, observations and technical information that support the outcome.", "الحفاظ على سجلات وملاحظات ومعلومات فنية واضحة تدعم النتيجة.") },
      { k: L("Outcome", "النتيجة"), icon: "i-check", t: L("Clear conclusions", "استنتاجات واضحة"), p: L("Communicate results and any limitations in a structured, understandable way.", "عرض النتائج وأي حدود أو تحفظات بطريقة منظمة وسهلة الفهم.") }
    ],

    faq: [
      { q: L("How do I start a service request?", "كيف أبدأ طلب خدمة؟"), a: L("Contact UTIC with the service you need, the item or activity to be assessed, its location, relevant requirements and any available technical documents. The team can then review the request and clarify next steps.", "تواصل مع UTIC وحدد الخدمة المطلوبة والعنصر أو النشاط المراد تقييمه وموقعه والمتطلبات ذات الصلة وأي مستندات فنية متاحة. بعد ذلك يمكن للفريق مراجعة الطلب وتوضيح الخطوات التالية.") },
      { q: L("What is the difference between inspection and certification?", "ما الفرق بين التفتيش والتصديق؟"), a: L("Inspection evaluates a defined item, installation or activity against specified requirements. Certification is a formal attestation that a product, process, service or management system meets applicable certification requirements within a defined scope.", "يقيّم التفتيش عنصرًا أو تركيبًا أو نشاطًا محددًا في ضوء متطلبات معلومة. أما التصديق فهو إقرار رسمي بأن منتجًا أو عملية أو خدمة أو نظام إدارة يستوفي متطلبات التصديق المطبقة ضمن نطاق محدد.") },
      { q: L("Does the INSP 0131 listing cover every UTIC service?", "هل يشمل تسجيل INSP 0131 جميع خدمات UTIC؟"), a: L("No. The published SASO directory entry displays specific service classifications. A directory reference must not be read as blanket authorization or accreditation for every service. Please consult the official record and contact UTIC about the exact scope you require.", "لا. يعرض قيد الهيئة السعودية للمواصفات تصنيفات خدمية محددة. ولا ينبغي تفسير مرجع التسجيل باعتباره تفويضًا أو اعتمادًا شاملًا لكل الخدمات. يرجى الرجوع إلى السجل الرسمي والتواصل مع UTIC بشأن النطاق المطلوب تحديدًا.") },
      { q: L("How can I request certificate confirmation?", "كيف أطلب تأكيد صحة شهادة؟"), a: L("Email the certificate number and a copy of the document to quality@utic-sa.com. The team can review the details and advise on the appropriate confirmation route.", "أرسل رقم الشهادة ونسخة من المستند إلى quality@utic-sa.com. يمكن للفريق مراجعة البيانات وإرشادك إلى طريقة التأكيد المناسبة.") },
      { q: L("Which ISO standards are referenced in UTIC service information?", "ما معايير ISO المذكورة في معلومات خدمات UTIC؟"), a: L("UTIC's published service information references ISO 9001, ISO 14001, ISO 45001, ISO 50001, ISO 13485, ISO 14064 and ISO 14067. The applicable scope and certification route should be confirmed for each request.", "تشير معلومات خدمات UTIC المنشورة إلى ISO 9001 وISO 14001 وISO 45001 وISO 50001 وISO 13485 وISO 14064 وISO 14067. ويجب تأكيد النطاق ومسار التصديق المطبق لكل طلب.") },
      { q: L("Can you train my team?", "هل تدرّبون فريقي؟"), a: L("Yes. We run courses on standards, auditing, inspection and laboratory practice. Tell us your team's level and goals and we will propose a programme.", "نعم، نقدّم دورات في المواصفات والتدقيق والتفتيش وممارسات المختبرات. أخبرنا بمستوى فريقك وأهدافه وسنقترح برنامجًا.") }
    ],
    nav: [
      { id: "home", href: "#home", t: L("Home", "الرئيسية") },
      { id: "about", href: "#about", t: L("About Us", "من نحن"), blurb: L("Explore UTIC's purpose, values, impartiality and transparent fee principles.", "تعرّف على غاية UTIC وقيمها وحيادها ومبادئ الرسوم الشفافة."), mega: "about" },
      { id: "services", href: "#services", t: L("Services", "الخدمات"), mega: "services" },
      { id: "industries", href: "#industries", t: L("Industries", "القطاعات"), mega: "industries" },
      { id: "accreditation", href: "#accreditation", t: L("Registration", "التسجيل") },
      { id: "insights", href: "#insights", t: L("Insights", "رؤى ومعرفة") },
      { id: "contact", href: "#contact", t: L("Contact Us", "تواصل معنا"), mega: "contact", blurb: L("Request a quotation, partner with us or join the team.", "اطلب عرض سعر أو كن شريكًا أو انضم إلى الفريق.") }
    ],
    contactItems: [
      { tab: "quote", t: L("Request Quotation / Service Order", "طلب عرض سعر / أمر خدمة") },
      { tab: "partner", t: L("Partner", "شراكة") },
      { tab: "career", t: L("Careers", "وظائف") }
    ]
  };

  window.UTIC_AR = {
    "skip": "تخطَّ إلى المحتوى", "top.verify": "البحث عن شهادة", "top.login": "دخول", "top.msg": "أمانة المقيّم · دقة النتائج",
    "brand.sub": "للتفتيش والتصديق", "cta.quote": "اطلب عرض سعر", "cta.contact": "تواصل مع UTIC",
    "hero.tag": "دقة في الجودة، وثقة في النتائج.", "hero.k": "تقييم المطابقة والتأكيد",
    "hero.h1a": "تقييم المطابقة", "hero.h1b": "وخدمات", "hero.h1c": "ضمان الجودة",
    "hero.lead": "تفتيش، اعتماد منتجات، معايرة، اختبار، اختبارات كفاءة، شهادات ISO وتدريب، وفق أعلى المعايير الدولية.",
    "hero.m1": "خطوط خدمة", "hero.m2": "قطاعات", "hero.m3": "معايير ISO",
    "rep.title": "تقرير تفتيش", "rep.sample": "نموذج توضيحي", "rep.r1": "الأبعاد والتحمّل", "rep.r2": "اختبار الحمل", "rep.r3": "سجلات المعايرة", "rep.r4": "قرار مستقل", "rep.stamp": "مطابق",
    "ver.title": "تحقق من شهادة", "ver.ph": "UTIC-0000-0000", "ver.btn": "تحقق",
    "about.k": "من نحن", "about.h": "فريق متحد خلف كل شهادة وتقرير",
    "about.p": "الفريق المتحد للتفتيش والتصديق (UTIC) جهة لتقييم المطابقة قامت على فكرة واحدة: الثقة تُكتسب بكوادر مؤهلة ومنهجية صارمة وقرار محايد.",
    "svc.k": "خدماتنا", "svc.h": "ست خطوط خدمة، معيار واحد من التميّز", "svc.more": "التفاصيل", "svc.all": "كل الخدمات الفرعية",
    "ind.k": "القطاعات التي نخدمها", "ind.h": "عمق فني في القطاعات التي تبني الاقتصاد",
    "acc.k": "الاعتماد", "acc.h": "ثقة معتمدة للتأكيد الفني", "acc.p": "تتمحور خطوط خدماتنا حول المعايير التي تحكم جهات تقييم المطابقة. اطلب منا نطاق الاعتماد الحالي وشهاداته.",
    "acc.c1": "المعيار", "acc.c2": "نوع الجهة", "acc.c3": "الخدمة",
    "acc.t1": "جهات التفتيش", "acc.t2": "اعتماد المنتجات والعمليات والخدمات", "acc.t3": "مختبرات الاختبار والمعايرة", "acc.ask": "اطلب نطاق الاعتماد",
    "why.k": "لماذا UTIC", "why.h": "المبادئ وراء نجاحنا",
    "pr.k": "كيف نعمل", "pr.h": "ابدأ طلبك في أربع خطوات",
    "num.1": "خطوط خدمة", "num.2": "قطاعات صناعية", "num.3": "معايير ISO", "num.4": "مبادئ أساسية",
    "ins.k": "رؤى ومعرفة", "ins.h": "إرشادات عملية في تقييم المطابقة",
    "faq.k": "الأسئلة الشائعة", "faq.h": "أكثر ما نتلقاه من أسئلة",
    "ct.k": "تواصل معنا", "ct.h": "اختر الطريق الأقرب لهدفك", "ct.p": "يقرأ فريقنا الفني كل طلب ويرد بالخطوات التالية.",
    "tab.quote": "طلب عرض سعر", "tab.contact": "تواصل", "tab.partner": "شراكة", "tab.career": "وظائف",
    "ct.phone": "الهاتف", "ct.mail": "البريد", "ct.hours": "ساعات العمل", "ct.hoursv": "الأحد – الخميس · 8:00 – 17:00",
    "f.name": "الاسم الكامل", "f.company": "الشركة", "f.email": "البريد الإلكتروني", "f.phone": "الهاتف",
    "f.service": "الخدمة", "f.sector": "القطاع", "f.position": "الوظيفة المطلوبة", "f.cv": "رابط السيرة الذاتية", "f.partner": "نوع الشراكة",
    "f.msg": "النطاق الفني / الرسالة", "f.msgph": "ما الذي يلزم تقييمه، وأين، ووفق أي معيار؟", "f.send": "أرسل الطلب", "f.other": "أخرى",
    "next.h": "اطلب عرض سعر مبني على نطاق خدمتك الفعلي", "next.p": "لا قوائم أسعار عامة. شاركنا ما تريد تقييمه وسنرد بعرض واضح ومحدد النطاق.",
    "foot.p": "دقة في الجودة، وثقة في النتائج.", "foot.services": "الخدمات", "foot.industries": "القطاعات", "foot.company": "الشركة", "foot.trust": "الثقة", "foot.insights": "رؤى", "foot.contact": "تواصل",
    "foot.about": "من نحن", "foot.why": "لماذا UTIC", "foot.how": "كيف نعمل", "foot.careers": "وظائف", "foot.partner": "شراكة",
    "foot.acc": "الاعتمادات", "foot.imp": "بيان الحياد", "foot.fees": "الرسوم والأسعار", "foot.compl": "الشكاوى والتظلمات", "foot.rights": "جميع الحقوق محفوظة.",
    "foot.verify": "التحقق من الشهادات", "foot.verifyp": "أدخل رقم الشهادة كما هو مطبوع.",
    "theme": "تبديل الوضع الليلي", "menu": "القائمة", "close": "إغلاق", "totop": "العودة للأعلى", "toc": "أقسام الصفحة",
    "meta.title": "الفريق المتحد للتفتيش والتصديق (UTIC) | خبرة موثوقة. تميّز معتمد.",
    "meta.desc": "تقدّم UTIC خدمات التفتيش واعتماد المنتجات واعتماد أنظمة إدارة ISO والمعايرة والاختبار واختبارات الكفاءة والتدريب وفق أعلى المعايير الدولية."
  };

  Object.assign(window.UTIC_AR, {
    "vm.t": "التحقق من الشهادة", "vm.s1": "الرقم", "vm.s2": "الفحص", "vm.s3": "النتيجة", "vm.lab": "رقم الشهادة", "vm.go": "تحقق الآن",
    "vm.hint0": "اكتب الرقم تمامًا كما هو مطبوع على الشهادة.", "vm.hintbad": "استخدم حروفًا وأرقامًا وشرطات (6 خانات على الأقل).", "vm.hintok": "يبدو صحيحًا. اضغط Enter للتحقق.",
    "vm.c1": "فحص صيغة الرقم", "vm.c2": "البحث في سجل UTIC", "vm.c3": "تجهيز النتيجة",
    "vm.badt": "الرقم غير صحيح", "vm.badp": "يتكون رقم الشهادة من حروف وأرقام وشرطات ولا يقل عن 6 خانات. راجعه وحاول مجددًا.",
    "vm.mant": "مطلوب تأكيد يدوي", "vm.manp": "لا يرتبط هذا الموقع بسجل شهادات مباشر، لذا لا يمكنه تأكيد الصلاحية بنفسه. أرسل الرقم إلى فريقنا وسيؤكده لك.",
    "vm.validt": "تم تأكيد الشهادة", "vm.invt": "لا توجد نتيجة مطابقة", "vm.failt": "الخدمة غير متاحة",
    "vm.mail": "أرسل طلب التحقق بالبريد", "vm.copy": "نسخ الرقم", "vm.copied": "تم النسخ", "vm.again": "تحقق من رقم آخر", "vm.close": "إغلاق",
    "acc.t1": "جهات التفتيش", "acc.t2": "تصديق المنتجات والعمليات والخدمات", "acc.t3": "مختبرات الاختبار والمعايرة", "foot.acc": "مرجع دليل الهيئة السعودية للمواصفات",
    "meta.title": "UTIC | هندسة الثقة. وإثباتها بالدليل.",
    "hero.k": "ضمان مستقل · ثقة فنية",
    "hero.h1a": "ما وراء الامتثال.",
    "hero.h1b": "ثقة",
    "hero.h1c": "تُبنى بالدليل.",
    "hero.lead": "خدمات مستقلة للتفتيش وتصديق المنتجات والمعايرة والاختبارات؛ تستند إلى الأدلة الفنية، وتُنفذ بنزاهة، لتمنح كل قرار وضوحًا وثقة.",
    "hero.cta1": "ناقش متطلباتك",
    "hero.cta2": "اكتشف قدراتنا",
    "hero.t1": "تقييم مستقل",
    "hero.t2": "تقارير قائمة على الأدلة",
    "hero.t3": "نطاق محدد",
    "about.h": "الثقة تُبنى ولا تُفترض.",
    "about.p": "يعمل الفريق المتحد للتفتيش والتصديق (UTIC) في تقييم المطابقة والضمان الفني، ويدعم المؤسسات التي تحتاج إلى وضوح بشأن المنتجات والمعدات والأنظمة والعمليات.",
    "cap.k": "العمق الفني",
    "cap.h": "التفاصيل التي تصنع نتيجة يمكن الاعتماد عليها.",
    "cap.p": "يتحدد المسار الفني المناسب وفق الأصل أو المنتج أو النشاط والمتطلبات المطبقة. ويعرض موقع UTIC مجموعة واسعة من مسارات التفتيش والتصديق.",
    "cap.note": "يجب دائمًا تأكيد نطاق الخدمة الدقيق والمعيار المطبق وحالة الموافقة الحالية قبل إصدار الطلب.",
    "acc.k": "التسجيل والنطاق",
    "acc.h": "مرجع يمكن التحقق منه ونطاق محدد.",
    "acc.p": "تظهر UTIC في دليل الهيئة السعودية للمواصفات والمقاييس والجودة للشركات المسجلة في مجال التفتيش والتصديق تحت المرجع INSP 0131. ويتضمن القيد المنشور تصنيفات خدمية محددة، ولا ينبغي تفسيره باعتباره اعتمادًا شاملًا لكل خدمات UTIC.",
    "acc.lab": "المواصفات السعودية · مرجع السجل المنشور",
    "acc.org": "الفريق المتحد للتفتيش والتصديق",
    "acc.c1": "تصنيف مراكز صيانة وإصلاح المركبات",
    "acc.c2": "المقطورات ونصف المقطورات",
    "acc.date": "المرجع الظاهر في وثيقة سجل الهيئة · 23 نوفمبر 2026",
    "acc.view": "عرض السجل الرسمي",
    "acc.confirm": "تحقق من النطاق الحالي لدى الجهة المختصة.",
    "acc.std": "المعايير التي تؤطر خطوط خدماتنا",
    "why.k": "قيم UTIC",
    "why.h": "الثقة ممارسة وليست مجرد شعار.",
    "why.p": "مبادئ توجه العمل الفني وعلاقات العملاء وكل قرار مهني.",
    "fw.k": "منظومة ضمان الجودة لدى UTIC",
    "fw.h": "الثقة تُبنى من خلال منهج فني منضبط.",
    "fw.p": "يساعد الإطار الواضح على إبقاء كل مهمة مركزة على المتطلبات والأدلة والتقييم المحايد والنتائج المفيدة.",
    "pr.k": "تجربة تعاون واضحة",
    "pr.h": "من أول تواصل إلى نتيجة موثقة.",
    "pr.p": "تسلسل عملي يساعد على وضوح المسؤوليات والنطاق والتواصل في كل مرحلة.",
    "ins.k": "المعرفة والإرشاد",
    "ins.h": "القرارات الفنية الجيدة تبدأ بالوضوح.",
    "ins.p": "نقاط بداية عملية للمؤسسات التي تستعد للتفتيش أو الاختبار أو التصديق.",
    "faq.h": "مزيد من الوضوح.",
    "vb.k": "الاستفسار عن الشهادات",
    "vb.h": "هل ترغب في التحقق من شهادة UTIC؟",
    "vb.p": "أرسل رقم الشهادة إلى فريقنا لطلب التحقق منها يدويًا. لا تنفّذ هذه الصفحة تحققًا فوريًا مباشرًا من الشهادات.",
    "vb.btn": "اطلب التحقق",
    "ct.h": "أخبرنا بما يحتاج إلى التقييم.",
    "ct.p": "شاركنا متطلباتك، وسيساعدك فريقنا في تحديد مسار الخدمة المناسب والمعلومات اللازمة لصياغة نطاق واضح.",
    "ct.loc": "الموقع المسجل",
    "ct.locv": "نجران، المملكة العربية السعودية",
    "ct.note": "تجهّز هذه الصفحة الثابتة رسالة بريد إلى UTIC، ولا تخزّن بيانات النموذج أو ترسلها إلى خادم من تلقاء نفسها.",
    "next.h": "الخدمة الفنية المناسبة تبدأ بمحادثة صحيحة.",
    "next.p": "سواء كنت تجهز ملف منتج أو تخطط لعملية تفتيش أو تبحث عن فهم أوضح للمتطلبات المطبقة، يمكن لفريق UTIC مساعدتك في تحديد المعلومات اللازمة للخطوة التالية.",
    "next.b": "استكشف الخدمات",
    "foot.p": "تفتيش مستقل وتقييم للمطابقة. دقة في الإجراءات، وثقة في النتائج.",
    "foot.acc": "مرجع سجل المواصفات",
    "foot.loc": "نجران، المملكة العربية السعودية",
    "fw.live": "تسلسل التحكم",
    "fw.stage": "بيئة خاضعة للتحكم"
  });

  window.UTIC_MSG = {
    en: {
      required: "Please fill in your name, a valid email and your message.",
      sending: "Sending…", sent: "Thank you. Your request has been sent and our team will reply shortly.",
      mailto: "Your mail app should now open with the request filled in. Press send there to finish.",
      failed: "We couldn't send your request. Please try again or email us directly.",
      certEmpty: "Enter a certificate number to verify.", certChecking: "Checking…",
      certValid: "Verified: this certificate number is valid.", certInvalid: "No valid certificate was found for this number. Check it, or contact us.",
      certOffline: "Live validation isn't available on this page. Email the certificate number to quality@utic-sa.com and our team will confirm it manually."
    },
    ar: {
      required: "يرجى إدخال الاسم وبريد إلكتروني صحيح ورسالتك.",
      sending: "جارٍ الإرسال…", sent: "شكرًا لك. تم إرسال طلبك وسيرد عليك فريقنا قريبًا.",
      mailto: "يجب أن يُفتح تطبيق البريد الآن والطلب مُعبّأ. اضغط إرسال هناك لإتمام الطلب.",
      failed: "تعذّر إرسال طلبك. حاول مرة أخرى أو راسلنا مباشرة.",
      certEmpty: "أدخل رقم الشهادة للتحقق.", certChecking: "جارٍ التحقق…",
      certValid: "تم التحقق: رقم الشهادة صحيح.", certInvalid: "لم يتم العثور على شهادة سارية بهذا الرقم. راجعه أو تواصل معنا.",
      certOffline: "التحقق الفوري غير متاح في هذه الصفحة. أرسل رقم الشهادة إلى quality@utic-sa.com وسيؤكدها فريقنا يدويًا."
    }
  };
})();
