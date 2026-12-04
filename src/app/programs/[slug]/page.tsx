import { notFound } from "next/navigation";
import Link from "next/link";
import { getProgram, getSubject, programs, programsFor } from "@/data/labs";
import { CopyCode } from "@/components/copy-code";
import { ExperimentMark } from "@/components/experiment-mark";

export function generateStaticParams() { return programs.map(({ slug }) => ({ slug })); }

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();
  const subject = getSubject(program.subject)!;
  const otherExperiments = programsFor(subject.slug).filter((item) => item.slug !== program.slug);

  return <main className="program-page">
    <div className="program-hero">
      <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/subjects">Subjects</Link><span>/</span><Link href={`/subjects/${subject.slug}`}>{subject.short}</Link></div>
      <div className="section-kicker">{subject.code} <span>·</span> EXPERIMENT</div>
      <h1>{program.title}</h1>
      <p>{program.summary}</p>
      <div className="program-meta"><ExperimentMark number={program.number} color={subject.color}/></div>
    </div>
    <div className="program-layout">
      <aside className="program-toc">
        <nav className="toc-sections" aria-label="On this page"><div className="toc-title">ON THIS PAGE</div><a href="#problem">The problem</a>{program.pseudocode && <a href="#pseudocode">Pseudocode</a>}<a href="#solution">Code</a><a href="#how-to-solve">How to solve</a><a href="#viva">Viva questions</a></nav>
        <nav className="other-experiments" aria-label={`Other ${subject.short} experiments`}><div className="toc-title">MORE {subject.short} EXPERIMENTS</div><div className="experiment-links">{otherExperiments.map((item) => <Link href={`/programs/${item.slug}`} key={item.slug}>{item.title}</Link>)}</div></nav>
        <Link href={`/subjects/${subject.slug}`} className="toc-back">← All {subject.short} experiments</Link>
      </aside>
      <article className="program-content">
        <section id="problem">
          <div className="section-kicker">01 / THE EXPERIMENT</div><h2>The problem</h2><p>{program.problem}</p>
          <div className="sample-grid"><div className="sample-box"><div>EXAMPLE INPUT <span>⌘</span></div><pre>{program.input}</pre></div></div>
        </section>
        {program.pseudocode && <section id="pseudocode"><div className="section-kicker">02 / THE PLAN</div><h2>Pseudocode</h2><pre className="pseudocode-block"><code>{program.pseudocode}</code></pre></section>}
        <section id="solution">
          <div className="section-kicker">{program.pseudocode ? "03 / IMPLEMENTATION" : "02 / IMPLEMENTATION"}</div><h2>Code</h2><p>Use the supplied example first. Then change one input and trace the result yourself.</p>
          <div className="code-output-grid">
            <div className="solution-code"><div className="solution-code-top"><div className="window-dots"><i/><i/><i/></div><span>{program.slug.replaceAll("-", "_")}</span><ExperimentMark number={program.number} color={subject.color}/><CopyCode code={program.code}/></div><pre><code>{program.code}</code></pre></div>
            <div className="expected-output"><div className="expected-output-top"><span>EXPECTED OUTPUT</span><i>● SAMPLE RUN</i></div><pre>{program.output}</pre></div>
          </div>
        </section>
        {program.stateTree && <section id="state-tree"><div className="section-kicker">AFTER THE OUTPUT / SEARCH TRACE</div><h2>State-space tree</h2><pre className="state-tree"><code>{program.stateTree}</code></pre></section>}
        <section id="how-to-solve">
          <div className="section-kicker">{program.pseudocode ? "04 / WORK THROUGH IT" : "03 / WORK THROUGH IT"}</div><h2>How to solve</h2>
          <div className="walkthrough-steps">{program.explanation.map((step, index) => <div className="walkthrough-step" key={step}><span>0{index + 1}</span><p>{step}</p></div>)}</div>
          <div className="complexity-box"><div><div className="section-kicker">EFFICIENCY CHECK</div><h3>How it scales</h3></div><div><span>TIME</span><b>{program.complexity.time}</b></div><div><span>SPACE</span><b>{program.complexity.space}</b></div></div>
          <div className="mistakes-box"><div className="mistake-heading"><span>!</span><div><div className="section-kicker">SAVE YOURSELF THE DEBUGGING</div><h3>Common mistakes</h3></div></div><ul>{program.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}</ul></div>
        </section>
        <section id="viva"><div className="section-kicker">{program.pseudocode ? "05 / CHECK YOUR UNDERSTANDING" : "04 / CHECK YOUR UNDERSTANDING"}</div><h2>Possible viva questions</h2><p>Try answering each one aloud before opening the answer.</p><div className="viva-list">{program.viva.map((item, index) => <details key={item.question}><summary><span>Q{index + 1}</span>{item.question}<i>+</i></summary><p>{item.answer}</p></details>)}</div></section>
        <div className="next-step"><span className="next-star">✳</span><div><div className="section-kicker">ONE EXPERIMENT DOWN. NICE.</div><h3>Keep your momentum.</h3><p>Try the next experiment, or recreate this one from memory.</p></div><Link href={`/subjects/${subject.slug}`} className="button button-dark">More {subject.short} <span>↗</span></Link></div>
      </article>
    </div>
  </main>;
}
