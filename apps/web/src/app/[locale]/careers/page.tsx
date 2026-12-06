import { Container, PageHero } from "@/components/Section";
import { FormCard } from "@/components/FormCard";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export default async function Careers({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const ar = locale === "ar";
  return (
    <>
      <PageHero eyebrow={t("careers", locale)} title={ar ? "انضم إلى فريق يقدّر الحياد والإتقان" : "Join a team that values impartiality and craft"} text={ar ? "نبحث عن مهنيين يؤمنون بالتميّز الفني والنزاهة." : "We look for professionals who believe in technical excellence and integrity."} />
      <Container className="max-w-3xl py-20">
        <FormCard
          type="career"
          locale={locale}
          fields={[
            { name: "name", label: t("name", locale), required: true },
            { name: "email", label: t("email", locale), type: "email", required: true },
            { name: "phone", label: t("phone", locale), type: "tel" },
            { name: "position", label: t("position", locale), required: true },
            { name: "cv_url", label: t("cv", locale), type: "url" },
            { name: "message", label: ar ? "نبذة عنك" : "About you", type: "textarea", required: true },
          ]}
        />
      </Container>
    </>
  );
}
