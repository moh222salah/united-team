import { Reveal } from "./Reveal";
import { SectionHead, Container } from "./Section";
import { faqs } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function Faq({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q[locale], acceptedAnswer: { "@type": "Answer", text: f.a[locale] } })),
  };
  return (
    <section className="border-t border-line py-24">
      <Container>
        <SectionHead center eyebrow={ar ? "الأسئلة الشائعة" : "FAQ"} title={ar ? "أكثر الأسئلة التي نتلقاها" : "Questions we hear most"} />
        <Reveal className="mx-auto grid max-w-3xl gap-3">
          {faqs.map((f, i) => (
            <details key={i} className="card group p-0" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold [&::-webkit-details-marker]:hidden">
                {f.q[locale]}
                <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brandsoft text-brand transition group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-5 leading-8 text-muted">{f.a[locale]}</p>
            </details>
          ))}
        </Reveal>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      </Container>
    </section>
  );
}
