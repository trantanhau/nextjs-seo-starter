import Link from "next/link";
import { Container } from "@/components/container";
import { SignOutButton } from "@/components/sign-out-button";
import { SectionHeading } from "@/components/section-heading";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Dashboard",
  description: "Manage your product, billing, and growth settings from one place.",
  path: "/dashboard",
  noindex: true,
});

export default async function DashboardPage() {
  const user = await requireUser("/sign-in");
  const subscription = await db.subscription.findFirst({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="w-full">
      <Container className="py-16">
        <SectionHeading
          eyebrow="Dashboard"
          title={`Welcome, ${user.name}.`}
          description="This dashboard gives your product a real operating surface instead of a demo shell."
        />

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="font-heading text-2xl font-semibold text-white">Account</h2>
            <dl className="mt-6 grid gap-4 text-sm text-slate-200 sm:grid-cols-2">
              <div>
                <dt className="text-slate-400">Name</dt>
                <dd className="mt-1">{user.name}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Email</dt>
                <dd className="mt-1">{user.email}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Plan</dt>
                <dd className="mt-1">{subscription?.plan ?? "Starter"}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Status</dt>
                <dd className="mt-1">{subscription?.status ?? "inactive"}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard/billing" className="inline-flex items-center rounded-full border border-white/15 bg-slate-950/60 px-5 py-2.5 text-sm font-medium text-white">
                Billing
              </Link>
              <Link href="/dashboard/settings" className="inline-flex items-center rounded-full border border-white/15 bg-slate-950/60 px-5 py-2.5 text-sm font-medium text-white">
                Settings
              </Link>
            </div>
          </div>

          <aside className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="font-heading text-2xl font-semibold text-white">Actions</h2>
            <div className="mt-6 grid gap-3">
              <a href="/api/billing/portal" className="inline-flex justify-center rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-medium text-slate-950">
                Open billing portal
              </a>
              <SignOutButton />
            </div>
          </aside>
        </section>
      </Container>
    </section>
  );
}
