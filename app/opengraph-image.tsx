import { ogSize, renderHomeOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Luca Mimmo, sviluppatore full-stack";

export default function Image() {
  return renderHomeOg();
}
