import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getSubject, programsFor, subjects } from "@/data/labs";
import { ExperimentMark } from "@/components/experiment-mark";
import { examPaperFor, examQuestionsFor } from "@/data/exam-questions";
import { algorithmsFor } from "@/data/bis-algorithms";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return subjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();
  return pageMetadata({
    path: `/subjects/${subject.slug}`,
    title: subject.seoTitle,
    description: `${subject.description} Review available experiments, sample outputs, guided explanations, and viva questions for your engineering practical exam.`,
  });
}

export default async function SubjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();
  const items = programsFor(slug);
  const paper = examPaperFor(slug);
  const algorithms = algorithmsFor(slug);
  return (
    <main id="main-content" className="inner-page">
      <div className={`inner-hero subject-detail-hero subject-theme-${subject.slug}`}>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Subjects", path: "/subjects" },
            { name: subject.name, path: `/subjects/${subject.slug}` },
          ]}
        />
        <div className="subject-hero-mark">{subject.icon}</div>
        <div className="section-kicker">
          {subject.code} <span>·</span> {subject.status ? "IN DEVELOPMENT" : subject.focus}
        </div>
        <h1>{subject.name}</h1>
        <p>
          {subject.description}
          {subject.status
            ? " We’re preparing the first experiments now."
            : " Pick an experiment and get into the good stuff."}
        </p>
      </div>
      {subject.status ? (
        <div className="development-panel">
          <span className="development-panel-icon">✳</span>
          <div>
            <div className="section-kicker">COMING TO LABLO</div>
            <h2>This subject is in development.</h2>
            <p>We’ll add its experiments as course references take shape.</p>
          </div>
        </div>
      ) : (
        <>
          {paper && (
            <div className="exam-callout">
              <div>
                <div className="section-kicker">{paper.source.toUpperCase()}</div>
                <h2>{paper.questions.length} real exam questions, answered</h2>
                <p>See what was asked and which program solves each question.</p>
              </div>
              <Link
                className="button button-dark"
                href={`/subjects/${subject.slug}/exam-questions`}
              >
                Exam questions <span>↗</span>
              </Link>
            </div>
          )}
          <div className="exam-banner">
            <span className="exam-banner-icon" aria-hidden="true">
              ☾
            </span>
            <p>
              <b>Last-night revision:</b> every{" "}
              {algorithms.length > 0 ? "formula and " : "complexity and "}viva question in{" "}
              {subject.short} on one page.
            </p>
            <Link href={`/subjects/${subject.slug}/revise`}>
              Start revising <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="detail-list-heading">
            <div>
              <div className="section-kicker">ENGINEERING EXPERIMENTS</div>
              <h2>
                Choose your next <span>“aha.”</span>
              </h2>
            </div>
            <span>
              {algorithms.length > 0
                ? `${algorithms.length} algorithms`
                : `${items.length} available now`}
            </span>
          </div>
          {algorithms.length > 0 ? (
            <div className="program-grid">
              {algorithms.map((algorithm) => (
                <Link
                  className="program-card"
                  href={`/subjects/${subject.slug}/${algorithm.slug}`}
                  key={algorithm.slug}
                >
                  <div className="program-card-top">
                    <span className={`mini-subject subject-theme-${subject.slug}`}>
                      {algorithm.short}
                    </span>
                    <span className="arrow-circle">↗</span>
                  </div>
                  <h3>{algorithm.name}</h3>
                  <p>{algorithm.summary}</p>
                  <div className="program-card-foot">
                    <ExperimentMark number={algorithm.number} color={subject.color} />
                    <span className="card-count">
                      {algorithm.applications.length} application
                      {algorithm.applications.length === 1 ? "" : "s"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : subject.slug === "computer-networks" ? (
            <div className="program-groups">
              {(["Part 1", "Part 2"] as const).map((part) => {
                const partItems = items.filter((program) => program.part === part);
                return (
                  <section className="program-group" key={part}>
                    <div className="program-group-heading">
                      <div className="section-kicker">{part.toUpperCase()}</div>
                      <h2>{part === "Part 1" ? "Packet Tracer labs" : "Programming labs"}</h2>
                      <p>
                        {part === "Part 1"
                          ? "Build and verify small networks, services, and routing behavior."
                          : "Copy the complete source files, run them, and study the sample output."}
                      </p>
                    </div>
                    <div className="program-grid">
                      {partItems.map((program) => (
                        <Link
                          className="program-card"
                          href={`/programs/${program.slug}`}
                          key={program.slug}
                        >
                          <div className="program-card-top">
                            <span className={`mini-subject subject-theme-${subject.slug}`}>
                              {subject.short}
                            </span>
                            <span className="arrow-circle">↗</span>
                          </div>
                          <h3>{program.title}</h3>
                          <p>{program.summary}</p>
                          <div className="program-card-foot">
                            <ExperimentMark number={program.number} color={subject.color} />
                            <span className="card-count">{program.viva.length} viva questions</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="program-grid">
              {items.map((program) => (
                <Link
                  className="program-card"
                  href={`/programs/${program.slug}`}
                  key={program.slug}
                >
                  <div className="program-card-top">
                    <span className={`mini-subject subject-theme-${subject.slug}`}>
                      {subject.short}
                    </span>
                    <span className="arrow-circle">↗</span>
                  </div>
                  <h3>{program.title}</h3>
                  <p>{program.summary}</p>
                  <div className="program-card-foot">
                    <ExperimentMark number={program.number} color={subject.color} />
                    {examQuestionsFor(subject.slug, program.slug).length > 0 && (
                      <span className="exam-badge">ASKED IN EXAM</span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
