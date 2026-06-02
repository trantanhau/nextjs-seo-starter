import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "A simple privacy policy page that is indexable but not over-optimized.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-16 lg:px-10">
      <h1 className="font-heading text-4xl font-semibold text-white">Privacy Policy</h1>
      <p className="mt-5 text-lg leading-8 text-slate-300">
        Even policy pages should be clear, structured, and easy for crawlers and users to parse.
      </p>
    </main>
  );
}
