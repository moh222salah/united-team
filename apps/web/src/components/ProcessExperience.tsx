"use client";

import { useState, type KeyboardEvent } from "react";
import { journey } from "@/lib/home";
import type { Locale } from "@/lib/i18n";

const stageMeta = [
  {
    number: "01",
    code: "DISCOVERY",
    glyph: "◎",
    en: "Understand the need",
    ar: "افهم الاحتياج",
    output: {
      en: "Request details, the item or activity, location and intended objective.",
      ar: "تفاصيل الطلب والعنصر أو النشاط والموقع والهدف المطلوب.",
    },
  },
  {
    number: "02",
    code: "SCOPE DESIGN",
    glyph: "⌗",
    en: "Define the scope",
    ar: "حدّد النطاق",
    output: {
      en: "A clarified service scope, applicable criteria and proposed assessment route.",
      ar: "نطاق خدمة واضح ومعايير مطبقة ومسار تقييم مقترح.",
    },
  },
  {
    number: "03",
    code: "COORDINATION",
    glyph: "⇄",
    en: "Align the operation",
    ar: "نسّق التنفيذ",
    output: {
      en: "Agreed access, timing, contacts and required documentation.",
      ar: "ترتيبات الوصول والمواعيد وجهات الاتصال والمستندات المطلوبة.",
    },
  },
  {
    number: "04",
    code: "ASSESSMENT",
    glyph: "⌁",
    en: "Evaluate with evidence",
    ar: "قيّم بالأدلة",
    output: {
      en: "Recorded technical observations and evidence relevant to the agreed scope.",
      ar: "ملاحظات فنية وأدلة مسجلة ومرتبطة بنطاق العمل المتفق عليه.",
    },
  },
  {
    number: "05",
    code: "DELIVERY",
    glyph: "◇",
    en: "Deliver the outcome",
    ar: "سلّم النتيجة",
    output: {
      en: "A structured report communicating the result, scope and applicable limitations.",
      ar: "تقرير منظم يوضح النتيجة والنطاق والحدود المطبقة.",
    },
  },
];

export function ProcessExperience({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const ar = locale === "ar";
  const stage = stageMeta[active];
  const copy = journey[active];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const previousKeys = ar ? ["ArrowRight", "ArrowUp"] : ["ArrowLeft", "ArrowUp"];
    const nextKeys = ar ? ["ArrowLeft", "ArrowDown"] : ["ArrowRight", "ArrowDown"];
    let next = index;

    if (previousKeys.includes(event.key)) next = (index - 1 + stageMeta.length) % stageMeta.length;
    else if (nextKeys.includes(event.key)) next = (index + 1) % stageMeta.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = stageMeta.length - 1;
    else return;

    event.preventDefault();
    setActive(next);
    const target = event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`#process-tab-${next}`);
    target?.focus();
  }

  return (
    <div className="process-experience" data-active={active}>
      <div className="process-rail" role="tablist" aria-label={ar ? "مراحل العمل" : "Engagement stages"}>
        {stageMeta.map((item, index) => (
          <button
            key={item.number}
            type="button"
            role="tab"
            tabIndex={active === index ? 0 : -1}
            aria-selected={active === index}
            aria-controls="process-stage-panel"
            id={`process-tab-${index}`}
            className={`process-tab ${active === index ? "is-active" : ""} ${index < active ? "is-complete" : ""}`}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            <span className="process-tab-number">{item.number}</span>
            <span className="process-tab-label">{ar ? item.ar : item.en}</span>
            <span className="process-tab-state" aria-hidden="true">{index < active ? "✓" : "↗"}</span>
          </button>
        ))}
      </div>

      <div className="process-stage" id="process-stage-panel" role="tabpanel" aria-labelledby={`process-tab-${active}`} aria-live="polite" tabIndex={0}>
        <div className="process-stage-copy" key={stage.number}>
          <span className="process-kicker"><i />{stage.code}<span> / 05</span></span>
          <div className="process-stage-title">
            <span className="process-stage-index">{stage.number}</span>
            <h3>{copy.t[locale]}</h3>
          </div>
          <p>{copy.p[locale]}</p>
          <div className="process-stage-outcome">
            <span className="process-stage-outcome-label">{ar ? "المخرج المتوقع" : "EXPECTED STAGE OUTPUT"}</span>
            <p>{stage.output[locale]}</p>
          </div>
          <div className="process-proof">
            <span className="process-proof-icon">✓</span>
            <span>{ar ? "تُحدد التفاصيل وفق نطاق الخدمة المتفق عليه" : "Details are confirmed against the agreed service scope"}</span>
          </div>
          <div className="process-controls">
            <button type="button" className="process-next" onClick={() => setActive((active + 1) % journey.length)}>
              {active === journey.length - 1 ? (ar ? "ابدأ الرحلة مجددًا" : "Restart the journey") : (ar ? "المرحلة التالية" : "Next stage")}
              <span aria-hidden="true">{ar ? "←" : "→"}</span>
            </button>
            <span className="process-counter">{String(active + 1).padStart(2, "0")} <i>/</i> 05</span>
          </div>
        </div>

        <div className="process-orbit" aria-hidden="true">
          <div className="process-orbit-grid" />
          <div className="process-orbit-ring ring-one" />
          <div className="process-orbit-ring ring-two" />
          <div className="process-orbit-ring ring-three" />
          <div className="process-orbit-core">
            <span className="process-core-halo" />
            <span className="process-core-glyph">{stage.glyph}</span>
            <span className="process-core-label">UTIC</span>
          </div>
          <span className="process-orbit-node node-a">{stage.number}</span>
          <span className="process-orbit-node node-b">EVIDENCE</span>
          <span className="process-orbit-node node-c">TRUST</span>
          <span className="process-orbit-caption">{ar ? "منهج مترابط · نتيجة قابلة للتتبع" : "Connected method · Traceable outcome"}</span>
        </div>
      </div>
      <div
        className="process-progress"
        role="progressbar"
        aria-label={ar ? "التقدم خلال مراحل العمل" : "Progress through engagement stages"}
        aria-valuemin={1}
        aria-valuemax={journey.length}
        aria-valuenow={active + 1}
        aria-valuetext={ar ? `المرحلة ${active + 1} من ${journey.length}` : `Stage ${active + 1} of ${journey.length}`}
      >
        <span style={{ width: `${((active + 1) / journey.length) * 100}%` }} />
      </div>
    </div>
  );
}
