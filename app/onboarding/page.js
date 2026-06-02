import Link from "next/link";
import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Getting Started",
  description:
    "Get your product running in 3 steps. No database required for static sites.",
  path: "/onboarding",
});

const quickStartSteps = [
  {
    step: "1",
    title: "Copy environment file",
    command: "cp .env.example .env.local",
    note: "Then open .env.local and change SITE_NAME and SITE_URL",
  },
  {
    step: "2",
    title: "Install dependencies",
    command: "npm install",
    note: "This takes about 1 minute",
  },
  {
    step: "3",
    title: "Start development server",
    command: "npm run dev",
    note: "Open http://localhost:3000 to see your site",
  },
];

const commonTasks = [
  {
    task: "Change brand name",
    file: ".env.local",
    what: "Edit NEXT_PUBLIC_SITE_NAME",
  },
  {
    task: "Add a new tool",
    file: "lib/tools.js",
    what: "Copy an existing tool object and change the content",
  },
  {
    task: "Add a new page",
    file: "app/your-page/page.js",
    what: "Create folder + page.js, use buildMetadata()",
  },
  {
    task: "Edit homepage",
    file: "app/page.js",
    what: "Change hero text, CTAs, and featured content",
  },
];

const productPaths = [
  {
    href: "/tools",
    label: "SEO Tool Site",
    copy: "Multiple tool pages, each targeting a search intent. Best for programmatic SEO.",
    time: "30 min",
  },
  {
    href: "/dashboard",
    label: "AI SaaS",
    copy: "Auth, billing, dashboard. Best for subscription products.",
    time: "2 hours",
  },
  {
    href: "/blog",
    label: "Content Site",
    copy: "Blog + docs for long-tail traffic. Best for content marketing.",
    time: "1 hour",
  },
];

export default function OnboardingPage() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <Container className="py-12">
        {/* Hero */}
        <section className="py-12 lg:py-16">
          <p className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-emerald-200">
            ⚡ 3 steps to get running
          </p>
          <h1 className="font-heading text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Get started with {site.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            No database required for static sites. Just copy, install, and run.
          </p>
        </section>

        {/* Quick Start - Most Important */}
        <section className="py-8">
          <SectionHeading
            eyebrow="Quick Start"
            title="Run these 3 commands"
            description="You'll have a working site in under 2 minutes."
          />
          <div className="mt-10 space-y-4">
            {quickStartSteps.map((item) => (
              <article
                key={item.step}
                className="rounded-2xl border border-white/10 bg-slate-950/50 p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-sm font-bold text-emerald-300">
                    {item.step}
                  </span>
                  <div className="flex-1">
                    <h2 className="font-heading text-xl font-semibold text-white">
                      {item.title}
                    </h2>
                    <code className="mt-3 block rounded-lg bg-slate-900 px-4 py-3 font-mono text-sm text-cyan-300">
                      {item.command}
                    </code>
                    <p className="mt-2 text-sm text-slate-400">{item.note}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
            <p className="font-heading text-lg font-semibold text-emerald-300">
              ✅ Done!
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Your site is now running at{" "}
              <code className="text-cyan-300">http://localhost:3000</code>
            </p>
          </div>
        </section>

        {/* Common Tasks */}
        <section className="py-8">
          <SectionHeading
            eyebrow="Next Steps"
            title="What do you want to do?"
            description="Quick reference for the most common tasks."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {commonTasks.map((item) => (
              <article
                key={item.task}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <h2 className="font-heading text-lg font-semibold text-white">
                  {item.task}
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  File: <code className="text-cyan-300">{item.file}</code>
                </p>
                <p className="mt-1 text-sm text-slate-300">{item.what}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Product Paths */}
        <section className="py-8">
          <SectionHeading
            eyebrow="Choose Your Path"
            title="What are you building?"
            description="Pick the path that matches your product idea."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {productPaths.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-950"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">
                    Path
                  </p>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
                    ~{item.time}
                  </span>
                </div>
                <h2 className="mt-3 font-heading text-2xl font-semibold text-white group-hover:text-cyan-300">
                  {item.label}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {item.copy}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Need Database? */}
        <section className="py-8">
          <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-8">
            <h2 className="font-heading text-2xl font-semibold text-white">
              Need auth, billing, or database?
            </h2>
            <p className="mt-4 text-slate-300">
              Only run these if you need user accounts, Stripe payments, or data
              storage:
            </p>
            <div className="mt-6 space-y-3">
              <code className="block rounded-lg bg-slate-900 px-4 py-3 font-mono text-sm text-cyan-300">
                # Uncomment DATABASE_URL in .env.local first
              </code>
              <code className="block rounded-lg bg-slate-900 px-4 py-3 font-mono text-sm text-cyan-300">
                npm run setup:db
              </code>
            </div>
            <p className="mt-4 text-sm text-slate-400">
              This generates Prisma client and pushes schema to your database.
            </p>
          </div>
        </section>

        {/* Help */}
        <section className="py-8">
          <div className="flex flex-wrap gap-4">
            <PrimaryButton href="/tools">Explore Tools</PrimaryButton>
            <PrimaryButton href="/docs" variant="ghost">
              Read Docs
            </PrimaryButton>
            <PrimaryButton href="https://github.com" variant="ghost">
              View on GitHub
            </PrimaryButton>
          </div>
        </section>
      </Container>
    </main>
  );
}
