import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header, Footer } from "@/components/chrome";

export const metadata: Metadata = {
  title: "Lablo — Engineering labs, made clear",
  description: "Engineering lab programs, clear explanations, and viva practice for the practical that’s next.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /><Analytics /></body></html>;
}
