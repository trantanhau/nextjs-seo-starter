import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { posts } from "@/lib/blog";

export const metadata = buildMetadata({
  title: "Blog",
  description: "Read practical guides about SEO-first product building and shipping faster.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen w-full">
      <Container className="py-16">
        <SectionHeading
          eyebrow="Blog"
          title="A content hub that supports your product."
          description="Use the blog to capture long-tail search intent, explain concepts, and keep the site’s internal linking strong."
        />
        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50"
            >
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-200">{post.readingTime}</p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-white">{post.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">{post.description}</p>
            </Link>
          ))}
        </section>
      </Container>
    </main>
  );
}
