"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { propertyReferences, type ReferenceGroup } from "./property-references";

export function ReferenceDirectory({ groups, resultLabel }: { groups: ReferenceGroup[]; resultLabel: string }) {
  const [query, setQuery] = useState("");
  const [anchor, setAnchor] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = groups.map((group) => ({
    ...group,
    topics: group.topics.filter((topic) => {
      const searchable = [group.title, topic.title, ...topic.sections.flatMap(({ label, text }) => [label, text])]
        .join(" ").toLowerCase();
      return words.every((word) => searchable.includes(word));
    }),
  }));
  const count = filtered.reduce((sum, group) => sum + group.topics.length, 0);

  useEffect(() => {
    function followHash() {
      const id = window.location.hash.slice(1);
      setAnchor(id);
      if (id) setQuery("");
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

  useEffect(() => {
    if (!anchor || query) return;
    const target = document.getElementById(anchor);
    if (target instanceof HTMLDetailsElement) target.open = true;
    target?.scrollIntoView();
  }, [anchor, query]);

  return (
    <>
      <div className="guide-filter">
        <label htmlFor="reference-query">Search {resultLabel}</label>
        <div className="guide-filter-field">
          <input id="reference-query" type="search" value={query}
            onChange={(event) => { setAnchor(""); setQuery(event.target.value); }} />
          {query && <button type="button" onClick={() => setQuery("")}>Clear</button>}
        </div>
        <p role="status">{query && (count ? `${count} ${count === 1 ? "result" : "results"} found` : "No matching results.")}</p>
      </div>
      {filtered.map(({ id, title, topics }) => (
        <section className="guide-group reference-group" key={id} id={id} hidden={!topics.length}>
          <h2>{title}</h2>
          <div>
            {topics.map((topic) => (
              <details key={topic.id} id={topic.id}>
                <summary>{topic.title}<span aria-hidden="true" /></summary>
                <div className="guide-entry">
                  {topic.sections.map(({ label, text }) => (
                    <div key={label} className="guide-explainer">
                      <h3>{label}</h3>
                      <p>{text}</p>
                    </div>
                  ))}
                  <ul aria-label="Official sources">
                    {topic.sources.map((reference) => {
                      const [label, href] = propertyReferences[reference];
                      return <li key={reference}><a href={href}>{label} <span aria-hidden="true">↗</span></a></li>;
                    })}
                  </ul>
                  {topic.guide && <Link className="reference-related" href={`/guide/#${topic.guide}`}>Related guide topic <span aria-hidden="true">↗</span></Link>}
                </div>
              </details>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
