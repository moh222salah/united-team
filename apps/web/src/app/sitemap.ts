import type { MetadataRoute } from "next";
import { routes } from "@/generated/pages";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...Object.values(routes), "/partner", "/careers"];
  return ["ar", "en"].flatMap((l) => paths.map((p) => ({ url: `${site.url}/${l}${p}`, changeFrequency: "monthly" as const })));
}
