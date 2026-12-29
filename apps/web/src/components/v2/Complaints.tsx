import s from "./About.module.css";
import i from "./Inspection.module.css";
import f from "./Forms.module.css";

const TYPES = ["Complaint", "Appeal"];
const T = {
  en: {
    crumb: ["Home", "Complaints & Appeals"], eyebrow: "Complaints & Appeals", h1: ["Complaints &", "Appeals"],
    lead: "Anyone may raise a complaint or appeal a decision at any time. Each is acknowledged, reviewed independently of the people involved, and answered in writing.",
    cards: [["Complaint", "Raise a concern about our service, conduct or a certified client."], ["Appeal", "Ask for a decision to be reviewed independently of the people involved."], ["Questions?", "Write to quality@utic-sa.com and our team will reply."]],
    mail: "Email us", name: "Full name", email: "Email", type: "Type", types: TYPES, cert: "Certificate or report number (optional)", what: "What happened", send: "Send",
  },
  ar: {
    crumb: ["الرئيسية", "الشكاوى والتظلمات"], eyebrow: "الشكاوى والتظلمات", h1: ["الشكاوى", "والتظلمات"],
    lead: "يحق لأي طرف رفع شكوى أو التظلم من قرار في أي وقت. يتم استلامها ومراجعتها بمعزل عن المعنيين بها والرد كتابيًا.",
    cards: [["الشكوى", "أبلغنا بملاحظة على خدمتنا أو سلوكنا أو على عميل حاصل على شهادة."], ["التظلم", "اطلب مراجعة قرار بشكل مستقل عن المشاركين فيه."], ["لديك سؤال؟", "راسلنا على quality@utic-sa.com وسيرد عليك فريقنا."]],
    mail: "راسلنا", name: "الاسم الكامل", email: "البريد الإلكتروني", type: "النوع", types: ["الشكوى", "التظلم"], cert: "رقم الشهادة أو التقرير (اختياري)", what: "ماذا حدث", send: "إرسال",
  },
};

export default function Complaints({ locale }: { locale: "en" | "ar" }) {
  const t = T[locale];
  return (
    <div className={s.page}>
      <section className={`${i.hero} ${f.hero}`}>
        <div className={`${s.wrap} ${f.head}`}>
          <small><a href={`/${locale}`}>{t.crumb[0]}</a> / {t.crumb[1]}</small>
          <p className={s.eyebrow}>{t.eyebrow}</p>
          <h1>{t.h1[0]} <i>{t.h1[1]}</i></h1>
          <p>{t.lead}</p>
        </div>
      </section>
      <section className={`${s.wrap} ${f.cards}`}>
        {t.cards.map(([h, p], n) => (
          <div key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
            {n === 2 && <a href="mailto:quality@utic-sa.com">{t.mail}</a>}
          </div>
        ))}
      </section>
      <section className={s.alt}>
        {/* Submitted by /site/assets/js/app.js: keep data-form, field names and .status. */}
        <form className={f.alone} data-form="complaint">
          <div className={f.fields}>
            <label className="fd"><span className="fd-label">{t.name}</span><input className="fd-input" name="name" autoComplete="name" required /></label>
            <label className="fd"><span className="fd-label">{t.email}</span><input className="fd-input" name="email" type="email" autoComplete="email" dir="ltr" required /></label>
            <label className="fd"><span className="fd-label">{t.type}</span>
              <select className="fd-input" name="type">{TYPES.map((v, n) => <option key={v} value={v}>{t.types[n]}</option>)}</select>
            </label>
            <label className="fd"><span className="fd-label">{t.cert}</span><input className="fd-input" name="cert" /></label>
            <label className="fd"><span className="fd-label">{t.what}</span><textarea className="fa-input" name="scope" rows={5} minLength={10} required /></label>
          </div>
          <p className="status" role="status" />
          <button className={f.submit} type="submit">{t.send}</button>
        </form>
      </section>
    </div>
  );
}
