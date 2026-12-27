import Link from "next/link";
import s from "./About.module.css";
import i from "./Inspection.module.css";
import c from "./Industries.module.css";

const T = {
  en: {
    certLink: "Product certification", crumb: ["Home", "Industries"], eyebrow: "Industries we serve", h1: ["Five sectors.", "One certification partner."], cta: "Request a Quotation", explore: "Explore the sectors", illus: "Illustrative footage",
    lead: "Product certification for construction, chemical, textile, mechanical and electrical products, against the technical regulations and standards that apply to them.",
    scope: "Product certification scope", unlisted: "Not listed? We confirm scope before we quote.",
    strip: ["Building materials", "Paints & adhesives", "Textiles & garments", "Footwear & leather", "Machinery", "Auto spare parts", "Electrical equipment", "Batteries & appliances"],
    sectorsEyebrow: "Product certification sectors", sectorsTitle: "Find your sector. See what we certify.", sectorsText: "Hover a sector to open it. Each one is assessed against the technical regulation that applies to the product and the market it is going to.",
    sectors: [
      ["Construction & Building", "Building materials, doors and windows, and other construction products certified against the applicable technical regulations.", "Building materials", "Doors & windows", "Construction products"],
      ["Chemical", "Paints, adhesives and other chemical products certified for conformity before they are placed on the market.", "Paints", "Adhesives", "Chemical products"],
      ["Textile", "Textiles, garments, footwear and leather products certified against market and buyer requirements.", "Garments", "Footwear", "Leather"],
      ["Mechanical", "Machinery, pressure equipment, auto spare parts and other mechanical products certified for safety and conformity.", "Machinery", "Pressure equipment", "Auto spare parts"],
      ["Electrical", "Electrical and electronic equipment, batteries and appliances certified against the applicable technical regulations.", "Electronics", "Batteries", "Appliances"],
    ],
    approach: "How we approach your sector", statement: ["Your product decides the regulation.", "We confirm which one applies", "before any work starts, then assess, certify and record it so your buyers can check it."],
    facts: [["5", "Product sectors in our certification scope"], ["Multinational", "Clients served, from our base in Saudi Arabia and Egypt"], ["6", "Client groups, from factories to logistics"], ["1", "Written quotation before any work starts"]],
    floor: ["From the factory floor", "to market access."], floorText: "We assess the product where it is made, review the technical file, and issue a certificate your buyers and regulators can verify online.",
    who: "Who we work with", whoTitle: "Clients and what they ask us for.", whoText: "Beyond product certification, the same clients rely on our inspection and ISO certification teams.",
    clients: [
      ["Manufacturers & factories", "Inspection, product certification and ISO management system certification."],
      ["Contractors", "Lifting equipment and scaffolding inspection, NDT and related safety services."],
      ["Oil, gas & industrial facilities", "Pressure equipment, tanks and piping inspection, within our scope."],
      ["Automotive & transport", "Inspection and classification of vehicle maintenance and repair centres, and trailer inspection."],
      ["Importers & suppliers", "Product conformity assessment and certification for market access."],
      ["Warehousing & logistics", "Racking system inspection and related safety services."],
    ],
    other: "Sector not listed?", ask: ["Tell us the product.", "We'll confirm the scope."],
  },
  ar: {
    certLink: "شهادات المنتجات", crumb: ["الرئيسية", "القطاعات"], eyebrow: "القطاعات التي نخدمها", h1: ["خمسة قطاعات.", "شريك مطابقة واحد."], cta: "اطلب عرض سعر", explore: "استعرض القطاعات", illus: "لقطات توضيحية",
    lead: "شهادات المنتجات لمنتجات البناء والكيماويات والمنسوجات والمنتجات الميكانيكية والكهربائية، وفق اللوائح الفنية والمواصفات المطبقة عليها.",
    scope: "نطاق شهادات المنتجات", unlisted: "قطاعك غير مذكور؟ نؤكد النطاق قبل تقديم العرض.",
    strip: ["مواد البناء", "الدهانات واللواصق", "المنسوجات والملابس", "الأحذية والجلود", "الآلات", "قطع غيار السيارات", "المعدات الكهربائية", "البطاريات والأجهزة"],
    sectorsEyebrow: "قطاعات شهادات المنتجات", sectorsTitle: "اعثر على قطاعك. واعرف ما نمنحه الشهادة.", sectorsText: "مرر على القطاع لفتحه. يُقيَّم كل قطاع وفق اللائحة الفنية المطبقة على المنتج والسوق المتجه إليه.",
    sectors: [
      ["البناء والتشييد", "مواد البناء والأبواب والنوافذ ومنتجات البناء الأخرى، معتمدة وفق اللوائح الفنية المطبقة.", "مواد البناء", "الأبواب والنوافذ", "منتجات البناء"],
      ["الكيماويات", "الدهانات واللواصق والمنتجات الكيميائية الأخرى، مع شهادة مطابقة قبل طرحها في السوق.", "الدهانات", "اللواصق", "المنتجات الكيميائية"],
      ["المنسوجات", "المنسوجات والملابس والأحذية والمنتجات الجلدية وفق متطلبات السوق والمشترين.", "الملابس", "الأحذية", "الجلود"],
      ["الميكانيكية", "الآلات ومعدات الضغط وقطع غيار السيارات والمنتجات الميكانيكية الأخرى، للسلامة والمطابقة.", "الآلات", "معدات الضغط", "قطع الغيار"],
      ["الكهربائية", "المعدات الكهربائية والإلكترونية والبطاريات والأجهزة وفق اللوائح الفنية المطبقة.", "الإلكترونيات", "البطاريات", "الأجهزة"],
    ],
    approach: "منهجنا مع قطاعك", statement: ["منتجك يحدد اللائحة.", "ونحن نؤكد أيها ينطبق", "قبل بدء أي عمل، ثم نقيّم ونمنح الشهادة ونسجلها ليتمكن عملاؤك من التحقق منها."],
    facts: [["5", "قطاعات منتجات ضمن نطاق الشهادات"], ["متعددة الجنسيات", "شركات نخدمها من مقرنا في السعودية ومصر"], ["6", "فئات عملاء من المصانع إلى الخدمات اللوجستية"], ["1", "عرض سعر مكتوب قبل بدء أي عمل"]],
    floor: ["من أرض المصنع", "إلى دخول السوق."], floorText: "نقيّم المنتج حيث يُصنع، ونراجع الملف الفني، ونصدر شهادة يمكن لعملائك والجهات الرقابية التحقق منها إلكترونيًا.",
    who: "من نعمل معهم", whoTitle: "عملاؤنا وما يطلبونه منا.", whoText: "إلى جانب شهادات المنتجات، يعتمد العملاء أنفسهم على فرق التفتيش وشهادات ISO لدينا.",
    clients: [
      ["المصنّعون والمصانع", "التفتيش وشهادات المنتجات وشهادات أنظمة الإدارة ISO."],
      ["المقاولون", "فحص معدات الرفع والسقالات والاختبارات غير الإتلافية وخدمات السلامة."],
      ["النفط والغاز والمنشآت الصناعية", "فحص معدات الضغط والخزانات والأنابيب ضمن نطاقنا."],
      ["السيارات والنقل", "فحص وتصنيف مراكز صيانة وإصلاح المركبات، وفحص المقطورات."],
      ["المستوردون والموردون", "تقييم مطابقة المنتجات وشهاداتها لدخول الأسواق."],
      ["التخزين والخدمات اللوجستية", "فحص أنظمة الأرفف وخدمات السلامة المرتبطة بها."],
    ],
    other: "قطاعك غير مذكور؟", ask: ["أخبرنا بالمنتج.", "وسنؤكد النطاق."],
  },
};

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
const video = (path: string) => `https://videos.pexels.com/video-files/${path}.mp4`;
const PHOTOS = [13281427, 3735732, 6717035, 7568421, 34054464];
const CLIENT_PAGES = ["product-certification", "inspection", "inspection", "inspection", "product-certification", "inspection"];

