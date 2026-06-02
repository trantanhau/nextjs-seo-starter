# Product Recipe: AI SaaS with Auth, Billing, and Dashboard

> Recipe này dành cho sản phẩm kiểu SaaS thật sự: có đăng nhập, thanh toán, dashboard, và đủ nền tảng để ship production nhanh.

## 1) Sản phẩm mẫu

**Ví dụ sản phẩm:** AI Meeting Notes Assistant  
**Chức năng:** người dùng đăng nhập, mua gói, upload/ghi chú cuộc họp, nhận bản tóm tắt và action items.  
**Intent SEO chính:** `AI meeting notes`, `meeting summarizer`, `AI notes app`, `automatic meeting summary`.

### Cấu trúc site gợi ý

- `/` — homepage marketing.
- `/pricing` — pricing page.
- `/sign-in`, `/sign-up` — auth flow.
- `/dashboard` — app shell sau khi đăng nhập.
- `/dashboard/billing` — trạng thái gói, portal, upgrade.
- `/dashboard/settings` — profile và preferences.
- `/contact`, `/privacy`, `/terms`, `/about` — trust pages.
- `/blog` — kéo traffic organic.

## 2) Mục tiêu của recipe

Sau khi làm xong, dev phải có thể:

- chạy được auth flow,
- gắn được billing thật,
- lưu dữ liệu người dùng,
- xem dashboard sau đăng nhập,
- giữ SEO sạch cho các trang public,
- và ship một sản phẩm có cảm giác production.

## 3) Thứ tự làm

### Bước 1: Brand và env

- Copy `.env.example` sang `.env.local`.
- Set:
  - `NEXT_PUBLIC_SITE_URL`
  - `NEXT_PUBLIC_SITE_NAME`
  - `DATABASE_URL`
  - `NEXTAUTH_SECRET`
  - `STRIPE_SECRET_KEY`
  - `STRIPE_WEBHOOK_SECRET`
  - `RESEND_API_KEY`

### Bước 2: Landing page

Homepage cần:

- hero rất rõ: sản phẩm làm gì, cho ai, vì sao tốt hơn.
- CTA chính: `Start free` hoặc `Try it now`.
- 3 lợi ích chính.
- 1 section how it works.
- 1 section social proof.
- 1 FAQ block.
- internal links tới pricing, sign-in, dashboard demo, blog.

### Bước 3: Auth flow

- Dùng `app/sign-in/page.js` và `app/sign-up/page.js`.
- Chỉ giữ form gọn.
- Redirect user vào `/dashboard` sau khi login thành công.
- Route API phải validate input trước khi gọi backend primitives.

### Bước 4: Billing

- Tạo gói free + pro.
- Checkout flow phải tách rõ:
  - initiate checkout,
  - payment success,
  - billing portal,
  - webhook sync subscription state.
- `dashboard/billing` phải hiển thị trạng thái gói thật, không phải placeholder.

### Bước 5: Dashboard

Dashboard nên có:

- overview card,
- usage state,
- billing CTA,
- settings form,
- empty state rõ ràng nếu chưa có dữ liệu.

### Bước 6: App data

Tách logic dữ liệu ra backend primitives:

- `lib/auth.js`
- `lib/billing.js`
- `lib/db.js`
- `lib/email.js`

Route handlers chỉ nên:

1. validate,
2. gọi primitive,
3. trả JSON hoặc redirect.

## 4) File map nên có

### Bắt buộc

- `app/layout.js`
- `app/page.js`
- `app/pricing/page.js`
- `app/sign-in/page.js`
- `app/sign-up/page.js`
- `app/dashboard/layout.js`
- `app/dashboard/page.js`
- `app/dashboard/billing/page.js`
- `app/dashboard/settings/page.js`
- `app/robots.js`
- `app/sitemap.js`
- `lib/site.js`
- `lib/seo.js`
- `lib/auth.js`
- `lib/billing.js`
- `lib/db.js`
- `prisma/schema.prisma`

### Nên thêm

- `app/blog/page.js`
- `app/blog/[slug]/page.js`
- `app/api/auth/*`
- `app/api/billing/*`
- `app/api/contact/route.js`
- `app/api/waitlist/route.js`

## 5) Data model gợi ý

Trong `prisma/schema.prisma`, tối thiểu nên có:

- `User`
- `Session`
- `Subscription`
- `ContactMessage`
- `WaitlistLead`

Nếu sản phẩm AI có nội dung được lưu lại, thêm:

- `Project`
- `Document`
- `UsageEvent`

## 6) SEO rules cho SaaS

- Chỉ public SEO cho các trang marketing, pricing, blog, docs.
- Dashboard và billing phải `noindex`.
- Mỗi public page chỉ nhắm một intent rõ.
- `title.template` phải append brand tự động, không lặp brand thủ công.
- Sitemap không nên include các route private.

## 7) Prompt mẫu cho AI agent

```text
Đọc AGENTS.md, lib/site.js, lib/seo.js, lib/auth.js, lib/billing.js.
Tôi muốn build một AI SaaS có auth, billing, dashboard.
Hãy giữ SEO chuẩn cho các trang public.
Dashboard, sign-in, sign-up, billing phải là private app routes và không index.
Tạo flow production-ready nhưng giữ code tối giản, dễ sửa, dễ mở rộng.
```

## 8) Launch checklist

- [ ] Homepage có CTA rõ
- [ ] Auth flow chạy được
- [ ] Checkout + webhook hoạt động
- [ ] Dashboard có dữ liệu thật
- [ ] Pages private không bị index
- [ ] Public pages có metadata đầy đủ
- [ ] Sitemap chỉ chứa URL public
- [ ] Search Console đã submit sitemap

