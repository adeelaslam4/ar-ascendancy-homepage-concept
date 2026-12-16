/* ─── Clarity Mirror: design preview (16 Dec 2026) ─────────────────────────────────────────────
   Sample data and texts for the clickable preview at /clarity-mirror. Nothing here is real:
   the names are invented, nothing is saved, nothing is sent. The texts are placeholders for
   Alina to replace. The real version is a WordPress build (see the brief for Akram and Saad). */

export type Lang = "de" | "en";
export type Bi = string | { de: string; en: string };
export type Entry = { id: string; date: string; text: Bi; reply?: { date: string; text: Bi } };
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
export const DEMO_TODAY = "2026-12-16";
export const PROGRAMMES = ["Clarity Intensive", "Ascent", "Ascendancy"];

export const SEED: Client[] = [
  {
    id: "helena",
    name: "Helena Brandt",
    email: "helena.brandt@example.com",
    programme: "Ascent",
    start: "2026-11-02",
    end: "2027-02-28",
    status: "active",
    entries: [
      {
        id: "h3",
        date: "2026-12-14",
        text: {
          de: "Vor dem Jahresgespräch merke ich, dass ich wieder anfange, mich kleiner zu machen. Ich möchte diesmal mit einer klaren Forderung hineingehen und weiß noch nicht, wie ich sie formuliere.",
          en: "Ahead of my annual review I notice that I am starting to make myself smaller again. This time I want to walk in with a clear demand, and I do not yet know how to phrase it.",
        },
      },
      {
        id: "h2",
        date: "2026-12-03",
        text: {
          de: "Ich habe zum ersten Mal eine Anfrage abgelehnt, ohne mich zu rechtfertigen. Es hat sich falsch und richtig zugleich angefühlt.",
          en: "For the first time I declined a request without justifying myself. It felt wrong and right at the same time.",
        },
        reply: {
          date: "2026-12-04",
          text: {
            de: "Beides darf nebeneinander stehen. Das „falsch“ ist die alte Gewohnheit, das „richtig“ ist deine Entscheidung. Notiere dir, was durch dieses Nein möglich geworden ist.",
            en: "Both can stand side by side. The “wrong” is the old habit, the “right” is your decision. Write down what this no has made possible.",
          },
        },
      },
      {
        id: "h1",
        date: "2026-11-20",
        text: {
          de: "Nach unserer Session habe ich das Gespräch mit meinem Vorstand geführt. Ich war klarer als sonst, aber danach kam sofort der Zweifel, ob ich zu direkt war.",
          en: "After our session I had the conversation with my board. I was clearer than usual, but straight afterwards the doubt came whether I had been too direct.",
        },
        reply: {
          date: "2026-11-21",
          text: {
            de: "Dass der Zweifel erst nach dem Gespräch kam und nicht davor, ist ein Fortschritt. Schau dir an, was du konkret gesagt hast, nicht wie es sich danach angefühlt hat. War etwas davon unwahr oder unfair? Wenn nicht, war es nicht zu direkt, sondern ungewohnt.",
            en: "That the doubt came after the conversation and not before it is progress. Look at what you actually said, not at how it felt afterwards. Was any of it untrue or unfair? If not, it was not too direct. It was unfamiliar.",
          },
        },
      },
    ],
  },
  {
    id: "marie",
    name: "Marie Vogel",
    email: "marie.vogel@example.com",
    programme: "Clarity Intensive",
    start: "2026-12-01",
    end: "2027-01-15",
    status: "active",
    entries: [
      {
        id: "m1",
        date: "2026-12-15",
        text: {
          de: "Ich habe die Übung aus der Session gemacht und drei Entscheidungen aufgeschrieben, die ich seit Monaten aufschiebe. Die zweite macht mir am meisten Angst.",
          en: "I did the exercise from our session and wrote down three decisions I have been putting off for months. The second one frightens me most.",
        },
      },
    ],
  },
  {
    id: "johanna",
    name: "Johanna Keller",
    email: "johanna.keller@example.com",
    programme: "Ascendancy",
    start: "2026-10-05",
    end: "2027-04-04",
    status: "active",
    entries: [
      {
        id: "j1",
        date: "2026-12-08",
        text: {
          de: "Die neue Rolle fühlt sich nach drei Wochen weniger fremd an. Ich merke aber, dass ich Entscheidungen noch absichere, die ich längst getroffen habe.",
          en: "After three weeks the new role feels less foreign. But I notice that I still seek reassurance for decisions I have long since made.",
        },
        reply: {
          date: "2026-12-09",
          text: {
            de: "Beobachte in dieser Woche, bei wem du dich absicherst und was du dir davon erhoffst. Wir nehmen das in der nächsten Session auf.",
            en: "This week, watch whose reassurance you seek and what you hope to get from it. We will pick this up in our next session.",
          },
        },
      },
    ],
  },
  {
    id: "sophie",
    name: "Sophie Lindner",
    email: "sophie.lindner@example.com",
    programme: "Clarity Intensive",
    start: "2026-10-12",
    end: "2026-11-25",
    status: "ended",
    entries: [
      {
        id: "s1",
        date: "2026-11-18",
        text: {
          de: "Zum Abschluss: Ich habe die Entscheidung getroffen und sie meinem Team mitgeteilt.",
          en: "To close: I have made the decision and told my team.",
        },
        reply: {
          date: "2026-11-19",
          text: {
            de: "Das ist ein klarer Abschluss. Danke für dein Vertrauen in den letzten Wochen.",
            en: "That is a clear ending. Thank you for your trust over these weeks.",
          },
        },
      },
    ],
  },
];

