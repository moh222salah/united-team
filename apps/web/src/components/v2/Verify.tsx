import s from "./About.module.css";
import i from "./Inspection.module.css";
import f from "./Forms.module.css";

const T = {
  en: {
    crumb: ["Home", "Verify a Certificate"], eyebrow: "Certificate register", h1: ["Verify a", "Certificate."],
    lead: "Check the status, scope and validity of a certificate issued by UTIC before you rely on it in a purchase, tender or audit.",
    title: "Search the register", hint: "Enter the certificate number exactly as printed.", number: "Certificate number", go: "Verify certificate",
    sample: "Sample result · not a real certificate", valid: "Valid",
    rows: [["Certificate no.", "UTIC-PC-2026-00418"], ["Type", "Product certification"], ["Holder", "Sample Manufacturing Co."], ["Valid until", "30 Nov 2027"], ["Scope", "Aluminium window systems, models AW-60 and AW-75"]],
    before: "Before you rely on a certificate",
    checks: [["Check the holder", "The company name and site match the organisation you are dealing with."], ["Check the scope", "It covers the product, model or activity you need, not just a related one."], ["Check the status", "Valid, not suspended or withdrawn, and within its validity dates."]],
    missing: "Can't find a certificate, or details don't match? Email",
  },
  ar: {
    crumb: ["الرئيسية", "تحقّق من شهادة"], eyebrow: "سجل الشهادات", h1: ["تحقّق من", "شهادة."],
    lead: "راجع حالة الشهادة الصادرة من UTIC ونطاقها وصلاحيتها قبل الاعتماد عليها في شراء أو مناقصة أو تدقيق.",
    title: "ابحث في السجل", hint: "أدخل رقم الشهادة كما هو مطبوع.", number: "رقم الشهادة", go: "تحقّق من الشهادة",
    sample: "نموذج للنتيجة · ليست شهادة حقيقية", valid: "سارية",
    rows: [["رقم الشهادة", "UTIC-PC-2026-00418"], ["النوع", "شهادات المنتجات"], ["صاحب الشهادة", "شركة تصنيع نموذجية"], ["صالحة حتى", "30 نوفمبر 2027"], ["النطاق", "أنظمة نوافذ ألومنيوم، الطرازان AW-60 وAW-75"]],
    before: "قبل الاعتماد على أي شهادة",
    checks: [["تحقق من صاحبها", "اسم الشركة وموقعها يطابقان الجهة التي تتعامل معها."], ["تحقق من النطاق", "يغطي المنتج أو الطراز أو النشاط الذي تحتاجه تحديدًا."], ["تحقق من الحالة", "سارية، وغير موقوفة أو مسحوبة، وضمن مدة صلاحيتها."]],
    missing: "لم تجد الشهادة أو لا تتطابق البيانات؟ راسلنا على",
  },
};

export default function Verify({ locale }: { locale: "en" | "ar" }) {
  const t = T[locale];
  return (
    <div className={s.page}>
      <section className={`${i.hero} ${f.hero}`}>
        <div className={f.scan} />
        <div className={`${s.wrap} ${f.head}`}>
          <small><a href={`/${locale}`}>{t.crumb[0]}</a> / {t.crumb[1]}</small>
          <p className={s.eyebrow}>{t.eyebrow}</p>
          <h1>{t.h1[0]} <i>{t.h1[1]}</i></h1>
          <p>{t.lead}</p>
        </div>
      </section>
      <section className={`${s.wrap} ${f.grid}`}>
        {/* Looked up by /site/assets/js/app.js: keep data-form, name="cert" and .status. */}
        <form className={f.card} data-form="verify">
          <h2>{t.title}</h2>
          <p>{t.hint}</p>
          <div className={f.search}>
            <label className="fd"><span className="fd-label">{t.number}</span><input className="fd-input" name="cert" autoComplete="off" spellCheck={false} placeholder="UTIC-PC-2026-00418" dir="ltr" required /></label>
            <button className={f.submit} type="submit">{t.go}</button>
          </div>
          <p className="status" role="status" />
          <figure className={f.sample}>
            <figcaption><span>{t.sample}</span><em>{t.valid}</em></figcaption>
            <dl>{t.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><bdi>{v}</bdi></dd></div>)}</dl>
          </figure>
        </form>
        <aside className={f.side}>
          <div className={f.panel}>
            <b>{t.before}</b>
            <ol>{t.checks.map(([h, p]) => <li key={h}><strong>{h}</strong>{p}</li>)}</ol>
          </div>
          <p>{t.missing} <a href="mailto:info@utic-sa.com">info@utic-sa.com</a></p>
        </aside>
      </section>
    </div>
  );
}
