import type { Metadata } from "next";
import Link from "next/link";
import { timeline } from "./entries";
import { GuideDirectory } from "./directory";

export const metadata: Metadata = {
  description: "A practical reference for buying, selling and owning property in India, with official sources for Bengaluru.",
};

export default function GuidePage() {
  return (
    <main id="main" className="property-guide">
      <header className="shell guide-intro">
        <p className="editorial-kicker">India · Bengaluru</p>
        <h1>The property guide</h1>
        <p>Follow the life of a property from your first floor plan to buying, owning and selling in India, with Bengaluru examples along the way.</p>
        <nav aria-label="Learning stages" className="guide-topic-links">
          {timeline.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
        </nav>
      </header>
      <div className="shell guide-content">
        <div className="guide-reference-links">
          <Link href="/laws/"><strong>Property laws</strong><span>Read the rules behind the timeline.</span></Link>
          <Link href="/savings/"><strong>Where you can save</strong><span>Compare costs, tax relief and trade-offs.</span></Link>
        </div>
        <GuideDirectory stages={timeline} />
        <p id="sources" className="guide-library-link"><Link href="/sources/">Browse the official source library <span aria-hidden="true">↗</span></Link></p>
      </div>
    </main>
  );
}
