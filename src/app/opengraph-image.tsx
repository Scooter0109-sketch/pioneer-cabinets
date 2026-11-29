import { ImageResponse } from "next/og";

export const alt = "Pioneer Cabinets & Flooring — Kitchen Cabinets in Elyria, Ohio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1f1d1a", color: "#f8f5ef", padding: 72, fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, letterSpacing: 2 }}>
          <div style={{ width: 22, height: 44, border: "2px solid #f8f5ef" }} />
          <div style={{ width: 22, height: 44, background: "#8b3a3e" }} />
          <span style={{ marginLeft: 8 }}>Pioneer Cabinets & Flooring</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, lineHeight: 1.04 }}>Exceptional Kitchens.</div>
          <div style={{ fontSize: 78, lineHeight: 1.04, color: "#d8c8ae", fontStyle: "italic" }}>Designed Around You.</div>
        </div>
        <div style={{ fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#d8c8ae" }}>Kitchen Cabinetry · Elyria, Ohio · Lorain County</div>
      </div>
    ),
    size,
  );
}