export const DEFAULTS = {
  welcome: {
    de: "Willkommen in deinem Clarity Mirror. Dieser Raum gehört nur dir und mir. Schreib hier auf, was dich zwischen unseren Sessions bewegt: unfertig, ehrlich, in deinem Tempo. Ich lese jede Reflexion selbst und antworte dir persönlich.",
    en: "Welcome to your Clarity Mirror. This space belongs only to you and me. Write down what moves you between our sessions: unfinished, honest, at your own pace. I read every reflection myself and reply to you personally.",
  },
  guidelines: {
    de: [
      "Dieser Raum ist für deine Reflexionen zwischen den Sessions. Für Termine und Organisatorisches schreib mir bitte per E-Mail.",
      "Ich antworte dir persönlich. Das braucht manchmal ein paar Tage.",
      "Der Clarity Mirror ersetzt keine Therapie und ist kein Kanal für Notfälle.",
      "Dein Zugang endet mit deinem Programm. Vorher kannst du alle Reflexionen und Antworten herunterladen.",
      "Nur du und ich können diesen Raum sehen.",
    ],
    en: [
      "This space is for your reflections between sessions. For appointments and organisation, please write to me by email.",
      "I reply to you personally. Sometimes that takes a few days.",
      "The Clarity Mirror does not replace therapy and is not a channel for emergencies.",
      "Your access ends with your programme. Before that you can download all reflections and replies.",
      "Only you and I can see this space.",
    ],
  },
  deleteAfterDays: 30,
};

