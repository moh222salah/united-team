import { Container, PageHero } from "@/components/Section";
import { Seal } from "@/components/Seal";
import { VerifyBox } from "@/components/VerifyBox";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";

export default async function Accreditations({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const ar = locale === "ar";
  const rows = [
    ["ISO/IEC 17020", ar ? "الفحص والتفتيش" : "Inspection"],
    ["ISO/IEC 17065", ar ? "اعتماد المنتجات" : "Product certification"],
    ["ISO/IEC 17025", ar ? "المعايرة والاختبار" : "Calibration & testing"],
    ["ISO/IEC 17021", ar ? "اعتماد أنظمة الإدارة" : "Management system certification"],
  ];
  return (
    <>
      <PageHero eyebrow={t("accreditations", locale)} title={ar ? "ثقة معتمدة للتأكيد الفني" : "Accredited confidence for technical assurance"} text={ar ? "تدعم الاعتمادات المعترف بها الحياد والكفاءة الفنية وموثوقية تقديم الخدمة." : "Recognised accreditation reinforces impartiality, technical competence and dependable service delivery."} />
      <Container className="grid gap-12 py-20 lg:grid-cols-2">
        <div className="space-y-3">
          {rows.map(([a, b]) => (
            <div key={a} className="card flex items-center justify-between p-5">
              <span className="font-mono font-bold text-brand">{a}</span><span className="text-muted">{b}</span>
            </div>
          ))}
          {/* TODO: add accreditation body name, certificate numbers and scope documents once provided. */}
        </div>
        <div className="space-y-6">
          <div className="card marks grid place-items-center p-10"><Seal size={220} /></div>
          <VerifyBox locale={locale} />
        </div>
      </Container>
    </>
  );
}
