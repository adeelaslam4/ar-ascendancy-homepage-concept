/* ─── Clarity Mirror: design preview (16 Dec 2026, updated 27 Dec for the demo of 28 Dec) ─────────────────────────────────────────────
   Sample data and texts for the clickable preview at /clarity-mirror. Nothing here is real:
   the names are invented, nothing is saved, nothing is sent. Interface texts are in
   lib/clarity-ui.ts. The real version is a WordPress build (see the brief for Akram and Saad). */

export type Lang = "de" | "en";
export type Bi = string | { de: string; en: string };
/* One reflection is a small thread: the client writes, Alina replies, and either can continue. */
export type Msg = { from: "c" | "a"; date: string; text: Bi };
export type Entry = { id: string; date: string; msgs: Msg[] };
export const isOpen = (e: Entry) => e.msgs[e.msgs.length - 1].from === "c";
export const lastDate = (e: Entry) => e.msgs[e.msgs.length - 1].date;
export type Status = "active" | "paused" | "ended" | "invited";
export type Client = {
  id: string;
  name: string;
  email: string;
  programme: string;
  start: string;
  end: string;
  status: Status;
  entries: Entry[];
};

/* The preview has a fixed "today" so server and browser always show the same numbers. */
export const DEMO_TODAY = "2026-12-28";
export const PROGRAMMES = ["Clarity Intensive", "Ascent", "Ascendancy"];

const c = (date: string, de: string, en: string): Msg => ({ from: "c", date, text: { de, en } });
const a = (date: string, de: string, en: string): Msg => ({ from: "a", date, text: { de, en } });

