# nextjs-seo-starter

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-14+-black)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-f7df1e)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

> Next.js 14+ starter kit for indie hackers building Micro SaaS and tools with technical SEO baked in.

**Stop worrying about SEO. Start shipping products.**

Built by indie hackers, for indie hackers. This starter kit handles metadata, sitemaps, canonical URLs, and schema markup so you can focus on building your product.

### Why JavaScript instead of TypeScript?

- ⚡ **Ship faster** - No type errors blocking your prototype
- 🧠 **Lower barrier** - Beginners can dive in immediately  
- 🔧 **Easy to convert** - Rename `.js` → `.ts` when you're ready
- 📦 **Smaller footprint** - No extra build step or tsconfig complexity

---

## ⚡ Quick Start (2 minutes)

> **[📖 See QUICKSTART.md](QUICKSTART.md)** - Get running instantly, no database needed!

```bash
cp .env.example .env.local   # Change SITE_NAME, SITE_URL
npm install
npm run dev                  # Open http://localhost:3000
```

---

## 🎯 What do you want to do?

| Goal                     | Guide                                                              |
| ------------------------ | ------------------------------------------------------------------ |
| **Quick test**           | [QUICKSTART.md](QUICKSTART.md)                                     |
| **Add a new tool**       | Edit `lib/tools.js`                                                |
| **Add a new page**       | Create `app/page-name/page.js` with `buildMetadata()`              |
| **Setup auth + billing** | [Setup Database](#setup-database-optional)                         |
| **Build AI SaaS**        | [recipes/ai-saas-auth-billing.md](recipes/ai-saas-auth-billing.md) |
| **Build SEO tool site**  | [recipes/seo-tool-site.md](recipes/seo-tool-site.md)               |

---

## 📦 What's included?

### SEO (automatic)

- ✅ Metadata, Open Graph, Twitter Cards
- ✅ Auto-generated `robots.txt` and `sitemap.xml`
- ✅ Canonical URLs
- ✅ JSON-LD schema (WebSite, Organization, FAQPage)

### Sample pages

- ✅ Homepage, Pricing, About, Contact
- ✅ Privacy, Terms
- ✅ Dynamic tool pages (`/tools/[slug]`)

### Components

- ✅ Container, SectionHeading, PrimaryButton
- ✅ Forms: Contact, Waitlist, Auth

### Backend (optional)

- ✅ Auth with session cookies
- ✅ Stripe billing
- ✅ Email with Resend
- ✅ Prisma + PostgreSQL

---

## 🛠️ How to add a new tool

Open `lib/tools.js` and add an object:

```js
{
  slug: "my-tool",            // → URL: /tools/my-tool
  name: "My Tool",            // → Card title
  title: "My Tool for SEO",   // → <title> tag
  description: "Short desc",
  metaDescription: "Description for Google",
  useCase: "Best for...",
  sections: [...],
  faqs: [...],
  cta: { label: "Open Tool", href: "/tools/my-tool" }
}
```

Tools automatically get a dedicated page + SEO + sitemap entry.

---

## 🛠️ How to add a new page

Create `app/page-name/page.js`:

```jsx
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Title",
  description: "Description",
  path: "/page-name",
});

export default function PageName() {
  return (
    <main>
      <h1>Hello</h1>
    </main>
  );
}
```

---

## 🗄️ Setup Database (Optional)

Only needed if you want auth, billing, or data storage.

```bash
# 1. Uncomment DATABASE_URL in .env.local
# 2. Run:
npm run prisma:generate
npm run db:push
npm run dev
```

---

## 📁 Key structure

```
lib/
  site.js      ← Brand defaults (auto from .env)
  seo.js       ← buildMetadata() helper
  tools.js     ← Tools list
  env.js       ← Parse environment variables

app/
  layout.js    ← Root metadata, fonts
  page.js      ← Homepage
  sitemap.js   ← Auto-generate sitemap
  robots.js    ← robots.txt
  tools/
    [slug]/page.js  ← Dynamic tool pages
```

---

## 📚 Product Recipes

Detailed guides by use case:

- [AI Resume Builder](recipes/ai-resume-builder.md)
- [AI SaaS with Auth + Billing](recipes/ai-saas-auth-billing.md)
- [SEO Tool Site](recipes/seo-tool-site.md)

---

## � Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a PR.

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

## 🙏 Credits

This starter kit is maintained by the team at [LocalMediaKit](https://localmedia-kit.com) — a media management toolkit for local businesses.

If you find this useful, give it a ⭐ on GitHub!

---

## �🤖 For AI Agents

Read [AGENTS.md](AGENTS.md) before editing code.
