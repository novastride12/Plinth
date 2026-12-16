"use client";

import { useEffect, useState } from "react";

export type LessonHeading = { id: string; title: string; depth: number };

export function TableOfContents({ headings }: { headings: LessonHeading[] }) {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const elements = headings.map(({ id }) => document.getElementById(id));
    function update() {
      let current = headings[0]?.id;
      for (const element of elements) {
        if (element && element.getBoundingClientRect().top <= 96) current = element.id;
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings]);

  if (!headings.length) return null;

  return (
    <nav className="lesson-toc" aria-label="On this page">
      <strong>On this page</strong>
      <ul>
        {headings.map(({ id, title, depth }) => (
          <li key={id} data-depth={depth}>
            <a href={`#${encodeURIComponent(id)}`} aria-current={active === id ? "location" : undefined}>{title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
