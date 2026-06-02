export const posts = [
  {
    slug: "how-to-ship-an-seo-first-micro-saas",
    title: "How to Ship an SEO-First Micro SaaS",
    description: "A practical guide to turning search intent into product pages that convert.",
    publishedAt: "2026-06-01",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Start with one intent",
        body: "Do not blend multiple intents onto one page. Use one primary query and build the page around it.",
      },
      {
        heading: "Create crawlable routes",
        body: "Keep important pages in the App Router so they can be rendered cleanly and indexed consistently.",
      },
      {
        heading: "Link the ecosystem",
        body: "Homepage, tool pages, docs, and blog posts should reinforce each other through internal links.",
      },
    ],
    tags: ["seo", "micro-saas", "indie-hacker"],
  },
  {
    slug: "why-title-templates-matter",
    title: "Why Title Templates Matter More Than You Think",
    description: "A title template keeps your site consistent and prevents brand duplication.",
    publishedAt: "2026-05-28",
    readingTime: "5 min read",
    sections: [
      {
        heading: "Avoid duplication",
        body: "Templates make every child page concise and prevent repetitive brand suffixes.",
      },
      {
        heading: "Improve CTR",
        body: "Clear titles help searchers understand the page before they click.",
      },
    ],
    tags: ["seo", "metadata"],
  },
  {
    slug: "internal-links-for-startups",
    title: "Internal Links for Startups",
    description: "How a simple internal linking strategy helps new websites get discovered faster.",
    publishedAt: "2026-05-20",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Map your pages",
        body: "Start with the homepage, then connect product pages, docs, and content pages in a predictable graph.",
      },
      {
        heading: "Use hub pages",
        body: "Tools, docs, and blog indexes work well as hubs that distribute authority across the site.",
      },
    ],
    tags: ["seo", "growth"],
  },
];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}
