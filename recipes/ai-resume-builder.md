# Product Recipe: AI Resume Builder

> Mục tiêu của recipe này là giúp một indie developer đi từ `clone repo` → `vibe code` → `ship production` mà vẫn giữ SEO kỹ thuật chặt chẽ.

## 1) Sản phẩm mẫu

**Tên sản phẩm:** AI Resume Builder  
**Giá trị cốt lõi:** Người dùng nhập thông tin thô, hệ thống tạo resume ATS-friendly, đẹp, gọn, và có thể xuất PDF.  
**Intent SEO chính:** `AI resume builder`, `resume generator`, `ATS resume builder`, `CV maker online`.

### Mục tiêu trang

- `/` — landing page chính.
- `/resume-builder` — trang chuyển đổi chính để tạo resume.
- `/templates` — thư viện template để kéo traffic và tăng trust.
- `/pricing` — chốt chuyển đổi.
- `/about`, `/contact`, `/privacy`, `/terms` — trust pages.
- `/blog` — content SEO dài hạn.
- `/docs` — hướng dẫn sử dụng sản phẩm.

## 2) Cách dùng starter kit theo đúng tinh thần “vibe code”

### Dev làm gì

1. Chọn product angle rõ ràng.
   - Ví dụ: “Tạo resume ATS-friendly trong 3 phút”.
2. Viết copy cho homepage trước.
   - Đừng quá nhiều tính năng ở vòng đầu.
   - Mỗi page chỉ nên target 1 intent chính.
3. Thêm data cho template/tool schema.
   - Với sản phẩm này, nên tạo một registry riêng hoặc mở rộng `lib/tools.js` nếu xem resume builder như một tool.
4. Dùng metadata helper sẵn có.
   - Mọi public page đều phải có metadata từ `buildMetadata()`.
5. Giữ brand, canonical, OG, Twitter, robots, sitemap do starter kit xử lý.

### AI Agent làm gì

Prompt tốt nên nói rõ:

```text
Đọc AGENTS.md, lib/site.js, lib/seo.js, app/layout.js.
Tôi muốn build AI Resume Builder.
Hãy giữ nguyên SEO framework hiện tại.
Chỉ thêm product pages, content schema, metadata, FAQ schema, and internal links.
Ưu tiên SSR/SSG, crawlable routes, and clean UX.
```

## 3) Thứ tự build chuẩn

### Bước 1: Brand và env

- Copy `.env.example` → `.env.local`.
- Set:
  - `NEXT_PUBLIC_SITE_URL`
  - `NEXT_PUBLIC_SITE_NAME`
  - `NEXT_PUBLIC_X_HANDLE`
- Nếu dùng DB/auth/billing, set luôn:
  - `DATABASE_URL`
  - `NEXTAUTH_SECRET`
  - `STRIPE_*`
  - `RESEND_API_KEY`

### Bước 2: Homepage

Build homepage như landing page thật:

- Hero rõ ràng.
- CTA chính: `Create your resume`.
- 3–5 benefit bullets.
- 1 section social proof.
- 1 section how-it-works.
- 1 FAQ block.
- Internal links tới `/resume-builder`, `/templates`, `/pricing`.

### Bước 3: Resume builder page

Tạo route riêng:

- `app/resume-builder/page.js`

Page này nên có:

- title ngắn, ví dụ `AI Resume Builder`.
- `buildMetadata()` để SEO chuẩn.
- structured data nếu có nội dung thật.
- form input cho experience, education, skills, summary.
- preview area.
- export/download CTA.

### Bước 4: Template library

Tạo `app/templates/page.js` và từng template page riêng nếu cần.

Ví dụ:

- `/templates/ats`
- `/templates/marketing`
- `/templates/entry-level`

Mỗi page = 1 intent.

### Bước 5: Trust pages

Tạo đủ:

- `app/pricing/page.js`
- `app/about/page.js`
- `app/contact/page.js`
- `app/privacy/page.js`
- `app/terms/page.js`

Các trang này giúp:

- tăng trust,
- tăng conversion,
- tránh cảm giác “demo project”.

### Bước 6: Blog và docs

Khi muốn kéo traffic long-tail:

- viết guide như `How to make an ATS-friendly resume`
- viết docs như `How resume scoring works`

Blog và docs nên đi theo search intent rõ.

## 4) File map khuyên dùng

### Bắt buộc

- `app/layout.js`
- `app/page.js`
- `app/sitemap.js`
- `app/robots.js`
- `lib/site.js`
- `lib/seo.js`

