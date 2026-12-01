import type { MetadataRoute } from "next";

// Temporär URL domän för sitemap, ändra till riktig domän när den är live

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/services/web-development",
    "/services/system-development",
    "/services/it-consulting",
    "/contact",
  ];

  const locales = ["sv", "en"];

  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${siteUrl}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : 0.8,
    })),
  );
}
