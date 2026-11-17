import { SITE_URL } from "@/lib/seo";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The form endpoint, and the installer redirect: crawlers following
      // it would download the .exe and count as downloads on GitHub.
      disallow: ["/api/", "/ekell/laadi-alla/windows"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
