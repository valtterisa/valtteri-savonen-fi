import type { Tab } from "./content";
import type { JsonLd } from "./json-ld";
import {
  createBlogJsonLd,
  createBlogPostingJsonLd,
  createHomeJsonLd,
} from "./json-ld";
import {
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  ogImageUrl,
} from "./site";

export type SeoData = {
  title: string;
  description: string;
  keywords?: string;
  image: string;
  url: string;
  type: "website" | "article";
  canonical: string;
  jsonLd?: JsonLd;
  articlePublished?: string;
  articleAuthor?: string;
  markdownUrl?: string;
  noindex?: boolean;
};

export const HOME_DOCUMENT_TITLE = "Valtteri Savonen - Homepage";

export function homeSeo(): SeoData {
  return {
    title: HOME_DOCUMENT_TITLE,
    description: DEFAULT_DESCRIPTION,
    keywords:
      "Valtteri Savonen, product engineer, Trustmary, Finland, quickshops.app, drophost.space, floras.app, haalarikone.fi",
    image: ogImageUrl("/og/home.png"),
    url: SITE_URL,
    type: "website",
    canonical: SITE_URL,
    jsonLd: createHomeJsonLd(),
    markdownUrl: "/index.md",
  };
}

export function tabSeo(tab: Tab): SeoData {
  if (tab === "blog") {
    return blogTabSeo();
  }

  if (tab === "experience") {
    return {
      ...homeSeo(),
      description:
        "Where Valtteri Savonen has worked: Trustmary, his own products, and client projects from Finland.",
      url: absoluteUrl("/?tab=experience"),
      canonical: absoluteUrl("/?tab=experience"),
    };
  }

  if (tab === "projects") {
    return {
      ...homeSeo(),
      description:
        "Side projects by Valtteri Savonen: haalarikone.fi (student overall search), landrr.js, and open-source work on MarbleCMS.",
      url: absoluteUrl("/?tab=projects"),
      canonical: absoluteUrl("/?tab=projects"),
    };
  }

  return homeSeo();
}

export function blogTabSeo(): SeoData {
  const blogUrl = absoluteUrl("/?tab=blog");

  return {
    ...homeSeo(),
    description:
      "Writing by Valtteri Savonen on products, engineering, and what he is learning.",
    keywords:
      "Valtteri Savonen blog, software, products, building on the web",
    image: ogImageUrl("/og/blog.png"),
    url: blogUrl,
    canonical: blogUrl,
    jsonLd: createBlogJsonLd(blogUrl),
  };
}

export type BlogPostSeoInput = {
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
};

export function blogPostSeo(
  slug: string,
  post: BlogPostSeoInput,
  authorName: string,
): SeoData {
  const description =
    post.description || `Read "${post.title}" on ${SITE_NAME}'s blog.`;
  const url = absoluteUrl(`/blog/${slug}`);
  const image = ogImageUrl(`/og/blog/${slug}.png`);

  const jsonLd = post.publishedAt
    ? createBlogPostingJsonLd({
        title: post.title,
        description,
        authorName,
        publishedAt: post.publishedAt,
        updatedAt: post.updatedAt,
        url,
        image,
      })
    : undefined;

  return {
    title: `${post.title} - ${SITE_NAME}`,
    description,
    image,
    url,
    type: "article",
    canonical: url,
    jsonLd,
    articlePublished: post.publishedAt,
    articleAuthor: authorName,
    markdownUrl: `/blog/${slug}.md`,
  };
}

export function notFoundSeo(path: string): SeoData {
  return {
    title: `Not Found - ${SITE_NAME}`,
    description: "The page you are looking for could not be found.",
    url: absoluteUrl(path),
    type: "website",
    canonical: absoluteUrl(path),
    image: ogImageUrl("/og/home.png"),
    noindex: true,
  };
}

export function blogNotFoundSeo(slug: string): SeoData {
  return {
    title: `Post Not Found - ${SITE_NAME}`,
    description: "The requested blog post could not be found.",
    url: absoluteUrl(`/blog/${slug}`),
    type: "website",
    canonical: absoluteUrl(`/blog/${slug}`),
    image: ogImageUrl("/og/blog.png"),
    noindex: true,
  };
}
