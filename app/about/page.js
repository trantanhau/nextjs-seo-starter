import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description: "Learn why this starter kit exists and how it helps indie hackers ship faster.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-16 lg:px-10">
      <h1 className="font-heading text-4xl font-semibold text-white">About {site.name}</h1>
      <p className="mt-5 text-lg leading-8 text-slate-300">
        The goal is simple: give solo founders a technical foundation that respects SEO, speed,
        and maintainability from day one.
      </p>
    </main>
  );
}
