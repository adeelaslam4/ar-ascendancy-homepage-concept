import type { Metadata } from "next";
import ClarityDemo from "@/components/clarity/ClarityDemo";

/* ─── Clarity Mirror: design preview (16 Dec 2026) ─────────────────────────────────────────────
   A clickable preview of the private client area Alina asked for on 14 and 15 Dec. It is not part
   of the website and not linked in the menu. Everything on it is sample data held in memory:
   no login, no database, no email. The real version would be a WordPress build on her hosting.
   Files: this page, components/clarity/ClarityDemo.tsx, lib/clarity-demo.ts and the
   "Clarity Mirror preview" block at the end of app/globals.css. */

export const metadata: Metadata = { title: "Clarity Mirror (design preview) | A.R. ASCENDANCY", robots: { index: false, follow: false } };

export default function Page() {
  return <ClarityDemo />;
}
