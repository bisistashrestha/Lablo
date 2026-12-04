import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";
import "./accessibility.css";
import { Header, Footer } from "@/components/chrome";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    path: "/",
    title: "Lablo | Engineering Lab Programs & Viva Preparation",
    description:
      "Lablo helps engineering students prepare for practical exams with worked lab programs, Python code, sample output, guided explanations, common mistakes, and viva questions.",
  }),
};

export const viewport = { themeColor: "#172b24" };

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/icon1` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={organizationJsonLd} />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
