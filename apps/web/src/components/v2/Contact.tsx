import s from "./About.module.css";
import i from "./Inspection.module.css";
import f from "./Forms.module.css";

const SERVICES = ["Inspection", "Product Certification", "Management System Certification", "Training"];
const T = {
  en: {
    crumb: ["Home", "Request a Quotation"], eyebrow: "Contact", h1: ["Request a", "Quotation."],
    lead: "Tell us what needs assessing, where the work will take place and which requirement applies. Fees depend on the type and complexity of the service, and a detailed quotation follows our review of your application.",
    title: "Your enquiry", hint: "The more detail you share, the faster we can scope it.",
    name: "Full name", namePh: "e.g. Khalid Al-Harbi", company: "Company", companyPh: "e.g. Al Noor Steel Industries", email: "Work email", phone: "Phone", service: "Service", select: "Select a service",
    services: SERVICES, site: "Site location", sitePh: "City and country", scope: "Scope of work",
    scopePh: "What needs assessing, how many items or sites, and the requirement or tender clause that applies.",
    attach: "Have an equipment list or data sheet? Email it to us with your company name.", send: "Send enquiry",
    direct: "Email us directly", serving: "Serving clients in Saudi Arabia and Egypt.", next: "What happens next",
    steps: [["Technical review", "We confirm the request is within scope and what it needs."], ["Quotation", "Scope, fees, assumptions, timing and conditions."], ["Scheduling", "Once you approve, we confirm dates and arrangements."]],
    complaint: "Have a complaint or want to appeal a decision?", complaintLink: "Use the complaints & appeals form",
  },
  ar: {
    crumb: ["الرئيسية", "اطلب عرض سعر"], eyebrow: "تواصل معنا", h1: ["اطلب", "عرض السعر."],
    lead: "أخبرنا بما يلزم تقييمه ومكان العمل والاشتراط المطبق. تعتمد الرسوم على نوع الخدمة وتعقيدها، ويصلك عرض مفصل بعد مراجعة طلبك.",
    title: "استفسارك", hint: "كلما زادت التفاصيل أسرعنا في تحديد النطاق.",
    name: "الاسم الكامل", namePh: "مثال: خالد الحربي", company: "الشركة", companyPh: "مثال: مصانع النور للحديد", email: "البريد المهني", phone: "الهاتف", service: "الخدمة", select: "اختر الخدمة",
    services: ["التفتيش", "شهادات المنتجات", "اعتماد أنظمة الإدارة", "التدريب"], site: "موقع العمل", sitePh: "المدينة والدولة", scope: "نطاق العمل",
    scopePh: "ما المطلوب تقييمه، وعدد البنود أو المواقع، والاشتراط أو بند المناقصة المطبق.",
    attach: "لديك قائمة معدات أو بيانات منتج؟ أرسلها لنا بالبريد مع اسم شركتك.", send: "أرسل الاستفسار",
    direct: "راسلنا مباشرة", serving: "نخدم العملاء في السعودية ومصر.", next: "ماذا بعد الإرسال",
    steps: [["المراجعة الفنية", "نؤكد أن الطلب ضمن النطاق ونحدد احتياجاته."], ["عرض السعر", "النطاق والرسوم والافتراضات والمدة والشروط."], ["الجدولة", "بعد موافقتك نؤكد المواعيد والترتيبات."]],
    complaint: "لديك شكوى أو تظلم من قرار؟", complaintLink: "استخدم نموذج الشكاوى والتظلمات",
  },
};

export default function Contact({ locale }: { locale: "en" | "ar" }) {
  const t = T[locale];
  return (
    <div className={s.page}>
      <section className={`${i.hero} ${f.hero}`}>
        <img className={i.bg} src="https://images.pexels.com/photos/5878445/pexels-photo-5878445.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="" />
        <div className={`${s.wrap} ${f.head}`}>
          <small><a href={`/${locale}`}>{t.crumb[0]}</a> / {t.crumb[1]}</small>
          <p className={s.eyebrow}>{t.eyebrow}</p>
          <h1>{t.h1[0]} <i>{t.h1[1]}</i></h1>
          <p>{t.lead}</p>
        </div>
      </section>
      <section className={`${s.wrap} ${f.grid}`}>
        {/* Submitted by /site/assets/js/app.js: keep data-form, field names and .status. */}
        <form className={f.card} data-form="quote">
          <h2>{t.title}</h2>
          <p>{t.hint}</p>
          <div className={f.fields}>
            <label className="fd"><span className="fd-label">{t.name}</span><input className="fd-input" name="name" autoComplete="name" placeholder={t.namePh} required /></label>
            <label className="fd"><span className="fd-label">{t.company}</span><input className="fd-input" name="company" autoComplete="organization" placeholder={t.companyPh} /></label>
            <label className="fd"><span className="fd-label">{t.email}</span><input className="fd-input" name="email" type="email" autoComplete="email" placeholder="name@company.com" dir="ltr" required /></label>
            <label className="fd"><span className="fd-label">{t.phone}</span><input className="fd-input" name="phone" type="tel" autoComplete="tel" placeholder="+966 5X XXX XXXX" dir="ltr" /></label>
            <label className="fd"><span className="fd-label">{t.service}</span>
              <select className="fd-input" name="service" required defaultValue=""><option value="">{t.select}</option>{SERVICES.map((v, n) => <option key={v} value={v}>{t.services[n]}</option>)}</select>
            </label>
            <label className="fd"><span className="fd-label">{t.site}</span><input className="fd-input" name="site" placeholder={t.sitePh} /></label>
            <label className={`fd ${f.wide}`}><span className="fd-label">{t.scope}</span><textarea className="fa-input" name="scope" rows={5} minLength={10} placeholder={t.scopePh} required /></label>
          </div>
          <p className={f.note}>{t.attach}</p>
          <button className={f.submit} type="submit">{t.send}</button>
          <p className="status" role="status" />
        </form>
        <aside className={f.side}>
          <div className={f.dark}>
            <b>{t.direct}</b>
            <a href="mailto:info@utic-sa.com">info@utic-sa.com</a>
            <a href="mailto:quality@utic-sa.com">quality@utic-sa.com</a>
            <p>{t.serving}</p>
          </div>
          <div className={f.panel}>
            <b>{t.next}</b>
            <ol>{t.steps.map(([h, p]) => <li key={h}><strong>{h}</strong>{p}</li>)}</ol>
          </div>
          <p>{t.complaint} <a href={`/${locale}/about/complaints-and-appeals-process`}>{t.complaintLink} {locale === "ar" ? "←" : "→"}</a></p>
        </aside>
      </section>
    </div>
  );
}