export const STR = {
  de: {
    demoNote: "Design-Vorschau mit erfundenen Beispieldaten. Nichts wird gespeichert oder gesendet.",
    viewClient: "Ansicht Klientin",
    viewAlina: "Ansicht Alina",
    product: "Clarity Mirror",
    loginTitle: "Dein Clarity Mirror",
    loginLead: "Dein geschützter Raum zwischen den Sessions.",
    email: "E-Mail-Adresse",
    password: "Passwort",
    signIn: "Anmelden",
    forgot: "Passwort vergessen?",
    inviteOnly: "Der Zugang ist nur auf persönliche Einladung möglich.",
    loginDemo: "In der Vorschau ist keine Anmeldung nötig. Die Felder sind Beispielwerte.",
    hello: (n: string) => `Guten Tag, ${n}.`,
    accessUntil: (d: string) => `Dein Zugang läuft bis zum ${d}.`,
    guidelines: "Leitlinien",
    exportMine: "Meine Reflexionen herunterladen",
    signOut: "Abmelden",
    welcomeLabel: "Willkommen",
    close: "Schließen",
    composeLabel: "Neue Reflexion",
    composePlaceholder: "Was beschäftigt dich gerade? Schreib in Ruhe. Alina antwortet dir persönlich.",
    send: "Reflexion senden",
    onlyYou: "Nur du und Alina können diesen Raum sehen.",
    history: "Dein Verlauf",
    you: "Deine Reflexion",
    replyFrom: "Antwort von Alina",
    waitingClient: "Alina hat deine Reflexion erhalten. Ihre Antwort folgt.",
    sentToast: "Reflexion gesendet. Alina wird per E-Mail benachrichtigt, ohne deinen Text.",
    exportToast: "In der fertigen Version: Download als PDF.",
    inboxHello: "Guten Tag, Alina.",
    waitingCount: (n: number) =>
      n === 0 ? "Alle Reflexionen sind beantwortet." : n === 1 ? "1 Reflexion wartet auf eine Antwort." : `${n} Reflexionen warten auf eine Antwort.`,
    clients: "Klientinnen",
    newClient: "Neue Klientin",
    settings: "Einstellungen",
    colClient: "Klientin",
    colLast: "Letzter Eintrag",
    colStatus: "Status",
    colAccess: "Zugang",
    stWaiting: "Wartet auf Antwort",
    stAnswered: "Beantwortet",
    stInvited: "Einladung gesendet",
    stPaused: "Pausiert",
    stEnded: "Zugang beendet",
    stEmpty: "Noch kein Eintrag",
    daysLeft: (n: number) => (n === 1 ? "noch 1 Tag" : `noch ${n} Tage`),
    deletionOn: (d: string) => `Löschung am ${d}`,
    back: "Zurück zur Übersicht",
    programme: "Programm",
    replyLabel: "Deine Antwort",
    replyPlaceholder: "Schreib deine persönliche Antwort.",
    sendReply: "Antwort senden",
    replyToast: "Antwort gesendet. Die Klientin wird per E-Mail benachrichtigt, ohne den Text.",
    access: "Zugang",
    start: "Beginn",
    end: "Ende",
    extend: "Um 30 Tage verlängern",
    pause: "Pausieren",
    resume: "Fortsetzen",
    endNow: "Zugang jetzt beenden",
    exportClient: "Verlauf als PDF exportieren",
    remove: "Klientin und Daten löschen",
    removeAsk: "Wirklich alles löschen? Das kann nicht rückgängig gemacht werden.",
    removeYes: "Ja, löschen",
    cancel: "Abbrechen",
    removedToast: "Klientin und alle Texte gelöscht.",
    name: "Name",
    invite: "Einladung senden",
    inviteNote: "Die Klientin erhält eine E-Mail mit einem Link, über den sie ihr Passwort selbst festlegt.",
    invitedToast: "Einladung gesendet.",
    needName: "Bitte Name und E-Mail-Adresse eintragen.",
    setWelcome: "Willkommensnachricht",
    setGuidelines: "Leitlinien (eine pro Zeile)",
    setDelete: "Löschung nach Ende des Zugangs",
    days: "Tage",
    setDeleteNote: "Nach dieser Frist werden alle Reflexionen und Antworten der Klientin automatisch gelöscht.",
    setNotify: "E-Mail an mich, wenn eine Klientin schreibt",
    save: "Speichern",
    savedToast: "Einstellungen gespeichert.",
    noEntries: "Noch keine Reflexion.",
    endedNote: "Der Zugang ist beendet. Der Verlauf kann bis zur Löschung noch exportiert werden.",
    pausedNote: "Der Zugang ist pausiert. Die Klientin kann sich gerade nicht anmelden.",
  },
  en: {
    demoNote: "Design preview with invented sample data. Nothing is saved or sent.",
    viewClient: "Client view",
    viewAlina: "Alina's view",
    product: "Clarity Mirror",
    loginTitle: "Your Clarity Mirror",
    loginLead: "Your protected space between sessions.",
    email: "Email address",
    password: "Password",
    signIn: "Sign in",
    forgot: "Forgot your password?",
    inviteOnly: "Access is by personal invitation only.",
    loginDemo: "No sign-in is needed in this preview. The fields show sample values.",
    hello: (n: string) => `Good day, ${n}.`,
    accessUntil: (d: string) => `Your access runs until ${d}.`,
    guidelines: "Guidelines",
    exportMine: "Download my reflections",
    signOut: "Sign out",
    welcomeLabel: "Welcome",
    close: "Close",
    composeLabel: "New reflection",
    composePlaceholder: "What is on your mind right now? Take your time. Alina replies to you personally.",
    send: "Send reflection",
    onlyYou: "Only you and Alina can see this space.",
    history: "Your history",
    you: "Your reflection",
    replyFrom: "Reply from Alina",
    waitingClient: "Alina has received your reflection. Her reply will follow.",
    sentToast: "Reflection sent. Alina is notified by email, without your text.",
    exportToast: "In the finished version: download as PDF.",
    inboxHello: "Good day, Alina.",
    waitingCount: (n: number) =>
      n === 0 ? "All reflections are answered." : n === 1 ? "1 reflection is waiting for a reply." : `${n} reflections are waiting for a reply.`,
    clients: "Clients",
    newClient: "New client",
    settings: "Settings",
    colClient: "Client",
    colLast: "Last entry",
    colStatus: "Status",
    colAccess: "Access",
    stWaiting: "Waiting for a reply",
    stAnswered: "Answered",
    stInvited: "Invitation sent",
    stPaused: "Paused",
    stEnded: "Access ended",
    stEmpty: "No entry yet",
    daysLeft: (n: number) => (n === 1 ? "1 day left" : `${n} days left`),
    deletionOn: (d: string) => `Deletion on ${d}`,
    back: "Back to the overview",
    programme: "Programme",
    replyLabel: "Your reply",
    replyPlaceholder: "Write your personal reply.",
    sendReply: "Send reply",
    replyToast: "Reply sent. The client is notified by email, without the text.",
    access: "Access",
    start: "Start",
    end: "End",
    extend: "Extend by 30 days",
    pause: "Pause",
    resume: "Resume",
    endNow: "End access now",
    exportClient: "Export history as PDF",
    remove: "Delete client and data",
    removeAsk: "Really delete everything? This cannot be undone.",
    removeYes: "Yes, delete",
    cancel: "Cancel",
    removedToast: "Client and all texts deleted.",
    name: "Name",
    invite: "Send invitation",
    inviteNote: "The client receives an email with a link to set her own password.",
    invitedToast: "Invitation sent.",
    needName: "Please enter a name and an email address.",
    setWelcome: "Welcome message",
    setGuidelines: "Guidelines (one per line)",
    setDelete: "Deletion after access ends",
    days: "days",
    setDeleteNote: "After this period, all reflections and replies of the client are deleted automatically.",
    setNotify: "Email me when a client writes",
    save: "Save",
    savedToast: "Settings saved.",
    noEntries: "No reflection yet.",
    endedNote: "The access has ended. The history can still be exported until deletion.",
    pausedNote: "The access is paused. The client cannot sign in at the moment.",
  },
};
