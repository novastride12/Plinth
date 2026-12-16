"use client";

import { useEffect, useState } from "react";
import type { timeline } from "./entries";

export function GuideDirectory({ stages }: { stages: typeof timeline }) {
  const [query, setQuery] = useState("");
  const [anchor, setAnchor] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = stages.map((stage) => ({
    ...stage,
    entries: stage.entries.filter((entry) => {
      const sections = entry.explanation?.sections.flatMap(({ heading, text }) => [heading, text]) ?? [];
      const text = [stage.title, entry.title, entry.body, entry.action,
        ...sections, entry.explanation?.example,
        ...entry.sources.map(({ label }) => label)].join(" ").toLowerCase();
      return terms.every((term) => text.includes(term));
    }),
  }));
  const count = filtered.reduce((total, stage) => total + stage.entries.length, 0);

  useEffect(() => {
    function followAnchor() {
      const id = window.location.hash.slice(1);
      setAnchor(id);
      if (id) setQuery("");
    }
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, []);

  useEffect(() => {
    if (!anchor || query) return;
    const target = document.getElementById(anchor);
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.scrollIntoView();
    } else if (target) {
      target.scrollIntoView();
    }
  }, [anchor, query]);

  return (
    <>
      <div className="guide-filter">
        <label htmlFor="guide-query">Find a topic</label>
        <div className="guide-filter-field">
          <input id="guide-query" type="search" placeholder="Try e-Khata, carpet area or TDS" value={query} onChange={(event) => { setAnchor(""); setQuery(event.target.value); }} />
          {query && <button type="button" onClick={() => setQuery("")}>Clear</button>}
        </div>
        <p role="status">{query && (count ? `${count} ${count === 1 ? "topic" : "topics"} found` : "No matching topics. Try a different search.")}</p>
      </div>
      <ol className="learning-timeline" aria-label="Property learning timeline">
        {filtered.map(({ id, title, description, entries }, index) => (
          <li key={id} id={id} className="guide-group timeline-stage" hidden={entries.length === 0}>
            <span className="timeline-number" aria-label={`Stage ${index + 1}`}>{String(index + 1).padStart(2, "0")}</span>
            <div className="timeline-heading">
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
            <div className="timeline-topics">
              {entries.map((entry) => (
                <details key={entry.id} id={entry.id}>
                  <summary>{entry.title}<span aria-hidden="true" /></summary>
                  <div className="guide-entry">
                    <p className="guide-entry-lead">{entry.body}</p>
                    {entry.explanation?.sections.map(({ heading, text }) => (
                      <div className="guide-explainer" key={heading}>
                        <h3>{heading}</h3>
                        <p>{text}</p>
                      </div>
                    ))}
                    {entry.explanation?.example && (
                      <aside className="guide-example" aria-label="Worked example">
                        <h3>Example</h3>
                        <p>{entry.explanation.example}</p>
                      </aside>
                    )}
                    <p className="guide-check"><strong>What to check</strong> {entry.action}</p>
                    <ul aria-label="Sources">{entry.sources.map(({ label, url }) => (
                      <li key={url}><a href={url}>{label} <span aria-hidden="true">↗</span></a></li>
                    ))}</ul>
                  </div>
                </details>
              ))}
              {!query && stages[index + 1] && (
                <a className="timeline-next" href={`#${stages[index + 1].id}`}>
                  Next · {stages[index + 1].title} <span aria-hidden="true">↓</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
