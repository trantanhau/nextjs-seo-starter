import assert from "node:assert/strict";
import test from "node:test";
import { buildMetadata } from "../lib/seo.js";
import { getSiteConfig } from "../lib/env.js";

test("site config resolves a usable default", () => {
  const site = getSiteConfig();
  assert.equal(typeof site.name, "string");
  assert.match(site.url, /^https?:\/\//);
});

test("buildMetadata returns canonical, og, and twitter", () => {
  const metadata = buildMetadata({
    title: "Sample",
    description: "Sample description",
    path: "/sample",
  });

  assert.equal(metadata.title, "Sample");
  assert.equal(metadata.alternates.canonical, "/sample");
  assert.equal(metadata.openGraph.title, "Sample");
  assert.equal(metadata.twitter.card, "summary_large_image");
});
