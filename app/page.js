import Link from "next/link";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "Next.js SEO Starter Kit for Indie Hackers",
  description:
    "Launch Micro SaaS and tool websites with clean architecture, fast pages, and technical SEO already wired in.",
  path: "/",
});

const highlights = [
  "App Router first",
  "Strict technical SEO defaults",
  "Static tool pages for clean crawlability",
  "OG and Twitter assets out of the box",
];

export default function HomePage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      url: site.url,
      description: site.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
    },
  ];

  return (
    <main className="flex min-h-screen w-full flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Container className="py-10">
        <section className="grid gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-emerald-200">
              Built for Indie Hackers who care about search traffic
            </p>
            <h1 className="font-heading text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Ship Micro SaaS and tools with technical SEO already solved.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              {site.name} gives you a production-minded Next.js 14+ starter kit
              with App Router, Tailwind CSS, metadata routes, schema markup,
              crawlable tool pages, and strong defaults for speed, indexing, and
              sharing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href="/onboarding">Get Started</PrimaryButton>
              <PrimaryButton href="/tools" variant="ghost">
                Explore tools
              </PrimaryButton>
              <PrimaryButton href="/pricing" variant="ghost">
                View pricing
              </PrimaryButton>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">
              SEO defaults
            </p>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-slate-200">
              <li>Metadata templates that avoid duplicated brand suffixes.</li>
              <li>robots.txt and sitemap.xml generated from the app tree.</li>
              <li>
                Canonical URLs, Open Graph, Twitter cards, and rich previews.
              </li>
              <li>JSON-LD for WebSite and Organization on the homepage.</li>
              <li>
                Static tool pages for clean crawl paths and internal links.
              </li>
            </ul>
          </aside>
        </section>

        <section className="py-8">
          <SectionHeading
            eyebrow="Featured tools"
            title="Everything a dev needs to ship a search-first product."
            description="The starter kit gives you reusable building blocks so every new page can still be intentional, fast, and indexable."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {tools.map((tool) => (
              <Link
                key={tool.slug}
                href={tool.cta.href}
                className="rounded-3xl border border-white/10 bg-slate-950/50 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-950"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-emerald-200">
                  Tool
                </p>
                <h2 className="mt-3 font-heading text-2xl font-semibold text-white">
                  {tool.name}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {tool.metaDescription ?? tool.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="py-8">
          <SectionHeading
            eyebrow="Starter templates"
            title="Beyond tools: the whole product surface is ready."
            description="Use these templates to ship support pages, content hubs, and user-facing dashboards without rebuilding the skeleton each time."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-4">
            {[
              {
                href: "/blog",
                label: "Blog",
                copy: "Long-tail SEO content hub.",
              },
              {
                href: "/docs",
                label: "Docs",
                copy: "Setup and product documentation.",
              },
              {
                href: "/waitlist",
                label: "Waitlist",
                copy: "Early interest capture page.",
              },
              {
                href: "/dashboard",
                label: "Dashboard",
                copy: "Authenticated product shell.",
              },
            ].map((template) => (
              <Link
                key={template.href}
                href={template.href}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-950"
              >
                <h2 className="font-heading text-2xl font-semibold text-white">
                  {template.label}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {template.copy}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
