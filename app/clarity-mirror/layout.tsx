import type { Metadata } from "next";
import "./clarity.css";

/* Clarity Mirror demo: its own stylesheet, only loaded on these two pages.
   No browser translation here: Chrome's "translate this page" rewrites the text nodes React
   manages, and the next update then crashes the page ("Application error", 27 Dec).
   The demo has its own DE | EN switch instead. */
export const metadata: Metadata = { other: { google: "notranslate" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div translate="no" className="notranslate">
      {children}
    </div>
  );
}
