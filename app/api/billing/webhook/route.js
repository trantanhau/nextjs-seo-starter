import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getBillingConfig } from "@/lib/env";

function normalizeSubscriptionStatus(status) {
  if (status === "trialing") return "trialing";
  if (status === "past_due") return "past_due";
  if (status === "incomplete") return "incomplete";
  if (status === "unpaid") return "unpaid";
  if (status === "paused") return "paused";
  if (status === "canceled" || status === "incomplete_expired") return "canceled";
  return "active";
}

function parseStripeSignature(signatureHeader) {
  const parts = signatureHeader.split(",").reduce((accumulator, part) => {
    const [key, value] = part.split("=");
    if (!key || !value) return accumulator;
    accumulator[key] = value;
    return accumulator;
  }, {});

  return {
    timestamp: parts.t,
    signature: parts.v1,
  };
}

function verifyStripeSignature(payload, signatureHeader, secret) {
  if (!signatureHeader || !secret) return false;

  const { timestamp, signature } = parseStripeSignature(signatureHeader);
  if (!timestamp || !signature) return false;

  const signedPayload = `${timestamp}.${payload}`;
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(signedPayload, "utf8")
    .digest("hex");

  if (expectedSignature.length !== signature.length) {
    return false;
  }

  return crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(signature));
}

export async function POST(request) {
  const rawBody = await request.text();
  const signatureHeader = request.headers.get("stripe-signature") ?? "";
  const { stripeWebhookSecret } = getBillingConfig();

  if (!verifyStripeSignature(rawBody, signatureHeader, stripeWebhookSecret)) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const userEmail =
      session.client_reference_id ??
      session.customer_details?.email ??
      session.customer_email ??
      "";
    const user = userEmail
      ? await db.user.findUnique({ where: { email: userEmail.toLowerCase() } })
      : null;

    if (user) {
      await db.subscription.upsert({
        where: {
          stripeSubscriptionId: session.subscription ?? session.id,
        },
        update: {
          plan: "pro",
          status: "active",
          stripeCustomerId: session.customer ?? null,
        },
        create: {
          userId: user.id,
          plan: "pro",
          status: "active",
          stripeCustomerId: session.customer ?? null,
          stripeSubscriptionId: session.subscription ?? session.id,
        },
      });
    }
  }

  if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    const subscription = event.data.object;
    await db.subscription.updateMany({
      where: { stripeSubscriptionId: subscription.id },
      data: {
        status:
          event.type === "customer.subscription.deleted"
            ? "canceled"
            : normalizeSubscriptionStatus(subscription.status),
        currentPeriodEnd: subscription.current_period_end ? new Date(subscription.current_period_end * 1000) : null,
      },
    });
  }

  return NextResponse.json({ received: true });
}
