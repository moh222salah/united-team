"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

export function LangSwitch({ locale }: { locale: Locale }) {
  const path = usePathname() || `/${locale}`;
  const other: Locale = locale === "ar" ? "en" : "ar";
  const href = path.replace(/^\/(ar|en)/, `/${other}`) || `/${other}`;
  return (
    <Link href={href} hrefLang={other} className="grid h-10 min-w-10 place-items-center rounded-full border border-line px-3 text-sm font-semibold transition hover:border-brand hover:text-brand">
      {other === "en" ? "EN" : "ع"}
    </Link>
  );
}
