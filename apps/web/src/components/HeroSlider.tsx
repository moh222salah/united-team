"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "./Seal";
import { VerifyBox } from "./VerifyBox";
import { services } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";

const SLIDES = [
  { svg: "/img/hero-1.svg", ph: "https://images.unsplash.com/photo-1748348389780-3eb3ce44ac65?auto=format&fit=crop&crop=entropy&w=2000&q=78", alt: { en: "An engineer inspecting stainless-steel industrial systems", ar: "مهندس يفحص أنظمة صناعية من الفولاذ المقاوم للصدأ" } },
  { svg: "/img/hero-2.svg", ph: "https://images.unsplash.com/photo-1669101283142-a61e26f8c352?auto=format&fit=crop&crop=entropy&w=2000&q=78", alt: { en: "Precision testing inside a technical laboratory", ar: "اختبارات دقيقة داخل مختبر فني" } },
  { svg: "/img/hero-3.svg", ph: "https://images.unsplash.com/photo-1758146296671-0e46a91739a8?auto=format&fit=crop&crop=entropy&w=2000&q=78", alt: { en: "An international shipping port", ar: "ميناء شحن دولي" } },
];
const MS = 3000;

export function HeroSlider({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const p = `/${locale}`;
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const root = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  const go = useCallback((n: number) => { setI((c) => { setPrev(c); return (n + SLIDES.length) % SLIDES.length; }); }, []);
  const arm = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => setI((c) => { setPrev(c); return (c + 1) % SLIDES.length; }), MS);
  }, []);
  useEffect(() => { arm(); return () => { if (timer.current) clearInterval(timer.current); }; }, [arm]);

  // golden dust (cheap, paused offscreen)
  useEffect(() => {
    const c = cv.current; if (!c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = c.getContext("2d"); if (!x) return;
    let W = 0, H = 0, vis = true, raf = 0;
    const dpr = innerWidth < 760 ? 1 : 1.5;
    const size = () => { W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const n = Math.min(innerWidth < 760 ? 22 : 46, Math.round(innerWidth / 26));
    const ps = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + 0.4, v: Math.random() * 0.35 + 0.1, a: Math.random() * 0.6 + 0.2, t: Math.random() * 6.28 }));
    const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; }); io.observe(c);
    addEventListener("resize", size);
    const loop = () => {
      if (vis && !document.hidden) {
        x.clearRect(0, 0, W, H);
        for (const q of ps) {
          q.y -= q.v; q.x += Math.sin((q.t += 0.01)) * 0.3; if (q.y < -5) { q.y = H + 5; q.x = Math.random() * W; }
          x.fillStyle = `rgba(255,226,150,${(q.a * 0.35).toFixed(2)})`; x.beginPath(); x.arc(q.x, q.y, q.r * 3, 0, 6.283); x.fill();
          x.fillStyle = `rgba(255,236,190,${q.a.toFixed(2)})`; x.beginPath(); x.arc(q.x, q.y, q.r, 0, 6.283); x.fill();
        }
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); };
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const r = root.current; if (!r) return; const b = r.getBoundingClientRect();
    r.style.setProperty("--px", String((e.clientX - b.left) / b.width - 0.5)); r.style.setProperty("--py", String((e.clientY - b.top) / b.height - 0.5));
  };

  return (
    <section ref={root} onMouseMove={onMove} className="uh" aria-roledescription="carousel">
      <div className="uh-slides" aria-hidden="true">
        {SLIDES.map((s, k) => (
          <div key={s.svg} className={`uh-slide ${k === i ? "on" : k === prev ? "out" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.svg} alt="" decoding="async" fetchPriority={k === 0 ? "high" : "low"} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ph" src={s.ph} alt={s.alt[locale]} referrerPolicy="no-referrer" decoding="async" loading={k === 0 ? "eager" : "lazy"} onError={(e) => e.currentTarget.remove()} />
          </div>
        ))}
      </div>
      <canvas ref={cv} className="uh-dust" aria-hidden="true" />
      <div className="uh-scrim" />
      <div className="uh-in">
        <div>
          <span className="uh-k"><i />{ar ? "ضمان مستقل · ثقة فنية" : "Independent assurance · Technical confidence"}</span>
          <h1 className="uh-h">
            {ar ? (<>ما وراء الامتثال.<br /><em>ثقة تُبنى بالدليل.</em></>) : (<>Beyond compliance.<br />Built on <em>trust.</em></>)}
          </h1>
          <p className="uh-p">{ar ? "خدمات مستقلة للتفتيش وتصديق المنتجات والمعايرة والاختبارات؛ تستند إلى الأدلة الفنية، وتُنفذ بنزاهة، لتمنح كل قرار وضوحًا وثقة." : "Independent inspection, product certification, calibration and testing, engineered around technical evidence, delivered with integrity, and designed to make every decision clearer."}</p>
          <div className="uh-cta">
            <Link href={`${p}/request-quotation`} className="btn btn-primary">{ar ? "ناقش متطلباتك" : "Discuss your requirements"} <Arrow /></Link>
            <Link href={`${p}/services`} className="btn uh-glass">{ar ? "اكتشف قدراتنا" : "Explore our capabilities"}</Link>
          </div>
          <ul className="uh-trust">{(ar ? ["تقييم مستقل", "تقارير قائمة على الأدلة", "نطاق محدد"] : ["Independent assessment", "Evidence-led reports", "Defined scope"]).map((x) => <li key={x}>✓ {x}</li>)}</ul>
        </div>
        <div className="uh-verify"><p className="eyebrow !text-[#f1c768] mb-3">{t("verify", locale)}</p><VerifyBox locale={locale} compact /></div>
      </div>
      <nav className="uh-dock" aria-label={t("services", locale)}>
        {services.map((s) => (
          <Link key={s.slug} href={`${p}/services/${s.slug}`}><b>{s.code}</b><span>{s.title[locale]}</span></Link>
        ))}
      </nav>
      <div className="uh-ctl">
        <button type="button" aria-label="Previous" onClick={() => { go(i - 1); arm(); }}><Arrow className="!rotate-180" /></button>
        <div className="uh-dots">{SLIDES.map((s, k) => <button key={s.svg} type="button" aria-label={`${k + 1}`} aria-current={k === i} className={k === i ? "on" : ""} onClick={() => { go(k); arm(); }}><i key={i} /></button>)}</div>
        <button type="button" aria-label="Next" onClick={() => { go(i + 1); arm(); }}><Arrow /></button>
      </div>
    </section>
  );
}
