import type { Metadata } from "next";
import ClarityMirror from "@/components/clarity/ClarityMirror";

/* Clarity Mirror demo, version 2 (27 Dec 2026). See app/clarity-mirror/page.tsx. */

export const metadata: Metadata = { title: "Clarity Mirror (Demo, Version 2) | A.R. ASCENDANCY", robots: { index: false, follow: false } };

export default function Page() {
  return <ClarityMirror version={2} />;
}