### Nên thêm cho AI Resume Builder

- `app/resume-builder/page.js`
- `app/templates/page.js`
- `app/templates/[slug]/page.js`
- `app/pricing/page.js`
- `app/about/page.js`
- `app/contact/page.js`
- `app/privacy/page.js`
- `app/terms/page.js`
- `app/blog/page.js`
- `app/blog/[slug]/page.js`
- `app/docs/page.js`
- `app/docs/[slug]/page.js`

### Nếu bật backend

- `app/api/contact/route.js`
- `app/api/waitlist/route.js`
- `app/api/auth/*`
- `app/api/billing/*`
- `prisma/schema.prisma`

## 5) Data model gợi ý

Nếu bạn muốn để AI agent chỉ việc thêm data rồi tự sinh page, hãy tách thành content schema như sau:

```js
{
  slug: "ats-resume-template",
  name: "ATS Resume Template",
  title: "ATS Resume Template for Job Seekers",
  description: "Build an ATS-friendly resume that recruiters can read fast.",
  metaDescription: "Use this ATS resume template to create a clean, scannable resume that passes applicant tracking systems.",
  sections: [
    { heading: "Who it is for", content: "..." },
    { heading: "How it works", content: "..." },
    { heading: "Tips", content: "..." }
  ],
  faqs: [
    { question: "What is ATS-friendly formatting?", answer: "..." }
  ],
  cta: { label: "Use this template", href: "/resume-builder" }
}
```

## 6) Cách generate tự động

### Khi thêm template/tool mới

1. Thêm item vào file data.
2. Dùng `generateStaticParams()` cho route động.
3. Dùng `generateMetadata()` để title/description/canonical tự sinh.
4. Sitemap tự nhặt route từ `app/` hoặc từ registry data.
5. Internal links từ homepage và templates hub trỏ về page mới.

### Khi thêm page mới

- tạo `app/<route>/page.js`
- dùng `buildMetadata()`
- thêm link từ homepage hoặc hub page
- kiểm tra sitemap

## 7) Prompt mẫu cho AI agent

### Prompt 1: tạo MVP

```text
Đọc AGENTS.md và toàn bộ SEO scaffolding hiện có.
Hãy build AI Resume Builder với:
- homepage
- resume builder page
- templates page
- pricing/about/contact/privacy/terms
Mỗi public page phải dùng buildMetadata().
Giữ title ngắn và để title.template append brand.
Thêm FAQ và internal links hợp lý.
Không làm thừa, chỉ tạo đúng cái cần để ship MVP.
```

### Prompt 2: thêm template mới

```text
Thêm một resume template mới với slug `executive-resume-template`.
Hãy cập nhật data schema, route động, metadata, sitemap relevance, và internal links.
Giữ nội dung cụ thể cho job seekers.
```

### Prompt 3: thêm blog post

```text
Tạo một blog post SEO cho keyword `how to make ats friendly resume`.
Dùng metadata chuẩn, canonical đúng, OG/Twitter đầy đủ, và link về /resume-builder.
```

## 8) Kiểm tra SEO trước khi launch

### Bắt buộc kiểm tra

- Title có ngắn không?
- Có bị lặp brand không?
- Canonical có đúng domain production không?
- `robots.txt` có cho crawl không?
- `sitemap.xml` có đủ URL công khai không?
- OG/Twitter image có hiện đúng không?
- Trang public có `noindex` nhầm không?
- FAQ/schema có khớp nội dung visible không?

### Kiểm tra nhanh local

- Mở `/`
- Mở `/resume-builder`
- Mở `/robots.txt`
- Mở `/sitemap.xml`
- Dán URL vào Google Rich Results Test
- Kiểm tra source HTML xem metadata đã render server-side chưa

## 9) Launch checklist

- [ ] Đã có homepage rõ value proposition
- [ ] Đã có builder page
- [ ] Đã có pricing và trust pages
- [ ] Đã có sitemap và robots
- [ ] Đã có internal links đủ mạnh
- [ ] Đã có analytics
- [ ] Đã có form lead / waitlist / contact
- [ ] Đã deploy production
- [ ] Đã submit sitemap lên Search Console

## 10) Tóm tắt

Nếu làm đúng recipe này, người dùng mới chỉ cần:

- chọn một product angle,
- thêm data/content,
- chỉnh UI,
- kiểm tra SEO,
- deploy.

Starter kit sẽ lo phần kỹ thuật lặp lại: metadata, canonical, sitemap, robots, OG/Twitter, route structure, and crawlability.

