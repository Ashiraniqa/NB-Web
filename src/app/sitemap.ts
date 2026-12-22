import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const routes = ["", "/about", "/designing", "/printing", "/marketing", "/clients", "/contact"].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date("2026-04-10"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  return routes;
}
