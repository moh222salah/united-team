"use client";
import { useEffect } from "react";

export function Spotlight() {
  useEffect(() => {
    const f = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.(".spot, .card.hover") as HTMLElement | null;
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", `${e.clientX - r.left}px`); t.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", f, { passive: true });
    return () => document.removeEventListener("pointermove", f);
  }, []);
  return null;
}
