import type { Metadata } from "next";
import {
  content,
  paths,
  SITE_URL,
  type Locale,
  type PageKey,
} from "@/content/site";

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const t = content[locale];
  const { title, description } = page === "home" ? t.meta : t.caseStudy.meta;
  const images = [
    { url: `/og-${locale}.png`, width: 1200, height: 630, alt: t.meta.title },
  ];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: t.fullName }],
    alternates: {
      canonical: paths[page][locale],
      languages: { ...paths[page], "x-default": paths[page].en },
    },
    openGraph: {
      type: page === "home" ? "website" : "article",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      url: paths[page][locale],
      siteName: t.fullName,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
