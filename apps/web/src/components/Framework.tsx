"use client";
import { useEffect, useState } from "react";
import { framework } from "@/lib/home";
import type { Locale } from "@/lib/i18n";

export function Framework({ locale }: { locale: Locale }) {
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((c) => (c + 1) % framework.length), 4200);
    return () => clearInterval(id);
  }, [tick]);
  const n = framework.length;
  return (
    <div className="fw">
      <div className="fw-list" role="tablist">
        {framework.map((f, k) => (
          <button key={k} type="button" role="tab" aria-selected={k === i} className={`fw-b ${k === i ? "on" : ""}`} onClick={() => { setI(k); setTick((x) => x + 1); }}>
            <span className="fk">{String(k + 1).padStart(2, "0")}</span>
            <span><b>{f.k[locale]}</b><small>{f.t[locale]}</small></span>
          </button>
        ))}
      </div>
      <div className="fw-stage">
        <svg className="fw-ring" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="86" /><circle cx="100" cy="100" r="58" className="d" /><circle cx="100" cy="100" r="30" />
          {framework.map((_, k) => { const a = (k / n) * Math.PI * 2 - Math.PI / 2; return <circle key={k} className={`nd ${k === i ? "on" : ""}`} cx={100 + 86 * Math.cos(a)} cy={100 + 86 * Math.sin(a)} r={k === i ? 8 : 5} />; })}
        </svg>
        <div className="fw-pn">
          {framework.map((f, k) => (
            <div key={k} className={`fw-p ${k === i ? "on" : ""}`}><h3>{f.t[locale]}</h3><p>{f.p[locale]}</p></div>
          ))}
        </div>
      </div>
    </div>
  );
}
