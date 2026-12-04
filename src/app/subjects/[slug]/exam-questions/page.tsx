import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getProgram, getSubject } from "@/data/labs";
import { examPaperFor, examPapers } from "@/data/exam-questions";
import { fitTitle, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return examPapers.map(({ subject }) => ({ slug: subject }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  const paper = examPaperFor(slug);
  if (!subject || !paper) notFound();
  return pageMetadata({
    path: `/subjects/${subject.slug}/exam-questions`,
    title: fitTitle([
      `${subject.name} Lab Exam Questions & Answers | Lablo`,
      `${subject.short} Lab Exam Questions & Answers | Lablo`,
      `${subject.name} Exam Questions & Answers | Lablo`,
    ]),
    description: `${paper.questions.length} questions from a recent ${subject.short} lab exam, each with worked answers and a link to the matching program, sample output, and viva questions.`,
  });
}

export default async function ExamQuestionsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  const paper = examPaperFor(slug);
  if (!subject || !paper) notFound();
  return (
    <main id="main-content" className="inner-page">
      <div className={`inner-hero subject-detail-hero subject-theme-${subject.slug}`}>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Subjects", path: "/subjects" },
            { name: subject.name, path: `/subjects/${subject.slug}` },
            { name: "Exam questions", path: `/subjects/${subject.slug}/exam-questions` },
          ]}
        />
        <div className="section-kicker">
          {subject.code} <span>·</span> {paper.source.toUpperCase()}
        </div>
        <h1>{subject.short} lab exam questions</h1>
        <p>
          Questions asked in a recent lab exam, with worked answers. Each one links to the program
          that solves it; run that program with the exam’s own input.
        </p>
      </div>
      <ol className="exam-list">
        {paper.questions.map((question) => (
          <li className="exam-question" id={`q${question.number}`} key={question.number}>
            <div className="section-kicker">QUESTION {question.number}</div>
            <h2>{question.title}</h2>
            <p className="exam-prompt">{question.prompt}</p>
            <h3>Answer notes</h3>
            <ul>
              {question.answer.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="exam-links">
              {question.programs.map((programSlug) => {
                const program = getProgram(programSlug);
                return program ? (
                  <Link href={`/programs/${program.slug}`} key={program.slug}>
                    {program.number} · {program.title} ↗
                  </Link>
                ) : null;
              })}
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
