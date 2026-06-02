import Link from "next/link";
import { site } from "@/lib/site";

const footerLinks = {
  product: [
    { href: "/tools", label: "Tools" },
    { href: "/pricing", label: "Pricing" },
    { href: "/onboarding", label: "Get Started" },
  ],
  resources: [
    { href: "/docs", label: "Documentation" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-heading text-lg font-semibold text-white"
            >
              {site.name}
            </Link>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              {site.description}
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Product
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Resources
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:flex-row md:gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <span className="hidden text-slate-600 md:inline">·</span>
            <p className="text-sm text-slate-500">
              Built with{" "}
              <Link
                href="https://github.com/trantanhau/nextjs-seo-starter"
                className="text-slate-400 transition hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                nextjs-seo-starter
              </Link>{" "}
              by{" "}
              <Link
                href="https://localmedia-kit.com"
                className="text-slate-400 transition hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                LocalMediaKit
              </Link>
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href={site.github}
              className="text-slate-500 transition hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Link>
            <Link
              href={`https://twitter.com/${site.xHandle?.replace("@", "")}`}
              className="text-slate-500 transition hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
