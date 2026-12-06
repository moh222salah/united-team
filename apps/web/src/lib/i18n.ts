export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");

export type L = { ar: string; en: string };
export const tr = (v: L, l: Locale) => v[l];

type Dict = Record<string, L>;

export const ui: Dict = {
  home: { ar: "الرئيسية", en: "Home" },
  about: { ar: "من نحن", en: "About Us" },
  services: { ar: "خدماتنا", en: "Services" },
  industries: { ar: "القطاعات", en: "Industries" },
  accreditations: { ar: "الاعتمادات", en: "Accreditations" },
  insights: { ar: "المعرفة", en: "Insights" },
  contact: { ar: "تواصل معنا", en: "Contact Us" },
  quote: { ar: "اطلب عرض سعر", en: "Request Quotation" },
  verify: { ar: "التحقق من شهادة", en: "Verify Certificate" },
  verifyShort: { ar: "تحقق", en: "Verify" },
  partner: { ar: "الشراكات", en: "Partner" },
  careers: { ar: "الوظائف", en: "Careers" },
  login: { ar: "دخول", en: "Login" },
  viewAll: { ar: "عرض الكل", en: "View all" },
  learnMore: { ar: "اعرف المزيد", en: "Learn more" },
  day: { ar: "نهاري", en: "Light" },
  night: { ar: "ليلي", en: "Dark" },
  language: { ar: "English", en: "العربية" },
  skip: { ar: "تخطّى إلى المحتوى", en: "Skip to content" },
  menu: { ar: "القائمة", en: "Menu" },
  close: { ar: "إغلاق", en: "Close" },
  rights: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
  notFound: { ar: "الصفحة غير موجودة", en: "Page not found" },
  backHome: { ar: "العودة للرئيسية", en: "Back to home" },
  // forms
  name: { ar: "الاسم الكامل", en: "Full name" },
  email: { ar: "البريد الإلكتروني", en: "Email" },
  phone: { ar: "رقم الجوال", en: "Phone" },
  company: { ar: "الجهة / الشركة", en: "Organization" },
  service: { ar: "الخدمة المطلوبة", en: "Required service" },
  industry: { ar: "القطاع", en: "Industry" },
  sites: { ar: "المواقع / المدن", en: "Sites / cities" },
  message: { ar: "التفاصيل", en: "Details" },
  position: { ar: "الوظيفة المطلوبة", en: "Position" },
  cv: { ar: "رابط السيرة الذاتية", en: "CV link" },
  partnership: { ar: "نوع الشراكة", en: "Partnership type" },
  send: { ar: "إرسال", en: "Send" },
  sending: { ar: "جارٍ الإرسال…", en: "Sending…" },
  sent: { ar: "تم الاستلام. سنعاود التواصل معك قريبًا.", en: "Received. We will get back to you shortly." },
  failed: { ar: "تعذّر الإرسال، راجع الحقول وحاول مرة أخرى.", en: "Could not send. Check the fields and retry." },
  select: { ar: "اختر…", en: "Select…" },
  certNumber: { ar: "رقم الشهادة", en: "Certificate number" },
  checking: { ar: "جارٍ التحقق…", en: "Checking…" },
  valid: { ar: "شهادة سارية", en: "Valid certificate" },
  notValid: { ar: "الشهادة غير سارية", en: "Certificate not valid" },
  notFoundCert: { ar: "لا توجد شهادة بهذا الرقم", en: "No certificate with this number" },
  holder: { ar: "الجهة الحاصلة", en: "Holder" },
  standard: { ar: "المعيار", en: "Standard" },
  scope: { ar: "النطاق", en: "Scope" },
  issued: { ar: "تاريخ الإصدار", en: "Issued" },
  expires: { ar: "تاريخ الانتهاء", en: "Expires" },
  status: { ar: "الحالة", en: "Status" },
};

export const t = (key: keyof typeof ui, l: Locale) => ui[key][l];
