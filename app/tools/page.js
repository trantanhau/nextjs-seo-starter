import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { tools } from "@/lib/tools";

export const metadata = buildMetadata({
  title: "Tools",
  description: "Browse SEO-friendly micro tools built to attract search traffic and convert visitors.",
  path: "/tools",
});

export default function ToolsIndexPage() {
  return (
    <main className="min-h-screen w-full">
      <Container className="py-16">
        <SectionHeading
          eyebrow="Tools"
          title="Search-friendly tools for Micro SaaS acquisition."
          description="Each tool page is a crawlable landing page, not just a widget. That means better indexing, better long-tail coverage, and more internal link equity."
        />

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          {tools.map((tool) => (
            <article key={tool.slug} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h2 className="font-heading text-2xl font-semibold text-white">{tool.name}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {tool.metaDescription ?? tool.description}
              </p>
              <p className="mt-4 text-sm text-cyan-200">{tool.useCase}</p>
              <div className="mt-6">
                <PrimaryButton href={tool.cta.href} variant="ghost">
                  {tool.cta.label}
                </PrimaryButton>
              </div>
            </article>
          ))}
        </section>
      </Container>
    </main>
  );
}
