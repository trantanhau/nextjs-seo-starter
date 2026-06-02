# ⚡ Quick Start (3 Steps)

> Get running in 2 minutes, no database required!

## Step 1: Copy env

```bash
cp .env.example .env.local
```

Open `.env.local` and change these 2 lines:

```env
NEXT_PUBLIC_SITE_NAME=YourProductName
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Step 2: Install

```bash
npm install
```

## Step 3: Run

```bash
npm run dev
```

Open http://localhost:3000 🎉

---

## Add a new tool (30 seconds)

Open `lib/tools.js`, copy a tool and change the content:

```js
{
  slug: "my-tool",              // URL: /tools/my-tool
  name: "My Tool",              // Displayed on card
  title: "My Tool for SEO",     // Title tag
  description: "Short desc",    // Shown on card
  metaDescription: "Longer description for Google", // Meta description
  // ... copy the rest from another tool
}
```

New tools automatically get:

- ✅ Dedicated page at `/tools/my-tool`
- ✅ Full SEO metadata
- ✅ Sitemap entry
- ✅ JSON-LD schema

---

## Add a new page (1 minute)

Create file `app/new-page/page.js`:

```jsx
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Page Title",
  description: "Page description",
  path: "/new-page",
});

export default function NewPage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold">Title</h1>
      <p>Content...</p>
    </main>
  );
}
```

New pages automatically get:

- ✅ SEO metadata
- ✅ Canonical URL
- ✅ Open Graph + Twitter Cards
- ✅ Sitemap entry

---

## When do I need a database?

Only setup Prisma if you need:

- User auth (login)
- Stripe billing
- Contact form storage
- Waitlist

See [README.md](README.md#setup-database-optional) for setup.

---

## Need help?

1. Read [AGENTS.md](AGENTS.md) for SEO rules
2. Check [recipes/](recipes/) for detailed use case guides
3. Open an issue on GitHub

**Happy shipping! 🚀**
