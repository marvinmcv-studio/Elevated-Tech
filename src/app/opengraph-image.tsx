import { ImageResponse } from "next/og";
import { PROJECT_COUNT, STUDIO } from "@/content/kb";

export const alt = `${STUDIO.name}: websites, stores, apps and AI that pay for themselves`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0e0d0d", color: "#fffddb", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#d9d6b8" }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#3ddc84" }} />
          {`${STUDIO.slots} new projects a month`}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
          <span>Websites, stores and AI</span>
          <span style={{ color: "#ff3831", fontStyle: "italic", fontWeight: 400 }}>that pay for themselves.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#d9d6b8" }}>
          <span style={{ color: "#fffddb", fontWeight: 700 }}>{STUDIO.name}</span>
          <span>{`${PROJECT_COUNT} live projects · Book a free 20-min call`}</span>
        </div>
      </div>
    ),
    size,
  );
}
