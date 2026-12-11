import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const ROUTES = ["/", "/a-propos", "/equipe", "/tarifs", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.seo.siteUrl).replace(/\/$/, "");
  const lastModified = new Date();

  return ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
