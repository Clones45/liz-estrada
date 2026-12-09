import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// /_next/ is intentionally NOT disallowed: Google needs the CSS, JS and
// optimized images served from it to render the pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
