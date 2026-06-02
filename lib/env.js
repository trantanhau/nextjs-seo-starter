import { z } from "zod";

function normalizeUrl(value, fallback) {
  const rawValue = value ?? fallback;

  try {
    return new URL(rawValue).toString().replace(/\/$/, "");
  } catch {
    return fallback;
  }
}

const envSchema = z.object({
  DATABASE_URL: z.string().default("postgresql://postgres:postgres@localhost:5432/starterkit"),
  RESEND_API_KEY: z.string().optional().default(""),
  RESEND_FROM_EMAIL: z.string().optional().default(""),
  CONTACT_TO_EMAIL: z.string().optional().default(""),
  WAITLIST_TO_EMAIL: z.string().optional().default(""),
  STRIPE_SECRET_KEY: z.string().optional().default(""),
  STRIPE_WEBHOOK_SECRET: z.string().optional().default(""),
  STRIPE_PRO_PRICE_ID: z.string().optional().default(""),
  STRIPE_PAYMENT_LINK_PRO: z.string().optional().default(""),
  STRIPE_PORTAL_RETURN_URL: z.string().optional().default(""),
  SESSION_COOKIE_NAME: z.string().optional().default("starterkit.session"),
  NEXT_PUBLIC_SITE_NAME: z.string().optional().default("StarterKit"),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional().default("http://localhost:3000"),
  NEXT_PUBLIC_SITE_DESCRIPTION: z.string().optional().default("A Next.js 14+ starter kit for indie hackers building Micro SaaS and tools with technical SEO baked in from day one."),
  NEXT_PUBLIC_SITE_LOCALE: z.string().optional().default("en_US"),
  NEXT_PUBLIC_X_HANDLE: z.string().optional().default("@starterkit"),
  NEXT_PUBLIC_ANALYTICS_PROVIDER: z.string().optional().default(""),
  NEXT_PUBLIC_PLAUSIBLE_DOMAIN: z.string().optional().default(""),
  NEXT_PUBLIC_PLAUSIBLE_SRC: z.string().optional().default("https://plausible.io/js/script.js"),
  NEXT_PUBLIC_UMAMI_WEBSITE_ID: z.string().optional().default(""),
  NEXT_PUBLIC_UMAMI_SRC: z.string().optional().default("https://analytics.example.com/script.js"),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional().default(""),
  NEXT_PUBLIC_POSTHOG_HOST: z.string().optional().default("https://us.i.posthog.com"),
  NEXT_PUBLIC_GA_ID: z.string().optional().default(""),
});

export const env = envSchema.parse(process.env);

export function getSiteConfig() {
  return {
    name: env.NEXT_PUBLIC_SITE_NAME,
    description: env.NEXT_PUBLIC_SITE_DESCRIPTION,
    url: normalizeUrl(env.NEXT_PUBLIC_SITE_URL, "http://localhost:3000"),
    locale: env.NEXT_PUBLIC_SITE_LOCALE,
    xHandle: env.NEXT_PUBLIC_X_HANDLE,
  };
}

export function getAnalyticsConfig() {
  return {
    provider: env.NEXT_PUBLIC_ANALYTICS_PROVIDER,
    plausibleDomain: env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN,
    plausibleSrc: env.NEXT_PUBLIC_PLAUSIBLE_SRC,
    umamiWebsiteId: env.NEXT_PUBLIC_UMAMI_WEBSITE_ID,
    umamiSrc: env.NEXT_PUBLIC_UMAMI_SRC,
    posthogKey: env.NEXT_PUBLIC_POSTHOG_KEY,
    posthogHost: env.NEXT_PUBLIC_POSTHOG_HOST,
    gaId: env.NEXT_PUBLIC_GA_ID,
  };
}

export function getBillingConfig() {
  return {
    stripeSecretKey: env.STRIPE_SECRET_KEY,
    stripeWebhookSecret: env.STRIPE_WEBHOOK_SECRET,
    stripePriceIdPro: env.STRIPE_PRO_PRICE_ID,
    stripePaymentLinkPro: env.STRIPE_PAYMENT_LINK_PRO,
    stripePortalReturnUrl: env.STRIPE_PORTAL_RETURN_URL,
  };
}

export function getEmailConfig() {
  return {
    resendApiKey: env.RESEND_API_KEY,
    resendFromEmail: env.RESEND_FROM_EMAIL,
    contactToEmail: env.CONTACT_TO_EMAIL,
    waitlistToEmail: env.WAITLIST_TO_EMAIL,
  };
}

export function getAuthConfig() {
  return {
    sessionCookieName: env.SESSION_COOKIE_NAME,
  };
}
