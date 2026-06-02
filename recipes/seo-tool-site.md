# Product Recipe: SEO Tool Site

> Recipe này dành cho các website kiểu `tool site` — mỗi tool là một landing page SEO riêng, rất hợp với indie hacker muốn kéo traffic organic.

## 1) Sản phẩm mẫu

**Ví dụ sản phẩm:** Keyword Cluster Generator  
**Chức năng:** nhập keyword, hệ thống trả về cluster, intent, title ideas, và outline.  
**Intent SEO chính:** `keyword cluster generator`, `keyword grouping tool`, `SEO keyword organizer`, `cluster keywords by intent`.

### Cấu trúc site gợi ý

- `/` — homepage.
- `/tools` — hub page cho tất cả tools.
- `/tools/[slug]` — từng tool page động.
- `/blog` — bài viết hỗ trợ intent dài hơn.
- `/docs` — cách dùng tool hoặc giải thích thuật toán.
- `/contact`, `/about`, `/privacy`, `/terms` — trust pages.

## 2) Mục tiêu của recipe

Sau khi hoàn thành, dev phải có thể:

- thêm một tool mới bằng data,
- sinh page và metadata động,
- giữ sitemap cập nhật tự động,
- và không phải viết SEO thủ công cho từng page.

## 3) Thứ tự làm

### Bước 1: Chốt tool registry

Tất cả tool nên nằm trong một source of truth như `lib/tools.js`.

Mỗi tool nên có:

- `slug`
- `name`
- `title`
- `description`
- `metaDescription`
- `useCase`
- `sections`
- `faqs`
- `cta`

### Bước 2: Tool hub

Trang `/tools` phải làm 3 việc:

- giới thiệu toàn bộ product catalog,
- dẫn link vào từng tool page,
- tạo internal links mạnh cho SEO.

### Bước 3: Dynamic tool page

Route `app/tools/[slug]/page.js` nên có:

- `generateStaticParams()`
- `generateMetadata()`
- `notFound()`
- render sections
- render FAQ
- CTA rõ ràng
- JSON-LD khớp nội dung visible

### Bước 4: Tool-specific content

Mỗi tool page phải trả lời đúng một intent.

Ví dụ:

- `/tools/keyword-cluster-generator`
- `/tools/meta-snippet-lab`
- `/tools/roi-calculator`

Không nhồi quá nhiều intent vào một page.

### Bước 5: Blog và docs

Khi muốn mở rộng traffic:

- blog viết về use case, tutorial, comparison,
- docs giải thích workflow, thuật toán, best practices.

## 4) File map nên có

### Bắt buộc

- `app/layout.js`
- `app/page.js`
- `app/tools/page.js`
- `app/tools/[slug]/page.js`
- `app/robots.js`
- `app/sitemap.js`
- `lib/site.js`
- `lib/seo.js`
- `lib/tools.js`

### Nên thêm

- `app/blog/page.js`
- `app/blog/[slug]/page.js`
- `app/docs/page.js`
- `app/docs/[slug]/page.js`
- `app/contact/page.js`
- `app/about/page.js`
- `app/privacy/page.js`
- `app/terms/page.js`

## 5) Data model gợi ý

Một tool object mẫu:

```js
{
  slug: "keyword-cluster-generator",
  name: "Keyword Cluster Generator",
  title: "Keyword Cluster Generator for SEO Teams",
  description: "Group keywords by topic and intent in seconds.",
  metaDescription: "Use this keyword cluster generator to group keywords by intent, build topic clusters, and plan SEO content faster.",
  useCase: "Help users organize keyword research into actionable topic clusters.",
  sections: [
    { heading: "What it does", content: "..." },
    { heading: "How to use it", content: "..." },
    { heading: "Best practices", content: "..." }
  ],
  faqs: [
    { question: "How do keyword clusters help SEO?", answer: "..." }
  ],
  cta: { label: "Open tool", href: "/tools/keyword-cluster-generator" }
}
```

## 6) SEO rules cho tool site

- Mỗi tool page = một landing page SEO riêng.
- Title phải ngắn, rõ intent.
- Brand để `title.template` append tự động.
- Public pages phải có canonical, OG, Twitter, robots metadata.
- `sitemap.xml` phải chứa mọi tool page public.
- `noindex` chỉ dùng cho pages utility/private/duplicate.

## 7) Prompt mẫu cho AI agent

```text
Đọc AGENTS.md, lib/site.js, lib/seo.js, lib/tools.js, app/sitemap.js.
Tôi muốn build một SEO tool site.
Hãy tối ưu theo hướng data-driven:
- thêm tool mới chỉ bằng object data,
- tự sinh metadata,
- tự sinh static params,
- tự cập nhật sitemap,
- giữ copy rõ intent và không trùng lặp.
```

## 8) Launch checklist

- [ ] Tool registry đầy đủ
- [ ] Tool hub có internal links tốt
- [ ] Mỗi tool page có metadata động
- [ ] FAQ/schema khớp content visible
- [ ] Sitemap tự cập nhật
- [ ] Public pages không bị noindex
- [ ] Search Console đã submit sitemap

