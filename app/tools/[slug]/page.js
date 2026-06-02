import { notFound } from "next/navigation";
import { BackButton } from "@/components/back-button";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { getToolBySlug, tools } from "@/lib/tools";

export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.slug,
  }));
}

export function generateMetadata({ params }) {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    return buildMetadata({
      title: "Tool not found",
      description: "The requested tool page does not exist.",
      path: `/tools/${params.slug}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: tool.title ?? tool.name,
    description: tool.metaDescription ?? tool.description,
    path: `/tools/${tool.slug}`,
  });
}

export default function ToolDetailPage({ params }) {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-8 lg:px-10">
      <BackButton href="/tools" label="All Tools" />
      <article className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: tool.title ?? tool.name,
              description: tool.metaDescription ?? tool.description,
              url: `${site.url.replace(/\/$/, "")}/tools/${tool.slug}`,
              mainEntity: {
                "@type": "SoftwareApplication",
                name: tool.name,
                applicationCategory: "BusinessApplication",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: tool.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">
          Tool page
        </p>
        <h1 className="mt-4 font-heading text-4xl font-semibold text-white">
          {tool.name}
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          {tool.description}
        </p>

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
            <h2 className="font-heading text-xl font-semibold text-white">
              Best for
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {tool.useCase}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
            <h2 className="font-heading text-xl font-semibold text-white">
              SEO intent
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              This page is meant to rank for a specific tool intent, with a
              clean slug, one H1, and concise copy that matches search intent.
            </p>
          </div>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="font-heading text-2xl font-semibold text-white">
            Key sections
          </h2>
          <div className="grid gap-4">
            {tool.sections.map((section) => (
              <div
                key={section.heading}
                className="rounded-2xl border border-white/10 bg-slate-950/40 p-5"
              >
                <h3 className="font-heading text-lg font-semibold text-white">
                  {section.heading}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="font-heading text-2xl font-semibold text-white">
            FAQ
          </h2>
          <div className="grid gap-4">
            {tool.faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-slate-950/40 p-5"
              >
                <summary className="cursor-pointer font-medium text-white">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">
            CTA
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-xl font-semibold text-white">
                {tool.cta.label}
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-300">
                Use this as the primary conversion point for the tool page.
              </p>
            </div>
            <a
              href={tool.cta.href}
              className="inline-flex rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
            >
              {tool.cta.label}
            </a>
          </div>
        </section>
      </article>
    </main>
  );
}