export const SEED: Client[] = [
  {
    id: "helena",
    name: "Helena Brandt",
    email: "helena.brandt@example.com",
    programme: "Ascent",
    start: "2026-11-14",
    end: "2027-02-06",
    status: "active",
    entries: [
      {
        id: "h8",
        date: "2026-12-26",
        msgs: [
          c("2026-12-26", "Vor dem Jahresgespräch merke ich, dass ich wieder anfange, mich kleiner zu machen. Ich möchte diesmal mit einer klaren Forderung hineingehen und weiß noch nicht, wie ich sie formuliere.", "Ahead of my annual review I notice that I am starting to make myself smaller again. This time I want to walk in with a clear demand, and I do not yet know how to phrase it."),
          a("2026-12-27", "Bevor wir formulieren: Was genau forderst du, und was wäre ein Ergebnis, mit dem du nicht einverstanden bist?", "Before we phrase it: what exactly are you demanding, and what would be an outcome you do not agree with?"),
          c("2026-12-27", "Ich fordere die Leitung des neuen Bereichs und das Budget dazu. Nicht einverstanden wäre ich mit einer Vertröstung auf das nächste Jahr.", "I am demanding to lead the new division, with the budget for it. I would not agree to being put off until next year."),
        ],
      },
      {
        id: "h7",
        date: "2026-12-21",
        msgs: [
          c("2026-12-21", "Die zwei Themen sind abgegeben: das Reporting und der Jour fixe mit dem Vertrieb. Es fühlt sich leichter an, als ich dachte.", "The two topics are handed over: the reporting and the regular meeting with sales. It feels lighter than I thought."),
          a("2026-12-22", "Leichter ist ein gutes Zeichen. Beobachte, was du mit der frei gewordenen Zeit tust, bevor du sie wieder füllst.", "Lighter is a good sign. Watch what you do with the freed-up time before you fill it again."),
        ],
      },
      {
        id: "h6",
        date: "2026-12-15",
        msgs: [
          c("2026-12-15", "Ich habe zum ersten Mal eine Anfrage abgelehnt, ohne mich zu rechtfertigen. Es hat sich falsch und richtig zugleich angefühlt.", "For the first time I declined a request without justifying myself. It felt wrong and right at the same time."),
          a("2026-12-16", "Beides darf nebeneinander stehen. Das „falsch“ ist die alte Gewohnheit, das „richtig“ ist deine Entscheidung. Notiere dir, was durch dieses Nein möglich geworden ist.", "Both can stand side by side. The “wrong” is the old habit, the “right” is your decision. Write down what this no has made possible."),
          c("2026-12-17", "Möglich geworden ist ein freier Donnerstagabend. Und die Erkenntnis, dass die Anfrage auch ohne mich gelöst wurde.", "What became possible is a free Thursday evening. And the insight that the request was solved without me as well."),
          a("2026-12-18", "Was machst du mit dieser Erkenntnis in der nächsten Woche?", "What will you do with this insight next week?"),
          c("2026-12-19", "Ich gebe zwei Themen ab, die ich bisher aus Gewohnheit behalten habe.", "I will hand over two topics that I have kept out of habit so far."),
          a("2026-12-20", "Gut. Schreib mir, welche zwei es geworden sind, sobald du es ausgesprochen hast.", "Good. Write to me which two they turned out to be, once you have said it out loud."),
        ],
      },
      {
        id: "h5",
        date: "2026-12-09",
        msgs: [
          c("2026-12-09", "Mein Stellvertreter hat mich gefragt, ob alles in Ordnung ist, weil ich in letzter Zeit so klar bin. Ich wusste nicht, ob ich lachen soll.", "My deputy asked me whether everything is all right, because I have been so clear lately. I did not know whether to laugh."),
          a("2026-12-10", "Dein Umfeld bemerkt die Veränderung vor dir. Nimm es als Rückmeldung, nicht als Kritik.", "The people around you notice the change before you do. Take it as feedback, not as criticism."),
        ],
      },
      {
        id: "h4",
        date: "2026-12-02",
        msgs: [
          c("2026-12-02", "Nach unserer Session habe ich das Gespräch mit meinem Vorstand geführt. Ich war klarer als sonst, aber danach kam sofort der Zweifel, ob ich zu direkt war.", "After our session I had the conversation with my board. I was clearer than usual, but straight afterwards the doubt came whether I had been too direct."),
          a("2026-12-03", "Dass der Zweifel erst nach dem Gespräch kam und nicht davor, ist ein Fortschritt. Schau dir an, was du konkret gesagt hast, nicht wie es sich danach angefühlt hat. War etwas davon unwahr oder unfair? Wenn nicht, war es nicht zu direkt, sondern ungewohnt.", "That the doubt came after the conversation and not before it is progress. Look at what you actually said, not at how it felt afterwards. Was any of it untrue or unfair? If not, it was not too direct. It was unfamiliar."),
          c("2026-12-04", "Ich habe es nachgelesen. Nichts davon war unwahr. Zwei Sätze würde ich heute ruhiger sagen, aber nicht anders.", "I read it again. None of it was untrue. Two sentences I would say more calmly today, but not differently."),
          a("2026-12-05", "Ruhiger, aber nicht anders: Das ist genau der Unterschied zwischen Ton und Haltung. Die Haltung stimmt.", "More calmly, but not differently: that is exactly the difference between tone and stance. The stance is right."),
        ],
      },
      {
        id: "h3",
        date: "2026-11-25",
        msgs: [
          c("2026-11-25", "Heute war ein schwerer Tag. Ich habe in einer Präsentation die Zahlen verteidigt und mich danach gefragt, warum ich mich überhaupt verteidige.", "Today was a hard day. In a presentation I defended the numbers, and afterwards I wondered why I defend myself at all."),
          a("2026-11-26", "Gute Frage. Schreib dir drei Sätze auf, mit denen du dieselben Zahlen erklärst, ohne sie zu verteidigen.", "Good question. Write down three sentences with which you explain the same numbers without defending them."),
        ],
      },
      {
        id: "h2",
        date: "2026-11-21",
        msgs: [
          c("2026-11-21", "Ich habe mir das Montagsmeeting ausgesucht. Ich habe zum ersten Mal gesagt, dass ich eine Aufgabe nicht übernehme. Niemand hat nachgefragt.", "I chose the Monday meeting. For the first time I said that I would not take on a task. Nobody questioned it."),
          a("2026-11-22", "Was hast du erwartet, dass passiert?", "What did you expect to happen?"),
          c("2026-11-22", "Dass ich mich erklären muss. Dass jemand enttäuscht ist. Stattdessen ging das Meeting einfach weiter.", "That I would have to explain myself. That someone would be disappointed. Instead the meeting simply went on."),
          a("2026-11-23", "Dann hat die Erklärung bisher vor allem dich selbst beruhigt. Behalte das im Blick, wir kommen in der Session darauf zurück.", "Then the explaining has so far mainly reassured you. Keep that in view, we will come back to it in our session."),
        ],
      },
      {
        id: "h1",
        date: "2026-11-16",
        msgs: [
          c("2026-11-16", "Erste Woche nach unserem Auftakt. Ich habe aufgeschrieben, wo ich im Alltag Ja sage, obwohl ich Nein meine. Es sind elf Situationen in fünf Tagen.", "First week after our kickoff. I wrote down where I say yes in daily life although I mean no. Eleven situations in five days."),
          a("2026-11-17", "Elf ist keine Schwäche, elf ist Material. Such dir für diese Woche eine einzige davon aus und ändere nur dort etwas.", "Eleven is not a weakness, eleven is material. Pick a single one for this week and change something only there."),
        ],
      },
    ],
  },
  {
    id: "marie",
    name: "Marie Vogel",
    email: "marie.vogel@example.com",
    programme: "Clarity Intensive",
    start: "2026-12-13",
    end: "2027-01-24",
    status: "active",
    entries: [
      {
        id: "m3",
        date: "2026-12-27",
        msgs: [c("2026-12-27", "Ich habe die Übung aus der Session gemacht und drei Entscheidungen aufgeschrieben, die ich seit Monaten aufschiebe. Die zweite macht mir am meisten Angst.", "I did the exercise from our session and wrote down three decisions I have been putting off for months. The second one frightens me most.")],
      },
      {
        id: "m2",
        date: "2026-12-21",
        msgs: [
          c("2026-12-21", "Ohne „eigentlich“ klingen meine Sätze wie Entscheidungen. Das hat mich erschreckt.", "Without “actually” my sentences sound like decisions. That startled me."),
          a("2026-12-22", "Erschreckt, weil sie stimmen?", "Startled because they are true?"),
          c("2026-12-22", "Ja. Und weil ich sie dann auch umsetzen müsste.", "Yes. And because I would then have to act on them."),
          a("2026-12-23", "Genau dort arbeiten wir weiter. Bring die drei Sätze mit, die dich am meisten erschreckt haben.", "That is exactly where we continue. Bring the three sentences that startled you most."),
        ],
      },
      {
        id: "m1",
        date: "2026-12-15",
        msgs: [
          c("2026-12-15", "Erste Reflexion: Mir ist nach der Session aufgefallen, wie oft ich „eigentlich“ sage, wenn es um meine Wünsche geht.", "First reflection: after the session I noticed how often I say “actually” when it comes to what I want."),
          a("2026-12-16", "Streich das Wort für eine Woche aus deinen Sätzen und schreib mir, was dann übrig bleibt.", "Strike the word from your sentences for a week and write to me what remains."),
        ],
      },
    ],
  },
  {
    id: "johanna",
    name: "Johanna Keller",
    email: "johanna.keller@example.com",
    programme: "Ascendancy",
    start: "2026-10-17",
    end: "2027-04-16",
    status: "active",
    entries: [
      {
        id: "j4",
        date: "2026-12-20",
        msgs: [
          c("2026-12-20", "Die neue Rolle fühlt sich nach drei Wochen weniger fremd an. Ich merke aber, dass ich Entscheidungen noch absichere, die ich längst getroffen habe.", "After three weeks the new role feels less foreign. But I notice that I still seek reassurance for decisions I have long since made."),
          a("2026-12-21", "Beobachte in dieser Woche, bei wem du dich absicherst und was du dir davon erhoffst. Wir nehmen das in der nächsten Session auf.", "This week, watch whose reassurance you seek and what you hope to get from it. We will pick this up in our next session."),
        ],
      },
      {
        id: "j3",
        date: "2026-12-06",
        msgs: [
          c("2026-12-06", "Ich habe meine erste größere Personalentscheidung allein getroffen. Niemand hat sie in Frage gestellt, außer mir.", "I made my first larger staffing decision alone. Nobody questioned it except me."),
          a("2026-12-07", "Was sagt die Stimme, die sie in Frage stellt, und wem gehört sie?", "What does the voice that questions it say, and whose voice is it?"),
          c("2026-12-08", "Sie sagt, ich sei zu schnell gewesen. Sie klingt wie mein früherer Chef.", "It says I was too fast. It sounds like my former boss."),
          a("2026-12-09", "Dann ist es nicht dein Maßstab. Prüfe die Entscheidung an deinem eigenen: War sie vorbereitet und begründet?", "Then it is not your standard. Check the decision against your own: was it prepared and reasoned?"),
        ],
      },
      {
        id: "j2",
        date: "2026-11-14",
        msgs: [
          c("2026-11-14", "Die drei Themen stehen. Bei einem habe ich trotzdem gefragt und mich danach geärgert.", "The three topics are set. On one I asked anyway and was annoyed with myself afterwards."),
          a("2026-11-15", "Der Ärger zeigt dir, dass die Grenze für dich schon gilt. Das ist mehr wert als eine perfekte Woche.", "The annoyance shows you that the boundary already applies for you. That is worth more than a perfect week."),
        ],
      },
      {
        id: "j1",
        date: "2026-10-24",
        msgs: [
          c("2026-10-24", "Zwei Wochen in der neuen Rolle. Ich arbeite mehr als vorher und entscheide weniger.", "Two weeks in the new role. I work more than before and decide less."),
          a("2026-10-25", "Wer entscheidet stattdessen?", "Who decides instead?"),
          c("2026-10-26", "Mein Vorgänger, der noch im Haus ist. Ich frage ihn zu oft.", "My predecessor, who is still in the building. I ask him too often."),
          a("2026-10-27", "Dann leg für dich fest, bei welchen drei Themen du ihn nicht mehr fragst.", "Then decide for yourself on which three topics you no longer ask him."),
        ],
      },
    ],
  },
  {
    id: "sophie",
    name: "Sophie Lindner",
    email: "sophie.lindner@example.com",
    programme: "Clarity Intensive",
    start: "2026-10-24",
    end: "2026-12-05",
    status: "ended",
    entries: [
      {
        id: "s3",
        date: "2026-11-30",
        msgs: [
          c("2026-11-30", "Zum Abschluss: Ich habe die Entscheidung getroffen und sie meinem Team mitgeteilt.", "To close: I have made the decision and told my team."),
          a("2026-12-01", "Das ist ein klarer Abschluss. Danke für dein Vertrauen in den letzten Wochen.", "That is a clear ending. Thank you for your trust over these weeks."),
        ],
      },
      {
        id: "s2",
        date: "2026-11-15",
        msgs: [
          c("2026-11-15", "Wenn ich bleibe, verliere ich die Version von mir, die sich das zugetraut hätte.", "If I stay, I lose the version of me that would have dared to do it."),
          a("2026-11-16", "Das ist ein klarer Satz. Lies ihn morgen früh noch einmal und entscheide dann, ob er stimmt.", "That is a clear sentence. Read it again tomorrow morning and then decide whether it is true."),
        ],
      },
      {
        id: "s1",
        date: "2026-11-01",
        msgs: [
          c("2026-11-01", "Ich stehe vor der Entscheidung, ob ich das Angebot aus Hamburg annehme. Ich drehe mich seit Wochen im Kreis.", "I am facing the decision whether to accept the offer from Hamburg. I have been going in circles for weeks."),
          a("2026-11-02", "Schreib mir auf, was du verlierst, wenn du bleibst. Nicht, was du gewinnst, wenn du gehst.", "Write down for me what you lose if you stay. Not what you gain if you go."),
        ],
      },
    ],
  },
];

