import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";

export const metadata: Metadata = {
  title: "A.R. ASCENDANCY — Führungskräfte Coaching, Consulting, Mentoring & Strategic Advisory",
  description:
    "Als Consultant, Mentor & Strategic Advisor unterstütze ich Menschen mit Veränderungswunsch dabei Klarheit zu finden, selbstsichere Entscheidungen zu treffen und sich selbst zu führen.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  // Favicon: the flat web version of her mark in logo gold #D6C1A3 (her decision on the typography page),
  // on a brown tile so it reads on light and dark browser tabs. PNG files for Safari and home screens.
  icons: {
    icon: [
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#efe6df",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
