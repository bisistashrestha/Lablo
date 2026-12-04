import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ExperimentMark } from "@/components/experiment-mark";
import { getProgram, getSubject } from "@/data/labs";
import { algorithmsFor, bisAlgorithms, getAlgorithm } from "@/data/bis-algorithms";
import { fitTitle, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return bisAlgorithms.map(({ slug }) => ({ slug: "bio-inspired-systems", algorithm: slug }));
}

type Params = { params: Promise<{ slug: string; algorithm: string }> };

async function load(params: Params["params"]) {
  const { slug, algorithm: algorithmSlug } = await params;
  const subject = getSubject(slug);
  const algorithm = getAlgorithm(algorithmSlug);
  if (!subject || !algorithm || !algorithmsFor(slug).includes(algorithm)) notFound();
  return { subject, algorithm };
}

export async function generateMetadata({ params }: Params) {
  const { subject, algorithm } = await load(params);
  return pageMetadata({
    path: `/subjects/${subject.slug}/${algorithm.slug}`,
    title: fitTitle([
      `${algorithm.name} Pseudocode, Formulas & Viva | Lablo`,
      `${algorithm.name} Pseudocode & Formulas | Lablo`,
      `${algorithm.name}: Pseudocode, Formulas & Viva Questions | Lablo`,
    ]),
    description: `${algorithm.name} for the ${subject.short} lab: pseudocode with formulas, nature-to-code mapping, parameters, how to adapt it to any application, and viva questions.`,
  });
}

export default async function AlgorithmPage({ params }: Params) {
  const { subject, algorithm } = await load(params);
  const applications = algorithm.applications
    .map((slug) => getProgram(slug))
    .filter((program) => program !== undefined);
  return (
    <main id="main-content" className="program-page">
      <div className="program-hero">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Subjects", path: "/subjects" },
            { name: subject.name, path: `/subjects/${subject.slug}` },
            { name: algorithm.name, path: `/subjects/${subject.slug}/${algorithm.slug}` },
          ]}
        />
        <div className="section-kicker">
          {subject.code} <span>·</span> ALGORITHM {algorithm.number}
        </div>
        <h1>{algorithm.name}</h1>
        <p>{algorithm.summary}</p>
      </div>
      <div className="program-layout">
        <aside className="program-toc">
          <nav className="toc-sections" aria-label="On this page">
            <div className="toc-title">ON THIS PAGE</div>
            <a href="#nature">Nature → code</a>
            <a href="#pseudocode">Pseudocode</a>
            <a href="#formulas">Formulas</a>
            <a href="#parameters">Parameters</a>
            <a href="#adapt">Adapting it</a>
            <a href="#applications">Applications</a>
            <a href="#viva">Viva questions</a>
          </nav>
          <Link href={`/subjects/${subject.slug}`} className="toc-back">
            ← All {subject.short} algorithms
          </Link>
        </aside>
        <article className="program-content">
          <section id="nature">
            <div className="section-kicker">01 / THE IDEA</div>
            <h2>Nature → code</h2>
            <div className="table-scroll" tabIndex={0}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">In nature</th>
                    <th scope="col">In the algorithm</th>
                  </tr>
                </thead>
                <tbody>
                  {algorithm.nature.map((row) => (
                    <tr key={row.nature}>
                      <td>{row.nature}</td>
                      <td>{row.code}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section id="pseudocode">
            <div className="section-kicker">02 / WRITE THIS IN THE EXAM</div>
            <h2>Pseudocode</h2>
            <pre className="pseudocode-block" tabIndex={0}>
              <code>{algorithm.pseudocode}</code>
            </pre>
          </section>
          <section id="formulas">
            <div className="section-kicker">03 / FORMULA CARD</div>
            <h2>Formulas to remember</h2>
            <dl className="formula-card">
              {algorithm.formulas.map((item) => (
                <div key={item.name}>
                  <dt>{item.name}</dt>
                  <dd>{item.formula}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section id="parameters">
            <div className="section-kicker">04 / KNOBS</div>
            <h2>Parameters</h2>
            <div className="table-scroll" tabIndex={0}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Symbol</th>
                    <th scope="col">Meaning</th>
                    <th scope="col">Typical value</th>
                  </tr>
                </thead>
                <tbody>
                  {algorithm.parameters.map((row) => (
                    <tr key={row.symbol}>
                      <td>
                        <code>{row.symbol}</code>
                      </td>
                      <td>{row.meaning}</td>
                      <td>{row.typical}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section id="adapt">
            <div className="section-kicker">05 / ANY APPLICATION</div>
            <h2>Adapting it to a new application</h2>
            <p>
              Every program has an ALGORITHM block that never changes and a PROBLEM block that you
              rewrite for the application the examiner gives you:
            </p>
            <ol className="adapt-list">
              {algorithm.adapt.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
          <section id="applications">
            <div className="section-kicker">06 / CODE AND OUTPUT</div>
            <h2>Applications</h2>
            <div className="program-grid compact-grid">
              {applications.map((program) => (
                <Link
                  className="program-card"
                  href={`/programs/${program.slug}`}
                  key={program.slug}
                >
                  <div className="program-card-top">
                    <span className={`mini-subject subject-theme-${subject.slug}`}>
                      {algorithm.short}
                    </span>
                    <span className="arrow-circle">↗</span>
                  </div>
                  <h3>{program.title.replace(`${algorithm.name}: `, "")}</h3>
                  <p>{program.summary}</p>
                  <div className="program-card-foot">
                    <ExperimentMark number={program.number} color={subject.color} />
                  </div>
                </Link>
              ))}
            </div>
          </section>
          <section id="viva">
            <div className="section-kicker">07 / CHECK YOUR UNDERSTANDING</div>
            <h2>Possible viva questions</h2>
            <p>Try answering each one aloud before opening the answer.</p>
            <div className="viva-list">
              {algorithm.viva.map((item, index) => (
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
          </section>
        </article>
      </div>
    </main>
  );
}
