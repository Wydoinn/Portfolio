import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified: new Date(), priority: 1 },
    { url: `${siteUrl}/resume`, lastModified: new Date(), priority: 0.6 },
  ];
}
