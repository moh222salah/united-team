import Link from "next/link";
import { Container, PageHero } from "@/components/Section";
import { FormCard } from "@/components/FormCard";
import { getLocale } from "@/lib/page";
import { t } from "@/lib/i18n";
import { site } from "@/lib/site";

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const ar = locale === "ar";
  const paths = [
    { href: "request-quotation", title: t("quote", locale), text: ar ? "لطلبات عروض الأسعار ونطاق الخدمة والتسعير." : "Quotation requests, service scope and pricing." },
    { href: "partner", title: t("partner", locale), text: ar ? "للتعاون الاستراتيجي مع الجهات والخبراء ومقدّمي الخدمة." : "Strategic cooperation with organizations, experts and providers." },
    { href: "careers", title: t("careers", locale), text: ar ? "للمهنيين المهتمين بالتميّز الفني والحياد." : "For professionals interested in technical excellence and impartiality." },
  ];
  return (
    <>
      <PageHero eyebrow={t("contact", locale)} title={ar ? "ابدأ المحادثة الصحيحة" : "Start the right conversation"} text={ar ? "اختر المسار الأنسب: عروض الأسعار أو الشراكات أو الوظائف أو التواصل المباشر." : "Choose the best route for service requests, partnerships, careers or direct contact."} />
      <Container className="grid gap-10 py-20 lg:grid-cols-[1fr_380px]">
        <FormCard
          type="contact"
          locale={locale}
          fields={[
            { name: "name", label: t("name", locale), required: true },
            { name: "email", label: t("email", locale), type: "email", required: true },
            { name: "phone", label: t("phone", locale), type: "tel" },
            { name: "company", label: t("company", locale) },
            { name: "message", label: t("message", locale), type: "textarea", required: true },
          ]}
        />
        <div className="space-y-5 self-start">
          <div className="card marks space-y-3 p-6 text-sm">
            <p><span className="text-muted">{t("phone", locale)}: </span><a dir="ltr" href={`tel:${site.phone.replace(/\s/g, "")}`} className="font-semibold">{site.phone}</a></p>
            <p><span className="text-muted">{t("email", locale)}: </span><a href={`mailto:${site.email}`} className="font-semibold">{site.email}</a></p>
            <p className="text-muted">{site.address[locale]}</p>
          </div>
          {paths.map((p) => (
            <Link key={p.href} href={`/${locale}/${p.href}`} className="card hover block p-6">
              <h3 className="font-bold">{p.title}</h3><p className="mt-1 text-sm leading-7 text-muted">{p.text}</p>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
