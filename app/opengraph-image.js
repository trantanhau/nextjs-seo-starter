import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "linear-gradient(135deg, #020617 0%, #0f172a 55%, rgba(14,116,144,0.65) 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 28, letterSpacing: 4, textTransform: "uppercase", opacity: 0.8 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 72, lineHeight: 1.02, fontWeight: 700, maxWidth: 980 }}>
            Next.js SEO starter kit for indie hackers
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.4, maxWidth: 900, color: "#cbd5e1" }}>
            App Router, Tailwind CSS, metadata routes, and crawlable tool pages ready out of the box.
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#99f6e4" }}>Built for Micro SaaS and tools</div>
      </div>
    ),
    size,
  );
}
