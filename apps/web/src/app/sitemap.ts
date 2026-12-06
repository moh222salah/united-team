import type { MetadataRoute } from "next";
import { aboutPages, industries, services } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/services", "/industries", "/accreditations", "/insights", "/contact", "/request-quotation", "/partner", "/careers", "/verify",
    ...aboutPages.map((a) => `/about/${a.slug}`),
    ...services.flatMap((s) => [`/services/${s.slug}`, ...s.subs.map((x) => `/services/${s.slug}/${x.slug}`)]),
    ...industries.map((i) => `/industries/${i.slug}`),
  ];
  return ["ar", "en"].flatMap((l) => paths.map((p) => ({ url: `${site.url}/${l}${p}`, changeFrequency: "monthly" as const })));
}
