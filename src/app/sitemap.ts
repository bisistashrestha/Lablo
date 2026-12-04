import type { MetadataRoute } from "next";
import { bisAlgorithms } from "@/data/bis-algorithms";
import { examPapers } from "@/data/exam-questions";
import { programs, subjects } from "@/data/labs";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    "/",
    "/subjects",
    "/about",
    ...subjects.map(({ slug }) => `/subjects/${slug}`),
    ...examPapers.map(({ subject }) => `/subjects/${subject}/exam-questions`),
    "/subjects/ai/revise",
    "/subjects/bio-inspired-systems/revise",
    ...bisAlgorithms.map(({ slug }) => `/subjects/bio-inspired-systems/${slug}`),
    ...programs.map(({ slug }) => `/programs/${slug}`),
  ];

  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "/" || path === "/subjects" ? "weekly" : "monthly",
  }));
}
