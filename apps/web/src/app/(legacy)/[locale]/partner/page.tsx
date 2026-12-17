import { Container, PageHero } from "@/components/Section";
import { FormCard } from "@/components/FormCard";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export default async function Partner({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const ar = locale === "ar";
  return (
    <>
      <PageHero eyebrow={t("partner", locale)} title={ar ? "شراكات تبني الثقة" : "Partnerships that build trust"} text={ar ? "للتعاون الاستراتيجي مع المؤسسات والخبراء ومقدّمي الخدمات." : "Strategic cooperation with organizations, experts and service providers."} />
      <Container className="max-w-3xl py-20">
        <FormCard
          type="partner"
          locale={locale}
          fields={[
            { name: "name", label: t("name", locale), required: true },
            { name: "email", label: t("email", locale), type: "email", required: true },
            { name: "phone", label: t("phone", locale), type: "tel" },
            { name: "company", label: t("company", locale) },
            { name: "partnership_type", label: t("partnership", locale), type: "select", options: ar ? ["جهة / مؤسسة", "خبير فني", "مقدّم خدمة"] : ["Organization", "Technical expert", "Service provider"] },
            { name: "message", label: t("message", locale), type: "textarea", required: true },
          ]}
        />
      </Container>
    </>
  );
}
