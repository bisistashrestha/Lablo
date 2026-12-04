import { ImageResponse } from "next/og";
import { SocialCard } from "@/lib/brand-image";

export const alt = "Lablo: engineering lab programs, explanations, and viva preparation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<SocialCard />, size);
}
