import type { LegalSection, LegalRow } from "@/components/LegalPage";

/* ─── Privacy policy (Datenschutzerklärung), German and English ───────────────────────────────────────
   GENERATED FILE: do not edit by hand. Sources are kept with the build script outside the repository.

   Sections 1 to 5: the client's own text from the eRecht24 generator (her PDF of December 2026), unchanged
   except for one thing she asked for: the contact section names email only.
   Sections 6 to 9 (marked `added`): written by PENAXIS for the services her free generator does not cover
   (Mailchimp, Calendly, Google Calendar, phone calls, Zoom, WhatsApp Business, the LinkedIn link, fonts, Google Analytics 4).
   Her feedback of 16 Dec is applied to sections 1 to 9 (see the patch block in the build script).
   They are not eRecht24 text and not legal advice; she reviews them before launch.
   The English page is a translation; the German version is the binding one.

   Before launch these statements must be true of the WordPress site, otherwise change the text:
     - Calendly and LinkedIn are plain links, nothing is embedded
     - fonts are served from the site's own server (no Google Fonts request)
     - Google Analytics 4 runs only after consent in a cookie banner, with data kept for 14 months
     - the Clarity Mirror (if built) is not tracked
   IONOS: the data processing agreement is part of the IONOS terms for contracts concluded since 19 July 2022
   (IONOS help article "Vereinbarung zur Auftragsverarbeitung (AVV) mit IONOS abschließen"); her hosting contract is
   from December 2026, so the paragraph is switched on. */

export const IONOS_AVV_CONFIRMED = true;
const IONOS_AVV_DE: LegalRow[] = [
  {
    "h4": "Auftragsverarbeitung"
  },
  "Wir haben mit IONOS einen Vertrag über Auftragsverarbeitung (AVV) geschlossen. Dieser datenschutzrechtlich vorgeschriebene Vertrag gewährleistet, dass IONOS die personenbezogenen Daten unserer Websitebesucher nur nach unseren Weisungen und unter Einhaltung der DSGVO verarbeitet."
];
const IONOS_AVV_EN: LegalRow[] = [
  {
    "h4": "Data processing agreement"
  },
  "We have concluded a data processing agreement (DPA) with IONOS. This contract, which is required by data protection law, ensures that IONOS processes the personal data of our website visitors only in accordance with our instructions and in compliance with the GDPR."
];

