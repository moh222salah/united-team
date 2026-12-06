export function Seal({ size = 220, className = "" }: { size?: number; className?: string }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i);
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g className="spin-slow" style={{ transformOrigin: "100px 100px" }}>
        {ticks.map((i) => (
          <line key={i} x1="100" y1="6" x2="100" y2={i % 6 === 0 ? 18 : 12} stroke="var(--muted)" strokeWidth={i % 6 === 0 ? 1.6 : 0.8} transform={`rotate(${i * 5} 100 100)`} />
        ))}
      </g>
      <circle cx="100" cy="100" r="72" fill="none" stroke="var(--brand)" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="62" fill="var(--brand-soft)" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 4" />
      <path d="M100 58 L136 72 V104 C136 126 120 140 100 148 C80 140 64 126 64 104 V72 Z" fill="var(--brand)" />
      <path d="M82 104 l13 13 l25 -28" fill="none" stroke="var(--brand-ink)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg width="38" height="38" viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="11" fill="var(--brand)" />
      <path d="M12 11 V22 a8 8 0 0 0 16 0 V11" fill="none" stroke="var(--brand-ink)" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="20" cy="31" r="2.2" fill="var(--accent)" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" className={`flip ${className}`} aria-hidden="true">
      <path d="M2 8h11M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
