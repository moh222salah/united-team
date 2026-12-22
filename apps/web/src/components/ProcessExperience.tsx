"use client";

import { useState } from "react";
import { journey } from "@/lib/home";
import type { Locale } from "@/lib/i18n";

const stageMeta = [
  { number: "01", code: "DISCOVERY", glyph: "◎", en: "Understand the need", ar: "افهم الاحتياج" },
  { number: "02", code: "SCOPE DESIGN", glyph: "⌗", en: "Define the scope", ar: "حدّد النطاق" },
  { number: "03", code: "COORDINATION", glyph: "⇄", en: "Align the operation", ar: "نسّق التنفيذ" },
  { number: "04", code: "ASSESSMENT", glyph: "⌁", en: "Evaluate with evidence", ar: "قيّم بالأدلة" },
  { number: "05", code: "DELIVERY", glyph: "◇", en: "Deliver the outcome", ar: "سلّم النتيجة" },
];

export function ProcessExperience({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const ar = locale === "ar";
  const stage = stageMeta[active];
  const copy = journey[active];

  return (
    <div className="process-experience" data-active={active}>
      <div className="process-rail" role="tablist" aria-label={ar ? "مراحل العمل" : "Engagement stages"}>
        {stageMeta.map((item, index) => (
          <button
            key={item.number}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="process-stage-panel"
            id={`process-tab-${index}`}
            className={`process-tab ${active === index ? "is-active" : ""} ${index < active ? "is-complete" : ""}`}
            onClick={() => setActive(index)}
          >
            <span className="process-tab-number">{item.number}</span>
            <span className="process-tab-label">{ar ? item.ar : item.en}</span>
            <span className="process-tab-state" aria-hidden="true">{index < active ? "✓" : "↗"}</span>
          </button>
        ))}
      </div>

      <div className="process-stage" id="process-stage-panel" role="tabpanel" aria-labelledby={`process-tab-${active}`}>
        <div className="process-stage-copy" key={stage.number}>
          <span className="process-kicker"><i />{stage.code}<span> / 05</span></span>
          <div className="process-stage-title">
            <span className="process-stage-index">{stage.number}</span>
            <h3>{copy.t[locale]}</h3>
          </div>
          <p>{copy.p[locale]}</p>
          <div className="process-proof">
            <span className="process-proof-icon">✓</span>
            <span>{ar ? "مخرج واضح وموثق لكل مرحلة" : "A clear, documented output at every stage"}</span>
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
      <div className="process-progress" aria-hidden="true"><span style={{ width: `${((active + 1) / journey.length) * 100}%` }} /></div>
    </div>
  );
}
