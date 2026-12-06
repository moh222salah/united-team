import { Container } from "@/components/Section";
import { Dashboard } from "./Dashboard";
import { getLocale } from "@/lib/page";

export const metadata = { robots: { index: false, follow: false } };

export default async function Admin({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  return (
    <Container className="py-12">
      <Dashboard locale={locale} />
    </Container>
  );
}
