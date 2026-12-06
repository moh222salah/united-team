import { Container, PageHero } from "@/components/Section";
import { VerifyBox } from "@/components/VerifyBox";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export default async function Verify({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const ar = locale === "ar";
  return (
    <>
      <PageHero eyebrow={t("verify", locale)} title={ar ? "تحقق من صلاحية الشهادة" : "Verify a certificate"} text={ar ? "أدخل رقم الشهادة الصادرة عن UTIC لعرض بياناتها وحالتها الحالية." : "Enter the certificate number issued by UTIC to see its details and current status."} />
      <Container className="max-w-2xl py-20"><VerifyBox locale={locale} /></Container>
    </>
  );
}
