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
      <PageHero eyebrow={ar ? "التسجيل والنطاق" : "Registration & scope"} title={ar ? "مرجع يمكن التحقق منه ونطاق محدد." : "A verifiable reference. A defined scope."} text={ar ? "تظهر UTIC في دليل الهيئة السعودية للمواصفات للشركات المسجلة في مجال التفتيش والتصديق تحت المرجع INSP 0131. ويتضمن القيد المنشور تصنيفات خدمية محددة، ولا ينبغي تفسيره باعتباره اعتمادًا شاملًا لكل الخدمات." : "UTIC appears in the SASO directory of registered inspection and certification companies under reference INSP 0131. The published entry shows specific service classifications and should not be read as blanket accreditation for every service."} />
      <Container className="grid gap-12 py-20 lg:grid-cols-2">
        <div className="space-y-3">
          {rows.map(([a, b]) => (
            <div key={a} className="card flex items-center justify-between p-5">
              <span className="font-mono font-bold text-brand">{a}</span><span className="text-muted">{b}</span>
            </div>
          ))}
          <a href="https://saso.gov.sa/en/about/sectors/product-safety/Documents/Inspection-and-Examination-EN.pdf#page=44" target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4">{ar ? "عرض السجل الرسمي" : "View official directory"}</a>
          <p className="text-sm text-muted">{ar ? "المعايير أعلاه تؤطّر خطوط خدماتنا، وتأكيد النطاق الدقيق وحالة الموافقة يتم مع الجهة المختصة." : "The standards above frame our service lines; confirm exact scope and approval status with the relevant authority."}</p>
        </div>
        <div className="space-y-6">
          <div className="card marks grid place-items-center p-10"><Seal size={220} /></div>
          <VerifyBox locale={locale} />
        </div>
      </Container>
    </>
  );
}
