import { ImageResponse } from "next/og";

export const alt = "Phaneroo Renovation Inc. — Renovation in New Brunswick and Nova Scotia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#17211f", color: "white", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}><div style={{ width: 56, height: 56, borderRadius: 14, background: "#b7653d", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, fontWeight: 800 }}>P</div><div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 2 }}>PHANEROO RENOVATION INC.</div></div>
      <div style={{ display: "flex", flexDirection: "column" }}><div style={{ fontSize: 64, lineHeight: 1.06, maxWidth: 980 }}>Residential renovation in Moncton, Dieppe, Riverview & Halifax</div><div style={{ fontSize: 28, color: "#d7a083", marginTop: 28 }}>Basements · Kitchen cabinets · Bathrooms · Drywall</div></div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, color: "rgba(255,255,255,.65)" }}><span>New Brunswick + Nova Scotia</span><span>(506) 871-6122</span></div>
    </div>, size,
  );
}