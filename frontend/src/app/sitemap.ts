import type { MetadataRoute } from "next";

// Mettre à jour ces dates uniquement quand le contenu de la page change.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://rituels.xiao-web.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-13"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/regles`,
      lastModified: new Date("2026-12-13"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/a-propos`,
      lastModified: new Date("2026-12-13"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/mentions-legales`,
      lastModified: new Date("2026-12-13"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
