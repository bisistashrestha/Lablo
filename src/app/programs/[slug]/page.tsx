import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getProgram, getSubject, programs, programsFor } from "@/data/labs";
import { CopyCode } from "@/components/copy-code";
import { ExperimentMark } from "@/components/experiment-mark";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

const programSeoTitles: Record<string, string> = {
  "tic-tac-toe-game": "Tic Tac Toe Agent Lab Program",
  "vacuum-cleaner-agent": "Two-Room Vacuum Cleaner Agent",
  "eight-puzzle-dfs": "8-Puzzle Depth-First Search",
  "eight-puzzle-iterative-deepening": "8-Puzzle Iterative Deepening",
  "eight-puzzle-a-star": "8-Puzzle A-Star Search Algorithm",
  "four-queens-hill-climbing": "4-Queens Hill Climbing Search",
  "eight-queens-simulated-annealing": "4-Queens Simulated Annealing",
  "propositional-entailment-truth-table": "Propositional Logic Truth Tables",
  "first-order-unification": "First-Order Logic Unification",
  "forward-chaining-crime-knowledge-base": "Forward Chaining Inference",
  "first-order-resolution-john-likes-peanuts": "First-Order Logic Resolution",
  "alpha-beta-pruning": "Alpha-Beta Pruning Game Search",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();
  const seoTitle = programSeoTitles[program.slug];
  return pageMetadata({
    path: `/programs/${program.slug}`,
    title: `${seoTitle} | AI Lab Exam Prep - Lablo`,
    description: `Learn ${seoTitle}: review the worked Python code, sample input and output, guided explanation, common mistakes, and viva questions for this AI lab practical.`,
  });
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();
  const subject = getSubject(program.subject)!;
  const otherExperiments = programsFor(subject.slug).filter((item) => item.slug !== program.slug);
  const canonicalUrl = `${SITE_URL}/programs/${program.slug}`;
  const learningJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        name: program.title,
        description: program.summary,
        url: canonicalUrl,
        inLanguage: "en",
        learningResourceType: "AI lab programming practical",
        educationalUse: "study",
        isAccessibleForFree: true,
        about: subject.name,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: program.viva.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <main id="main-content" className="program-page">
      <JsonLd data={learningJsonLd} />
      <div className="program-hero">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Subjects", path: "/subjects" },
            { name: subject.name, path: `/subjects/${subject.slug}` },
            { name: program.title, path: `/programs/${program.slug}` },
          ]}
        />
        <div className="section-kicker">
          {subject.code} <span>·</span> EXPERIMENT
        </div>
        <h1>{program.title}</h1>
        <p>{program.summary}</p>
        <div className="program-meta">
          <ExperimentMark number={program.number} color={subject.color} />
        </div>
      </div>
      <div className="program-layout">
        <aside className="program-toc">
          <nav className="toc-sections" aria-label="On this page">
            <div className="toc-title">ON THIS PAGE</div>
            <a href="#problem">The problem</a>
            {program.pseudocode && <a href="#pseudocode">Pseudocode</a>}
            <a href="#solution">Code</a>
            <a href="#how-to-solve">How to solve</a>
            <a href="#viva">Viva questions</a>
          </nav>
          <nav className="other-experiments" aria-label={`Other ${subject.short} experiments`}>
            <div className="toc-title">MORE {subject.short} EXPERIMENTS</div>
            <div className="experiment-links">
              {otherExperiments.map((item) => (
                <Link href={`/programs/${item.slug}`} key={item.slug}>
                  {item.title}
                </Link>
              ))}
            </div>
          </nav>
          <Link href={`/subjects/${subject.slug}`} className="toc-back">
            ← All {subject.short} experiments
          </Link>
        </aside>
        <article className="program-content">
          <section id="problem">
            <div className="section-kicker">01 / THE EXPERIMENT</div>
            <h2>The problem</h2>
            <p>{program.problem}</p>
            <div className="sample-grid">
              <div className="sample-box">
                <div>
                  EXAMPLE INPUT <span>⌘</span>
                </div>
                <pre>{program.input}</pre>
              </div>
            </div>
          </section>
          {program.pseudocode && (
            <section id="pseudocode">
              <div className="section-kicker">02 / THE PLAN</div>
              <h2>Pseudocode</h2>
              <pre className="pseudocode-block" tabIndex={0}>
                <code>{program.pseudocode}</code>
              </pre>
            </section>
          )}
          <section id="solution">
            <div className="section-kicker">
              {program.pseudocode ? "03 / IMPLEMENTATION" : "02 / IMPLEMENTATION"}
            </div>
            <h2>Code</h2>
            <p>
              Use the supplied example first. Then change one input and trace the result yourself.
            </p>
            <div className="code-output-grid">
              <div className="solution-code">
                <div className="solution-code-top">
                  <div className="window-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>{program.slug.replaceAll("-", "_")}</span>
                  <ExperimentMark number={program.number} color={subject.color} />
                  <CopyCode code={program.code} />
                </div>
                <pre tabIndex={0}>
                  <code>{program.code}</code>
                </pre>
              </div>
              <div className="expected-output">
                <div className="expected-output-top">
                  <span>EXPECTED OUTPUT</span>
                  <i>● SAMPLE RUN</i>
                </div>
                <pre tabIndex={0}>{program.output}</pre>
              </div>
            </div>
          </section>
          {program.stateTree && (
            <section id="state-tree">
              <div className="section-kicker">AFTER THE OUTPUT / SEARCH TRACE</div>
              <h2>State-space tree</h2>
              <pre className="state-tree" tabIndex={0}>
                <code>{program.stateTree}</code>
              </pre>
            </section>
          )}
          <section id="how-to-solve">
            <div className="section-kicker">
              {program.pseudocode ? "04 / WORK THROUGH IT" : "03 / WORK THROUGH IT"}
            </div>
            <h2>How to solve</h2>
            <div className="walkthrough-steps">
              {program.explanation.map((step, index) => (
                <div className="walkthrough-step" key={step}>
                  <span>0{index + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
            <div className="complexity-box">
              <div>
                <div className="section-kicker">EFFICIENCY CHECK</div>
                <h3>How it scales</h3>
              </div>
              <div>
                <span>TIME</span>
                <b>{program.complexity.time}</b>
              </div>
              <div>
                <span>SPACE</span>
                <b>{program.complexity.space}</b>
              </div>
            </div>
            <div className="mistakes-box">
              <div className="mistake-heading">
                <span>!</span>
                <div>
                  <div className="section-kicker">SAVE YOURSELF THE DEBUGGING</div>
                  <h3>Common mistakes</h3>
                </div>
              </div>
              <ul>
                {program.mistakes.map((mistake) => (
                  <li key={mistake}>{mistake}</li>
                ))}
              </ul>
            </div>
          </section>
          <section id="viva">
            <div className="section-kicker">
              {program.pseudocode
                ? "05 / CHECK YOUR UNDERSTANDING"
                : "04 / CHECK YOUR UNDERSTANDING"}
            </div>
            <h2>Possible viva questions</h2>
            <p>Try answering each one aloud before opening the answer.</p>
            <div className="viva-list">
              {program.viva.map((item, index) => (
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
          <div className="next-step">
            <span className="next-star">✳</span>
            <div>
              <div className="section-kicker">ONE EXPERIMENT DOWN. NICE.</div>
              <h3>Keep your momentum.</h3>
              <p>Try the next experiment, or recreate this one from memory.</p>
            </div>
            <Link href={`/subjects/${subject.slug}`} className="button button-dark">
              More {subject.short} <span>↗</span>
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
