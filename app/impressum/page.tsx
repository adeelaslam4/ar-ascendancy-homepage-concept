import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: { absolute: "Impressum | A.R.\u00a0ASCENDANCY" },
  description: "Impressum von A.R. ASCENDANCY, Alina Rogall, Berlin.",
};

/* Structure only. The wording and all details come from the client. */
const SECTIONS: LegalSection[] = [
  {
    h2: "Angaben gemäß § 5 DDG",
    rows: ["A.R. ASCENDANCY", "Alina Rogall", { slot: "Straße und Hausnummer" }, { slot: "Postleitzahl, Berlin" }, "Deutschland"],
  },
  {
    h2: "Kontakt",
    rows: ["E-Mail: office@ar-ascendancy.com", { slot: "Telefonnummer" }],
  },
  {
    h2: "Steuerliche Angaben",
    rows: [{ slot: "Wirtschafts-Identifikationsnummer (W-IdNr.) oder Umsatzsteuer-Identifikationsnummer" }],
  },
  {
    h2: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
    rows: ["Alina Rogall", { slot: "Anschrift wie oben" }],
  },
  { h2: "Verbraucherstreitbeilegung", rows: [{ slot: "Text von Alina" }] },
  { h2: "Haftung für Inhalte und Links", rows: [{ slot: "Text von Alina" }] },
  { h2: "Urheberrecht", rows: [{ slot: "Text von Alina" }] },
];

export default function Impressum() {
  return (
    <LegalPage
      title="Impressum"
      note="Diese Seite zeigt den Aufbau. Die markierten Stellen füllen wir mit deinen Angaben und deinem Text."
      sections={SECTIONS}
    />
  );
}
