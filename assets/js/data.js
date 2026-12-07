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
      { t: L("Choose the service area", "اختر مجال الخدمة"), p: L("Pick inspection, certification, calibration, testing, proficiency testing or training.", "اختر التفتيش أو الاعتماد أو المعايرة أو الاختبار أو اختبارات الكفاءة أو التدريب.") },
      { t: L("Share the technical scope", "شارك النطاق الفني"), p: L("Tell us what must be assessed, where, and against which standard or requirement.", "أخبرنا بما يلزم تقييمه، وأين، ووفق أي معيار أو متطلب.") },
      { t: L("Review & assignment", "المراجعة والإسناد"), p: L("Our technical team reviews feasibility and assigns the right competent team.", "يراجع فريقنا الفني الجدوى ويسند العمل للفريق الكفء المناسب.") },
      { t: L("Receive a clear quotation", "استلم عرض سعر واضحًا"), p: L("A quotation based on your actual scope, with timeline and next steps.", "عرض سعر مبني على نطاقك الفعلي مع الجدول الزمني والخطوات التالية.") }
    ],

    insights: [
      { tag: L("Guide", "دليل"), t: L("Inspection, testing or certification: which do you need?", "تفتيش أم اختبار أم اعتماد: أيها تحتاج؟"), p: L("What each one proves, and when to choose it.", "ما الذي يثبته كل منها ومتى تختاره.") },
      { tag: L("Checklist", "قائمة تحقق"), t: L("Preparing for your first ISO management-system audit", "الاستعداد لأول تدقيق على نظام إدارة ISO"), p: L("Documents, records and people to have ready.", "المستندات والسجلات والأشخاص الذين يجب أن يكونوا جاهزين.") },
      { tag: L("Explainer", "شرح"), t: L("Why traceable calibration protects your results", "لماذا تحمي المعايرة القابلة للتتبع نتائجك"), p: L("How an unbroken chain of comparisons becomes evidence.", "كيف تتحول سلسلة غير منقطعة من المقارنات إلى دليل.") },
      { tag: L("Trust", "ثقة"), t: L("How impartiality is kept in practice", "كيف يُحفظ الحياد عمليًا"), p: L("Separation of assessment and decision, explained.", "الفصل بين التقييم والقرار، موضّحًا.") }
    ],

    faq: [
      { q: L("How do I request a quotation?", "كيف أطلب عرض سعر؟"), a: L("Use the contact form, Quotation tab. Describe the service, scope and standard involved and our technical team replies with a quotation based on your actual scope.", "استخدم نموذج التواصل في تبويب عرض السعر وصف الخدمة والنطاق والمعيار، وسيرد فريقنا الفني بعرض سعر مبني على نطاقك الفعلي.") },
      { q: L("What is the difference between inspection and certification?", "ما الفرق بين التفتيش والاعتماد؟"), a: L("Inspection examines a specific item, installation or activity against requirements at a point in time. Certification confirms that a product, process, service or management system conforms to a standard and keeps conforming, usually through periodic surveillance.", "التفتيش يفحص عنصرًا أو تركيبًا أو نشاطًا محددًا وفق المتطلبات في لحظة معينة، أما الاعتماد فيؤكد مطابقة منتج أو عملية أو خدمة أو نظام إدارة لمعيار واستمرار ذلك، عادةً بمتابعة دورية.") },
      { q: L("Which ISO management-system standards can you certify?", "ما معايير ISO لأنظمة الإدارة التي يمكنكم اعتمادها؟"), a: L("ISO 9001, 14001, 45001, 50001, 13485, 14064 and 14067.", "ISO 9001 و14001 و45001 و50001 و13485 و14064 و14067.") },
      { q: L("How can I check that a certificate is genuine?", "كيف أتأكد أن الشهادة أصلية؟"), a: L("Enter the certificate number in the verification box. If it cannot be confirmed, contact us and we will check it for you.", "أدخل رقم الشهادة في مربع التحقق. وإن تعذّر التأكد منها فتواصل معنا وسنتحقق لك.") },
      { q: L("Can you train my team?", "هل تدرّبون فريقي؟"), a: L("Yes. We run courses on standards, auditing, inspection and laboratory practice. Tell us your team's level and goals and we will propose a programme.", "نعم، نقدّم دورات في المواصفات والتدقيق والتفتيش وممارسات المختبرات. أخبرنا بمستوى فريقك وأهدافه وسنقترح برنامجًا.") }
    ],

    nav: [
      { id: "home", href: "#home", t: L("Home", "الرئيسية") },
      { id: "about", href: "#about", t: L("About Us", "من نحن"), blurb: L("Explore UTIC's purpose, values, impartiality and transparent fee principles.", "تعرّف على غاية UTIC وقيمها وحيادها ومبادئ الرسوم الشفافة."), mega: "about" },
      { id: "services", href: "#services", t: L("Services", "الخدمات"), mega: "services" },
      { id: "industries", href: "#industries", t: L("Industries", "القطاعات"), mega: "industries" },
      { id: "accreditation", href: "#accreditation", t: L("Accreditations", "الاعتمادات") },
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

  window.UTIC_MSG = {
    en: {
      required: "Please fill in your name, a valid email and your message.",
      sending: "Sending…", sent: "Thank you. Your request has been sent and our team will reply shortly.",
      mailto: "Your mail app should now open with the request filled in. Press send there to finish.",
      failed: "We couldn't send your request. Please try again or email us directly.",
      certEmpty: "Enter a certificate number to verify.", certChecking: "Checking…",
      certValid: "Verified: this certificate number is valid.", certInvalid: "No valid certificate was found for this number. Check it, or contact us.",
      certOffline: "Online verification isn't connected yet. Send us the number through the contact form and we will confirm it."
    },
    ar: {
      required: "يرجى إدخال الاسم وبريد إلكتروني صحيح ورسالتك.",
      sending: "جارٍ الإرسال…", sent: "شكرًا لك. تم إرسال طلبك وسيرد عليك فريقنا قريبًا.",
      mailto: "يجب أن يُفتح تطبيق البريد الآن والطلب مُعبّأ. اضغط إرسال هناك لإتمام الطلب.",
      failed: "تعذّر إرسال طلبك. حاول مرة أخرى أو راسلنا مباشرة.",
      certEmpty: "أدخل رقم الشهادة للتحقق.", certChecking: "جارٍ التحقق…",
      certValid: "تم التحقق: رقم الشهادة صحيح.", certInvalid: "لم يتم العثور على شهادة سارية بهذا الرقم. راجعه أو تواصل معنا.",
      certOffline: "التحقق الإلكتروني غير مفعّل بعد. أرسل لنا الرقم عبر نموذج التواصل وسنؤكده لك."
    }
  };
})();
