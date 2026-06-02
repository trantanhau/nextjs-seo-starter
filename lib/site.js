/**
 * 🏠 SITE CONFIG
 *
 * Brand config is pulled automatically from .env.local
 * No need to edit this file - just change the env vars.
 *
 * ENV VARS TO CHANGE:
 *   NEXT_PUBLIC_SITE_NAME        - Product name
 *   NEXT_PUBLIC_SITE_URL         - Production URL
 *   NEXT_PUBLIC_SITE_DESCRIPTION - Site description
 *   NEXT_PUBLIC_X_HANDLE         - Twitter handle
 */

import { getSiteConfig } from "./env.js";

export const site = {
  ...getSiteConfig(),
  github: "https://github.com/",
};
