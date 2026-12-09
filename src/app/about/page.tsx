import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Lablo: Engineering Lab Exam Prep for Students",
  description:
    "Meet the student behind Lablo, a growing collection of engineering lab programs with worked code, clear explanations, sample output, and viva preparation.",
});

const contributors: string[] = ["Amit Paudel"];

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
        <div className="section-kicker">A SMALL PROJECT WITH A PRACTICAL PURPOSE</div>
        <h1>
          Good lab prep
          <br />
          <span>should be shared.</span>
        </h1>
        <p>
          Lablo brings engineering lab programs, clear explanations, and viva practice together, so
          students can spend less time hunting for notes and more time understanding the work.
        </p>
      </section>

      <section className="about-story">
        <div className="about-story-mark">
          l<span>.</span>
        </div>
        <div className="about-story-copy">
          <div className="section-kicker">THE PERSON BEHIND LABLO</div>
          <h2>Built by Bisista Shrestha.</h2>
          <p>
            I’m Bisista, the creator and developer of Lablo. I started this project to make
            practical preparation feel a little more clear, useful, and student-friendly, starting
            with engineering and computer science labs.
          </p>
          <p>
            Lablo is a work in progress. The content grows from course references and gets shaped
            into examples students can actually learn from.
          </p>
        </div>
      </section>

      <section className="about-contributors">
        <div>
          <div className="section-kicker">MADE BETTER TOGETHER</div>
          <h2>Contributors</h2>
          <p>
            People who help review, explain, and improve the learning material will be credited
            here.
          </p>
        </div>
        {contributors.length ? (
          <div className="contributor-grid">
            {contributors.map((name) => (
              <div className="contributor-card" key={name}>
                <span>✳</span>
                <h3>{name}</h3>
                <p>Lablo contributor</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="contributor-empty">
            <span>＋</span>
            <p>Contributor names will appear here as people join the project.</p>
          </div>
        )}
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
