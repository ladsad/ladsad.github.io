import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ladsad.github.io"),
  title: "Shaurya Kumar — Backend, Distributed Systems & Full-Stack Engineer",
  description:
    "Portfolio monograph of Shaurya Kumar: distributed storage in Go, event-driven Java/Kafka ledgers, collaborative CRDT editors, and data/AI infrastructure.",
  authors: [{ name: "Shaurya Kumar", url: "https://github.com/ladsad" }],
  openGraph: {
    type: "website",
    url: "https://ladsad.github.io/",
    title: "Shaurya Kumar — Backend, Distributed Systems & Full-Stack Engineer",
    description:
      "Verified systems, data infrastructure, and full-stack product engineering work by Shaurya Kumar.",
    siteName: "Shaurya Kumar",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--surface)] text-[var(--copy)] antialiased">
        <a href="#overview" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
