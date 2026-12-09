import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: { absolute: "Legal notice | A.R.\u00a0ASCENDANCY" },
  description: "Legal notice of A.R. ASCENDANCY, Alina Rogall, Berlin.",
};

/* Structure only: the English page follows the German one section by section. */
const SECTIONS: LegalSection[] = [
  {
    h2: "Information according to § 5 DDG",
    rows: ["A.R. ASCENDANCY", "Alina Rogall", { slot: "Street and house number" }, { slot: "Postcode, Berlin" }, "Germany"],
  },
  {
    h2: "Contact",
    rows: ["E-mail: office@ar-ascendancy.com", { slot: "Phone number" }],
  },
  {
    h2: "Tax details",
    rows: [{ slot: "Business identification number (W-IdNr.) or VAT identification number" }],
  },
  {
    h2: "Responsible for the content according to § 18 (2) MStV",
    rows: ["Alina Rogall", { slot: "Address as above" }],
  },
  { h2: "Consumer dispute resolution", rows: [{ slot: "Translation of Alina’s text" }] },
  { h2: "Liability for content and links", rows: [{ slot: "Translation of Alina’s text" }] },
  { h2: "Copyright", rows: [{ slot: "Translation of Alina’s text" }] },
];

export default function LegalNotice() {
  return (
    <LegalPage
      lang="en"
      title="Legal notice"
      note="This page shows the structure. The marked places will be filled with the translation of the German text. The German version is the legally binding one."
      sections={SECTIONS}
    />
  );
}
