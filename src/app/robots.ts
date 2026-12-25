import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/console", "/signin", "/api/"],
    },
    sitemap: `${PROFILE.siteUrl}/sitemap.xml`,
  };
}
