import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-data";

export const runtime = "edge";
export const alt = `${siteConfig.name} portfolio preview`;
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0c",
          color: "#f4f4f5",
          padding: 72,
          fontFamily: "Inter, Arial, sans-serif"
        }}
      >
        <div style={{ color: "#38bdf8", fontSize: 28, letterSpacing: 6 }}>PORTFOLIO</div>
        <div>
          <div style={{ fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>{siteConfig.name}</div>
          <div style={{ marginTop: 24, color: "#a1a1aa", fontSize: 34 }}>{siteConfig.role}</div>
        </div>
        <div style={{ display: "flex", gap: 18, color: "#34d399", fontSize: 28 }}>
          <span>Full Stack</span>
          <span>Distributed Systems</span>
          <span>AI Engineering</span>
        </div>
      </div>
    ),
    size
  );
}
