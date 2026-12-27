import type { CSSProperties } from "react";
import i from "./Inspection.module.css";

export default function Fill({ text }: { text: string }) {
  const words = text.split(" ");
  return <span className={i.fill}>{words.map((w, n) => <span key={n} style={{ "--n": n / words.length } as CSSProperties}>{w} </span>)}</span>;
}
