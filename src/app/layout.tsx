import Link from "next/link";
import "@fontsource/nunito/latin-400.css";
import "@fontsource/nunito/latin-700.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./style.css";
import { MenuBar } from "../components/Interactive";
import { nav, site } from "../data/portfolio";
import { CalendarDays } from "lucide-react";
import Image from "next/image";
import { existsSync } from "node:fs";
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  openGraph: { images: ["/images/lotus.png"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <Link prefetch={false} className="brand" href="/">
            {existsSync("public/images/logo.png") ? (
              <Image
                src="/images/logo.png"
                priority
                alt="Ayuswan"
                width={104}
                height={69}
              />
            ) : (
              "Ayuswan"
            )}
          </Link>
          <nav className="wide">
            {Object.entries(nav)
              .slice(0, 6)
              .filter(([k]) => k !== "experience")
              .map(([k, label]) => (
                <a key={k} href={"/" + k}>
                  {label}
                </a>
              ))}
          </nav>
          <MenuBar />
          <Link prefetch={false} className="btn" href="/contact">
            <CalendarDays size={17} /> Consult<span>ation</span>
          </Link>
        </header>
        <main id="main">{children}</main>
        <footer>
          <section>
            <h2>Ayuswan</h2>
            <p>
              {site.name} · {site.location}
            </p>
            <nav>
              {Object.entries(nav).map(([k, label]) => (
                <a key={k} href={"/" + k}>
                  {label}
                </a>
              ))}
            </nav>
            <p>
              For education only. For emergencies, contact emergency services.
            </p>
          </section>
        </footer>
      </body>
    </html>
  );
}
