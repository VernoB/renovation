import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#17211f",
          color: "white",
          fontSize: 108,
          fontWeight: 800,
          fontFamily: "Arial, sans-serif",
          position: "relative",
        }}
      >
        P
        <div style={{ position: "absolute", right: 38, bottom: 38, width: 22, height: 18, background: "#b7653d" }} />
      </div>
    ),
    size,
  );
}
