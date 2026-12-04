import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { subjects, programs, programsFor } from "@/data/labs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/subjects",
  title: "Engineering Lab Subjects & Practical Guides | Lablo",
  description:
    "Browse engineering lab subjects on Lablo, then open available practicals with worked Python code, sample input and output, clear explanations, and viva questions.",
});

export default function SubjectsPage() {
  return (
    <main id="main-content" className="inner-page">
      <div className="inner-hero">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Subjects", path: "/subjects" },
          ]}
        />
        <div className="section-kicker">ENGINEERING LABS · PICK UP WHERE CLASS LEFT OFF</div>
        <h1>
          Your labs,
          <br />
          <span>all in one place.</span>
        </h1>
        <p>
          Built around engineering and computer science practicals, with room to grow as we add more
          course references.
        </p>
        <div className="inner-hero-stats">
          <span>
            <b>{subjects.length}</b> subjects
          </span>
          <i>·</i>
          <span>
            <b>{programs.length}</b> experiments available now
          </span>
          <i>·</i>
          <span>Made for the practical room</span>
        </div>
      </div>
      <div className="subject-grid">
        {subjects.map((subject, index) => {
          const items = programsFor(subject.slug);
          return (
            <Link
              href={`/subjects/${subject.slug}`}
              className={`subject-card subject-theme-${subject.slug}`}
              key={subject.slug}
            >
              <div className="subject-card-top">
                <span className="subject-icon">{subject.icon}</span>
                {subject.status ? (
                  <span className="development-badge">IN DEVELOPMENT</span>
                ) : (
                  <span className="subject-index">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(subjects.length).padStart(2, "0")}
                  </span>
                )}
              </div>
              <div className="subject-code">{subject.code}</div>
              <h2>{subject.name}</h2>
              <p>{subject.description}</p>
              <div className="subject-focus">{subject.focus}</div>
              <div className="subject-card-bottom">
                <span>
                  {subject.status
                    ? "Content is being prepared"
                    : `${items.length} ${items.length === 1 ? "experiment" : "experiments"} available`}
                </span>
                <span className="arrow-circle">↗</span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
