import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/chrome";

export const metadata: Metadata = {
  title: "Lablo — Ace every practical",
  description: "Lab programs, clear explanations, and viva practice for the practical that’s next.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}
