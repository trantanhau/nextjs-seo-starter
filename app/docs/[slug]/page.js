import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { buildMetadata } from "@/lib/seo";
import { docsPages, getDocPageBySlug } from "@/lib/docs";

export const dynamicParams = false;

export function generateStaticParams() {
  return docsPages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }) {
  const page = getDocPageBySlug(params.slug);

  if (!page) {
    return buildMetadata({
      title: "Doc not found",
      description: "The requested documentation page does not exist.",
      path: `/docs/${params.slug}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: page.title,
    description: page.description,
    path: `/docs/${page.slug}`,
  });
}

export default function DocsPage({ params }) {
  const page = getDocPageBySlug(params.slug);
  if (!page) notFound();

  return (
    <main className="min-h-screen w-full">
      <Container className="py-16">
        <article className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Documentation</p>
          <h1 className="mt-4 font-heading text-4xl font-semibold text-white">{page.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">{page.description}</p>
          <div className="mt-8 space-y-6">
            {page.content.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-2xl font-semibold text-white">{section.heading}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">{section.body}</p>
              </section>
            ))}
          </div>
        </article>
      </Container>
    </main>
  );
}
