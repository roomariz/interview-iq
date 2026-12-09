import type { MetadataRoute } from "next";
import { isProduction, productionOrigin } from "../lib/indexing";

export default function robots(): MetadataRoute.Robots {
  return isProduction() ? {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${productionOrigin}/sitemap.xml`,
  } : { rules: { userAgent: "*", disallow: "/" } };
}
