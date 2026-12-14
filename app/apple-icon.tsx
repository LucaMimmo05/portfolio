import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      // Same mark as the navbar: tinted circle with a terracotta ring and LM
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0d0c0b" }}>
        <div
          style={{
            width: 150, height: 150, borderRadius: 150, display: "flex", alignItems: "center", justifyContent: "center",
            background: "#2a1c17", border: "5px solid #8a4f3c", color: "#f4c9b8", fontSize: 58, fontWeight: 700, letterSpacing: -2,
          }}
        >
          LM
        </div>
      </div>
    ),
    size,
  );
}
