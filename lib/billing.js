import { getBillingConfig } from "./env.js";

export function getPlanCatalog() {
  return [
    {
      key: "starter",
      name: "Starter",
      price: "$0",
      description: "For validation, waitlists, and early experiments.",
      features: ["Landing pages", "SEO helpers", "Tool templates"],
      cta: {
        label: "Start free",
        href: "/waitlist",
      },
    },
    {
      key: "pro",
      name: "Pro",
      price: "$29",
      description: "For indie builders shipping a real production product.",
      features: ["Auth scaffold", "Billing scaffold", "Database scaffold", "Analytics hooks"],
      cta: {
        label: "Upgrade to Pro",
        href: "/api/billing/checkout?plan=pro",
      },
      highlighted: true,
    },
  ];
}

export function getStripeCheckoutTarget(plan = "pro") {
  const { stripePaymentLinkPro } = getBillingConfig();

  if (plan === "pro" && stripePaymentLinkPro) {
    return stripePaymentLinkPro;
  }

  return null;
}