export const DE: LegalSection[] = [
  {
    "h2": "1. Datenschutz auf einen Blick",
    "rows": [
      {
        "h3": "Allgemeine Hinweise"
      },
      "Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.",
      {
        "h3": "Datenerfassung auf dieser Website"
      },
      {
        "h4": "Wer ist verantwortlich für die Datenerfassung auf dieser Website?"
      },
      "Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Abschnitt „Hinweis zur verantwortlichen Stelle“ in dieser Datenschutzerklärung entnehmen.",
      {
        "h4": "Wie erfassen wir Ihre Daten?"
      },
      "Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei handelt es sich z. B. um Daten, die Sie bei der Anmeldung zu unserem Newsletter, bei einer Terminbuchung über Calendly oder in einer E-Mail an uns angeben.",
      "Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.",
      {
        "h4": "Wofür nutzen wir Ihre Daten?"
      },
      "Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.",
      {
        "h4": "Welche Rechte haben Sie bezüglich Ihrer Daten?"
      },
      "Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.",
      "Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns wenden.",
      {
        "h3": "Analyse-Tools und Tools von Drittanbietern"
      },
      "Beim Besuch dieser Website kann Ihr Surf-Verhalten statistisch ausgewertet werden. Das geschieht vor allem mit sogenannten Analyseprogrammen.",
      "Detaillierte Informationen zu diesen Analyseprogrammen finden Sie in der folgenden Datenschutzerklärung."
    ]
  },
  {
    "h2": "2. Hosting",
    "rows": [
      "Wir hosten die Inhalte unserer Website bei folgendem Anbieter:",
      {
        "h3": "IONOS"
      },
      "Anbieter ist die IONOS SE, Elgendorfer Str. 57, 56410 Montabaur (nachfolgend IONOS). Wenn Sie unsere Website besuchen, erfasst IONOS verschiedene Logfiles inklusive Ihrer IP-Adressen. Details entnehmen Sie der Datenschutzerklärung von IONOS: https://www.ionos.de/terms-gtc/terms-privacy.",
      "Die Verwendung von IONOS erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir haben ein berechtigtes Interesse an einer möglichst zuverlässigen Darstellung unserer Website. Sofern eine entsprechende Einwilligung abgefragt wurde, erfolgt die Verarbeitung ausschließlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG, soweit die Einwilligung die Speicherung von Cookies oder den Zugriff auf Informationen im Endgerät des Nutzers (z. B. Device-Fingerprinting) im Sinne des TDDDG umfasst. Die Einwilligung ist jederzeit widerrufbar."
    ]
  },
  {
    "h2": "3. Allgemeine Hinweise und Pflichtinformationen",
    "rows": [
      {
        "h3": "Datenschutz"
      },
      "Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.",
      "Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.",
      "Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.",
      {
        "h3": "Hinweis zur verantwortlichen Stelle"
      },
      "Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:",
      {
        "lines": [
          "Alina Rogall",
          "Founder & CEO, A.R. ASCENDANCY",
          "Kastanienallee 90",
          "12627 Berlin"
        ]
      },
      {
        "lines": [
          "Telefon: 0151 29738231",
          "E-Mail: office@ar-ascendancy.com"
        ]
      },
      "Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.",
      {
        "h3": "Speicherdauer"
      },
      "Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer personenbezogenen Daten haben (z. B. steuer- oder handelsrechtliche Aufbewahrungsfristen); im letztgenannten Fall erfolgt die Löschung nach Fortfall dieser Gründe.",
      {
        "h3": "Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung auf dieser Website"
      },
      "Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO, sofern besondere Datenkategorien nach Art. 9 Abs. 1 DSGVO verarbeitet werden. Im Falle einer ausdrücklichen Einwilligung in die Übertragung personenbezogener Daten in Drittstaaten erfolgt die Datenverarbeitung außerdem auf Grundlage von Art. 49 Abs. 1 lit. a DSGVO. Sofern Sie in die Speicherung von Cookies oder in den Zugriff auf Informationen in Ihr Endgerät (z. B. via Device-Fingerprinting) eingewilligt haben, erfolgt die Datenverarbeitung zusätzlich auf Grundlage von § 25 Abs. 1 TDDDG. Die Einwilligung ist jederzeit widerrufbar. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, verarbeiten wir Ihre Daten auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO. Des Weiteren verarbeiten wir Ihre Daten, sofern diese zur Erfüllung einer rechtlichen Verpflichtung erforderlich sind, auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO. Die Datenverarbeitung kann ferner auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen. Über die jeweils im Einzelfall einschlägigen Rechtsgrundlagen wird in den folgenden Absätzen dieser Datenschutzerklärung informiert.",
      {
        "h3": "Empfänger von personenbezogenen Daten"
      },
      "Im Rahmen unserer Geschäftstätigkeit arbeiten wir mit verschiedenen externen Stellen zusammen. Dabei ist teilweise auch eine Übermittlung von personenbezogenen Daten an diese externen Stellen erforderlich. Wir geben personenbezogene Daten nur dann an externe Stellen weiter, wenn dies im Rahmen einer Vertragserfüllung erforderlich ist, wenn wir gesetzlich hierzu verpflichtet sind (z. B. Weitergabe von Daten an Steuerbehörden), wenn wir ein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO an der Weitergabe haben oder wenn eine sonstige Rechtsgrundlage die Datenweitergabe erlaubt. Beim Einsatz von Auftragsverarbeitern geben wir personenbezogene Daten unserer Kunden nur auf Grundlage eines gültigen Vertrags über Auftragsverarbeitung weiter. Im Falle einer gemeinsamen Verarbeitung wird ein Vertrag über gemeinsame Verarbeitung geschlossen.",
      {
        "h3": "Widerruf Ihrer Einwilligung zur Datenverarbeitung"
      },
      "Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.",
      {
        "h3": "Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)"
      },
      {
        "box": "Wenn die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO erfolgt, haben Sie jederzeit das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, gegen die Verarbeitung Ihrer personenbezogenen Daten Widerspruch einzulegen; dies gilt auch für ein auf diese Bestimmungen gestütztes Profiling. Die jeweilige Rechtsgrundlage, auf denen eine Verarbeitung beruht, entnehmen Sie dieser Datenschutzerklärung. Wenn Sie Widerspruch einlegen, werden wir Ihre betroffenen personenbezogenen Daten nicht mehr verarbeiten, es sei denn, wir können zwingende schutzwürdige Gründe für die Verarbeitung nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen (Widerspruch nach Art. 21 Abs. 1 DSGVO)."
      },
      {
        "box": "Werden Ihre personenbezogenen Daten verarbeitet, um Direktwerbung zu betreiben, so haben Sie das Recht, jederzeit Widerspruch gegen die Verarbeitung Sie betreffender personenbezogener Daten zum Zwecke derartiger Werbung einzulegen; dies gilt auch für das Profiling, soweit es mit solcher Direktwerbung in Verbindung steht. Wenn Sie widersprechen, werden Ihre personenbezogenen Daten anschließend nicht mehr zum Zwecke der Direktwerbung verwendet (Widerspruch nach Art. 21 Abs. 2 DSGVO)."
      },
      {
        "h3": "Beschwerderecht bei der zuständigen Aufsichtsbehörde"
      },
      "Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer Aufsichtsbehörde, insbesondere in dem Mitgliedstaat ihres gewöhnlichen Aufenthalts, ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes zu. Das Beschwerderecht besteht unbeschadet anderweitiger verwaltungsrechtlicher oder gerichtlicher Rechtsbehelfe.",
      {
        "h3": "Recht auf Datenübertragbarkeit"
      },
      "Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen. Sofern Sie die direkte Übertragung der Daten an einen anderen Verantwortlichen verlangen, erfolgt dies nur, soweit es technisch machbar ist.",
      {
        "h3": "Auskunft, Berichtigung und Löschung"
      },
      "Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit an uns wenden.",
      {
        "h3": "Recht auf Einschränkung der Verarbeitung"
      },
      "Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Hierzu können Sie sich jederzeit an uns wenden. Das Recht auf Einschränkung der Verarbeitung besteht in folgenden Fällen:",
      {
        "ul": [
          "Wenn Sie die Richtigkeit Ihrer bei uns gespeicherten personenbezogenen Daten bestreiten, benötigen wir in der Regel Zeit, um dies zu überprüfen. Für die Dauer der Prüfung haben Sie das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.",
          "Wenn die Verarbeitung Ihrer personenbezogenen Daten unrechtmäßig geschah/geschieht, können Sie statt der Löschung die Einschränkung der Datenverarbeitung verlangen.",
          "Wenn wir Ihre personenbezogenen Daten nicht mehr benötigen, Sie sie jedoch zur Ausübung, Verteidigung oder Geltendmachung von Rechtsansprüchen benötigen, haben Sie das Recht, statt der Löschung die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.",
          "Wenn Sie einen Widerspruch nach Art. 21 Abs. 1 DSGVO eingelegt haben, muss eine Abwägung zwischen Ihren und unseren Interessen vorgenommen werden. Solange noch nicht feststeht, wessen Interessen überwiegen, haben Sie das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen."
        ]
      },
      "Wenn Sie die Verarbeitung Ihrer personenbezogenen Daten eingeschränkt haben, dürfen diese Daten – von ihrer Speicherung abgesehen – nur mit Ihrer Einwilligung oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen oder zum Schutz der Rechte einer anderen natürlichen oder juristischen Person oder aus Gründen eines wichtigen öffentlichen Interesses der Europäischen Union oder eines Mitgliedstaats verarbeitet werden.",
      {
        "h3": "SSL- bzw. TLS-Verschlüsselung"
      },
      "Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.",
      "Wenn die SSL- bzw. TLS-Verschlüsselung aktiviert ist, können die Daten, die Sie an uns übermitteln, nicht von Dritten mitgelesen werden.",
      {
        "h3": "Widerspruch gegen Werbe-E-Mails"
      },
      "Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten zur Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien wird hiermit widersprochen. Die Betreiber der Seiten behalten sich ausdrücklich rechtliche Schritte im Falle der unverlangten Zusendung von Werbeinformationen, etwa durch Spam-E-Mails, vor."
    ]
  },
  {
    "h2": "4. Datenerfassung auf dieser Website",
    "rows": [
      {
        "h3": "Cookies"
      },
      "Unsere Internetseiten verwenden so genannte „Cookies“. Cookies sind kleine Datenpakete und richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder vorübergehend für die Dauer einer Sitzung (Session-Cookies) oder dauerhaft (permanente Cookies) auf Ihrem Endgerät gespeichert. Session-Cookies werden nach Ende Ihres Besuchs automatisch gelöscht. Permanente Cookies bleiben auf Ihrem Endgerät gespeichert, bis Sie diese selbst löschen oder eine automatische Löschung durch Ihren Webbrowser erfolgt.",
      "Cookies können von uns (First-Party-Cookies) oder von Drittunternehmen stammen (sog. Third-Party-Cookies). Third-Party-Cookies ermöglichen die Einbindung bestimmter Dienstleistungen von Drittunternehmen innerhalb von Webseiten (z. B. Cookies zur Abwicklung von Zahlungsdienstleistungen).",
      "Cookies haben verschiedene Funktionen. Zahlreiche Cookies sind technisch notwendig, da bestimmte Webseitenfunktionen ohne diese nicht funktionieren würden (z. B. die Warenkorbfunktion oder die Anzeige von Videos). Andere Cookies können zur Auswertung des Nutzerverhaltens oder zu Werbezwecken verwendet werden.",
      "Cookies, die zur Durchführung des elektronischen Kommunikationsvorgangs, zur Bereitstellung bestimmter, von Ihnen erwünschter Funktionen (z. B. für die Warenkorbfunktion) oder zur Optimierung der Website (z. B. Cookies zur Messung des Webpublikums) erforderlich sind (notwendige Cookies), werden auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO gespeichert, sofern keine andere Rechtsgrundlage angegeben wird. Der Websitebetreiber hat ein berechtigtes Interesse an der Speicherung von notwendigen Cookies zur technisch fehlerfreien und optimierten Bereitstellung seiner Dienste. Sofern eine Einwilligung zur Speicherung von Cookies und vergleichbaren Wiedererkennungstechnologien abgefragt wurde, erfolgt die Verarbeitung ausschließlich auf Grundlage dieser Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG); die Einwilligung ist jederzeit widerrufbar.",
      "Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden und Cookies nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte Fälle oder generell ausschließen sowie das automatische Löschen der Cookies beim Schließen des Browsers aktivieren. Bei der Deaktivierung von Cookies kann die Funktionalität dieser Website eingeschränkt sein.",
      "Sofern weitere Cookies und Dienste auf dieser Website eingesetzt werden, können Sie dies dieser Datenschutzerklärung entnehmen.",
      {
        "h3": "Server-Log-Dateien"
      },
      "Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind:",
      {
        "ul": [
          "Browsertyp und Browserversion",
          "verwendetes Betriebssystem",
          "Referrer URL",
          "Hostname des zugreifenden Rechners",
          "Uhrzeit der Serveranfrage",
          "IP-Adresse"
        ]
      },
      "Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.",
      "Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Der Websitebetreiber hat ein berechtigtes Interesse an der technisch fehlerfreien Darstellung und der Optimierung seiner Website – hierzu müssen die Server-Log-Files erfasst werden.",
      {
        "h3": "Anfrage per E-Mail"
      },
      "Wenn Sie uns per E-Mail kontaktieren, wird Ihre Anfrage inklusive aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.",
      "Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) sofern diese abgefragt wurde; die Einwilligung ist jederzeit widerrufbar.",
      "Die von Ihnen an uns per Kontaktanfragen übersandten Daten verbleiben bei uns, bis Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung Ihres Anliegens). Zwingende gesetzliche Bestimmungen – insbesondere gesetzliche Aufbewahrungsfristen – bleiben unberührt."
    ]
  },
  {
    "h2": "5. Newsletter",
    "rows": [
      {
        "h3": "Newsletterdaten"
      },
      "Wenn Sie den auf der Website angebotenen Newsletter beziehen möchten, benötigen wir von Ihnen eine E-Mail-Adresse sowie Informationen, welche uns die Überprüfung gestatten, dass Sie der Inhaber der angegebenen E-Mail-Adresse sind und mit dem Empfang des Newsletters einverstanden sind. Diese Daten verwenden wir für den Versand der angeforderten Informationen und geben diese nicht an Dritte weiter. Im Rahmen von Newsletter-Kampagnen können wir verschiedene Daten analysieren (z. B. Öffnungszeitpunkt, IP-Adresse, Geräteinformationen, angeklickte Links und ggf. nachfolgende Aktionen).",
      "Die Verarbeitung der in das Newsletteranmeldeformular eingegebenen Daten erfolgt ausschließlich auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Die erteilte Einwilligung zur Speicherung der Daten, der E-Mail-Adresse sowie deren Nutzung zum Versand des Newsletters können Sie jederzeit widerrufen, etwa über den „Austragen“-Link im Newsletter. Die Rechtmäßigkeit der bereits erfolgten Datenverarbeitungsvorgänge bleibt vom Widerruf unberührt.",
      "Die von Ihnen zum Zwecke des Newsletter-Bezugs bei uns hinterlegten Daten werden von uns bis zu Ihrer Austragung aus dem Newsletter bei uns bzw. dem Newsletterdiensteanbieter gespeichert und nach der Abbestellung des Newsletters oder nach Zweckfortfall aus der Newsletterverteilerliste gelöscht. Wir behalten uns vor, E-Mail-Adressen aus unserem Newsletterverteiler nach eigenem Ermessen im Rahmen unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO zu löschen oder zu sperren.",
      "Daten, die zu anderen Zwecken bei uns gespeichert wurden, bleiben hiervon unberührt.",
      "Nach Ihrer Austragung aus der Newsletterverteilerliste wird Ihre E-Mail-Adresse bei uns bzw. dem Newsletterdiensteanbieter ggf. in einer Blacklist gespeichert, sofern dies zur Verhinderung künftiger Mailings erforderlich ist. Die Daten aus der Blacklist werden nur für diesen Zweck verwendet und nicht mit anderen Daten zusammengeführt. Dies dient sowohl Ihrem Interesse als auch unserem Interesse an der Einhaltung der gesetzlichen Vorgaben beim Versand von Newslettern (berechtigtes Interesse im Sinne des Art. 6 Abs. 1 lit. f DSGVO). Die Speicherung in der Blacklist ist zeitlich nicht befristet. Sie können der Speicherung widersprechen, sofern Ihre Interessen unser berechtigtes Interesse überwiegen.",
      "Quelle der Abschnitte 1 bis 5: https://www.e-recht24.de"
    ]
  },
  {
    "h2": "6. Newsletter-Versand über Mailchimp",
    "rows": [
      "Für den Versand unseres Newsletters nutzen wir den Dienst Mailchimp. Anbieter ist The Rocket Science Group LLC d/b/a Mailchimp, ein Unternehmen der Intuit-Gruppe mit Sitz in den USA (nachfolgend „Mailchimp“).",
      "Die Daten, die Sie bei der Anmeldung zum Newsletter eingeben (Vorname und E-Mail-Adresse), werden an Mailchimp übermittelt und auf dessen Servern in den USA gespeichert. Die Anmeldung erfolgt im Double-Opt-in-Verfahren: Nach der Anmeldung erhalten Sie eine E-Mail, in der Sie Ihre Anmeldung bestätigen. Anmeldung und Bestätigung werden mit Zeitpunkt und IP-Adresse protokolliert, damit wir Ihre Einwilligung nachweisen können.",
      "Mit Hilfe von Mailchimp können wir auswerten, ob ein Newsletter geöffnet wurde und welche Links angeklickt wurden. Dazu enthalten die E-Mails Zählpixel und Links, die über Server von Mailchimp geführt werden. Wir nutzen diese Auswertung ausschließlich, um unseren Newsletter zu verbessern.",
      "Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, indem Sie den Abmeldelink in einem Newsletter nutzen.",
      "Mailchimp ist nach dem EU-US Data Privacy Framework zertifiziert. Für Unternehmen mit dieser Zertifizierung hat die Europäische Kommission ein angemessenes Datenschutzniveau festgestellt (Art. 45 DSGVO). Mailchimp verarbeitet die Daten in unserem Auftrag auf Grundlage einer Vereinbarung zur Auftragsverarbeitung (Data Processing Addendum), die ersatzweise die Standardvertragsklauseln der Europäischen Kommission vorsieht. Weitere Informationen finden Sie in der Datenschutzerklärung von Mailchimp: https://www.intuit.com/privacy/statement/"
    ],
    "added": true
  },
  {
    "h2": "7. Terminbuchung, telefonische und Online-Gespräche",
    "rows": [
      {
        "h3": "Terminbuchung über Calendly"
      },
      "Für die Vereinbarung von Gesprächsterminen nutzen wir den Dienst Calendly. Anbieter ist die Calendly LLC, Atlanta, Georgia, USA (nachfolgend „Calendly“).",
      "Calendly ist auf dieser Website nicht eingebunden. Wenn Sie eine Schaltfläche zur Terminbuchung anklicken, werden Sie auf unsere Buchungsseite bei Calendly weitergeleitet; erst dann entsteht eine Verbindung zu Calendly. Wenn Sie dort einen Termin buchen, verarbeitet Calendly die von Ihnen eingegebenen Daten (z. B. Name, E-Mail-Adresse, gewählter Termin und Ihre Angaben zum Anliegen) sowie technische Daten Ihres Besuchs (z. B. IP-Adresse, Browser und Zeitpunkt). Wir erhalten diese Daten, um den Termin zu bestätigen, vorzubereiten und durchzuführen.",
      "Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, soweit der Termin der Anbahnung oder Durchführung eines Vertrags dient. Im Übrigen beruht sie auf unserem berechtigten Interesse an einer einfachen und zuverlässigen Terminvereinbarung (Art. 6 Abs. 1 lit. f DSGVO).",
      "Calendly verarbeitet Daten auch in den USA und ist nach dem EU-US Data Privacy Framework zertifiziert (Angemessenheitsbeschluss der Europäischen Kommission, Art. 45 DSGVO). Die Verarbeitung in unserem Auftrag erfolgt auf Grundlage des Data Processing Addendum von Calendly. Ihre Termindaten werden gelöscht, sobald sie für die genannten Zwecke nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungsfristen entgegenstehen. Weitere Informationen finden Sie in der Datenschutzerklärung von Calendly: https://calendly.com/privacy",
      {
        "h3": "Google Calendar"
      },
      "Vereinbarte Termine verwalten wir in Google Calendar. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Dabei werden die zum Termin gehörenden Daten verarbeitet (z. B. Name, E-Mail-Adresse, Zeitpunkt und Thema des Termins). Diese Website selbst bindet Google Calendar nicht ein.",
      "Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, soweit der Termin der Anbahnung oder Durchführung eines Vertrags dient, im Übrigen auf Grundlage unseres berechtigten Interesses an einer geordneten Terminverwaltung (Art. 6 Abs. 1 lit. f DSGVO). Eine Übermittlung von Daten an die Google LLC in den USA ist möglich; die Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert. Weitere Informationen: https://policies.google.com/privacy",
      {
        "h3": "Erstgespräche per Telefon"
      },
      "Erstgespräche können telefonisch stattfinden. Dabei verarbeiten wir Ihre Telefonnummer, die Inhalte des Gesprächs sowie Notizen, die wir während des Gesprächs anfertigen.",
      "Die Verarbeitung erfolgt zur Anbahnung unserer Zusammenarbeit auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO. Die Notizen werden gelöscht, sobald sie für diesen Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.",
      {
        "h3": "Online-Gespräche über Zoom"
      },
      "Erstgespräche und Sitzungen können als Online-Gespräch stattfinden. Dafür nutzen wir Zoom (Anbieter: Zoom Communications, Inc., USA). Den Zugangslink erhalten Sie von uns mit der Terminbestätigung oder zu Beginn der Zusammenarbeit.",
      "Wenn Sie an einem Online-Gespräch teilnehmen, werden folgende Daten verarbeitet: Angaben zu Ihrer Person (z. B. Anzeigename und E-Mail-Adresse), technische Daten und Verbindungsdaten (z. B. Datum, Uhrzeit und Dauer des Gesprächs, IP-Adresse, Geräte- und Browserinformationen) sowie Ton- und Bilddaten und gegebenenfalls Chatnachrichten während des Gesprächs. Kamera und Mikrofon können Sie jederzeit selbst ausschalten. Aufzeichnungen erfolgen nur, wenn Sie vorher ausdrücklich eingewilligt haben.",
      "Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, soweit das Gespräch der Anbahnung oder Durchführung eines Vertrags dient, im Übrigen auf Grundlage unseres berechtigten Interesses an einer ortsunabhängigen Kommunikation (Art. 6 Abs. 1 lit. f DSGVO). Aufzeichnungen beruhen ausschließlich auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie jederzeit widerrufen können.",
      "Zoom verarbeitet Daten auch in den USA und ist nach dem EU-US Data Privacy Framework zertifiziert. Zoom verarbeitet die Daten in unserem Auftrag auf Grundlage einer Vereinbarung zur Auftragsverarbeitung. Weitere Informationen: https://www.zoom.com/de/trust/privacy/privacy-statement/"
    ],
    "added": true
  },
  {
    "h2": "8. Kommunikation über WhatsApp Business",
    "rows": [
      "Während einer Zusammenarbeit kommunizieren wir für den Support zwischen den Sitzungen über WhatsApp Business. Anbieter ist die WhatsApp Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland.",
      "Dabei werden insbesondere Ihre Telefonnummer, Ihr Profilname, die Inhalte Ihrer Nachrichten sowie Verbindungs- und Metadaten (z. B. der Zeitpunkt einer Nachricht) verarbeitet. Die Inhalte der Nachrichten sind Ende-zu-Ende-verschlüsselt und für WhatsApp nicht lesbar. Metadaten werden von WhatsApp verarbeitet und können an die Meta Platforms, Inc. in den USA übermittelt werden. Die Meta Platforms, Inc. ist nach dem EU-US Data Privacy Framework zertifiziert.",
      "Die Verarbeitung erfolgt zur Durchführung unserer Zusammenarbeit auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO. Soweit Sie uns Informationen über Ihre Gesundheit mitteilen, verarbeiten wir diese auf Grundlage Ihrer ausdrücklichen Einwilligung (Art. 9 Abs. 2 lit. a DSGVO).",
      "Die Nachrichten werden gelöscht, sobald sie für die Zusammenarbeit nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungsfristen entgegenstehen. Weitere Informationen finden Sie in der Datenschutzerklärung von WhatsApp: https://www.whatsapp.com/legal/privacy-policy-eea"
    ],
    "added": true
  },
  {
    "h2": "9. Weitere Hinweise zu dieser Website",
    "rows": [
      {
        "h3": "Links zu sozialen Netzwerken"
      },
      "Auf dieser Website befindet sich ein Link zu unserem Profil bei LinkedIn (Anbieter: LinkedIn Ireland Unlimited Company, Wilton Place, Dublin 2, Irland). Es handelt sich um einen einfachen Link und nicht um ein eingebundenes Plugin. Beim Besuch dieser Website werden deshalb keine Daten an LinkedIn übertragen. Erst wenn Sie den Link anklicken, gelangen Sie zu LinkedIn; für die Verarbeitung dort gilt die Datenschutzerklärung von LinkedIn: https://www.linkedin.com/legal/privacy-policy",
      {
        "h3": "Schriftarten"
      },
      "Für eine einheitliche Darstellung nutzt diese Website Schriftarten, die zusammen mit der Website auf dem Server unseres Hosting-Anbieters IONOS gespeichert sind (siehe Abschnitt 2). Beim Aufruf der Website wird dafür keine Verbindung zu Servern von Google oder anderen Schriftanbietern hergestellt.",
      {
        "h3": "Google Analytics"
      },
      "Diese Website nutzt Funktionen des Webanalysedienstes Google Analytics 4, jedoch nur, wenn Sie dem über unser Cookie-Banner zugestimmt haben. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.",
      "Google Analytics ermöglicht es uns, das Verhalten der Websitebesucher zu analysieren, z. B. welche Seiten aufgerufen werden, wie lange Sie auf einer Seite bleiben und über welche Kanäle (z. B. Suchmaschine, LinkedIn, Newsletter oder Blog) Sie auf unsere Website gelangen. Dazu werden Cookies auf Ihrem Endgerät gespeichert und Informationen wie Seitenaufrufe, Gerät, Browser, ungefährer Standort (Land und Stadt) sowie die Herkunft Ihres Besuchs verarbeitet. IP-Adressen werden von Google Analytics 4 nicht gespeichert.",
      "Die Nutzung erfolgt ausschließlich auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft über den Link „Cookie-Einstellungen“ am Ende jeder Seite widerrufen.",
      "Wir haben mit Google einen Vertrag über Auftragsverarbeitung geschlossen. Eine Übermittlung von Daten an die Google LLC in den USA ist möglich; die Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert. Die Daten werden nach 14 Monaten automatisch gelöscht. Weitere Informationen: https://policies.google.com/privacy",
      {
        "h3": "Google Search Console"
      },
      "Wir nutzen die Google Search Console, um zu sehen, wie unsere Website in der Google-Suche erscheint. Dabei erhalten wir ausschließlich zusammengefasste Daten von Google (z. B. Suchbegriffe, Anzahl der Klicks und Impressionen). Auf dieser Website selbst werden dafür keine Daten über Sie erhoben und keine Cookies gesetzt.",
      {
        "h3": "Stand"
      },
      "Dezember 2026"
    ],
    "added": true
  }
];

