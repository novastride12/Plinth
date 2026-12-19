import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { PrimaryNavigation } from "../components/ui/primary-navigation";
import "../styles/tokens.css";
import "../styles/globals.css";

const display = localFont({
  src: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
});
const body = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});
const numeric = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-numeric",
  weight: "100 800",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Plinth",
  description: "An independent guide to Indian property, with Bengaluru in focus.",
  icons: { icon: { url: "/Plinth/images/plinth-favicon.png", type: "image/png", sizes: "64x64" } },
};

function BrandLink() {
  return (
    <Link className="wordmark" href="/" aria-label="Plinth home">
      <Image src="/Plinth/images/plinth-wordmark.webp" alt="" width={346} height={185} />
    </Link>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${numeric.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="shell header-inner">
            <BrandLink />
            <PrimaryNavigation />
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-inner">
            <BrandLink />
            <p>Educational content only. It does not constitute legal, tax, or investment advice.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}


