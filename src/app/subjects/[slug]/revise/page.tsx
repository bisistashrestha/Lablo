import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getProgram, getSubject, programsFor, subjects } from "@/data/labs";
import { algorithmsFor } from "@/data/bis-algorithms";
import { fitTitle, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return subjects.filter(({ slug }) => programsFor(slug).length > 0).map(({ slug }) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

async function load(params: Params["params"]) {
  const { slug } = await params;
  const subject = getSubject(slug);
  if (!subject || programsFor(slug).length === 0) notFound();
  return subject;
}

export async function generateMetadata({ params }: Params) {
  const subject = await load(params);
  return pageMetadata({
    path: `/subjects/${subject.slug}/revise`,
    title: fitTitle([
      `${subject.short} Last-Night Revision: Formulas & Viva | Lablo`,
      `${subject.name} Last-Night Revision | Lablo`,
      `${subject.name} Revision: Formulas & Viva | Lablo`,
      `${subject.name} Lab Last-Night Revision | Lablo`,
      `${subject.short} Lab Last-Night Revision: Formulas, Viva | Lablo`,
    ]),
    description: `Revise the whole ${subject.name} lab on one page: every formula, complexity and viva question, with answers hidden until you check yourself.`,
  });
}

function VivaList({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="viva-list">
      {items.map((item, index) => (
        <details key={item.question}>
          <summary>
            <span>Q{index + 1}</span>
            {item.question}
            <i>+</i>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export default async function RevisePage({ params }: Params) {
  const subject = await load(params);
  const algorithms = algorithmsFor(subject.slug);
  const programs = programsFor(subject.slug);
  const path = `/subjects/${subject.slug}/revise`;
  return (
    <main id="main-content" className="inner-page">
      <div className={`inner-hero subject-detail-hero subject-theme-${subject.slug}`}>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Subjects", path: "/subjects" },
            { name: subject.name, path: `/subjects/${subject.slug}` },
            { name: "Revision", path },
          ]}
        />
        <div className="section-kicker">
          {subject.code} <span>·</span> LAST-NIGHT REVISION
        </div>
        <h1>{subject.short} in one page</h1>
        <p>
          Every {algorithms.length > 0 ? "formula" : "complexity"} and viva question for the
          subject. Answer each question aloud, then open it to check.
        </p>
      </div>
      {algorithms.length > 0
        ? algorithms.map((algorithm) => {
            const vivas = [
              ...algorithm.viva,
              ...algorithm.applications.flatMap((slug) => getProgram(slug)?.viva ?? []),
            ];
            return (
              <section className="revise-block" key={algorithm.slug} id={algorithm.slug}>
                <div className="section-kicker">ALGORITHM {algorithm.number}</div>
                <h2>
                  <Link href={`/subjects/${subject.slug}/${algorithm.slug}`}>{algorithm.name}</Link>
                </h2>
                <dl className="formula-card">
                  {algorithm.formulas.map((item) => (
                    <div key={item.name}>
                      <dt>{item.name}</dt>
                      <dd>{item.formula}</dd>
                    </div>
                  ))}
                </dl>
                <VivaList items={vivas} />
              </section>
            );
          })
        : programs.map((program) => (
            <section className="revise-block" key={program.slug} id={program.slug}>
              <div className="section-kicker">EXPERIMENT {program.number}</div>
              <h2>
                <Link href={`/programs/${program.slug}`}>{program.title}</Link>
              </h2>
              <p className="revise-meta">
                Time: {program.complexity.time} · Space: {program.complexity.space}
              </p>
              <VivaList items={program.viva} />
            </section>
          ))}
    </main>
  );
}