export const EN: LegalSection[] = [
  {
    "h2": "1. Data protection at a glance",
    "rows": [
      {
        "h3": "General information"
      },
      "The following notes give a simple overview of what happens to your personal data when you visit this website. Personal data is any data by which you can be personally identified. You will find detailed information on data protection in our privacy policy set out below this text.",
      {
        "h3": "Data collection on this website"
      },
      {
        "h4": "Who is responsible for data collection on this website?"
      },
      "Data processing on this website is carried out by the website operator. You can find the operator’s contact details in the section “Information on the controller” in this privacy policy.",
      {
        "h4": "How do we collect your data?"
      },
      "On the one hand, your data is collected when you provide it to us. This is, for example, data that you enter when subscribing to our newsletter, when booking an appointment via Calendly or in an email to us.",
      "Other data is collected automatically or with your consent by our IT systems when you visit the website. This is mainly technical data (e.g. internet browser, operating system or time of the page view). This data is collected automatically as soon as you enter this website.",
      {
        "h4": "What do we use your data for?"
      },
      "Part of the data is collected to ensure that the website is provided without errors. Other data may be used to analyse your user behaviour.",
      {
        "h4": "What rights do you have regarding your data?"
      },
      "You have the right at any time to receive information, free of charge, about the origin, recipients and purpose of your stored personal data. You also have the right to request the correction or deletion of this data. If you have given your consent to data processing, you can withdraw this consent at any time with effect for the future. You also have the right, under certain circumstances, to request that the processing of your personal data be restricted. Furthermore, you have the right to lodge a complaint with the competent supervisory authority.",
      "You can contact us at any time about this and about any other questions on data protection.",
      {
        "h3": "Analysis tools and third-party tools"
      },
      "When you visit this website, your browsing behaviour may be statistically evaluated. This is done mainly with so-called analysis programs.",
      "You will find detailed information on these analysis programs in the following privacy policy."
    ]
  },
  {
    "h2": "2. Hosting",
    "rows": [
      "We host the content of our website with the following provider:",
      {
        "h3": "IONOS"
      },
      "The provider is IONOS SE, Elgendorfer Str. 57, 56410 Montabaur, Germany (hereinafter IONOS). When you visit our website, IONOS records various log files including your IP addresses. For details, see the IONOS privacy policy: https://www.ionos.de/terms-gtc/terms-privacy.",
      "IONOS is used on the basis of Art. 6(1)(f) GDPR. We have a legitimate interest in our website being displayed as reliably as possible. If corresponding consent has been requested, processing takes place exclusively on the basis of Art. 6(1)(a) GDPR and Section 25(1) TDDDG, insofar as the consent covers the storage of cookies or access to information on the user’s device (e.g. device fingerprinting) within the meaning of the TDDDG. Consent can be withdrawn at any time."
    ]
  },
  {
    "h2": "3. General information and mandatory information",
    "rows": [
      {
        "h3": "Data protection"
      },
      "The operators of these pages take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with the statutory data protection regulations and this privacy policy.",
      "When you use this website, various personal data is collected. Personal data is data by which you can be personally identified. This privacy policy explains which data we collect and what we use it for. It also explains how and for what purpose this is done.",
      "We point out that data transmission on the internet (e.g. when communicating by email) can have security gaps. Complete protection of data against access by third parties is not possible.",
      {
        "h3": "Information on the controller"
      },
      "The controller responsible for data processing on this website is:",
      {
        "lines": [
          "Alina Rogall",
          "Founder & CEO, A.R. ASCENDANCY",
          "Kastanienallee 90",
          "12627 Berlin",
          "Germany"
        ]
      },
      {
        "lines": [
          "Phone: +49 151 29738231",
          "Email: office@ar-ascendancy.com"
        ]
      },
      "The controller is the natural or legal person who alone or jointly with others decides on the purposes and means of the processing of personal data (e.g. names, email addresses or similar).",
      {
        "h3": "Storage period"
      },
      "Unless a more specific storage period is stated within this privacy policy, your personal data will remain with us until the purpose for the data processing no longer applies. If you assert a legitimate request for deletion or withdraw your consent to data processing, your data will be deleted unless we have other legally permissible reasons for storing your personal data (e.g. retention periods under tax or commercial law); in the latter case, the data will be deleted once these reasons no longer apply.",
      {
        "h3": "General information on the legal bases for data processing on this website"
      },
      "If you have consented to data processing, we process your personal data on the basis of Art. 6(1)(a) GDPR or Art. 9(2)(a) GDPR, insofar as special categories of data under Art. 9(1) GDPR are processed. In the case of explicit consent to the transfer of personal data to third countries, data processing is also based on Art. 49(1)(a) GDPR. If you have consented to the storage of cookies or to access to information on your device (e.g. via device fingerprinting), data processing is additionally based on Section 25(1) TDDDG. Consent can be withdrawn at any time. If your data is required to perform a contract or to carry out pre-contractual measures, we process your data on the basis of Art. 6(1)(b) GDPR. Furthermore, we process your data if this is necessary to fulfil a legal obligation, on the basis of Art. 6(1)(c) GDPR. Data processing may also take place on the basis of our legitimate interest under Art. 6(1)(f) GDPR. The following paragraphs of this privacy policy provide information on the legal bases relevant in each individual case.",
      {
        "h3": "Recipients of personal data"
      },
      "In the course of our business activities, we work with various external bodies. In some cases this also requires the transfer of personal data to these external bodies. We only pass on personal data to external bodies if this is necessary for the performance of a contract, if we are legally obliged to do so (e.g. passing on data to tax authorities), if we have a legitimate interest in passing it on under Art. 6(1)(f) GDPR, or if another legal basis permits the data to be passed on. When using processors, we only pass on our customers’ personal data on the basis of a valid data processing agreement. In the case of joint processing, a joint processing agreement is concluded.",
      {
        "h3": "Withdrawal of your consent to data processing"
      },
      "Many data processing operations are only possible with your express consent. You can withdraw consent you have already given at any time. The lawfulness of the data processing carried out until the withdrawal remains unaffected by the withdrawal.",
      {
        "h3": "Right to object to data collection in special cases and to direct marketing (Art. 21 GDPR)"
      },
      {
        "box": "If data processing is based on Art. 6(1)(e) or (f) GDPR, you have the right at any time to object to the processing of your personal data on grounds arising from your particular situation; this also applies to profiling based on these provisions. The respective legal basis on which processing is based can be found in this privacy policy. If you object, we will no longer process your personal data concerned unless we can demonstrate compelling legitimate grounds for the processing which override your interests, rights and freedoms, or the processing serves the establishment, exercise or defence of legal claims (objection under Art. 21(1) GDPR)."
      },
      {
        "box": "If your personal data is processed for the purpose of direct marketing, you have the right to object at any time to the processing of personal data concerning you for the purpose of such marketing; this also applies to profiling insofar as it is related to such direct marketing. If you object, your personal data will subsequently no longer be used for the purpose of direct marketing (objection under Art. 21(2) GDPR)."
      },
      {
        "h3": "Right to lodge a complaint with the competent supervisory authority"
      },
      "In the event of infringements of the GDPR, data subjects have the right to lodge a complaint with a supervisory authority, in particular in the Member State of their habitual residence, their place of work or the place of the alleged infringement. The right to lodge a complaint exists without prejudice to any other administrative or judicial remedy.",
      {
        "h3": "Right to data portability"
      },
      "You have the right to have data that we process automatically on the basis of your consent or in performance of a contract handed over to you or to a third party in a commonly used, machine-readable format. If you request the direct transfer of the data to another controller, this will only be done insofar as it is technically feasible.",
      {
        "h3": "Information, correction and deletion"
      },
      "Within the framework of the applicable legal provisions, you have the right at any time to free information about your stored personal data, its origin and recipients and the purpose of the data processing and, where applicable, a right to correction or deletion of this data. You can contact us at any time about this and about any other questions on personal data.",
      {
        "h3": "Right to restriction of processing"
      },
      "You have the right to request that the processing of your personal data be restricted. You can contact us at any time for this purpose. The right to restriction of processing exists in the following cases:",
      {
        "ul": [
          "If you dispute the accuracy of your personal data stored by us, we generally need time to verify this. For the duration of the verification, you have the right to request that the processing of your personal data be restricted.",
          "If the processing of your personal data was or is unlawful, you can request the restriction of data processing instead of deletion.",
          "If we no longer need your personal data, but you need it to exercise, defend or assert legal claims, you have the right to request that the processing of your personal data be restricted instead of deleted.",
          "If you have lodged an objection under Art. 21(1) GDPR, your interests and ours must be weighed against each other. As long as it has not yet been determined whose interests prevail, you have the right to request that the processing of your personal data be restricted."
        ]
      },
      "If you have restricted the processing of your personal data, this data may – apart from being stored – only be processed with your consent or for the establishment, exercise or defence of legal claims or for the protection of the rights of another natural or legal person or for reasons of important public interest of the European Union or of a Member State.",
      {
        "h3": "SSL or TLS encryption"
      },
      "For security reasons and to protect the transmission of confidential content, such as orders or enquiries that you send to us as the site operator, this site uses SSL or TLS encryption. You can recognise an encrypted connection by the fact that the address line of the browser changes from “http://” to “https://” and by the lock symbol in your browser line.",
      "If SSL or TLS encryption is activated, the data you transmit to us cannot be read by third parties.",
      {
        "h3": "Objection to advertising emails"
      },
      "We hereby object to the use of contact data published within the scope of the legal notice obligation for sending advertising and information material that has not been expressly requested. The operators of the pages expressly reserve the right to take legal action in the event of unsolicited advertising information being sent, for example through spam emails."
    ]
  },
  {
    "h2": "4. Data collection on this website",
    "rows": [
      {
        "h3": "Cookies"
      },
      "Our web pages use so-called “cookies”. Cookies are small data packages and do not cause any damage to your device. They are stored on your device either temporarily for the duration of a session (session cookies) or permanently (permanent cookies). Session cookies are deleted automatically at the end of your visit. Permanent cookies remain stored on your device until you delete them yourself or until they are deleted automatically by your web browser.",
      "Cookies can come from us (first-party cookies) or from third-party companies (so-called third-party cookies). Third-party cookies enable the integration of certain services of third-party companies within websites (e.g. cookies for processing payment services).",
      "Cookies have various functions. Many cookies are technically necessary, as certain website functions would not work without them (e.g. the shopping cart function or the display of videos). Other cookies can be used to evaluate user behaviour or for advertising purposes.",
      "Cookies that are required to carry out the electronic communication process, to provide certain functions you have requested (e.g. for the shopping cart function) or to optimise the website (e.g. cookies for measuring the web audience) (necessary cookies) are stored on the basis of Art. 6(1)(f) GDPR, unless another legal basis is stated. The website operator has a legitimate interest in storing necessary cookies for the technically error-free and optimised provision of its services. If consent to the storage of cookies and comparable recognition technologies has been requested, processing takes place exclusively on the basis of this consent (Art. 6(1)(a) GDPR and Section 25(1) TDDDG); consent can be withdrawn at any time.",
      "You can set your browser so that you are informed about the setting of cookies and only allow cookies in individual cases, exclude the acceptance of cookies for certain cases or in general, and activate the automatic deletion of cookies when the browser is closed. If cookies are deactivated, the functionality of this website may be limited.",
      "If further cookies and services are used on this website, you can find this out from this privacy policy.",
      {
        "h3": "Server log files"
      },
      "The provider of the pages automatically collects and stores information in so-called server log files, which your browser automatically transmits to us. These are:",
      {
        "ul": [
          "browser type and browser version",
          "operating system used",
          "referrer URL",
          "host name of the accessing computer",
          "time of the server request",
          "IP address"
        ]
      },
      "This data is not merged with other data sources.",
      "This data is collected on the basis of Art. 6(1)(f) GDPR. The website operator has a legitimate interest in the technically error-free presentation and optimisation of its website – for this purpose the server log files must be recorded.",
      {
        "h3": "Enquiries by email"
      },
      "If you contact us by email, your enquiry including all personal data arising from it (name, enquiry) will be stored and processed by us for the purpose of handling your request. We do not pass on this data without your consent.",
      "This data is processed on the basis of Art. 6(1)(b) GDPR if your enquiry is related to the performance of a contract or is necessary to carry out pre-contractual measures. In all other cases, the processing is based on our legitimate interest in the effective handling of the enquiries addressed to us (Art. 6(1)(f) GDPR) or on your consent (Art. 6(1)(a) GDPR) if this has been requested; consent can be withdrawn at any time.",
      "The data you send to us via contact enquiries will remain with us until you ask us to delete it, withdraw your consent to its storage or the purpose for storing the data no longer applies (e.g. after your request has been dealt with). Mandatory statutory provisions – in particular statutory retention periods – remain unaffected."
    ]
  },
  {
    "h2": "5. Newsletter",
    "rows": [
      {
        "h3": "Newsletter data"
      },
      "If you would like to receive the newsletter offered on the website, we need an email address from you as well as information that allows us to verify that you are the owner of the email address provided and that you agree to receive the newsletter. We use this data to send the information requested and do not pass it on to third parties. As part of newsletter campaigns, we may analyse various data (e.g. time of opening, IP address, device information, links clicked and, where applicable, subsequent actions).",
      "The data entered in the newsletter registration form is processed exclusively on the basis of your consent (Art. 6(1)(a) GDPR). You can withdraw the consent you have given to the storage of the data, the email address and its use for sending the newsletter at any time, for example via the “unsubscribe” link in the newsletter. The lawfulness of the data processing operations already carried out remains unaffected by the withdrawal.",
      "The data you have stored with us for the purpose of receiving the newsletter will be stored by us or the newsletter service provider until you unsubscribe from the newsletter and will be deleted from the newsletter distribution list after you unsubscribe from the newsletter or after the purpose no longer applies. We reserve the right to delete or block email addresses from our newsletter distribution list at our own discretion within the scope of our legitimate interest under Art. 6(1)(f) GDPR.",
      "Data that has been stored by us for other purposes remains unaffected by this.",
      "After you have unsubscribed from the newsletter distribution list, your email address may be stored by us or the newsletter service provider in a blacklist, if this is necessary to prevent future mailings. The data from the blacklist is used only for this purpose and is not merged with other data. This serves both your interest and our interest in complying with the legal requirements when sending newsletters (legitimate interest within the meaning of Art. 6(1)(f) GDPR). Storage in the blacklist is not limited in time. You can object to the storage if your interests outweigh our legitimate interest.",
      "Source of the German original of sections 1 to 5: https://www.e-recht24.de"
    ]
  },
  {
    "h2": "6. Newsletter delivery via Mailchimp",
    "rows": [
      "We use the service Mailchimp to send our newsletter. The provider is The Rocket Science Group LLC d/b/a Mailchimp, a company of the Intuit group based in the USA (hereinafter “Mailchimp”).",
      "The data you enter when registering for the newsletter (first name and email address) is transmitted to Mailchimp and stored on its servers in the USA. Registration uses the double opt-in procedure: after registering, you receive an email in which you confirm your registration. Registration and confirmation are logged with the time and IP address so that we can prove your consent.",
      "With the help of Mailchimp we can evaluate whether a newsletter was opened and which links were clicked. For this purpose the emails contain tracking pixels and links that are routed via Mailchimp servers. We use this evaluation solely to improve our newsletter.",
      "Processing is based on your consent (Art. 6(1)(a) GDPR). You can withdraw your consent at any time with effect for the future by using the unsubscribe link in a newsletter.",
      "Mailchimp is certified under the EU-US Data Privacy Framework. For companies with this certification, the European Commission has determined an adequate level of data protection (Art. 45 GDPR). Mailchimp processes the data on our behalf on the basis of a data processing agreement (Data Processing Addendum), which provides for the European Commission’s Standard Contractual Clauses as a fallback. You can find further information in Mailchimp’s privacy statement: https://www.intuit.com/privacy/statement/"
    ],
    "added": true
  },
  {
    "h2": "7. Booking appointments, phone calls and online meetings",
    "rows": [
      {
        "h3": "Booking appointments via Calendly"
      },
      "We use the service Calendly to arrange appointments. The provider is Calendly LLC, Atlanta, Georgia, USA (hereinafter “Calendly”).",
      "Calendly is not embedded in this website. If you click a button for booking an appointment, you are forwarded to our booking page at Calendly; only then is a connection to Calendly established. If you book an appointment there, Calendly processes the data you enter (e.g. name, email address, chosen appointment and your information about your request) as well as technical data of your visit (e.g. IP address, browser and time). We receive this data in order to confirm, prepare and hold the appointment.",
      "Processing is based on Art. 6(1)(b) GDPR insofar as the appointment serves to initiate or perform a contract. Otherwise it is based on our legitimate interest in simple and reliable appointment scheduling (Art. 6(1)(f) GDPR).",
      "Calendly also processes data in the USA and is certified under the EU-US Data Privacy Framework (adequacy decision of the European Commission, Art. 45 GDPR). Processing on our behalf is based on Calendly’s Data Processing Addendum. Your appointment data is deleted as soon as it is no longer required for the purposes stated and no statutory retention periods prevent this. You can find further information in Calendly’s privacy notice: https://calendly.com/privacy",
      {
        "h3": "Google Calendar"
      },
      "We manage agreed appointments in Google Calendar. The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. In doing so, the data belonging to the appointment is processed (e.g. name, email address, time and subject of the appointment). This website itself does not embed Google Calendar.",
      "Processing is based on Art. 6(1)(b) GDPR insofar as the appointment serves to initiate or perform a contract, and otherwise on our legitimate interest in orderly appointment management (Art. 6(1)(f) GDPR). Data may be transferred to Google LLC in the USA; Google LLC is certified under the EU-US Data Privacy Framework. Further information: https://policies.google.com/privacy",
      {
        "h3": "Initial calls by phone"
      },
      "Initial calls may take place by phone. In this case we process your phone number, the content of the call and notes we take during the call.",
      "Processing takes place in order to prepare our work together on the basis of Art. 6(1)(b) GDPR. The notes are deleted as soon as they are no longer required for this purpose and no statutory retention periods prevent this.",
      {
        "h3": "Online meetings via Zoom"
      },
      "Initial consultations and sessions may take place as online meetings. For this we use Zoom (provider: Zoom Communications, Inc., USA). You receive the access link from us with the appointment confirmation or at the start of our work together.",
      "If you take part in an online meeting, the following data is processed: information about you (e.g. display name and email address), technical and connection data (e.g. date, time and duration of the meeting, IP address, device and browser information) as well as audio and video data and, where applicable, chat messages during the meeting. You can switch off your camera and microphone yourself at any time. Recordings are only made if you have given your express consent beforehand.",
      "Processing is based on Art. 6(1)(b) GDPR insofar as the meeting serves to initiate or perform a contract, and otherwise on our legitimate interest in communication that does not depend on location (Art. 6(1)(f) GDPR). Recordings are based exclusively on your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time.",
      "Zoom also processes data in the USA and is certified under the EU-US Data Privacy Framework. Zoom processes the data on our behalf on the basis of a data processing agreement. Further information: https://www.zoom.com/en/trust/privacy/privacy-statement/"
    ],
    "added": true
  },
  {
    "h2": "8. Communication via WhatsApp Business",
    "rows": [
      "During our work together, we use WhatsApp Business for support between sessions. The provider is WhatsApp Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Ireland.",
      "The data processed includes in particular your phone number, your profile name, the content of your messages and connection and metadata (e.g. the time of a message). The content of the messages is end-to-end encrypted and cannot be read by WhatsApp. Metadata is processed by WhatsApp and may be transferred to Meta Platforms, Inc. in the USA. Meta Platforms, Inc. is certified under the EU-US Data Privacy Framework.",
      "Processing takes place in order to carry out our work together on the basis of Art. 6(1)(b) GDPR. Insofar as you share information about your health with us, we process it on the basis of your explicit consent (Art. 9(2)(a) GDPR).",
      "The messages are deleted as soon as they are no longer required for our work together and no statutory retention periods prevent this. Further information can be found in WhatsApp’s privacy policy: https://www.whatsapp.com/legal/privacy-policy-eea"
    ],
    "added": true
  },
  {
    "h2": "9. Further information about this website",
    "rows": [
      {
        "h3": "Links to social networks"
      },
      "This website contains a link to our profile on LinkedIn (provider: LinkedIn Ireland Unlimited Company, Wilton Place, Dublin 2, Ireland). It is a simple link and not an embedded plugin. No data is therefore transmitted to LinkedIn when you visit this website. Only when you click the link do you reach LinkedIn; LinkedIn’s privacy policy applies to the processing there: https://www.linkedin.com/legal/privacy-policy",
      {
        "h3": "Fonts"
      },
      "For a uniform appearance, this website uses fonts that are stored together with the website on the server of our hosting provider IONOS (see section 2). When the website is called up, no connection is established to servers of Google or other font providers for this purpose.",
      {
        "h3": "Google Analytics"
      },
      "This website uses functions of the web analytics service Google Analytics 4, but only if you have agreed to this in our cookie banner. The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland.",
      "Google Analytics enables us to analyse the behaviour of website visitors, e.g. which pages are viewed, how long you stay on a page and through which channels (e.g. search engine, LinkedIn, newsletter or blog) you reach our website. For this purpose, cookies are stored on your device and information such as page views, device, browser, approximate location (country and city) and the source of your visit is processed. Google Analytics 4 does not store IP addresses.",
      "It is used exclusively on the basis of your consent (Art. 6(1)(a) GDPR and Section 25(1) TDDDG). You can withdraw your consent at any time with effect for the future via the “Cookie settings” link at the end of every page.",
      "We have concluded a data processing agreement with Google. Data may be transferred to Google LLC in the USA; Google LLC is certified under the EU-US Data Privacy Framework. The data is deleted automatically after 14 months. Further information: https://policies.google.com/privacy",
      {
        "h3": "Google Search Console"
      },
      "We use Google Search Console to see how our website appears in Google search. In doing so, we only receive aggregated data from Google (e.g. search terms, number of clicks and impressions). No data about you is collected on this website for this purpose and no cookies are set.",
      {
        "h3": "Last updated"
      },
      "December 2026"
    ],
    "added": true
  }
];

const withIonos = (s: LegalSection[], extra: LegalRow[]) =>
  IONOS_AVV_CONFIRMED ? s.map((x) => (x.h2?.startsWith("2.") ? { ...x, rows: [...x.rows, ...extra] } : x)) : s;

export const PRIVACY_DE = withIonos(DE, IONOS_AVV_DE);
export const PRIVACY_EN = withIonos(EN, IONOS_AVV_EN);
