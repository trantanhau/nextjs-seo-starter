import fs from "node:fs/promises";
import path from "node:path";
import { posts } from "../lib/blog.js";
import { docsPages } from "../lib/docs.js";
import { tools } from "../lib/tools.js";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL ?? "http://localhost:3000";
const appDir = path.join(process.cwd(), "app");
const pageFiles = new Set(["page.js", "page.jsx", "page.ts", "page.tsx"]);
const ignoredSegmentPattern = /^(?:\(|@|_)/;
const dynamicSegmentPattern = /^\[[^\]]+\]$/;
const hiddenRoutePrefixes = ["/sign-in", "/sign-up", "/dashboard"];

function toAbsoluteUrl(routePath) {
  return new URL(routePath, siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`).toString();
}

function toRoutePath(segments) {
  if (segments.length === 0) return "/";
  return `/${segments.join("/")}`;
}

function inferChangeFrequency(routePath) {
  if (routePath === "/") return "daily";
  if (routePath.startsWith("/tools")) return "weekly";
  if (routePath.startsWith("/blog")) return "weekly";
  if (routePath.startsWith("/docs")) return "weekly";
  if (routePath.startsWith("/pricing")) return "monthly";
  if (routePath.startsWith("/about")) return "yearly";
  if (routePath.startsWith("/contact")) return "yearly";
  if (routePath.startsWith("/privacy")) return "yearly";
  if (routePath.startsWith("/terms")) return "yearly";
  return "monthly";
}

function inferPriority(routePath) {
  if (routePath === "/") return 1;
  if (routePath.startsWith("/tools")) return 0.85;
  if (routePath.startsWith("/pricing")) return 0.75;
  if (routePath.startsWith("/about")) return 0.5;
  if (routePath.startsWith("/contact")) return 0.4;
  if (routePath.startsWith("/privacy") || routePath.startsWith("/terms")) return 0.3;
  return 0.6;
}

function hasDynamicSegment(segments) {
  return segments.some((segment) => dynamicSegmentPattern.test(segment));
}

function shouldIgnoreSegment(segment) {
  return ignoredSegmentPattern.test(segment);
}

function shouldHideRoute(routePath) {
  return hiddenRoutePrefixes.some((prefix) => routePath === prefix || routePath.startsWith(`${prefix}/`));
}

async function findPageFile(directoryEntries, directoryPath) {
  for (const fileName of directoryEntries) {
    if (pageFiles.has(fileName)) {
      return path.join(directoryPath, fileName);
    }
  }

  return null;
}

async function walkAppTree(directoryPath, segments = []) {
  const entries = await fs.readdir(directoryPath, { withFileTypes: true });
  const entryNames = entries.map((entry) => entry.name).sort((left, right) => left.localeCompare(right));
  const pageFile = await findPageFile(entryNames, directoryPath);
  const visibleSegments = segments.filter((segment) => !shouldIgnoreSegment(segment));

  const routes = [];

  if (pageFile && !hasDynamicSegment(visibleSegments)) {
    const pageStats = await fs.stat(pageFile);
    const routePath = toRoutePath(visibleSegments);

    if (!shouldHideRoute(routePath)) {
      routes.push({
        url: toAbsoluteUrl(routePath),
        lastModified: pageStats.mtime,
        changeFrequency: inferChangeFrequency(routePath),
        priority: inferPriority(routePath),
      });
    }
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const nextSegments = shouldIgnoreSegment(entry.name) ? segments : [...segments, entry.name];
    routes.push(...(await walkAppTree(path.join(directoryPath, entry.name), nextSegments)));
  }

  return routes;
}

export default async function sitemap() {
  const routes = [
    {
      url: toAbsoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  try {
    const appRoutes = await walkAppTree(appDir);
    const toolRoutes = tools.map((tool) => ({
      url: toAbsoluteUrl(`/tools/${tool.slug}`),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    }));
    const blogRoutes = posts.map((post) => ({
      url: toAbsoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    }));
    const docRoutes = docsPages.map((page) => ({
      url: toAbsoluteUrl(`/docs/${page.slug}`),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    }));
    const routeMap = new Map();

    for (const route of [...routes, ...appRoutes, ...toolRoutes, ...blogRoutes, ...docRoutes]) {
      routeMap.set(route.url, route);
    }

    return [...routeMap.values()].sort((left, right) => left.url.localeCompare(right.url));
  } catch {
    return routes;
  }
}
