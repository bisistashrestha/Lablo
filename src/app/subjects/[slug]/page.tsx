import { notFound } from "next/navigation";
import Link from "next/link";
import { getSubject, programsFor, subjects } from "@/data/labs";

export function generateStaticParams() { return subjects.map(({ slug }) => ({ slug })); }

export default async function SubjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();
  const items = programsFor(slug);
  return <main className="inner-page"><div className="inner-hero subject-detail-hero" style={{ ["--subject-tint" as string]: subject.tint, ["--subject-color" as string]: subject.color }}><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/subjects">Subjects</Link><span>/</span>{subject.short}</div><div className="subject-hero-mark">{subject.icon}</div><div className="section-kicker">{subject.code} <span>·</span> {subject.focus}</div><h1>{subject.name.split(" & ")[0]}{subject.name.includes(" & ") && <><br/><span>& {subject.name.split(" & ")[1]}</span></>}</h1><p>{subject.description} Pick a program and get into the good stuff.</p></div><div className="detail-list-heading"><div><div className="section-kicker">THE LAB LIST</div><h2>Choose your next <span>“aha.”</span></h2></div><span>{items.length} programs available now</span></div><div className="program-grid">{items.length ? items.map((program) => <Link className="program-card" href={`/programs/${program.slug}`} key={program.slug}><div className="program-card-top"><span className="mini-subject" style={{ color: subject.color, background: subject.tint }}>{subject.short} · {program.number}</span><span className="arrow-circle">↗</span></div><h3>{program.title}</h3><p>{program.summary}</p><div className="program-card-foot"><span>{program.difficulty}</span><span>{program.time} <i>·</i> {program.language}</span></div></Link>) : <div className="empty-state"><h3>More programs are on the way.</h3><p>We’re making sure each one comes with a clear explanation.</p></div>}</div></main>;
}
