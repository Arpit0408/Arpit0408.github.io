import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://arpit0408.github.io", lastModified: new Date() }];
}
