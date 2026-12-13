import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { concernsCatalog, treatmentsCatalog } from "@/data/catalog";

const STATIC_ROUTES = [
  "/",
  "/appointment",
  "/categorie-preocupations",
  "/categorie-solutions",
  "/a-propos",
  "/equipe",
  "/tarifs",
  "/carte-cadeau",
  "/contact",
  "/mentions-legales",
  "/protection-des-donnees-personnelles",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.seo.siteUrl).replace(/\/$/, "");
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));

  const concernEntries: MetadataRoute.Sitemap = concernsCatalog.map((concern) => ({
    url: `${baseUrl}${concern.href}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const treatmentEntries: MetadataRoute.Sitemap = treatmentsCatalog.map((t) => ({
    url: `${baseUrl}/nos-solutions/${t.categorySlug}/${t.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...concernEntries, ...treatmentEntries];
}
