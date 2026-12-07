import type { Metadata } from "next";
import { manifest } from "./docs/manifest";

export const productionOrigin = "https://interviewiq-lemon.vercel.app";
export function isProduction(environment = process.env.VERCEL_ENV) {
  return environment === "production";
}
export function publicPaths() {
  return ["/", ...manifest.filter(entry => entry.publication === "approved")
    .map(entry => `/docs${entry.slug ? `/${entry.slug}` : ""}`)];
}
export function indexingMetadata(path: string, environment = process.env.VERCEL_ENV): Metadata {
  if (!publicPaths().includes(path)) return { robots: { index: false, follow: false }, alternates: { canonical: null } };
  return {
    // Omit the redundant index/follow defaults to preserve the fixed HTML budget.
    robots: isProduction(environment) ? undefined : { index: false, follow: false },
    alternates: { canonical: isProduction(environment) ? `${productionOrigin}${path}` : null },
  };
}
