import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Lablo: Engineering Lab Exam Prep for Students",
  description:
    "Lablo is an independent project for engineering lab preparation and is not affiliated with BMSCE or any institution.",
});

export default function AboutPage() {
  return (
    <main id="main-content" className="about-page">
      <section className="about-hero">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]}
        />
        <div className="section-kicker">INDEPENDENT LAB PREPARATION</div>
        <h1>
          Good lab prep
          <br />
          <span>should be shared.</span>
        </h1>
        <p>
          Lablo brings engineering lab programs, clear explanations, and viva practice together to
          help students prepare for practical exams.
        </p>
      </section>

      <section className="about-story">
        <div className="about-story-mark">
          l<span>.</span>
        </div>
        <div className="about-story-copy">
          <div className="section-kicker">ABOUT THE PROJECT</div>
          <h2>Made independently for lab preparation.</h2>
          <p>
            Lablo is an independent educational project created to support engineering lab
            preparation with experiment guides, code, worked outputs, and viva practice.
          </p>
          <p>
            Lablo is not affiliated with, endorsed by, or an official resource of BMSCE. References
            to institutions or course material identify study context only.
          </p>
        </div>
      </section>

      <section className="about-cta">
        <div>
          <div className="section-kicker">START WITH WHAT YOU’RE STUDYING</div>
          <h2>Find your next experiment.</h2>
        </div>
        <Link href="/subjects" className="button button-dark">
          Browse subjects <span>↗</span>
        </Link>
      </section>
    </main>
  );
}
