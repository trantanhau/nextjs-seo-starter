import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { getPostBySlug, posts } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return buildMetadata({
      title: "Post not found",
      description: "The requested blog post does not exist.",
      path: `/blog/${params.slug}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen w-full">
      <Container className="py-16">
        <article className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: post.title,
                description: post.description,
                author: {
                  "@type": "Organization",
                  name: site.name,
                },
                publisher: {
                  "@type": "Organization",
                  name: site.name,
                  logo: {
                    "@type": "ImageObject",
                    url: `${site.url}/icon.svg`,
                  },
                },
                mainEntityOfPage: `${site.url.replace(/\/$/, "")}/blog/${post.slug}`,
              }),
            }}
          />
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">{post.readingTime}</p>
          <h1 className="mt-4 font-heading text-4xl font-semibold text-white">{post.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">{post.description}</p>
          <div className="mt-8 space-y-6">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-2xl font-semibold text-white">{section.heading}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">{section.body}</p>
              </section>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
                {tag}
              </span>
            ))}
          </div>
        </article>
      </Container>
    </main>
  );
}
