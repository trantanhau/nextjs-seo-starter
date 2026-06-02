import { getAnalyticsConfig } from "./env.js";

export function getActiveAnalyticsProvider() {
  const config = getAnalyticsConfig();
  const provider = config.provider.trim().toLowerCase();

  if (provider) return provider;
  if (config.plausibleDomain) return "plausible";
  if (config.umamiWebsiteId) return "umami";
  if (config.posthogKey) return "posthog";
  return "";
}
