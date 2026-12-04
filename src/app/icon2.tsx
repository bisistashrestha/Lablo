import { ImageResponse } from "next/og";
import { BrandIcon } from "@/lib/brand-image";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon512() {
  return new ImageResponse(<BrandIcon size={512} />, size);
}
