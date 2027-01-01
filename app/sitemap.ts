import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { blogPosts } from "@/data/blog";
import { PREFIXED_LOCALES, hreflangs, isTranslatedPath, localePath } from "@/lib/i18n/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date(siteConfig.dates.updated);

  const staticRoutes: { path: string; priority: number; freq: "weekly" | "monthly" | "daily" }[] = [
    { path: "/", priority: 1.0, freq: "daily" },
    { path: "/xtream-iptv", priority: 0.95, freq: "weekly" },
    { path: "/preise", priority: 0.9, freq: "weekly" },
    { path: "/best-iptv-streaming-service", priority: 0.85, freq: "weekly" },
    { path: "/xtream-iptv-player", priority: 0.85, freq: "weekly" },
    { path: "/xtream-iptv-apk", priority: 0.85, freq: "weekly" },
    { path: "/xtream-codes", priority: 0.85, freq: "weekly" },
    { path: "/xtream-iptv-kodlari", priority: 0.8, freq: "weekly" },
    { path: "/installation", priority: 0.7, freq: "monthly" },
    { path: "/blog", priority: 0.7, freq: "weekly" },
    { path: "/faq", priority: 0.7, freq: "monthly" },
    { path: "/hakkimizda", priority: 0.5, freq: "monthly" },
    { path: "/kontakt", priority: 0.6, freq: "monthly" },
    { path: "/datenschutz", priority: 0.3, freq: "monthly" },
    { path: "/agb", priority: 0.3, freq: "monthly" },
  ];

  const routes: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
    ...(isTranslatedPath(r.path) ? { alternates: { languages: hreflangs(base, r.path) } } : {}),
  }));

  // The same pages in French, German, English, Spanish and Dutch
  const translated: MetadataRoute.Sitemap = staticRoutes
    .filter((r) => isTranslatedPath(r.path))
    .flatMap((r) =>
      PREFIXED_LOCALES.map((lang) => ({
        url: `${base}${localePath(lang, r.path)}`,
        lastModified: now,
        changeFrequency: r.freq,
        priority: Math.round(r.priority * 0.9 * 100) / 100,
        alternates: { languages: hreflangs(base, r.path) },
      }))
    );

  const posts: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...routes, ...translated, ...posts];
}
