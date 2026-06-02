export const docsPages = [
  {
    slug: "getting-started",
    title: "Getting Started",
    description: "Set up the starter kit and launch your first product page quickly.",
    order: 1,
    content: [
      {
        heading: "1. Configure environment",
        body: "Copy .env.example, set your site URL, and confirm your product brand variables.",
      },
      {
        heading: "2. Pick a template",
        body: "Choose a product template: SaaS dashboard, SEO tool, blog, docs, or waitlist.",
      },
      {
        heading: "3. Add your content",
        body: "Use the registry files and metadata helpers to keep every new route SEO-safe.",
      },
    ],
  },
  {
    slug: "seo-guardrails",
    title: "SEO Guardrails",
    description: "Understand the technical SEO defaults baked into this starter kit.",
    order: 2,
    content: [
      {
        heading: "Metadata first",
        body: "Every public page should call buildMetadata() so title, OG, Twitter, and canonical stay in sync.",
      },
      {
        heading: "Route discipline",
        body: "Keep one intent per page and make the sitemap reflect only the pages you truly want indexed.",
      },
    ],
  },
  {
    slug: "deployment",
    title: "Deployment",
    description: "Launch the app to production and wire up CI, analytics, and billing.",
    order: 3,
    content: [
      {
        heading: "Preview branches",
        body: "Use the GitHub workflow to verify the app on every pull request.",
      },
      {
        heading: "Production values",
        body: "Set billing, auth, analytics, and email env vars before shipping publicly.",
      },
    ],
  },
];

export function getDocPageBySlug(slug) {
  return docsPages.find((page) => page.slug === slug);
}
