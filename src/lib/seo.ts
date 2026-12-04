import type { Metadata } from "next";

export const SITE_URL = "https://lablo.vercel.app";
export const SITE_NAME = "Lablo";

export type BreadcrumbEntry = { name: string; path: string };

function fitDescription(value: string) {
  let description = value.replace(/\s+/g, " ").trim();
  const additions = [
    " Review the worked example and viva questions.",
    " Use the walkthrough to prepare for your practical exam.",
  ];

  for (const addition of additions) {
    if (description.length >= 140) break;
    description += addition;
  }

  if (description.length > 160) {
    description = `${description
      .slice(0, 157)
      .replace(/\s+\S*$/, "")
      .trim()}…`;
  }

  if (description.length < 140 || description.length > 160) {
    throw new Error(`SEO description must be 140–160 characters; got ${description.length}.`);
  }
  return description;
}

/** Return the first candidate title that fits the 50–60 character SEO range. */
export function fitTitle(candidates: string[]) {
  const title = candidates.find((item) => item.length >= 50 && item.length <= 60);
  if (!title) throw new Error(`No SEO title candidate fits 50–60 characters: ${candidates[0]}`);
  return title;
}

export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  if (title.length < 50 || title.length > 60) {
    throw new Error(`SEO title must be 50–60 characters; got ${title.length}: ${title}`);
  }

  const finalDescription = fitDescription(description);
  return {
    title,
    description: finalDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description: finalDescription,
      url: path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Lablo: engineering lab programs, explanations, and viva preparation",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: finalDescription,
      images: ["/twitter-image"],
    },
  };
}

export function breadcrumbJsonLd(items: BreadcrumbEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(path, SITE_URL).toString(),
    })),
  };
}
