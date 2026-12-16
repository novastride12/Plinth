import type { Metadata } from "next";
import Link from "next/link";
import { sourceLibrary } from "../guide/entries";
import { propertyReferences } from "../guide/property-references";

const existingUrls = new Set(sourceLibrary.flatMap(({ publications }) => publications.map(({ url }) => url)));
const legalReferences = Object.values(propertyReferences).filter(([, url]) => !existingUrls.has(url));

export const metadata: Metadata = {
  description: "The statutes, government portals and regulator publications behind the Plinth property guide.",
};

export default function SourcesPage() {
  return (
    <main id="main" className="property-guide">
      <header className="shell guide-intro">
        <h1>Official sources</h1>
        <p>Find the statutes, public records and government portals behind the property guide.</p>
        <nav className="guide-topic-links" aria-label="Source categories">
          {sourceLibrary.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          <a href="#additional-references">Additional legal and cost references</a>
        </nav>
      </header>
      <div className="shell guide-content">
        {sourceLibrary.map(({ id, title, publications }) => (
          <section key={id} id={id} className="source-library-section" aria-labelledby={`source-${id}`}>
            <h2 id={`source-${id}`}>{title}</h2>
            <ul>
              {publications.map(({ url, label, note }) => (
                <li key={url}>
                  <a href={url}>{label} <span aria-hidden="true">↗</span></a>
                  <p>{note}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section id="additional-references" className="source-library-section" aria-labelledby="additional-references-title">
          <h2 id="additional-references-title">Additional legal and cost references</h2>
          <ul>
            {legalReferences.map(([label, url]) => (
              <li key={url}><a href={url}>{label} <span aria-hidden="true">↗</span></a></li>
            ))}
          </ul>
        </section>
        <p className="guide-library-link"><Link href="/guide/">Back to the learning timeline <span aria-hidden="true">↗</span></Link></p>
      </div>
    </main>
  );
}
