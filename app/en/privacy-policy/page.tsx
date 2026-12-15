import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { PRIVACY_EN } from "@/lib/privacy";

export const metadata: Metadata = {
  title: { absolute: "Privacy policy | A.R.\u00a0ASCENDANCY" },
  description: "Privacy policy of A.R. ASCENDANCY, Alina Rogall, Berlin.",
};

/* Translation of the German page, section by section (lib/privacy.ts). The German version is binding. */
export default function PrivacyPolicy() {
  return (
    <LegalPage
      lang="en"
      title="Privacy policy"
      note="Sections 1 to 5 translate your eRecht24 text. Sections 6 to 9 were added by us for the services your free generator does not cover. They are written with care but are not legal advice. Please review them, or have them reviewed, before the page goes live."
      remark="This is a translation for your convenience. The German version is the legally binding one."
      sections={PRIVACY_EN}
    />
  );
}
