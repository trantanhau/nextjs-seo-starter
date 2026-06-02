import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { docsPages } from "@/lib/docs";

export const metadata = buildMetadata({
  title: "Docs",
  description: "Browse documentation for setup, SEO guardrails, and deployment.",
  path: "/docs",
});

export default function DocsIndexPage() {
  return (
    <main className="min-h-screen w-full">
      <Container className="py-16">
        <SectionHeading
          eyebrow="Docs"
          title="Documentation that actually helps shipping."
          description="Treat docs as a first-class content surface. They help users, they help SEO, and they help AI agents understand the product."
        />
        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          {docsPages.map((page) => (
            <Link
              key={page.slug}
              href={`/docs/${page.slug}`}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50"
            >
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-200">Doc</p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-white">{page.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">{page.description}</p>
            </Link>
          ))}
        </section>
      </Container>
    </main>
  );
}
