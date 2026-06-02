import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Billing",
  description: "Manage your plan, invoices, and billing portal.",
  path: "/dashboard/billing",
  noindex: true,
});

export default async function DashboardBillingPage() {
  const user = await requireUser("/sign-in");
  const subscription = await db.subscription.findFirst({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="w-full">
      <Container className="py-16">
        <SectionHeading
          eyebrow="Billing"
          title="Plan and billing settings."
          description="Use this page as the home for invoices, payment method changes, and upgrade flows."
        />
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200">
          <p>
            Current plan: <span className="text-white">{subscription?.plan ?? "Starter"}</span>
          </p>
          <p className="mt-2">
            Status: <span className="text-white">{subscription?.status ?? "inactive"}</span>
          </p>
        </div>
        <div className="mt-8">
          <a
            href="/api/billing/portal"
            className="inline-flex rounded-full bg-cyan-400 px-6 py-3 font-medium text-slate-950"
          >
            Open billing portal
          </a>
        </div>
      </Container>
    </section>
  );
}
