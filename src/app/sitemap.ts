import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Two public pages (cs and en); each lists the other as its language alternate.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { cs: site.url, en: `${site.url}/en` };
  return [
    {
      url: site.url,
      lastModified: site.updatedAt,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${site.url}/en`,
      lastModified: site.updatedAt,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
  ];
}
