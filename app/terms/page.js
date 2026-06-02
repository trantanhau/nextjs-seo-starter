import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms",
  description: "A concise terms page that keeps legal content separated and discoverable.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-16 lg:px-10">
      <h1 className="font-heading text-4xl font-semibold text-white">Terms</h1>
      <p className="mt-5 text-lg leading-8 text-slate-300">
        Keep the structure clean and the wording direct. Search engines reward clarity across the
        entire site, not just marketing pages.
      </p>
    </main>
  );
}
