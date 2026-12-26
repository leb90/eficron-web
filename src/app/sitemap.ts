import type { MetadataRoute } from "next";

const SITIO = "https://eficron.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/pricing", "/terms", "/privacy", "/refunds"].flatMap((r) => {
    const languages = { es: SITIO + (r || "/"), en: `${SITIO}/en${r}` };
    return [languages.es, languages.en].map((url) => ({ url, priority: r === "" ? 1 : r === "/pricing" ? 0.8 : 0.3, alternates: { languages } }));
  });
}
