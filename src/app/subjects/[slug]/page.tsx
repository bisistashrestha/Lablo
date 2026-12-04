import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getSubject, programsFor, subjects } from "@/data/labs";
import { ExperimentMark } from "@/components/experiment-mark";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return subjects.map(({ slug }) => ({ slug }));
}

const subjectSeoTitles: Record<string, string> = {
  ai: "Artificial Intelligence Lab Notes & Viva Prep | Lablo",
  "bio-inspired-systems": "Bio-inspired Systems Lab Guide for Engineering | Lablo",
  "object-oriented-modelling": "Object-Oriented Modelling Lab Guide for Students | Lablo",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();
  return pageMetadata({
    path: `/subjects/${subject.slug}`,
    title: subjectSeoTitles[subject.slug],
    description: `${subject.description} Review available experiments, sample outputs, guided explanations, and viva questions for your engineering practical exam.`,
  });
}

export default async function SubjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();
  const items = programsFor(slug);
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
          <div className="detail-list-heading">
            <div>
              <div className="section-kicker">ENGINEERING EXPERIMENTS</div>
              <h2>
                Choose your next <span>“aha.”</span>
              </h2>
            </div>
            <span>{items.length} available now</span>
          </div>
          <div className="program-grid">
            {items.map((program) => (
              <Link className="program-card" href={`/programs/${program.slug}`} key={program.slug}>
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
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
