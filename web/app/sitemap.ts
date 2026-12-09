import type { MetadataRoute } from "next";
import { isProduction, productionOrigin, publicPaths } from "../lib/indexing";

export default function sitemap(): MetadataRoute.Sitemap {
  return isProduction() ? publicPaths().map(path => ({ url: `${productionOrigin}${path}` })) : [];
}
