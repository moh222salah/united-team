import { Container, PageHero } from "@/components/Section";
import { FormCard } from "@/components/FormCard";
import { industries, services, steps } from "@/lib/content";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export default async function Quote({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const ar = locale === "ar";
  return (
    <>
      <PageHero eyebrow={t("quote", locale)} title={ar ? "اطلب عرض سعر / أمر خدمة" : "Request Quotation / Service Order"} text={ar ? "أرسل نطاق الخدمة ومتطلباتك الفنية ليوجّه UTIC طلبك بشكل صحيح." : "Send your service scope and technical requirements so UTIC can route your request correctly."} />
      <Container className="grid gap-10 py-20 lg:grid-cols-[1fr_360px]">
        <FormCard
          type="quotation"
          locale={locale}
          fields={[
            { name: "name", label: t("name", locale), required: true },
            { name: "email", label: t("email", locale), type: "email", required: true },
            { name: "phone", label: t("phone", locale), type: "tel" },
            { name: "company", label: t("company", locale) },
            { name: "service", label: t("service", locale), type: "select", required: true, options: services.map((s) => s.title[locale]) },
            { name: "industry", label: t("industry", locale), type: "select", options: industries.map((i) => i.title[locale]) },
            { name: "sites", label: t("sites", locale) },
            { name: "message", label: ar ? "النطاق والمتطلبات الفنية" : "Scope & technical requirements", type: "textarea", required: true },
          ]}
        />
        <ol className="space-y-5 self-start">
          {steps.map((s, i) => (
            <li key={i} className="card flex gap-4 p-5">
              <span className="font-mono text-2xl font-bold text-brand">0{i + 1}</span>
              <div><h3 className="font-bold">{s.title[locale]}</h3><p className="mt-1 text-sm leading-7 text-muted">{s.text[locale]}</p></div>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
