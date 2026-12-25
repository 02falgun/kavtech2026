import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/projects", "/experience", "/skills", "/about", "/contact", "/privacy-policy"];
  const now = new Date();
  return routes.map((route) => ({
    url: `${PROFILE.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
