import { ImageResponse } from "next/og";
import { LM } from "@/components/icons";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Same mark as app/icon.svg; iOS rounds the corners itself. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1647d6" }}>
        <svg width="126" height="64.6" viewBox="0 0 15.6 8">
          <path d={LM} fill="#fff" />
        </svg>
      </div>
    ),
    size,
  );
}
