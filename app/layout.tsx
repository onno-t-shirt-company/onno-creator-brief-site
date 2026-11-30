import { DM_Sans, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { getPages } from "./content";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const heading = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  const pages = getPages();
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <body>
        <nav aria-label="Pages">
          {pages.map(({ slug, title }) => (
            <Link key={slug} href={slug === "home" ? "/" : `/${slug}`}>
              {title}
            </Link>
          ))}
        </nav>
        {children}
        <footer>ONNO · Good T-Shirts for the World® · Boulder, Colorado</footer>
      </body>
    </html>
  );
}
