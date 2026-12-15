import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { PRIVACY_DE } from "@/lib/privacy";

export const metadata: Metadata = {
  title: { absolute: "Datenschutzerklärung | A.R.\u00a0ASCENDANCY" },
  description: "Datenschutzerklärung von A.R. ASCENDANCY, Alina Rogall, Berlin.",
};

/* The text lives in lib/privacy.ts: sections 1 to 5 are her eRecht24 text, 6 to 9 were added by PENAXIS
   and carry a mark until she has reviewed them. Remove the note and the marks at launch. */
export default function Datenschutz() {
  return (
    <LegalPage
      title="Datenschutzerklärung"
      note="Die Abschnitte 1 bis 5 sind dein Text aus dem eRecht24-Generator. Geändert ist nur eines: Der Kontaktabschnitt nennt wie gewünscht nur noch E-Mail. Die Abschnitte 6 bis 9 haben wir für die Dienste ergänzt, die dein kostenloser Generator nicht abdeckt. Sie sind sorgfältig geschrieben, aber keine Rechtsberatung. Bitte prüfe sie oder lass sie prüfen, bevor die Seite live geht."
      sections={PRIVACY_DE}
    />
  );
}
