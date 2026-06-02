import { NextResponse } from "next/server";
import { getBillingConfig } from "@/lib/env";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.redirect(new URL("/sign-in", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"), 302);
  }

  const { stripeSecretKey, stripePortalReturnUrl, stripePaymentLinkPro } = getBillingConfig();
  if (stripePaymentLinkPro && !stripeSecretKey) {
    return NextResponse.redirect(stripePaymentLinkPro, 302);
  }

  if (!stripeSecretKey) {
    return NextResponse.json({ error: "Billing portal not configured." }, { status: 501 });
  }

  const customer = await fetch("https://api.stripe.com/v1/customers?email=" + encodeURIComponent(user.email), {
    headers: { Authorization: `Bearer ${stripeSecretKey}` },
  }).then((response) => response.json());

  const customerId = customer?.data?.[0]?.id;
  if (!customerId) {
    return NextResponse.json({ error: "No Stripe customer found for this account." }, { status: 404 });
  }

  const body = new URLSearchParams();
  body.set("customer", customerId);
  body.set("return_url", stripePortalReturnUrl || `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/dashboard`);

  const response = await fetch("https://api.stripe.com/v1/billing_portal/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${stripeSecretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  if (!response.ok) {
    const errorText = await response.text();
    return NextResponse.json({ error: errorText }, { status: 500 });
  }

  const data = await response.json();
  return NextResponse.redirect(data.url, 302);
}
