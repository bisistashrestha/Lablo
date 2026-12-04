import type { MetadataRoute } from "next";
import { programs, subjects } from "@/data/labs";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    "/",
    "/subjects",
    "/about",
    ...subjects.map(({ slug }) => `/subjects/${slug}`),
    ...programs.map(({ slug }) => `/programs/${slug}`),
  ];

  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "/" || path === "/subjects" ? "weekly" : "monthly",
  }));
}
