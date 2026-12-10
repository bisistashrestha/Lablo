import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getProgram, getSubject, programs, programsFor } from "@/data/labs";
import { CopyCode } from "@/components/copy-code";
import { ExperimentMark } from "@/components/experiment-mark";
import { JsonLd } from "@/components/json-ld";
import { examQuestionsFor } from "@/data/exam-questions";
import { getAlgorithm } from "@/data/bis-algorithms";
import { fitTitle, pageMetadata, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();
  const { seoTitle, language } = program;
  const subject = getSubject(program.subject)!;
  return pageMetadata({
    path: `/programs/${program.slug}`,
    title: fitTitle([
      `${seoTitle} | ${subject.short} Lab Exam Prep - Lablo`,
      `${seoTitle} | ${subject.short} Lab Prep - Lablo`,
      `${seoTitle} | ${subject.short} Lab - Lablo`,
      `${seoTitle} - Lablo`,
    ]),
    description: `Learn ${seoTitle}: review the worked ${language} code, sample input and output, guided explanation, common mistakes, and viva questions for this ${subject.short} lab practical.`,
  });
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();
  const subject = getSubject(program.subject)!;
  const askedIn = examQuestionsFor(subject.slug, program.slug);
  const algorithm = program.algorithm ? getAlgorithm(program.algorithm) : undefined;
  const otherExperiments = programsFor(subject.slug).filter((item) => item.slug !== program.slug);
  const codeFiles =
    program.codeFiles ??
    (program.code ? [{ name: `${program.slug.replaceAll("-", "_")}`, code: program.code }] : []);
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
        learningResourceType: `${subject.short} lab programming practical`,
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
            ...(algorithm
              ? [{ name: algorithm.name, path: `/subjects/${subject.slug}/${algorithm.slug}` }]
              : []),
            { name: program.title, path: `/programs/${program.slug}` },
          ]}
        />
        <div className="section-kicker">
          {subject.code}{" "}
          {program.part && (
            <>
              <span>·</span> {program.part.toUpperCase()}
            </>
          )}{" "}
          <span>·</span> EXPERIMENT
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
            {program.adaptation && <a href="#adaptation">What changes</a>}
            {program.pseudocode && <a href="#pseudocode">Pseudocode</a>}
            <a href="#solution">Code</a>
            {program.manualFigure && <a href="#manual-figure">Manual figure</a>}
            <a href="#how-to-solve">How to solve</a>
            {program.applications && <a href="#applications">Applications</a>}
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
            {askedIn.length > 0 && (
              <p className="exam-note">
                Asked in the lab exam:{" "}
                {askedIn.map((question, index) => (
                  <span key={question.number}>
                    {index > 0 && ", "}
                    <Link href={`/subjects/${subject.slug}/exam-questions#q${question.number}`}>
                      Q{question.number} {question.title}
                    </Link>
                  </span>
                ))}
              </p>
            )}
            <div className="sample-grid">
              <div className="sample-box">
                <div>
                  EXAMPLE INPUT <span>⌘</span>
                </div>
                <pre>{program.input}</pre>
              </div>
            </div>
            {program.manualFigure && (
              <figure className="manual-figure" id="manual-figure">
                <Image
                  src={program.manualFigure.src}
                  alt={program.manualFigure.alt}
                  width={993}
                  height={1404}
                  sizes="(max-width: 700px) 100vw, 780px"
                  style={{ width: "100%", height: "auto" }}
                />
                <figcaption>
                  {program.manualFigure.caption} · CN Lab Manual, page {program.manualFigure.page}
                </figcaption>
              </figure>
            )}
          </section>
          {algorithm && program.adaptation && (
            <section id="adaptation">
              <div className="section-kicker">APPLYING {algorithm.short.toUpperCase()}</div>
              <h2>What changes for this application</h2>
              <p>
                The ALGORITHM block is the same as on the{" "}
                <Link href={`/subjects/${subject.slug}/${algorithm.slug}`}>{algorithm.name}</Link>{" "}
                page, where the pseudocode and formulas are. Only the PROBLEM block changes:
              </p>
              <ul className="adapt-list">
                {program.adaptation.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
          )}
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
              <div className="code-file-stack">
                {codeFiles.map((file) => (
                  <div className="solution-code" key={file.name}>
                    <div className="solution-code-top">
                      <div className="window-dots">
                        <i />
                        <i />
                        <i />
                      </div>
                      <span>{file.name}</span>
                      <ExperimentMark number={program.number} color={subject.color} />
                      <CopyCode code={file.code} />
                    </div>
                    <pre tabIndex={0}>
                      <code>{file.code}</code>
                    </pre>
                  </div>
                ))}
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
          {program.applications && (
            <section id="applications">
              <div className="section-kicker">TRY THE SAME IDEA OUTSIDE THE LAB</div>
              <h2>Possible applications</h2>
              <ul className="application-list">
                {program.applications.map((application) => (
                  <li key={application}>{application}</li>
                ))}
              </ul>
            </section>
          )}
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
