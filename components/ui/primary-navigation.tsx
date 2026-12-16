"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "Property guide", href: "/guide/" },
  { label: "Property laws", href: "/laws/" },
  { label: "Savings", href: "/savings/" },
  { label: "Official sources", href: "/sources/" },
] as const;

export function PrimaryNavigation() {
  const pathname = usePathname().replace(/\/$/, "") || "/";

  return (
    <nav className="primary-nav" aria-label="Primary">
      {links.map(({ label, href }) => {
        const section = href === "/" ? href : href.slice(0, -1);
        const active = pathname === section || (section !== "/" && pathname.startsWith(`${section}/`));
        return <Link key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
      })}
    </nav>
  );
}
