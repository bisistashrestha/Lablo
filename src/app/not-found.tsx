import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lablo 404: Page Not Found | Browse Engineering Labs",
  description:
    "This Lablo page could not be found. Return to the engineering lab subjects list to browse practical programs, worked examples, and viva preparation.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-page">
      <div className="section-kicker">404 · PAGE NOT FOUND</div>
      <h1>Looks like this page took a wrong turn.</h1>
      <p>The page may have moved, or the address may be incorrect.</p>
      <Link className="button button-dark" href="/subjects">
        Browse subjects <span>↗</span>
      </Link>
    </main>
  );
}
