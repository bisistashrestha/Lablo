import Link from "next/link";
import { subjects, programs, programsFor } from "@/data/labs";

export default function SubjectsPage() {
  return <main className="inner-page">
    <div className="inner-hero">
      <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Subjects</div>
      <div className="section-kicker">ENGINEERING LABS · PICK UP WHERE CLASS LEFT OFF</div>
      <h1>Your labs,<br/><span>all in one place.</span></h1>
      <p>Built around engineering and computer science practicals, with room to grow as we add more course references.</p>
      <div className="inner-hero-stats"><span><b>{subjects.length}</b> subjects</span><i>·</i><span><b>{programs.length}</b> experiments available now</span><i>·</i><span>Made for the practical room</span></div>
    </div>
    <div className="subject-grid">{subjects.map((subject, index) => {
      const items = programsFor(subject.slug);
      return <Link href={`/subjects/${subject.slug}`} className="subject-card" key={subject.slug} style={{ ["--subject-tint" as string]: subject.tint, ["--subject-color" as string]: subject.color }}>
        <div className="subject-card-top"><span className="subject-icon">{subject.icon}</span>{subject.status ? <span className="development-badge">IN DEVELOPMENT</span> : <span className="subject-index">{String(index + 1).padStart(2, "0")} / {String(subjects.length).padStart(2, "0")}</span>}</div>
        <div className="subject-code">{subject.code}</div><h2>{subject.name}</h2><p>{subject.description}</p><div className="subject-focus">{subject.focus}</div>
        <div className="subject-card-bottom"><span>{subject.status ? "Content is being prepared" : `${items.length} ${items.length === 1 ? "experiment" : "experiments"} available`}</span><span className="arrow-circle">↗</span></div>
      </Link>;
    })}</div>
  </main>;
}