export default function Industries({ locale }: { locale: "en" | "ar" }) {
  const t = T[locale];
  const quote = `/${locale}/request-quotation`;
  return (
    <div className={s.page}>
      <section className={i.hero}>
        <video className={i.bg} autoPlay muted loop playsInline poster={px(34718930)} src={video("32386521/13814794_1920_1080_100fps")} />
        <div className={`${s.wrap} ${i.split}`}>
          <div>
            <small><Link href={`/${locale}`}>{t.crumb[0]}</Link> / {t.crumb[1]}</small>
            <p className={s.eyebrow}>{t.eyebrow}</p>
            <h1>{t.h1[0]}<br /><i>{t.h1[1]}</i></h1>
            <p>{t.lead}</p>
            <div className={i.actions}><Link className={i.btn} href={quote}>{t.cta}</Link><a href="#sectors">{t.explore} ↓</a></div>
            <small>{t.illus}</small>
          </div>
          <aside className={`${i.report} ${c.scope}`}>
            <span>{t.scope}</span>
            <ul>{t.sectors.map(([name]) => <li key={name}>{name}</li>)}</ul>
            <small>{t.unlisted}</small>
          </aside>
        </div>
      </section>
      <div className={i.strip}><div className={i.track}>{[...t.strip, ...t.strip].map((x, n) => <span key={n}>{x} ◆</span>)}</div></div>
      <section id="sectors" className={i.dark}>
        <div className={`${s.wrap} ${s.two} ${i.head}`}><div><p className={s.eyebrow}>{t.sectorsEyebrow}</p><h2>{t.sectorsTitle}</h2></div><p className={c.light}>{t.sectorsText}</p></div>
        <div className={`${i.panels} ${c.panels}`}>
          {t.sectors.map(([name, text, ...tags], n) => (
            <article key={name} tabIndex={0}>
              <img src={px(PHOTOS[n])} alt="" loading="lazy" />
              <div>
                <b>0{n + 1}</b><h3>{name}</h3>
                <div className={c.more}>
                  <p>{text}</p>
                  <ul>{tags.map((x) => <li key={x}>{x}</li>)}</ul>
                  <Link href={`/${locale}/product-certification`}>{t.certLink} {locale === "ar" ? "←" : "→"}</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className={`${s.wrap} ${s.pad}`}>
        <p className={s.eyebrow}>{t.approach}</p>
        <p className={c.statement}><span>{t.statement[0]}</span> <em>{t.statement[1]}</em> <span className={c.fill}>{t.statement[2]}</span></p>
        <dl className={c.facts}>{t.facts.map(([value, label]) => <div key={label} className={s.reveal}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>
      </section>
      <section className={i.band}>
        <video className={i.bg} autoPlay muted loop playsInline poster={px(16176408)} src={video("32243781/13751578_1920_1080_50fps")} />
        <div className={`${s.wrap} ${s.two} ${c.floor}`}><h2>{t.floor[0]}<br /><i>{t.floor[1]}</i></h2><p>{t.floorText}</p></div>
      </section>
      <section className={`${s.wrap} ${s.pad}`}>
        <div className={s.two}><div><p className={s.eyebrow}>{t.who}</p><h2>{t.whoTitle}</h2></div><p>{t.whoText}</p></div>
        <div className={c.clients}>
          {t.clients.map(([name, text], n) => (
            <Link key={name} className={s.reveal} href={`/${locale}/${CLIENT_PAGES[n]}`}>
              <b>0{n + 1}</b><span><strong>{name}</strong>{text}</span><em aria-hidden="true">{locale === "ar" ? "←" : "→"}</em>
            </Link>
          ))}
        </div>
      </section>
      <section className={i.band}>
        <img className={i.bg} src={px(5878445)} alt="" loading="lazy" />
        <div className={s.wrap}>
          <p className={s.eyebrow}>{t.other}</p>
          <h2>{t.ask[0]}<br /><i>{t.ask[1]}</i></h2>
          <div className={i.actions}><Link className={i.btn} href={quote}>{t.cta}</Link><a href="mailto:quality@utic-sa.com">quality@utic-sa.com</a></div>
        </div>
      </section>
    </div>
  );
}
