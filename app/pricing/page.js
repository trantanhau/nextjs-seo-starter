import { Container } from "@/components/container";
import { PrimaryButton } from "@/components/primary-button";
import { SectionHeading } from "@/components/section-heading";
import { getPlanCatalog } from "@/lib/billing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pricing",
  description: "Clear pricing pages that are crawlable, concise, and conversion-oriented.",
  path: "/pricing",
});

export default function PricingPage() {
  const plans = getPlanCatalog();

  return (
    <main className="min-h-screen w-full">
      <Container className="py-16">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing that ships with real conversion paths."
          description="One free tier for validation and one paid tier for users who are ready to move. If Stripe is configured, the upgrade CTA can send users straight to checkout."
        />

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.key}
              className={`rounded-3xl border p-8 ${
                plan.highlighted ? "border-cyan-400/30 bg-cyan-400/10" : "border-white/10 bg-white/5"
              }`}
            >
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">{plan.name}</p>
              <h2 className="mt-3 font-heading text-4xl font-semibold text-white">{plan.price}</h2>
              <p className="mt-4 text-sm leading-6 text-slate-300">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="text-emerald-300">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {plan.key === "pro" ? (
                  <a
                    href={plan.cta.href}
                    className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
                  >
                    {plan.cta.label}
                  </a>
                ) : (
                  <PrimaryButton href={plan.cta.href} variant="ghost">
                    {plan.cta.label}
                  </PrimaryButton>
                )}
                {plan.key === "pro" ? (
                  <a
                    href="/dashboard/billing"
                    className="inline-flex items-center text-sm text-slate-300 underline decoration-white/20 underline-offset-4"
                  >
                    Manage billing
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </section>
      </Container>
    </main>
  );
}
