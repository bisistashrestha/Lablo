import Link from "next/link";
import { preload } from "react-dom";
import { JsonLd } from "@/components/json-ld";
import { SearchCatalog } from "@/components/search-catalog";
import { examPapers } from "@/data/exam-questions";
import { getSubject, programs, subjects } from "@/data/labs";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "Lablo | Engineering Lab Programs & Viva Preparation",
  description:
    "Lablo helps engineering students prepare for practical exams with worked lab programs, Python code, sample output, guided explanations, common mistakes, and viva questions.",
});

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en",
};

const catalogPrograms = programs.map(({ slug, title, summary, subject, number }) => ({
  slug,
  title,
  summary,
  subject,
  number,
}));
const catalogSubjects = subjects.map(({ slug, name, short, color, status }) => ({
  slug,
  name,
  short,
  color,
  status,
}));

function CodeWindow() {
  return (
    <div className="code-window">
      <div className="code-top">
        <div className="window-dots">
          <i />
          <i />
          <i />
        </div>
        <span>tic_tac_toe.py</span>
        <span className="code-lang">PY</span>
      </div>
      <div className="code-body">
        <div className="line">
          <b>01</b>
          <code>
            <strong>def</strong> print_board(board):
          </code>
        </div>
        <div className="line">
          <b>02</b>
          <code>
            {" "}
            <strong>for</strong> row <strong>in</strong> board:
          </code>
        </div>
        <div className="line">
          <b>03</b>
          <code>
            {" "}
            print(<mark>&quot; | &quot;</mark>.join(row))
          </code>
        </div>
        <div className="line">
          <b>04</b>
          <code>
            {" "}
            print(<mark>&quot;---------&quot;</mark>)
          </code>
        </div>
        <div className="line">
          <b>05</b>
          <code>&nbsp;</code>
        </div>
        <div className="line">
          <b>06</b>
          <code>
            <strong>def</strong> has_won(board, mark):
          </code>
        </div>
        <div className="line active-line">
          <b>07</b>
          <code> lines = board + list(zip(*board))</code>
        </div>
        <div className="line">
          <b>08</b>
          <code>
            {" "}
            lines += [[board[i][i] <strong>for</strong> i <strong>in</strong> range(3)],
          </code>
        </div>
        <div className="line">
          <b>09</b>
          <code>
            {" "}
            [board[i][2 - i] <strong>for</strong> i <strong>in</strong> range(3)]]
          </code>
        </div>
        <div className="line">
          <b>10</b>
          <code>
            {" "}
            <strong>return</strong> any(
          </code>
        </div>
        <div className="line">
          <b>11</b>
          <code>
            {" "}
            all(cell == mark <strong>for</strong> cell <strong>in</strong> line)
          </code>
        </div>
        <div className="line">
          <b>12</b>
          <code>
            {" "}
            <strong>for</strong> line <strong>in</strong> lines
          </code>
        </div>
        <div className="line">
          <b>13</b>
          <code> )</code>
        </div>
      </div>
      <div className="code-status">
        <span>
          <i /> Ready to play
        </span>
        <span>
          2 PLAYERS <b>✳</b>
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  preload("/fonts/manrope-latin.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <main id="main-content">
      <JsonLd data={websiteJsonLd} />
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-star">✳</span> ENGINEERING PRACTICALS, ON CALL{" "}
              <span className="eyebrow-line" />
            </div>
            <h1>
              The practical
              <br />
              starts <span>clicking.</span>
            </h1>
            <p className="hero-lede">
              Your engineering lab programs, properly explained.
              <br />
              So you can walk in ready — not just memorized.
            </p>
            <div className="hero-actions">
              <Link href="/subjects" className="button button-lime">
                Find your subject <span>↗</span>
              </Link>
              <a className="quiet-link" href="#programs">
                See what’s inside <span>↓</span>
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-board" aria-hidden="true">
                <span>X</span>
                <span />
                <span>O</span>
                <span />
                <span>X</span>
                <span />
                <span>O</span>
                <span />
                <span />
              </div>
              <span>
                Made for the lab bench
                <br />
                <b>and the viva after.</b>
              </span>
            </div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="art-label label-top">
              <span className="label-dot" />
              LESS PANIC, MORE PRACTICE
            </div>
            <CodeWindow />
            <div className="float-note">
              <span className="float-icon">✳</span>
              <span>
                Oh, that’s
                <br />
                <b>how it works.</b>
              </span>
            </div>
            <div className="art-caption">
              01 <span>/</span> make it make sense
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <span>BUILT FOR YOUR NEXT PRACTICAL</span>
          <span className="scroll-hint">
            SCROLL TO GET STARTED <i>↓</i>
          </span>
          <span>CODE MADE CLEAR · VIVA READY</span>
        </div>
      </section>
      <section className="subject-strip">
        <div className="section-kicker">EXPLORE YOUR SUBJECTS</div>
        <div className="subject-strip-items">
          {subjects.map((subject) => (
            <Link
              href={`/subjects/${subject.slug}`}
              key={subject.slug}
              className={`subject-strip-link subject-theme-${subject.slug}`}
            >
              <span className="subject-card-icon">{subject.icon}</span>
              <span className="subject-card-copy">
                <small>ENGINEERING LAB</small>
                <b>{subject.name}</b>
              </span>
              <span className="subject-card-decoration" aria-hidden="true" />
              <i aria-hidden="true">↗</i>
            </Link>
          ))}
        </div>
      </section>
      <section className="section programs-section" id="programs">
        <div className="section-heading">
          <div>
            <div className="section-kicker">PRACTICE, WITH PURPOSE</div>
            <h2>
              Less cramming.
              <br />
              <span>More getting it.</span>
            </h2>
          </div>
          <p>
            Find the program. Understand the logic. Know what to say when your professor asks,
            “Why?”
          </p>
        </div>
        {examPapers.map((paper) => {
          const subject = getSubject(paper.subject);
          return subject ? (
            <div className="exam-banner" key={paper.subject}>
              <span className="exam-banner-icon" aria-hidden="true">
                ✳
              </span>
              <p>
                <b>{paper.questions.length} questions</b> from a recent {subject.short} lab exam,
                answered.
              </p>
              <Link href={`/subjects/${subject.slug}/exam-questions`}>
                See questions <span aria-hidden="true">↗</span>
              </Link>
              <Link href={`/subjects/${subject.slug}/revise`}>
                Revise {subject.short} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null;
        })}
        <SearchCatalog programs={catalogPrograms} subjects={catalogSubjects} compact />
      </section>
      <section className="how-section" id="how-it-works">
        <div className="how-intro">
          <div className="section-kicker">A BETTER KIND OF LAST MINUTE</div>
          <h2>
            From “what even is this?”
            <br />
            <span>to “I’ve got this.”</span>
          </h2>
          <p>Good prep doesn’t have to be a whole thing.</p>
        </div>
        <div className="steps">
          <article>
            <span className="step-num">01</span>
            <div className="step-icon">⌕</div>
            <h3>Find your program</h3>
            <p>Search by the problem you’ve been given, or browse your subject’s lab list.</p>
          </article>
          <article>
            <span className="step-num">02</span>
            <div className="step-icon">{}</div>
            <h3>Follow the thinking</h3>
            <p>Get the code, but also the reason behind every important line.</p>
          </article>
          <article>
            <span className="step-num">03</span>
            <div className="step-icon">✳</div>
            <h3>Walk into the viva</h3>
            <p>Practice the questions that turn a copied program into something you know.</p>
          </article>
        </div>
      </section>
      <section className="about-preview">
        <div className="about-preview-mark">
          l<span>.</span>
        </div>
        <div>
          <div className="section-kicker">A NOTE ABOUT LABLO</div>
          <h2>Built by Bisista Shrestha.</h2>
          <p>
            A student-focused project for making engineering practical prep clearer, calmer, and
            easier to share.
          </p>
          <Link href="/about" className="text-link">
            Meet the creator & contributors <span>↗</span>
          </Link>
        </div>
      </section>
      <section className="closing-cta">
        <div className="cta-spark">✳</div>
        <div>
          <div className="section-kicker">YOUR NEXT LAB IS HANDLED</div>
          <h2>
            Good luck out there.
            <br />
            <span>You’ve done the work.</span>
          </h2>
        </div>
        <Link href="/subjects" className="button button-dark">
          Pick a subject <span>↗</span>
        </Link>
      </section>
    </main>
  );
}
