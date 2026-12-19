import Image from "next/image";
import Link from "next/link";

const pathways = [
  { title: "Buying & selling", description: "Compare properties, check the paperwork and prepare for registration.", href: "/guide/#transactions" },
  { title: "Bengaluru records", description: "Find e-Khata, land records, building approvals and official city portals.", href: "/guide/#bengaluru" },
  { title: "Money & ownership", description: "Understand financing, property taxes, rental income and ongoing costs.", href: "/guide/#money" },
];

export default function HomePage() {
  return (
    <main id="main" className="editorial-home">
      <section className="editorial-hero" aria-labelledby="hero-title">
        <Image className="hero-image" src="/Plinth/images/bengaluru-residence.webp" alt="" fill priority sizes="100vw" />
        <div className="shell editorial-intro">
          <p className="editorial-kicker">India · Bengaluru</p>
          <h1 id="hero-title">Understand every <em>square foot.</em></h1>
          <p className="editorial-description">An independent guide to Indian property, with Bengaluru in focus.</p>
          <Link className="editorial-button" href="/guide/">Explore the property guide <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <section className="editorial-index" aria-labelledby="explore-title">
        <div className="shell editorial-index-inner">
          <h2 id="explore-title">What are you looking for?</h2>
          <div className="editorial-paths">
            {pathways.map(({ title, description, href }) => (
              <Link className="editorial-path" href={href} key={href}>
                <h3>{title}</h3>
                <p>{description}</p>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
