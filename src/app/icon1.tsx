import { ImageResponse } from "next/og";
import { BrandIcon } from "@/lib/brand-image";

export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export default function Icon192() {
  return new ImageResponse(<BrandIcon size={192} />, size);
}
