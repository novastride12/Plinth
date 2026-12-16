import type { Metadata } from "next";
import Link from "next/link";
import { ReferenceDirectory } from "../guide/reference-directory";
import { savingsGroups } from "./savings";

export const metadata: Metadata = {
  description: "Worked scenarios for lowering property costs in India, including purchase charges, loans, ownership and sale taxes.",
};

export default function SavingsPage() {
  return (
    <main id="main" className="property-guide">
      <header className="shell guide-intro">
        <h1>Where you can save</h1>
        <p>Work out which costs you can reduce when buying, borrowing, owning or selling. Each scenario explains when it applies and what to check before acting.</p>
        <nav aria-label="Savings categories" className="guide-topic-links">
          {savingsGroups.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
        </nav>
        <p className="reference-scope">The figures are worked examples. Tax rules and forms are tied to the stated tax year and circumstances.</p>
      </header>
      <div className="shell guide-content">
        <ReferenceDirectory groups={savingsGroups} resultLabel="savings scenarios" />
        <p className="guide-library-link"><Link href="/laws/">Read the laws behind these scenarios <span aria-hidden="true">↗</span></Link></p>
      </div>
    </main>
  );
}
