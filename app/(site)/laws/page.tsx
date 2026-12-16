import type { Metadata } from "next";
import Link from "next/link";
import { ReferenceDirectory } from "../guide/reference-directory";
import { lawGroups } from "./laws";

export const metadata: Metadata = {
  description: "A plain-language reference to Indian and Karnataka property laws, from title and registration to RERA, taxes and tenancy.",
};

export default function LawsPage() {
  return (
    <main id="main" className="property-guide">
      <header className="shell guide-intro">
        <h1>Property laws</h1>
        <p>Read the Indian and Karnataka rules behind ownership, development, registration, tenancy and tax. Each entry explains where the rule matters in a property transaction.</p>
        <nav aria-label="Law categories" className="guide-topic-links">
          {lawGroups.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
        </nav>
      </header>
      <div className="shell guide-content">
        <ReferenceDirectory groups={lawGroups} resultLabel="property laws" />
        <p className="guide-library-link"><Link href="/savings/">See when these rules can save you money <span aria-hidden="true">↗</span></Link></p>
      </div>
    </main>
  );
}