export const DEFAULTS = {
  /* Her own welcome text of 14 Dec (English, word for word); German: our suggestion for her approval */
  welcome: {
    de: "Willkommen in deinem Clarity Mirror.\nDies ist dein persönlicher Raum für bewusste Reflexion zwischen unseren Sessions.\nWann immer ein Gedanke, eine emotionale Reaktion, ein wiederkehrendes Muster oder eine Entscheidung auftaucht, darfst du sie hier festhalten.\nDu musst nicht alles durchdacht haben, bevor du es teilst.\nIch reflektiere deine Gedanken persönlich, hinterfrage Perspektiven, wo es nötig ist, und unterstütze dich dabei, mehr Klarheit und Selbstwahrnehmung zu entwickeln.\nThink consciously. Change everything.",
    en: "Welcome to your Clarity Mirror.\nThis is your personal space for conscious reflection between our sessions.\nWhenever a thought, an emotional response, a recurring pattern or a decision arises, you are welcome to capture it here.\nYou don't need to have everything figured out before sharing it.\nI will personally reflect on your thoughts, challenge perspectives where needed and support you in developing greater clarity and self-awareness.\nThink consciously. Change everything.",
  },
  /* Draft from her points of 14 Dec and her offer texts; she sets the final wording */
  guidelines: {
    de: [
      "Dieser Raum ist für deine Reflexionen zwischen unseren Calls. Für Termine und Organisatorisches schreib mir bitte per E-Mail.",
      "Ich lese jede Reflexion selbst und antworte dir persönlich, innerhalb von 48 Std., Montag bis Freitag. Wochenenden und Feiertage zählen nicht.",
      "Für ein Thema, das Priorität hat, nutze deinen Priority Support Slot über WhatsApp Business.",
      "Der Austausch ist schriftlich. Es gibt keine Erreichbarkeit rund um die Uhr.",
      "Je nach Programm kannst du pro Woche eine bestimmte Anzahl neuer Reflexionen beginnen. Bestehende Reflexionen kannst du jederzeit fortsetzen.",
      "Der Clarity Mirror ersetzt keine Therapie und ist kein Kanal für Notfälle.",
      "Dein Zugang gilt für die Dauer unserer Zusammenarbeit. Vorher kannst du alle Reflexionen und Antworten herunterladen.",
    ],
    en: [
      "This space is for your reflections between our calls. For appointments and organisation, please write to me by email.",
      "I read every reflection myself and reply to you personally within 48 hours, Monday to Friday. Weekends and public holidays do not count.",
      "For a matter you want to prioritize, use your Priority Support Slot via WhatsApp Business.",
      "The exchange is in writing. There is no round-the-clock availability.",
      "Depending on your programme, you can start a set number of new reflections per week. You can continue existing reflections at any time.",
      "The Clarity Mirror does not replace therapy and is not a channel for emergencies.",
      "Your access lasts for the duration of our work together. Before it ends, you can download all reflections and replies.",
    ],
  },
  deleteAfterDays: 30,
};
