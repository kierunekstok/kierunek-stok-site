import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://kierunekstok.pl",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
