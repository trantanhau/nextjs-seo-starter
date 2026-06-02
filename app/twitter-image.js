import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "#020617",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 4, textTransform: "uppercase", color: "#67e8f9" }}>
          {site.name}
          </div>
        <div style={{ fontSize: 78, lineHeight: 1.04, fontWeight: 700, marginTop: 24, maxWidth: 980 }}>
          SEO-first Next.js starter for Indie Hackers
        </div>
      </div>
    ),
    size,
  );
}
