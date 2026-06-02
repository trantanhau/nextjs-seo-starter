import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getBillingConfig } from "@/lib/env";
import { checkoutSchema } from "@/lib/validators";

async function createStripeCheckoutSession({ priceId, successUrl, cancelUrl, customerEmail }) {
  const { stripeSecretKey } = getBillingConfig();
  const formData = new URLSearchParams();
  formData.set("mode", "subscription");
  formData.set("success_url", successUrl);
  formData.set("cancel_url", cancelUrl);
  formData.set("line_items[0][price]", priceId);
  formData.set("line_items[0][quantity]", "1");
  if (customerEmail) formData.set("customer_email", customerEmail);
  if (customerEmail) formData.set("client_reference_id", customerEmail);

  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${stripeSecretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Stripe checkout failed: ${errorText}`);
  }

  return response.json();
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const parsed = checkoutSchema.safeParse({
    plan: searchParams.get("plan") ?? "pro",
  });

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid plan." }, { status: 400 });
  }

  const { stripePaymentLinkPro, stripePriceIdPro } = getBillingConfig();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const successUrl = `${baseUrl.replace(/\/$/, "")}/dashboard?billing=success`;
  const cancelUrl = `${baseUrl.replace(/\/$/, "")}/pricing?billing=cancelled`;
  const user = await getSessionUser();

  if (parsed.data.plan === "pro" && stripePaymentLinkPro) {
    return NextResponse.redirect(stripePaymentLinkPro, 302);
  }

  if (!stripePriceIdPro) {
    return NextResponse.json(
      { error: "Billing is not configured. Set STRIPE_PAYMENT_LINK_PRO or STRIPE_PRO_PRICE_ID." },
      { status: 501 },
    );
  }

  const session = await createStripeCheckoutSession({
    priceId: stripePriceIdPro,
    successUrl,
    cancelUrl,
    customerEmail: user?.email,
  });

  return NextResponse.redirect(session.url, 302);
}
