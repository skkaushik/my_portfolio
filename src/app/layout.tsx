import type { Metadata, Viewport } from "next";
import { DM_Sans, Quicksand } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// headings: closest free match to the rounded geometric display face on atoma.in
const display = Quicksand({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: "Sachin Kaushik | Full-Stack & AI Engineer",
  description:
    "I turn product ideas into real, working software: web apps, dashboards, AI assistants and business software, from planning to launch.",
  openGraph: {
    title: "Sachin Kaushik | Full-Stack & AI Engineer",
    description: "Web apps, dashboards, AI assistants and business software, from idea to launch.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f9fd" },
    { media: "(prefers-color-scheme: dark)", color: "#061a33" },
  ],
};

// Set the theme before first paint so there's no flash.
const themeScript = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion');var t=localStorage.getItem('theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
