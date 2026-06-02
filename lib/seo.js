/**
 * 🎯 SEO HELPER
 *
 * Use buildMetadata() for every public page to get full SEO coverage.
 *
 * EXAMPLE:
 *   export const metadata = buildMetadata({
 *     title: "Page Title",
 *     description: "Page description",
 *     path: "/page-name",
 *   });
 *
 * OPTIONS:
 *   title       - Page title (required)
 *   description - Page description (required)
 *   path        - URL path, defaults to "/"
 *   image       - OG image path, defaults to "/opengraph-image"
 *   twitterImage- Twitter image path, defaults to "/twitter-image"
 *   noindex     - Set true to hide from Google (private pages)
 */

import { site } from "./site.js";

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/opengraph-image",
  twitterImage = "/twitter-image",
  noindex = false,
}) {
  const url = new URL(
    path,
    site.url.endsWith("/") ? site.url : `${site.url}/`,
  ).toString();

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    robots: noindex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: site.locale,
      url,
      siteName: site.name,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} - ${site.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [twitterImage],
      creator: site.xHandle,
      site: site.xHandle,
    },
  };
}
