"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { LabProgram, Subject } from "@/data/labs";
import { ExperimentMark } from "@/components/experiment-mark";

type CatalogProgram = Pick<LabProgram, "slug" | "title" | "summary" | "subject" | "number">;
type CatalogSubject = Pick<Subject, "slug" | "name" | "short" | "color">;

export function SearchCatalog({
  programs,
  subjects,
  compact = false,
}: {
  programs: CatalogProgram[];
  subjects: CatalogSubject[];
  compact?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "Escape") searchRef.current?.blur();
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);
  const filtered = useMemo(
    () =>
      programs.filter((program) => {
        const subject = subjects.find((item) => item.slug === program.subject);
        const matchesSubject = active === "all" || program.subject === active;
        const haystack =
          `${program.title} ${program.summary} ${subject?.name} ${subject?.short}`.toLowerCase();
        return matchesSubject && haystack.includes(query.toLowerCase());
      }),
    [active, programs, query, subjects],
  );

  return (
    <div className="catalog-shell">
      <div className="catalog-tools">
        <label className="search-box">
          <span className="search-icon" aria-hidden="true">
            ⌕
          </span>
          <input
            ref={searchRef}
            type="search"
            aria-label="Search programs"
            placeholder="Try “8-puzzle” or “Tic Tac Toe”"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <span className="result-count" aria-live="polite" aria-atomic="true">
          {filtered.length} {filtered.length === 1 ? "program" : "programs"}
        </span>
      </div>
      <div className="filter-row" role="group" aria-label="Filter by subject">
        {[{ slug: "all", short: "All labs" }, ...subjects].map((subject) => (
          <button
            key={subject.slug}
            type="button"
            aria-pressed={active === subject.slug}
            className={`filter-chip ${active === subject.slug ? "selected" : ""}`}
            onClick={() => setActive(subject.slug)}
          >
            {subject.short}
          </button>
        ))}
      </div>
      <div className={`program-grid ${compact ? "compact-grid" : ""}`}>
        {filtered.length
          ? (compact ? filtered.slice(0, 6) : filtered).map((program) => {
              const subject = subjects.find((item) => item.slug === program.subject)!;
              return (
                <Link
                  className="program-card"
                  href={`/programs/${program.slug}`}
                  key={program.slug}
                >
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
              );
            })
          : (() => {
              const selected = subjects.find((item) => item.slug === active);
              const subjectEmpty =
                selected && !programs.some((program) => program.subject === selected.slug);
              return subjectEmpty ? (
                <div className="empty-state">
                  <span>✳</span>
                  <h3>No experiments are available for {selected.name} yet.</h3>
                  <p>Try another subject or search for a different lab.</p>
                  <Link className="text-link" href={`/subjects/${selected.slug}`}>
                    View subject <span>↗</span>
                  </Link>
                </div>
              ) : (
                <div className="empty-state">
                  <span>⌕</span>
                  <h3>No lab match yet.</h3>
                  <p>Try a different keyword or switch subjects.</p>
                </div>
              );
            })()}
      </div>
      {compact && (
        <Link className="text-link" href="/subjects">
          Explore all programs <span>↗</span>
        </Link>
      )}
    </div>
  );
}
