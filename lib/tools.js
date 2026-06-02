/**
 * 🛠️ TOOLS LIST
 *
 * Add a new tool by copying an object and changing the content.
 * Each tool automatically gets:
 *   - Dedicated page: /tools/{slug}
 *   - Full SEO metadata
 *   - Sitemap entry
 *   - JSON-LD schema
 *
 * SCHEMA:
 * {
 *   slug: "url-slug",          // URL slug (no spaces, lowercase)
 *   name: "Display Name",      // Name shown on card
 *   title: "SEO Title",        // <title> tag
 *   description: "Short desc", // Text on card
 *   metaDescription: "...",    // Meta description for Google
 *   useCase: "Best for...",    // Short use case
 *   cta: {                     // Call-to-action button
 *     label: "Open Tool",
 *     href: "/tools/url-slug"
 *   },
 *   sections: [                // Content sections
 *     { heading: "...", body: "..." }
 *   ],
 *   faqs: [                    // FAQ schema (SEO)
 *     { question: "...", answer: "..." }
 *   ]
 * }
 */

export const tools = [
  {
    slug: "keyword-magic",
    name: "Keyword Magic",
    title: "Keyword Magic for Indie Hackers",
    description:
      "Generate keyword clusters, intent labels, and SERP-friendly topic maps.",
    metaDescription:
      "Generate keyword clusters, intent labels, and topic maps for new pages before you write them.",
    useCase: "Validate new pages before you write them.",
    cta: {
      label: "Open Keyword Magic",
      href: "/tools/keyword-magic",
    },
    sections: [
      {
        heading: "What it does",
        body: "Turn raw ideas into topic clusters so every page targets one clear search intent.",
      },
      {
        heading: "Why it matters",
        body: "This keeps you from shipping vague pages that Google cannot classify cleanly.",
      },
    ],
    faqs: [
      {
        question: "Who should use this tool?",
        answer:
          "Indie founders and marketers who want to validate search intent before writing content.",
      },
      {
        question: "What is the SEO benefit?",
        answer:
          "It helps you build pages around specific queries, which usually improves relevance and internal linking.",
      },
    ],
  },
  {
    slug: "meta-snippet-lab",
    name: "Meta Snippet Lab",
    title: "Meta Snippet Lab for SERP Copy",
    description:
      "Draft title tags and meta descriptions that are short, clear, and click-worthy.",
    metaDescription:
      "Draft title tags and meta descriptions that fit search results and improve click-through rate.",
    useCase: "Improve CTR without stuffing keywords.",
    cta: {
      label: "Open Meta Snippet Lab",
      href: "/tools/meta-snippet-lab",
    },
    sections: [
      {
        heading: "What it does",
        body: "Generate concise title tags and meta descriptions that align with search intent.",
      },
      {
        heading: "Why it matters",
        body: "A better snippet can increase CTR even when your rankings stay the same.",
      },
    ],
    faqs: [
      {
        question: "How long should a title tag be?",
        answer:
          "Short enough to fit cleanly in search results, while still describing the page clearly.",
      },
      {
        question: "Should I repeat the brand in every title?",
        answer:
          "No. Use a title template at the layout level so pages stay concise and avoid duplication.",
      },
    ],
  },
  {
    slug: "roi-calculator",
    name: "ROI Calculator",
    title: "ROI Calculator for Micro SaaS",
    description: "Show value in plain numbers so indie buyers can move faster.",
    metaDescription:
      "Show product value in plain numbers so indie buyers can understand ROI and move faster.",
    useCase: "Support pricing and conversion pages.",
    cta: {
      label: "Open ROI Calculator",
      href: "/tools/roi-calculator",
    },
    sections: [
      {
        heading: "What it does",
        body: "Frame your product around measurable business value instead of features alone.",
      },
      {
        heading: "Why it matters",
        body: "Pricing pages convert better when the user can connect the product to a real outcome.",
      },
    ],
    faqs: [
      {
        question: "When should I use an ROI calculator page?",
        answer:
          "Use it when your product solves a problem that can be described in time or money saved.",
      },
      {
        question: "Can this page rank on its own?",
        answer:
          "Yes, if the copy targets a clear intent and the page is supported by internal links.",
      },
    ],
  },
];

export function getToolBySlug(slug) {
  return tools.find((tool) => tool.slug === slug);
}
