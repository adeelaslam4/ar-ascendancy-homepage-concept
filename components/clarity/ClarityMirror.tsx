"use client";

/* ─── Clarity Mirror demo, versions 1 and 2 (27 Dec 2026) ──────────────────────────────────────
   One clickable demo for the call with Alina on 28 Dec, held in memory only: no login, no
   database, no email. Same data, texts and behaviour in both versions; only the layout differs.
     Version 1 "calm":  labelled sidebar, a welcome card with Alina's photo beside the text (never
                        over it), round quick actions, a list and a reading pane.
     Version 2 "clear": a framed workspace with a welcome column, tabs on top, a row of cards with
                        the one that needs attention in dark brown, a weekly rhythm and a timeline.
   Her brand only: cream, brown, gold; burgundy just for "Her Ascendancy" and hover. Bodoni Moda for
   headings, Caviar Dreams for labels, Manrope for text, Pinyon Script for "Her Ascendancy" and her
   signature (as on the live site). No text or layer is placed on her photos.
   Phones: one column, a tab bar at the bottom, list and reflection as separate steps. */

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { DEFAULTS, DEMO_TODAY, PROGRAMMES, SEED, isOpen, lastDate, type Bi, type Client, type Entry, type Lang, type Msg } from "@/lib/clarity-demo";
import { UI, type UIStrings } from "@/lib/clarity-ui";

type Stage = "login" | "consent" | "welcome" | "two" | "app";
type Role = "client" | "alina";
type CView = "home" | "reflections" | "guide";
type AView = "home" | "clients" | "new" | "settings";
type Version = 1 | 2;

const V = 9;
const PHOTO = {
  login: `/media/clarity-mirror.jpg?v=${V}`, // her picture for the tool (ClarityMirrorPicture.jpg, 23 Dec)
  alina: `/media/offer-story.jpg?v=${V}`, // welcome page and avatar
  hero: `/media/home-story.jpg?v=${V}`, // client overview: her IMG_0525, her choice of 29 Dec
  studio: `/media/offer-quote.jpg?v=${V}`, // her own overview: a different photo, as she asked on 29 Dec
};
const ME = "helena";
const DEMO_PW = "clarity-demo";
const DEMO_CODE = "482913";
const MAX_FAILS = 5;
/* New reflections per week, per programme (her request of 14 Dec: scope depending on the package).
   A suggestion until she sets the numbers; 0 = no limit. Continuing a reflection does not count. */
const QUOTA: Record<string, number> = { "Clarity Intensive": 2, Ascent: 3, Ascendancy: 4 };
/* Monday of the week of a date */
const weekStart = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  const wd = (d.getUTCDay() + 6) % 7;
  return new Date(d.getTime() - wd * 86400000).toISOString().slice(0, 10);
};

/* ── dates ── */
const DAY = 86400000;
const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
const addDays = (iso: string, n: number) => new Date(toDate(iso).getTime() + n * DAY).toISOString().slice(0, 10);
const daysBetween = (a: string, b: string) => Math.round((toDate(b).getTime() - toDate(a).getTime()) / DAY);
function makeFmt(lang: Lang) {
  const loc = lang === "de" ? "de-DE" : "en-GB";
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, { timeZone: "UTC", ...o });
  const long = f({ day: "numeric", month: "long", year: "numeric" });
  const mid = f({ day: "numeric", month: "long" });
  const short = f({ day: "numeric", month: "short" });
  const wd = f({ weekday: "long", day: "numeric", month: "long" });
  return { long: (i: string) => long.format(toDate(i)), mid: (i: string) => mid.format(toDate(i)), short: (i: string) => short.format(toDate(i)), day: (i: string) => wd.format(toDate(i)) };
}
type Fmt = ReturnType<typeof makeFmt>;

/* ── small helpers ── */
const initials = (n: string) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
const firstName = (n: string) => n.split(/\s+/)[0];
const waiting = (c: Client) => (c.status === "active" || c.status === "paused") && c.entries.some(isOpen);
const latest = (c: Client): Entry | undefined => [...c.entries].sort((x, y) => lastDate(y).localeCompare(lastDate(x)))[0];
const byNewest = (a: Entry, b: Entry) => lastDate(b).localeCompare(lastDate(a));
const progress = (c: Client) => Math.min(100, Math.max(0, (daysBetween(c.start, DEMO_TODAY) / Math.max(1, daysBetween(c.start, c.end))) * 100));
/* Cut a text at a word boundary so previews never stop mid-word */
const excerpt = (s: string, n = 120) => {
  if (s.length <= n) return s;
  const cut = s.slice(0, n);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 40)).replace(/[,.;:]$/, "") + " …";
};

/* ── icons (line, 20 grid) ── */
const ICONS = {
  home: <path d="M3.5 9.2 10 3.8l6.5 5.4V16a.8.8 0 0 1-.8.8h-3.4v-4.6H7.7v4.6H4.3a.8.8 0 0 1-.8-.8V9.2Z" />,
  mirror: (
    <>
      <path d="M10 2.6c3 0 5 2.6 5 6s-2 6-5 6-5-2.6-5-6 2-6 5-6Z" />
      <path d="M10 14.6V18M7 18h6" />
    </>
  ),
  pen: <path d="M12.8 3.6 16.4 7.2 7.6 16H4v-3.6l8.8-8.8ZM11 5.4l3.6 3.6" />,
  book: (
    <>
      <path d="M4 3.5h9.5a2 2 0 0 1 2 2v11H6a2 2 0 0 1-2-2v-11Z" />
      <path d="M4 14.5a2 2 0 0 1 2-2h9.5M7.5 7h5" />
    </>
  ),
  download: <path d="M10 3v9.5m0 0 3.5-3.5M10 12.5 6.5 9M4 16.5h12" />,
  users: (
    <>
      <circle cx="7.5" cy="7" r="2.8" />
      <path d="M2.5 16.5c.4-2.8 2.4-4.3 5-4.3s4.6 1.5 5 4.3" />
      <path d="M13 4.6a2.6 2.6 0 0 1 0 5M15 12.5c1.5.6 2.3 1.9 2.5 3.7" />
    </>
  ),
  invite: (
    <>
      <circle cx="8" cy="7" r="2.8" />
      <path d="M3 16.5c.4-2.8 2.4-4.3 5-4.3 1.2 0 2.3.3 3.1.9M15 11v6M12 14h6" />
    </>
  ),
  gear: (
    <>
      <circle cx="10" cy="10" r="2.6" />
      <path d="M10 2.5v2.2M10 15.3v2.2M2.5 10h2.2M15.3 10h2.2M4.7 4.7l1.6 1.6M13.7 13.7l1.6 1.6M4.7 15.3l1.6-1.6M13.7 6.3l1.6-1.6" />
    </>
  ),
  search: (
    <>
      <circle cx="9" cy="9" r="5.2" />
      <path d="m13 13 4 4" />
    </>
  ),
  out: <path d="M8 3.5H4.5v13H8M12.5 6.5 16 10l-3.5 3.5M16 10H8" />,
  up: <path d="M10 16V4.5m0 0L5.5 9M10 4.5 14.5 9" />,
  ne: <path d="M6 14 14 6M7.5 6H14v6.5" />,
  back: <path d="M12 4.5 6.5 10l5.5 5.5" />,
  next: <path d="M8 4.5 13.5 10 8 15.5" />,
  pause: <path d="M7.5 5v10M12.5 5v10" />,
  play: <path d="M7 4.5v11l8.5-5.5L7 4.5Z" />,
  stop: <rect x="5.5" y="5.5" width="9" height="9" rx="1" />,
  trash: <path d="M4 6h12M8 6V4h4v2M6 6l.7 10.5h6.6L14 6M8.5 9v5M11.5 9v5" />,
  plus: <path d="M10 4v12M4 10h12" />,
  clock: (
    <>
      <circle cx="10" cy="10" r="7" />
      <path d="M10 6v4.3l2.7 1.7" />
    </>
  ),
  cal: (
    <>
      <rect x="3.5" y="4.5" width="13" height="12" rx="2" />
      <path d="M3.5 8.5h13M7 3v3M13 3v3" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="9" width="11" height="7.5" rx="1.5" />
      <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="4.5" width="14" height="11" rx="1.8" />
      <path d="m3.5 5.5 6.5 5 6.5-5" />
    </>
  ),
};
type IconName = keyof typeof ICONS;
function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

/* Writing box: kept outside the main component so typing never loses focus on re-render */
function Composer({ id, placeholder, label, hint, onSend }: { id: string; placeholder: string; label: string; hint: string; onSend: (s: string) => void }) {
  const [text, setText] = useState("");
  return (
    <form
      className="cmx-composer"
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onSend(text.trim());
        setText("");
      }}
    >
      <textarea id={id} value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} rows={4} aria-label={placeholder} />
      <div className="cmx-composer-row">
        <span className="cmx-quiet">{hint}</span>
        <button type="submit" className="cmx-btn" disabled={!text.trim()}>
          {label}
          <Icon name="up" size={15} />
        </button>
      </div>
    </form>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════════════════════ */

export default function ClarityMirror({ version }: { version: Version }) {
  const [lang, setLang] = useState<Lang>("de");
  const [stage, setStage] = useState<Stage>("login");
  const [role, setRole] = useState<Role>("client");
  const [cView, setCView] = useState<CView>("home");
  const [aView, setAView] = useState<AView>("home");
  const [clients, setClients] = useState<Client[]>(SEED);
  const [entryId, setEntryId] = useState<string | null>(null); // client: open reflection, "new" = writing
  const [clientId, setClientId] = useState<string | null>(null); // Alina: open client
  const [open, setOpen] = useState(false); // phones: reading pane shown instead of the list
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");
  const [consented, setConsented] = useState(false);
  const [consentErr, setConsentErr] = useState(false);
  const [askDelete, setAskDelete] = useState(false);
  const [printId, setPrintId] = useState<string | null>(null);
  const [welcome, setWelcome] = useState<Bi>(DEFAULTS.welcome);
  const [guides, setGuides] = useState<string[] | null>(null);
  const [deleteAfter, setDeleteAfter] = useState(DEFAULTS.deleteAfterDays);
  const [seenWelcome, setSeenWelcome] = useState(false);
  const [aliAuthed, setAliAuthed] = useState(false);
  const [pw, setPw] = useState(DEMO_PW);
  const [fails, setFails] = useState(0);
  const [code, setCode] = useState(DEMO_CODE);
  const [codeErr, setCodeErr] = useState(false);
  const [simEnd, setSimEnd] = useState(false);
  const [quota, setQuota] = useState<Record<string, number>>(QUOTA);
  const [client2fa, setClient2fa] = useState<"optional" | "required">("optional");

  const t = UI[lang];
  const fmt = useMemo(() => makeFmt(lang), [lang]);
  const tx = (v: Bi) => (typeof v === "string" ? v : v[lang]);
  const me = clients.find((c) => c.id === ME) ?? clients[0];
  const guideList = guides ?? DEFAULTS.guidelines[lang];

  /* ?lang=en from the "Client Login" link on the English pages */
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("lang") === "en") setLang("en");
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 4200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const reset = () => {
    setQuery("");
    setFilter("all");
    setAskDelete(false);
    setOpen(false);
  };
  const goC = (v: CView, entry: string | null = null) => {
    reset();
    setRole("client");
    setStage("app");
    setCView(v);
    setEntryId(entry);
    if (entry) setOpen(true);
    top();
  };
  const goA = (v: AView, client: string | null = null, authed = aliAuthed) => {
    reset();
    setRole("alina");
    setAView(v);
    setClientId(client);
    if (!authed) {
      setFails(0);
      setPw(DEMO_PW);
      setCode(DEMO_CODE);
      setStage("login");
      top();
      return;
    }
    setStage("app");
    setAView(v);
    setClientId(client);
    if (client) setOpen(true);
    top();
  };
  const patch = (id: string, fn: (c: Client) => Client) => setClients((l) => l.map((c) => (c.id === id ? fn(c) : c)));
  const add = (cid: string, eid: string | null, msg: Msg) =>
    patch(cid, (c) => {
      if (!eid) return { ...c, entries: [{ id: `n${Date.now()}`, date: msg.date, msgs: [msg] }, ...c.entries] };
      return { ...c, entries: c.entries.map((e) => (e.id === eid ? { ...e, msgs: [...e.msgs, msg] } : e)) };
    });
  const printHistory = (id: string) => {
    setPrintId(id);
    setToast(t.printToast);
    window.setTimeout(() => window.print(), 250);
  };

  /* ── derived ── */
  const myEntries = [...me.entries].sort(byNewest);
  const unreadReply = myEntries.find((e) => e.msgs[e.msgs.length - 1].from === "a");
  /* The demo switch "5 days before end" shows what a client sees in her last days */
  const meLeft = simEnd ? 5 : Math.max(0, daysBetween(DEMO_TODAY, me.end));
  const meEnd = simEnd ? addDays(DEMO_TODAY, 5) : me.end;
  const usedThisWeek = (c: Client) => c.entries.filter((e) => e.date >= weekStart(DEMO_TODAY)).length;
  const limitOf = (c: Client) => quota[c.programme] ?? 0;
  const quotaFull = (c: Client) => limitOf(c) > 0 && usedThisWeek(c) >= limitOf(c);
  const quotaText = (c: Client) => (limitOf(c) > 0 ? t.quotaOf(usedThisWeek(c), limitOf(c)) : t.quotaFree);
  const active = clients.filter((c) => c.status === "active" || c.status === "paused");
  const waitingList = clients.filter(waiting).sort((a, b) => lastDate(latest(a)!).localeCompare(lastDate(latest(b)!)));
  const endingSoon = active.filter((c) => daysBetween(DEMO_TODAY, c.end) <= 30);
  /* Every open reflection, longest waiting first */
  const openEntries = active
    .flatMap((c) => c.entries.filter(isOpen).map((e) => ({ c, e })))
    .sort((x, y) => lastDate(x.e).localeCompare(lastDate(y.e)));
  const statusOf = (c: Client) =>
    c.status === "ended" ? t.stEnded : c.status === "paused" ? t.stPaused : c.status === "invited" ? t.stInvited : !c.entries.length ? t.stEmpty : waiting(c) ? t.stWaiting : t.stAnswered;
  const statusTone = (c: Client) => (c.status === "ended" ? "muted" : c.status === "paused" || c.status === "invited" ? "soft" : waiting(c) ? "dark" : "line");

  /* ════ pieces ════ */

  const Pill = ({ tone, children }: { tone: string; children: React.ReactNode }) => <span className={`cmx-pill is-${tone}`}>{children}</span>;

  const Chips = ({ items }: { items: [string, string][] }) => (
    <div className="cmx-chips" role="group">
      {items.map(([k, l]) => (
        <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>
          {l}
        </button>
      ))}
    </div>
  );

  const Search = ({ label }: { label: string }) => (
    <label className="cmx-search">
      <Icon name="search" size={16} />
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={label} aria-label={label} />
    </label>
  );

  const Avatar = ({ c, size = "md" }: { c?: Client; size?: "sm" | "md" | "lg" }) =>
    c ? (
      <span className={`cmx-av is-${size}`} aria-hidden="true">
        {initials(c.name)}
      </span>
    ) : (
      <span className={`cmx-av is-${size} is-photo`} aria-hidden="true">
        <Image src={PHOTO.alina} alt="" width={160} height={160} unoptimized />
      </span>
    );

  const Message = ({ m, mine }: { m: Msg; mine: "c" | "a" }) => {
    const fromAlina = m.from === "a";
    const who = fromAlina ? (mine === "a" ? t.yourReply : t.replyFromAlina) : mine === "c" ? t.you : t.reflectionOf(fmt.mid(m.date)).split(" ")[0];
    return (
      <article className={fromAlina ? "cmx-msg is-alina" : "cmx-msg"}>
        <p className="cmx-msg-meta">
          {fromAlina ? who : mine === "c" ? t.you : firstName(clients.find((c) => c.entries.some((e) => e.msgs.includes(m)))?.name ?? "")}
          <span>{fmt.mid(m.date)}</span>
        </p>
        <p className={fromAlina ? "cmx-msg-text is-serif" : "cmx-msg-text"}>{tx(m.text)}</p>
        {fromAlina && (
          <p className="cmx-sign script" aria-hidden="true">
            Alina
          </p>
        )}
      </article>
    );
  };

  const Thread = ({ e, mine }: { e: Entry; mine: "c" | "a" }) => (
    <div className="cmx-thread">
      {e.msgs.map((m, i) => (
        <Message key={i} m={m} mine={mine} />
      ))}
    </div>
  );

  /* A reflection in a list */
  const EntryRow = ({ e, current }: { e: Entry; current: boolean }) => {
    const openE = isOpen(e);
    const firstC = e.msgs.find((m) => m.from === "c") ?? e.msgs[0];
    return (
      <button type="button" className="cmx-row" aria-current={current || undefined} onClick={() => goC("reflections", e.id)}>
        <span className="cmx-row-top">
          <span className="cmx-date">
            <Icon name="cal" size={14} />
            {fmt.long(e.date)}
          </span>
          <Pill tone={openE ? "gold" : "line"}>{openE ? t.stOpen : t.stAnswered}</Pill>
        </span>
        <span className="cmx-row-text">{excerpt(tx(firstC.text), 110)}</span>
        <span className="cmx-quiet">{t.msgCount(e.msgs.length)}</span>
      </button>
    );
  };

  /* A client in a list */
  const ClientRow = ({ c, current }: { c: Client; current: boolean }) => {
    const l = latest(c);
    return (
      <button type="button" className="cmx-row is-client" aria-current={current || undefined} onClick={() => goA("clients", c.id)}>
        <span className="cmx-row-top">
          <span className="cmx-who">
            <Avatar c={c} size="sm" />
            <span>
              <strong>{c.name}</strong>
              <span className="cmx-quiet">{c.programme}</span>
            </span>
          </span>
          <Pill tone={statusTone(c)}>{statusOf(c)}</Pill>
        </span>
        {l ? <span className="cmx-row-text">{excerpt(tx(l.msgs[l.msgs.length - 1].text), 96)}</span> : <span className="cmx-row-text cmx-quiet">{t.noEntries}</span>}
        <span className="cmx-bar" aria-hidden="true">
          <span style={{ width: `${progress(c)}%` }} />
        </span>
      </button>
    );
  };

  /* ── Client: access, own, guidelines ── */
  const AccessCard = () => (
    <section className="cmx-card">
      <h2 className="cmx-h3">
        <Icon name="clock" />
        {t.accessTitle}
      </h2>
      <div className="cmx-access">
        <p className="cmx-num">{meLeft}</p>
        <p>
          {t.daysWord(meLeft)} {t.remaining}
          <br />
          <span className="cmx-quiet">{t.until(fmt.long(meEnd))}</span>
        </p>
      </div>
      <span className="cmx-bar is-wide" aria-hidden="true">
        <span style={{ width: `${simEnd ? 96 : progress(me)}%` }} />
      </span>
      <dl className="cmx-facts">
        <div>
          <dt>{t.quotaTitle}</dt>
          <dd>{quotaText(me)}</dd>
        </div>
        <div>
          <dt>{t.programme}</dt>
          <dd>{me.programme}</dd>
        </div>
        <div>
          <dt>{t.start}</dt>
          <dd>{fmt.long(me.start)}</dd>
        </div>
      </dl>
    </section>
  );
  const OwnCard = () => (
    <section className="cmx-card is-dark">
      <h2 className="cmx-h3">
        <Icon name="download" />
        {t.ownTitle}
      </h2>
      <p>{t.ownLead}</p>
      <button type="button" className="cmx-btn is-light" onClick={() => printHistory(me.id)}>
        {t.download}
        <Icon name="ne" size={15} />
      </button>
    </section>
  );
  const GuideCard = () => (
    <section className="cmx-card">
      <h2 className="cmx-h3">
        <Icon name="book" />
        {t.guideTitle}
      </h2>
      <p className="cmx-quiet">{t.guideLead}</p>
      <ul className="cmx-list">
        {guideList.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>
    </section>
  );

  /* ── Version 2: rhythm and timeline ── */
  const Rhythm = ({ forAlina }: { forAlina: boolean }) => {
    const weeksFor = (c: Client, from: string, n: number) =>
      Array.from({ length: n }, (_, w) => {
        const a = addDays(from, w * 7);
        const b = addDays(a, 7);
        const future = a > DEMO_TODAY;
        const count = c.entries.flatMap((e) => e.msgs).filter((m) => m.from === "c" && m.date >= a && m.date < b).length;
        return { future, count, a };
      });
    const Dot = ({ count, future }: { count: number; future: boolean }) => <span className={`cmx-dot ${future ? "is-later" : count >= 2 ? "is-more" : count === 1 ? "is-one" : ""}`} />;
    const from8 = addDays(DEMO_TODAY, -55);
    const rows = forAlina ? active.map((c) => ({ c, weeks: weeksFor(c, from8, 8) })) : [{ c: me, weeks: weeksFor(me, me.start, Math.ceil(daysBetween(me.start, me.end) / 7)) }];
    return (
      <section className="cmx-panel">
        <header className="cmx-panel-head">
          <div>
            <h2 className="cmx-h2">{forAlina ? t.rhythmTitleA : t.rhythmTitle}</h2>
            <p className="cmx-quiet">{forAlina ? t.rhythmLeadA : t.rhythmLead}</p>
          </div>
        </header>
        <div className="cmx-rhythm">
          {!forAlina && (
            <p className="cmx-big">
              {me.entries.flatMap((e) => e.msgs).filter((m) => m.from === "c").length}
              <span>{t.weekOf(Math.min(rows[0].weeks.length, Math.floor(daysBetween(me.start, DEMO_TODAY) / 7) + 1), rows[0].weeks.length)}</span>
            </p>
          )}
          <ul className="cmx-legend">
            <li>
              <span className="cmx-dot" />
              {t.legNone}
            </li>
            <li>
              <span className="cmx-dot is-one" />
              {t.legOne}
            </li>
            <li>
              <span className="cmx-dot is-more" />
              {t.legMore}
            </li>
            {!forAlina && (
              <li>
                <span className="cmx-dot is-later" />
                {t.legLater}
              </li>
            )}
          </ul>
          <div className="cmx-grid" style={{ ["--cols" as string]: rows[0].weeks.length }}>
            {rows.map(({ c, weeks }) => (
              <div key={c.id} className="cmx-grid-row">
                {forAlina && <span className="cmx-grid-name">{firstName(c.name)}</span>}
                {weeks.map((w, i) => (
                  <Dot key={i} count={w.count} future={w.future} />
                ))}
              </div>
            ))}
            <div className="cmx-grid-row is-axis">
              {forAlina && <span className="cmx-grid-name" />}
              {rows[0].weeks.map((w, i) => (
                <span key={i}>{forAlina ? fmt.short(w.a).replace(".", "") : t.wk(i + 1)}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };

  const Timeline = ({ forAlina }: { forAlina: boolean }) => {
    if (!forAlina) {
      const del = addDays(me.end, deleteAfter);
      const span = daysBetween(me.start, del);
      const at = (d: string) => `${(daysBetween(me.start, d) / span) * 100}%`;
      const marks: [string, string, string][] = [
        [t.tlStart, me.start, "start"],
        [t.tlToday, DEMO_TODAY, "today"],
        [t.tlEnd, me.end, "end"],
        [t.tlDelete, del, "del"],
      ];
      return (
        <section className="cmx-panel">
          <header className="cmx-panel-head">
            <div>
              <h2 className="cmx-h2">{t.timelineTitle}</h2>
              <p className="cmx-quiet">
                {me.programme} · {t.daysLeft(meLeft)}
              </p>
            </div>
          </header>
          <div className="cmx-tl">
            <div className="cmx-tl-track">
              <span className="cmx-tl-fill" style={{ width: at(DEMO_TODAY) }} />
              <span className="cmx-tl-after" style={{ left: at(me.end) }} />
              {marks.map(([l, d, k]) => (
                <span key={k} className={`cmx-tl-mark is-${k}`} style={{ left: at(d) }} />
              ))}
            </div>
            <ol className="cmx-tl-list">
              {marks.map(([l, d, k]) => (
                <li key={k} className={`is-${k}`}>
                  <span className={`cmx-tl-key is-${k}`} />
                  <span className="cmx-quiet">{l}</span>
                  <strong>{fmt.mid(d)}</strong>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    }
    const span = 45;
    const items = [
      ...active.map((c) => ({ id: c.id, name: c.name, d: c.end, kind: "end" as const })),
      ...clients.filter((c) => c.status === "ended").map((c) => ({ id: c.id, name: c.name, d: addDays(c.end, deleteAfter), kind: "del" as const })),
    ]
      .filter((x) => daysBetween(DEMO_TODAY, x.d) >= 0 && daysBetween(DEMO_TODAY, x.d) <= span)
      .sort((a, b) => a.d.localeCompare(b.d));
    const ticks = [0, 14, 28, 42].map((n) => addDays(DEMO_TODAY, n));
    const at = (d: string) => Math.min(100, (daysBetween(DEMO_TODAY, d) / span) * 100);
    return (
      <section className="cmx-panel">
        <header className="cmx-panel-head">
          <div>
            <h2 className="cmx-h2">{t.timelineTitleA}</h2>
            <p className="cmx-quiet">
              {fmt.mid(DEMO_TODAY)} {lang === "de" ? "bis" : "to"} {fmt.mid(addDays(DEMO_TODAY, span))}
            </p>
          </div>
        </header>
        <div className="cmx-sched">
          <div className="cmx-sched-axis">
            {ticks.map((d) => (
              <span key={d} style={{ left: `${at(d)}%` }}>
                {fmt.short(d).replace(".", "")}
              </span>
            ))}
          </div>
          <div className="cmx-sched-rows">
            {ticks.map((d) => (
              <span key={d} className="cmx-sched-line" style={{ left: `${at(d)}%` }} />
            ))}
            {items.length === 0 && <p className="cmx-quiet">{t.nobody}</p>}
            {items.map((x) => (
              <div key={x.id + x.kind} className="cmx-sched-row">
                <button
                  type="button"
                  className={`cmx-sched-item is-${x.kind}${x.kind === "end" && daysBetween(DEMO_TODAY, x.d) <= 30 ? " is-soon" : ""}`}
                  style={{ left: `min(${at(x.d)}%, calc(100% - 11rem))` }}
                  onClick={() => goA("clients", x.id)}
                >
                  <strong>{x.name}</strong>
                  <span>{x.kind === "end" ? t.tlEnds(fmt.mid(x.d)) : t.tlDeletes(fmt.mid(x.d))}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  /* Emails to one client: what is sent when, and exactly what it says (never the reflection text) */
  const Mails = ({ c }: { c: Client }) => {
    const first = firstName(c.name);
    const del = addDays(c.end, deleteAfter);
    const rem = addDays(c.end, -5);
    const when = (d: string) => (d <= DEMO_TODAY ? t.mailSent(fmt.mid(d)) : t.mailPlanned(fmt.mid(d)));
    const items: [string, string, string, string][] = [
      [t.mailInvite, when(c.start), t.mInviteS, t.mInviteB],
      [t.mailReply, t.mailEach, t.mReplyS, t.mReplyB],
      [t.mailReminder, when(rem), t.mRemS, t.mRemB(fmt.long(c.end))],
      [t.mailEnded, when(c.end), t.mEndS, t.mEndB(fmt.long(del))],
    ];
    return (
      <section className="cmx-mails">
        <h3 className="cmx-h3">
          <Icon name="mail" />
          {t.mailsTitle}
        </h3>
        <p className="cmx-quiet">{t.mailsLead}</p>
        {items.map(([name, status, subj, body]) => (
          <details key={name} className="cmx-entry">
            <summary>
              <span className="cmx-date">{name}</span>
              <span className="cmx-quiet">{status}</span>
              <Icon name="next" size={15} />
            </summary>
            <div className="cmx-mail">
              <p className="cmx-mail-subj">
                <span>{t.mailSubject}:</span> {subj}
              </p>
              <p>{t.hi(first)}</p>
              <p>{body}</p>
              <p className="cmx-sign script">{t.signature}</p>
              <p className="cmx-quiet">A.R. ASCENDANCY · office@ar-ascendancy.com</p>
            </div>
          </details>
        ))}
      </section>
    );
  };

  /* Shown to the client in her last 5 days (her request: download before access ends) */
  const EndBanner = () =>
    role === "client" && meLeft <= 5 ? (
      <section className="cmx-banner" role="status">
        <Icon name="clock" size={20} />
        <div>
          <p className="cmx-h3">{t.endSoon(meLeft)}</p>
          <p>{t.endSoonLead}</p>
        </div>
        <button type="button" className="cmx-btn is-light" onClick={() => printHistory(me.id)}>
          {t.download}
          <Icon name="download" size={15} />
        </button>
      </section>
    ) : null;

  /* ════ screens: client ════ */

  const ClientHome = () => {
    const replyMsg = unreadReply ? unreadReply.msgs[unreadReply.msgs.length - 1] : undefined;
    if (version === 1)
      return (
        <div className="cmx-page">
          <header className="cmx-hello">
            <p className="cmx-quiet">{t.todayIs(fmt.day(DEMO_TODAY))}</p>
            <h1 className="cmx-h1">{t.hello(firstName(me.name))}</h1>
          </header>
          <section className="cmx-hero">
            <div className="cmx-hero-text">
              <p className="cmx-kicker">{replyMsg ? t.heroNewReply : t.heroQuiet}</p>
              {replyMsg && unreadReply ? (
                <>
                  <blockquote className="cmx-hero-quote">{excerpt(tx(replyMsg.text), 150)}</blockquote>
                  <p className="cmx-quiet">{t.heroFrom(fmt.mid(unreadReply.date))}</p>
                  <button type="button" className="cmx-btn" onClick={() => goC("reflections", unreadReply.id)}>
                    {t.heroRead}
                    <Icon name="ne" size={15} />
                  </button>
                </>
              ) : (
                <>
                  <p className="cmx-hero-quote">{t.heroQuietLead}</p>
                  <button type="button" className="cmx-btn" onClick={() => goC("reflections", "new")}>
                    {t.heroWrite}
                    <Icon name="ne" size={15} />
                  </button>
                </>
              )}
            </div>
            <figure className="cmx-hero-photo">
              <Image src={PHOTO.hero} alt="Alina Rogall" width={900} height={1100} unoptimized />
            </figure>
          </section>
          <nav className="cmx-quick" aria-label={t.menu}>
            {(
              [
                ["pen", t.qaNew, () => goC("reflections", "new")],
                ["mirror", t.qaHistory, () => goC("reflections")],
                ["book", t.qaGuide, () => goC("guide")],
                ["download", t.qaPdf, () => printHistory(me.id)],
              ] as [IconName, string, () => void][]
            ).map(([i, l, fn]) => (
              <button key={l} type="button" onClick={fn}>
                <span>
                  <Icon name={i} size={20} />
                </span>
                {l}
              </button>
            ))}
          </nav>
          <div className="cmx-cols">
            <section className="cmx-card">
              <header className="cmx-card-head">
                <h2 className="cmx-h3">
                  <Icon name="mirror" />
                  {t.recentTitle}
                </h2>
                <button type="button" className="cmx-link" onClick={() => goC("reflections")}>
                  {t.seeAll}
                </button>
              </header>
              <div className="cmx-rows">
                {myEntries.slice(0, 3).map((e) => (
                  <EntryRow key={e.id} e={e} current={false} />
                ))}
              </div>
            </section>
            <div className="cmx-stack">
              <AccessCard />
              <OwnCard />
            </div>
          </div>
        </div>
      );
    /* Version 2 */
    const shown = myEntries.filter((e) => filter === "all" || (filter === "open" ? isOpen(e) : !isOpen(e))).slice(0, 3);
    const highlight = shown.find(isOpen)?.id ?? shown[0]?.id;
    return (
      <div className="cmx-page">
        <header className="cmx-phone-hello">
          <p>
            {t.welcomeBack} <em>{firstName(me.name)}</em>
          </p>
          <span className="cmx-quiet">{fmt.long(DEMO_TODAY)}</span>
        </header>
        <section className="cmx-panel is-lead">
          <header className="cmx-panel-head">
            <h1 className="cmx-h2 is-lg">{t.reflectionsTitle}</h1>
            <div className="cmx-head-tools">
              <Chips
                items={[
                  ["all", t.fAll],
                  ["open", t.fOpen],
                  ["answered", t.fAnswered],
                ]}
              />
              <button type="button" className="cmx-btn is-soft" onClick={() => goC("reflections", "new")}>
                <Icon name="plus" size={15} />
                {t.navNew}
              </button>
            </div>
          </header>
          <div className="cmx-cards">
            {shown.map((e) => {
              const firstC = e.msgs.find((m) => m.from === "c") ?? e.msgs[0];
              return (
                <button key={e.id} type="button" className={`cmx-tile ${e.id === highlight ? "is-dark" : ""}`} onClick={() => goC("reflections", e.id)}>
                  <span className="cmx-tile-top">
                    <span className="cmx-date">
                      <Icon name="cal" size={14} />
                      {fmt.long(e.date)}
                    </span>
                    <span className="cmx-round">
                      <Icon name="ne" size={14} />
                    </span>
                  </span>
                  <span className="cmx-tile-text">{excerpt(tx(firstC.text), 90)}</span>
                  <span className="cmx-tile-pills">
                    <Pill tone={isOpen(e) ? "gold" : "line"}>{isOpen(e) ? t.stOpen : t.stAnswered}</Pill>
                    <Pill tone="soft">{t.msgCount(e.msgs.length)}</Pill>
                  </span>
                </button>
              );
            })}
            {shown.length === 0 && <p className="cmx-quiet">{t.noResults}</p>}
          </div>
        </section>
        <div className="cmx-cols is-even">
          <Rhythm forAlina={false} />
          <Timeline forAlina={false} />
        </div>
      </div>
    );
  };

  const ClientReflections = () => {
    const q = query.trim().toLowerCase();
    const list = myEntries
      .filter((e) => filter === "all" || (filter === "open" ? isOpen(e) : !isOpen(e)))
      .filter((e) => !q || e.msgs.some((m) => tx(m.text).toLowerCase().includes(q)));
    const current = entryId === "new" ? null : myEntries.find((e) => e.id === entryId) ?? myEntries[0];
    const writing = entryId === "new" || !current;
    return (
      <div className="cmx-split" data-open={open}>
        <section className="cmx-split-list">
          <header className="cmx-split-head">
            <h1 className="cmx-h2">{t.reflectionsTitle}</h1>
            <button type="button" className="cmx-btn is-soft" onClick={() => goC("reflections", "new")}>
              <Icon name="plus" size={15} />
              {t.navNew}
            </button>
          </header>
          {Search({ label: t.searchMine })}
          <Chips
            items={[
              ["all", t.fAll],
              ["open", t.fOpen],
              ["answered", t.fAnswered],
            ]}
          />
          <div className="cmx-rows">
            {list.map((e) => (
              <EntryRow key={e.id} e={e} current={!writing && e.id === current?.id} />
            ))}
            {list.length === 0 && <p className="cmx-quiet">{t.noResults}</p>}
          </div>
        </section>
        <section className="cmx-split-pane" aria-live="polite">
          <button type="button" className="cmx-back" onClick={() => setOpen(false)}>
            <Icon name="back" size={16} />
            {t.back}
          </button>
          {writing ? (
            <div className="cmx-write">
              <p className="cmx-kicker">{t.navNew}</p>
              <h2 className="cmx-h1 is-pane">{t.composeNewTitle}</h2>
              <p className="cmx-quiet">{t.composeNewLead}</p>
              <p className="cmx-quota">
                <Icon name="cal" size={15} />
                <span>
                  <strong>{t.quotaTitle}:</strong> {quotaText(me)}. {limitOf(me) > 0 && t.quotaNote}
                </span>
              </p>
              {quotaFull(me) ? (
                <p className="cmx-note is-strong">
                  <Icon name="clock" size={16} />
                  {t.quotaReached}
                </p>
              ) : (
                <Composer
                  hint={t.hintClient}
                  id="cmx-new"
                  placeholder={t.composeNew}
                  label={t.send}
                  onSend={(s) => {
                    add(me.id, null, { from: "c", date: DEMO_TODAY, text: s });
                    setEntryId(null);
                    setToast(t.sentToast);
                  }}
                />
              )}
            </div>
          ) : (
            <div className="cmx-read">
              <header className="cmx-read-head">
                <div>
                  <p className="cmx-kicker">{me.programme}</p>
                  <h2 className="cmx-h1 is-pane">{t.reflectionOf(fmt.long(current.date))}</h2>
                </div>
                <Pill tone={isOpen(current) ? "gold" : "line"}>{isOpen(current) ? t.stOpen : t.stAnswered}</Pill>
              </header>
              <Thread e={current} mine="c" />
              {isOpen(current) && (
                <p className="cmx-note">
                  <Icon name="clock" size={16} />
                  {t.waitingNote}
                </p>
              )}
              <Composer
                hint={t.hintClient}
                id="cmx-cont"
                placeholder={t.composeContinue}
                label={t.send}
                onSend={(s) => {
                  add(me.id, current.id, { from: "c", date: DEMO_TODAY, text: s });
                  setToast(t.sentToast);
                }}
              />
            </div>
          )}
        </section>
      </div>
    );
  };

  const ClientGuide = () => (
    <div className="cmx-page">
      <header className="cmx-hello">
        <p className="cmx-kicker">{t.claimTag}</p>
        <h1 className="cmx-h1">{t.guideTitle}</h1>
      </header>
      <div className="cmx-cols">
        <div className="cmx-stack">
          <section className="cmx-card">
            <div className="cmx-welcome is-plain">
              <Avatar />
              <div>
                <p className="cmx-msg-meta">{t.alina}</p>
                <p className="cmx-msg-text is-serif">{tx(welcome)}</p>
                <p className="cmx-sign script" aria-hidden="true">
                  Alina
                </p>
              </div>
            </div>
          </section>
          <GuideCard />
        </div>
        <div className="cmx-stack">
          <AccessCard />
          <OwnCard />
        </div>
      </div>
    </div>
  );

  /* ════ screens: Alina ════ */

  const AlinaHome = () => {
    const first = waitingList[0];
    const firstE = first ? [...first.entries].reverse().find(isOpen) : undefined;
    if (version === 1)
      return (
        <div className="cmx-page">
          <header className="cmx-hello">
            <p className="cmx-quiet">{t.todayIs(fmt.day(DEMO_TODAY))}</p>
            <h1 className="cmx-h1">{t.helloAlina}</h1>
          </header>
          <section className="cmx-hero">
            <div className="cmx-hero-text">
              <p className="cmx-kicker">{first ? t.heroWaitingKicker : t.heroAllDone}</p>
              {first && firstE ? (
                <>
                  <h2 className="cmx-hero-title">{t.heroWaiting(waitingList.length)}</h2>
                  <p className="cmx-hero-sub">
                    <strong>{first.name}</strong> · {first.programme} · {fmt.mid(lastDate(firstE))}
                  </p>
                  <blockquote className="cmx-hero-quote is-small">{excerpt(tx(firstE.msgs[firstE.msgs.length - 1].text), 140)}</blockquote>
                  <button type="button" className="cmx-btn" onClick={() => goA("clients", first.id)}>
                    {t.heroAnswer}
                    <Icon name="ne" size={15} />
                  </button>
                </>
              ) : (
                <p className="cmx-hero-quote">{t.heroAllDoneLead}</p>
              )}
            </div>
            <figure className="cmx-hero-photo">
              <Image src={PHOTO.studio} alt="Alina Rogall" width={900} height={1100} unoptimized />
            </figure>
          </section>
          <nav className="cmx-quick" aria-label={t.menu}>
            {(
              [
                ["pen", t.qaAnswer, () => goA("clients", first?.id ?? null)],
                ["users", t.qaClients, () => goA("clients")],
                ["invite", t.qaInvite, () => goA("new")],
                ["gear", t.qaSettings, () => goA("settings")],
              ] as [IconName, string, () => void][]
            ).map(([i, l, fn]) => (
              <button key={l} type="button" onClick={fn}>
                <span>
                  <Icon name={i} size={20} />
                </span>
                {l}
              </button>
            ))}
          </nav>
          <div className="cmx-cols">
            <div className="cmx-stack">
              {/* Every reflection that waits for her, at a glance (taken over from version 2, her wish of 29 Dec) */}
              <section className="cmx-panel is-lead">
                <header className="cmx-panel-head">
                  <h2 className="cmx-h2">
                    {t.waitingTitle} <span className="cmx-count">{openEntries.length}</span>
                  </h2>
                  <button type="button" className="cmx-link" onClick={() => goA("clients")}>
                    {t.seeAll}
                  </button>
                </header>
                <div className="cmx-cards is-auto">
                  {openEntries.map(({ c, e }, i) => {
                    const lastC = [...e.msgs].reverse().find((m) => m.from === "c") ?? e.msgs[e.msgs.length - 1];
                    return (
                      <button key={e.id} type="button" className={`cmx-tile ${i === 0 ? "is-dark" : ""}`} onClick={() => goA("clients", c.id)}>
                        <span className="cmx-tile-top">
                          <span className="cmx-who">
                            <Avatar c={c} size="sm" />
                            <span>
                              <strong>{c.name}</strong>
                              <span className="cmx-quiet">{c.programme}</span>
                            </span>
                          </span>
                          <span className="cmx-round">
                            <Icon name="ne" size={14} />
                          </span>
                        </span>
                        <span className="cmx-tile-text">{excerpt(tx(lastC.text), 96)}</span>
                        <span className="cmx-tile-pills">
                          <Pill tone={i === 0 ? "gold" : "dark"}>{t.stWaiting}</Pill>
                          <Pill tone="soft">{fmt.mid(lastDate(e))}</Pill>
                        </span>
                      </button>
                    );
                  })}
                  {openEntries.length === 0 && <p className="cmx-quiet">{t.heroAllDoneLead}</p>}
                </div>
              </section>
              <Rhythm forAlina />
            </div>
            <div className="cmx-stack">
              <section className="cmx-card">
                <div className="cmx-stats">
                  <p>
                    <strong className="cmx-num">{waitingList.length}</strong>
                    {t.statWaiting}
                  </p>
                  <p>
                    <strong className="cmx-num">{active.length}</strong>
                    {t.statActive}
                  </p>
                  <p>
                    <strong className="cmx-num">{endingSoon.length}</strong>
                    {t.statEnding}
                  </p>
                </div>
              </section>
              <section className="cmx-card">
                <h2 className="cmx-h3">
                  <Icon name="clock" />
                  {t.endingTitle}
                </h2>
                <ul className="cmx-mini">
                  {endingSoon.map((c) => (
                    <li key={c.id}>
                      <button type="button" onClick={() => goA("clients", c.id)}>
                        <span>
                          <strong>{c.name}</strong>
                          <span className="cmx-quiet">{fmt.long(c.end)}</span>
                        </span>
                        <Pill tone="gold">{t.daysLeft(daysBetween(DEMO_TODAY, c.end))}</Pill>
                      </button>
                    </li>
                  ))}
                  {clients
                    .filter((c) => c.status === "ended")
                    .map((c) => (
                      <li key={c.id}>
                        <button type="button" onClick={() => goA("clients", c.id)}>
                          <span>
                            <strong>{c.name}</strong>
                            <span className="cmx-quiet">{t.deletionOn(fmt.long(addDays(c.end, deleteAfter)))}</span>
                          </span>
                          <Pill tone="muted">{t.stEnded}</Pill>
                        </button>
                      </li>
                    ))}
                  {endingSoon.length === 0 && <li className="cmx-quiet">{t.nobody}</li>}
                </ul>
              </section>
            </div>
          </div>
        </div>
      );
    /* Version 2 */
    const pool = active
      .filter((c) => filter === "all" || (filter === "waiting" ? waiting(c) : !waiting(c)))
      .sort((a, b) => Number(waiting(b)) - Number(waiting(a)))
      .slice(0, 3);
    const highlight = pool.find(waiting)?.id;
    return (
      <div className="cmx-page">
        <header className="cmx-phone-hello">
          <p>
            {t.welcomeBack} <em>Alina</em>
          </p>
          <span className="cmx-quiet">{fmt.long(DEMO_TODAY)}</span>
        </header>
        <section className="cmx-panel is-lead">
          <header className="cmx-panel-head">
            <h1 className="cmx-h2 is-lg">{t.ongoingTitle}</h1>
            <div className="cmx-head-tools">
              <Chips
                items={[
                  ["all", t.fAll],
                  ["waiting", t.fWaiting],
                  ["answered", t.fAnswered],
                ]}
              />
              <button type="button" className="cmx-btn is-soft" onClick={() => goA("new")}>
                <Icon name="plus" size={15} />
                {t.navNewClient}
              </button>
            </div>
          </header>
          <div className="cmx-cards">
            {pool.map((c) => {
              const l = latest(c);
              return (
                <button key={c.id} type="button" className={`cmx-tile ${c.id === highlight ? "is-dark" : ""}`} onClick={() => goA("clients", c.id)}>
                  <span className="cmx-tile-top">
                    <Avatar c={c} size="md" />
                    <span className="cmx-round">
                      <Icon name="ne" size={14} />
                    </span>
                  </span>
                  <span className="cmx-tile-name">{c.name}</span>
                  <span className="cmx-tile-sub">
                    {c.programme} · {l ? fmt.mid(lastDate(l)) : t.noEntries}
                  </span>
                  <span className="cmx-tile-pills">
                    <Pill tone={c.id === highlight ? "gold" : statusTone(c)}>{statusOf(c)}</Pill>
                    <Pill tone="soft">{t.daysLeft(Math.max(0, daysBetween(DEMO_TODAY, c.end)))}</Pill>
                  </span>
                </button>
              );
            })}
            {pool.length === 0 && <p className="cmx-quiet">{t.noResults}</p>}
          </div>
        </section>
        <div className="cmx-cols is-even">
          <Rhythm forAlina />
          <Timeline forAlina />
        </div>
      </div>
    );
  };

  const AlinaClients = () => {
    const q = query.trim().toLowerCase();
    const list = [...clients]
      .filter((c) => filter === "all" || (filter === "waiting" ? waiting(c) : filter === "active" ? c.status === "active" || c.status === "paused" : c.status === "ended"))
      .filter((c) => !q || c.name.toLowerCase().includes(q) || c.programme.toLowerCase().includes(q))
      .sort((a, b) => Number(waiting(b)) - Number(waiting(a)) || Number(a.status === "ended") - Number(b.status === "ended"));
    const c = clients.find((x) => x.id === clientId) ?? list[0] ?? clients[0];
    const entries = c ? [...c.entries].sort(byNewest) : [];
    const openE = entries.find(isOpen);
    const rest = entries.filter((e) => e !== openE);
    const left = c ? Math.max(0, daysBetween(DEMO_TODAY, c.end)) : 0;
    return (
      <div className="cmx-split" data-open={open}>
        <section className="cmx-split-list">
          <header className="cmx-split-head">
            <h1 className="cmx-h2">{t.navClients}</h1>
            <button type="button" className="cmx-btn is-soft" onClick={() => goA("new")}>
              <Icon name="plus" size={15} />
              {t.navNewClient}
            </button>
          </header>
          {Search({ label: t.searchClients })}
          <Chips
            items={[
              ["all", t.fAll],
              ["waiting", t.fWaiting],
              ["active", t.fActive],
              ["ended", t.fEnded],
            ]}
          />
          <div className="cmx-rows">
            {list.map((x) => (
              <ClientRow key={x.id} c={x} current={x.id === c?.id} />
            ))}
            {list.length === 0 && <p className="cmx-quiet">{t.noResults}</p>}
          </div>
        </section>
        <section className="cmx-split-pane" aria-live="polite">
          <button type="button" className="cmx-back" onClick={() => setOpen(false)}>
            <Icon name="back" size={16} />
            {t.back}
          </button>
          {c && (
            <div className="cmx-read">
              <header className="cmx-client-head">
                <Avatar c={c} size="lg" />
                <div>
                  <h2 className="cmx-h1 is-pane">{c.name}</h2>
                  <p className="cmx-quiet">
                    {c.programme} · {c.email}
                  </p>
                </div>
                <Pill tone={statusTone(c)}>{statusOf(c)}</Pill>
              </header>
              <section className="cmx-accessbar">
                <dl className="cmx-facts is-row">
                  <div>
                    <dt>{t.start}</dt>
                    <dd>{fmt.long(c.start)}</dd>
                  </div>
                  <div>
                    <dt>{t.end}</dt>
                    <dd>{fmt.long(c.end)}</dd>
                  </div>
                  <div>
                    <dt>{t.access}</dt>
                    <dd>{c.status === "ended" ? t.deletionOn(fmt.mid(addDays(c.end, deleteAfter))) : t.daysLeft(left)}</dd>
                  </div>
                  <div>
                    <dt>{t.quotaTitle}</dt>
                    <dd>{quotaText(c)}</dd>
                  </div>
                </dl>
                <div className="cmx-actions">
                  {c.status !== "ended" && (
                    <button type="button" className="cmx-btn is-line" onClick={() => patch(c.id, (x) => ({ ...x, end: addDays(x.end, 30) }))}>
                      <Icon name="cal" size={15} />
                      {t.extend}
                    </button>
                  )}
                  {(c.status === "active" || c.status === "paused") && (
                    <button type="button" className="cmx-btn is-line" onClick={() => patch(c.id, (x) => ({ ...x, status: x.status === "paused" ? "active" : "paused" }))}>
                      <Icon name={c.status === "paused" ? "play" : "pause"} size={15} />
                      {c.status === "paused" ? t.resume : t.pause}
                    </button>
                  )}
                  {c.status !== "ended" && (
                    <button type="button" className="cmx-btn is-line" onClick={() => patch(c.id, (x) => ({ ...x, end: DEMO_TODAY, status: "ended" }))}>
                      <Icon name="stop" size={15} />
                      {t.endNow}
                    </button>
                  )}
                  <button type="button" className="cmx-btn is-line" onClick={() => printHistory(c.id)}>
                    <Icon name="download" size={15} />
                    {t.exportClient}
                  </button>
                  <button type="button" className="cmx-btn is-line is-danger" onClick={() => setAskDelete(true)}>
                    <Icon name="trash" size={15} />
                    {t.remove}
                  </button>
                </div>
                {askDelete && (
                  <div className="cmx-confirm" role="alertdialog">
                    <p>{t.removeAsk}</p>
                    <div>
                      <button
                        type="button"
                        className="cmx-btn"
                        onClick={() => {
                          setClients((l) => l.filter((x) => x.id !== c.id));
                          setClientId(null);
                          setAskDelete(false);
                          setOpen(false);
                          setToast(t.removedToast);
                        }}
                      >
                        {t.removeYes}
                      </button>
                      <button type="button" className="cmx-btn is-line" onClick={() => setAskDelete(false)}>
                        {t.cancel}
                      </button>
                    </div>
                  </div>
                )}
              </section>
              {c.status === "paused" && <p className="cmx-note">{t.pausedNote}</p>}
              {c.status === "ended" && <p className="cmx-note">{t.endedNote}</p>}
              {c.status === "invited" && <p className="cmx-note">{t.invitedNote}</p>}
              {openE ? (
                <section className="cmx-entry is-open">
                  <header>
                    <h3 className="cmx-h3">{t.reflectionOf(fmt.long(openE.date))}</h3>
                    <Pill tone="dark">{t.stWaiting}</Pill>
                  </header>
                  <Thread e={openE} mine="a" />
                  <Composer
                hint={t.hintAlina}
                    id="cmx-reply"
                    placeholder={t.replyPlaceholder}
                    label={t.sendReply}
                    onSend={(s) => {
                      add(c.id, openE.id, { from: "a", date: DEMO_TODAY, text: s });
                      setToast(t.replyToast);
                    }}
                  />
                </section>
              ) : (
                c.entries.length > 0 && <p className="cmx-note">{t.allAnswered}</p>
              )}
              {rest.map((e) => (
                <details key={e.id} className="cmx-entry">
                  <summary>
                    <span className="cmx-date">
                      <Icon name="cal" size={14} />
                      {t.reflectionOf(fmt.long(e.date))}
                    </span>
                    <span className="cmx-quiet">{t.msgCount(e.msgs.length)}</span>
                    <Icon name="next" size={15} />
                  </summary>
                  <Thread e={e} mine="a" />
                </details>
              ))}
              {c.entries.length === 0 && <p className="cmx-note">{t.noEntries}</p>}
              {Mails({ c })}
            </div>
          )}
        </section>
      </div>
    );
  };

  const AlinaNew = () => (
    <div className="cmx-page is-narrow">
      <header className="cmx-hello">
        <p className="cmx-kicker">{t.product}</p>
        <h1 className="cmx-h1">{t.newTitle}</h1>
        <p className="cmx-quiet">{t.newLead}</p>
      </header>
      <section className="cmx-card">
        <form
          className="cmx-form"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const name = String(f.get("name") ?? "").trim();
            const email = String(f.get("email") ?? "").trim();
            if (!name || !email) return setToast(t.needName);
            const programme = String(f.get("programme"));
            const start = String(f.get("start") || DEMO_TODAY);
            const weeks = programme === "Clarity Intensive" ? 6 : programme === "Ascent" ? 12 : 26;
            const id = `c${Date.now()}`;
            setClients((l) => [...l, { id, name, email, programme, start, end: addDays(start, weeks * 7), status: "invited", entries: [] }]);
            setToast(t.invitedToast);
            goA("clients", id);
          }}
        >
          <label className="cmx-field">
            <span>{t.name}</span>
            <input name="name" autoComplete="off" placeholder="Clara Weiß" />
          </label>
          <label className="cmx-field">
            <span>{t.email}</span>
            <input name="email" type="email" autoComplete="off" placeholder="clara@example.com" />
          </label>
          <div className="cmx-field-row">
            <label className="cmx-field">
              <span>{t.programme}</span>
              <select name="programme" defaultValue="Ascent">
                {PROGRAMMES.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="cmx-field">
              <span>{t.startDate}</span>
              <input name="start" type="date" defaultValue={DEMO_TODAY} />
            </label>
          </div>
          <button type="submit" className="cmx-btn">
            {t.invite}
            <Icon name="mail" size={15} />
          </button>
        </form>
      </section>
    </div>
  );

  const AlinaSettings = () => (
    <div className="cmx-page is-narrow">
      <header className="cmx-hello">
        <p className="cmx-kicker">{t.product}</p>
        <h1 className="cmx-h1">{t.settingsTitle}</h1>
        <p className="cmx-quiet">{t.settingsLead}</p>
      </header>
      <section className="cmx-card">
        <form
          className="cmx-form"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            setWelcome(String(f.get("welcome") ?? ""));
            setGuides(
              String(f.get("guides") ?? "")
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean),
            );
            setDeleteAfter(Math.max(1, Number(f.get("days")) || DEFAULTS.deleteAfterDays));
            setQuota(Object.fromEntries(PROGRAMMES.map((pr) => [pr, Math.max(0, Number(f.get(`q-${pr}`)) || 0)])));
            setClient2fa(f.get("twofa") === "required" ? "required" : "optional");
            setToast(t.savedToast);
          }}
        >
          <label className="cmx-field">
            <span>{t.setWelcome}</span>
            <textarea name="welcome" rows={5} defaultValue={tx(welcome)} key={`w-${lang}`} />
          </label>
          <label className="cmx-field">
            <span>{t.setGuidelines}</span>
            <textarea name="guides" rows={8} defaultValue={guideList.join("\n")} key={`g-${lang}`} />
          </label>
          <div className="cmx-field-row">
            <label className="cmx-field">
              <span>{t.setDelete}</span>
              <input name="days" type="number" min={1} max={365} defaultValue={deleteAfter} />
            </label>
            <label className="cmx-switchrow">
              <input type="checkbox" className="cmx-switch" defaultChecked />
              <span>{t.setNotify}</span>
            </label>
          </div>
          <p className="cmx-quiet">{t.setDeleteNote}</p>
          <fieldset className="cmx-fieldset">
            <legend>{t.setQuota}</legend>
            <div className="cmx-field-row is-three">
              {PROGRAMMES.map((pr) => (
                <label key={pr} className="cmx-field">
                  <span>{pr}</span>
                  <input name={`q-${pr}`} type="number" min={0} max={30} defaultValue={quota[pr] ?? 0} />
                </label>
              ))}
            </div>
            <p className="cmx-quiet">{t.setQuotaNote}</p>
          </fieldset>
          <label className="cmx-field">
            <span>{t.set2fa}</span>
            <select name="twofa" defaultValue={client2fa}>
              <option value="optional">{t.twoOptional}</option>
              <option value="required">{t.twoRequired}</option>
            </select>
          </label>
          <button type="submit" className="cmx-btn">
            {t.save}
          </button>
        </form>
      </section>
      <section className="cmx-card">
        <h2 className="cmx-h3">
          <Icon name="lock" />
          {t.secTitle}
        </h2>
        <p className="cmx-quiet">{t.secLead}</p>
        <ul className="cmx-list is-check">
          {t.secNow.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="cmx-kicker">{t.secLaterTitle}</p>
        <ul className="cmx-list is-later">
          {t.secLater.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>
    </div>
  );

  /* ════ navigation ════ */
  const nav: { key: string; icon: IconName; label: string; current: boolean; go: () => void }[] =
    role === "client"
      ? [
          { key: "home", icon: "home", label: t.navHome, current: cView === "home", go: () => goC("home") },
          { key: "refl", icon: "mirror", label: t.navReflections, current: cView === "reflections" && entryId !== "new", go: () => goC("reflections") },
          { key: "new", icon: "pen", label: t.navNew, current: cView === "reflections" && entryId === "new", go: () => goC("reflections", "new") },
          { key: "guide", icon: "book", label: t.navGuide, current: cView === "guide", go: () => goC("guide") },
        ]
      : [
          { key: "home", icon: "home", label: t.navHome, current: aView === "home", go: () => goA("home") },
          { key: "clients", icon: "users", label: t.navClients, current: aView === "clients", go: () => goA("clients") },
          { key: "new", icon: "invite", label: t.navNewClient, current: aView === "new", go: () => goA("new") },
          { key: "settings", icon: "gear", label: t.navSettings, current: aView === "settings", go: () => goA("settings") },
        ];
  const signOut = () => {
    if (role === "alina") setAliAuthed(false);
    setFails(0);
    setPw(DEMO_PW);
    setCode(DEMO_CODE);
    reset();
    setStage("login");
    top();
  };
  const who = role === "client" ? me.name : "Alina Rogall";

  const content =
    role === "client"
      ? cView === "home"
        ? ClientHome()
        : cView === "reflections"
          ? ClientReflections()
          : ClientGuide()
      : aView === "home"
        ? AlinaHome()
        : aView === "clients"
          ? AlinaClients()
          : aView === "new"
            ? AlinaNew()
            : AlinaSettings();

  /* ════ render ════ */
  return (
    <div className={`cmx v${version} notranslate`} lang={lang} translate="no">
      <div className="cmx-demo" role="note">
        <span>{t.demoNote}</span>
        <div className="cmx-demo-tools">
          <div className="cmx-seg" role="group" aria-label="Version">
            <a href="/clarity-mirror" aria-current={version === 1 ? "page" : undefined}>
              {t.version(1)}
            </a>
            <a href="/clarity-mirror/v2" aria-current={version === 2 ? "page" : undefined}>
              {t.version(2)}
            </a>
          </div>
          <div className="cmx-seg" role="group" aria-label="View">
            <button type="button" aria-pressed={role === "client"} onClick={() => goC(cView)}>
              {t.viewClient}
            </button>
            <button type="button" aria-pressed={role === "alina"} onClick={() => goA(aView)}>
              {t.viewAlina}
            </button>
          </div>
          {role === "client" && (
            <div className="cmx-seg" role="group" aria-label={t.simEnd}>
              <button type="button" aria-pressed={simEnd} onClick={() => setSimEnd((v) => !v)}>
                {t.simEnd}
              </button>
            </div>
          )}
          <div className="cmx-seg" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === "de"} onClick={() => setLang("de")}>
              DE
            </button>
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
          </div>
        </div>
      </div>

      {stage !== "app" && (
        <main className="cmx-login">
          <figure className="cmx-login-photo">
            <Image src={stage === "welcome" ? PHOTO.alina : PHOTO.login} alt={stage === "welcome" ? "Alina Rogall" : ""} width={1600} height={2000} unoptimized priority className={stage === "welcome" ? undefined : "is-mirror"} />
          </figure>
          <div className="cmx-login-side">
            <Image src="/logo/lockup-original@2x.png" alt="A.R. ASCENDANCY" width={1000} height={1000} unoptimized className="cmx-login-logo" />

            {/* Client sign-in, with the lock after 5 failed attempts */}
            {stage === "login" && role === "client" && (
              <>
                <p className="cmx-tag">{t.claimTag}</p>
                <h1 className="cmx-h1 is-login">{t.loginTitle}</h1>
                <p className="cmx-lead">{t.loginLead}</p>
                <form
                  className="cmx-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (fails >= MAX_FAILS) return;
                    if (pw !== DEMO_PW) return setFails((n) => n + 1);
                    setFails(0);
                    if (!consented) setStage("consent");
                    else goC("home");
                  }}
                >
                  <label className="cmx-field">
                    <span>{t.email}</span>
                    <input type="email" value={me.email} readOnly />
                  </label>
                  <label className="cmx-field">
                    <span>{t.password}</span>
                    <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} disabled={fails >= MAX_FAILS} aria-invalid={fails > 0} autoComplete="off" />
                  </label>
                  {fails > 0 && (
                    <p className="cmx-err" role="alert">
                      {fails >= MAX_FAILS ? t.locked : t.pwWrong(MAX_FAILS - fails)}
                    </p>
                  )}
                  <div className="cmx-login-actions">
                    <button type="submit" className="cmx-btn" disabled={fails >= MAX_FAILS}>
                      {t.signIn}
                      <Icon name="ne" size={15} />
                    </button>
                    <button type="button" className="cmx-link" onClick={() => setToast(t.forgotToast)}>
                      {t.forgot}
                    </button>
                  </div>
                </form>
                <p className="cmx-lock">
                  <Icon name="lock" size={15} />
                  {t.inviteOnly} {t.lockNote}
                </p>
                <p className="cmx-quiet cmx-faint">
                  {fails >= MAX_FAILS ? (
                    <button
                      type="button"
                      className="cmx-link"
                      onClick={() => {
                        setFails(0);
                        setPw(DEMO_PW);
                      }}
                    >
                      {t.unlock}
                    </button>
                  ) : (
                    t.loginDemo2
                  )}
                </p>
              </>
            )}

            {/* Alina's sign-in: password, then the two-step code */}
            {stage === "login" && role === "alina" && (
              <>
                <p className="cmx-tag">{t.claimTag}</p>
                <h1 className="cmx-h1 is-login">{t.aLoginTitle}</h1>
                <p className="cmx-lead">{t.aLoginLead}</p>
                <form
                  className="cmx-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (fails >= MAX_FAILS) return;
                    if (pw !== DEMO_PW) return setFails((n) => n + 1);
                    setFails(0);
                    setCodeErr(false);
                    setStage("two");
                  }}
                >
                  <label className="cmx-field">
                    <span>{t.email}</span>
                    <input type="email" value="office@ar-ascendancy.com" readOnly />
                  </label>
                  <label className="cmx-field">
                    <span>{t.password}</span>
                    <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} disabled={fails >= MAX_FAILS} aria-invalid={fails > 0} autoComplete="off" />
                  </label>
                  {fails > 0 && (
                    <p className="cmx-err" role="alert">
                      {fails >= MAX_FAILS ? t.locked : t.pwWrong(MAX_FAILS - fails)}
                    </p>
                  )}
                  <div className="cmx-login-actions">
                    <button type="submit" className="cmx-btn" disabled={fails >= MAX_FAILS}>
                      {t.signIn}
                      <Icon name="ne" size={15} />
                    </button>
                    <button type="button" className="cmx-link" onClick={() => setToast(t.forgotToast)}>
                      {t.forgot}
                    </button>
                  </div>
                </form>
                <p className="cmx-lock">
                  <Icon name="lock" size={15} />
                  {t.lockNote}
                </p>
                <p className="cmx-quiet cmx-faint">
                  {fails >= MAX_FAILS ? (
                    <button
                      type="button"
                      className="cmx-link"
                      onClick={() => {
                        setFails(0);
                        setPw(DEMO_PW);
                      }}
                    >
                      {t.unlock}
                    </button>
                  ) : (
                    t.loginDemo2
                  )}
                </p>
              </>
            )}

            {stage === "two" && (
              <>
                <p className="cmx-tag">{t.aLoginTitle}</p>
                <h1 className="cmx-h1 is-login">{t.twoTitle}</h1>
                <p className="cmx-lead">{t.twoLead}</p>
                <form
                  className="cmx-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (code.replace(/\s/g, "") !== DEMO_CODE) return setCodeErr(true);
                    setAliAuthed(true);
                    goA(aView, clientId, true);
                  }}
                >
                  <label className="cmx-field">
                    <span>{t.code}</span>
                    <input
                      className="cmx-code"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={7}
                      value={code}
                      onChange={(e) => {
                        setCode(e.target.value);
                        setCodeErr(false);
                      }}
                      aria-invalid={codeErr}
                    />
                  </label>
                  {codeErr && (
                    <p className="cmx-err" role="alert">
                      {t.codeWrong}
                    </p>
                  )}
                  <div className="cmx-login-actions">
                    <button type="submit" className="cmx-btn">
                      {t.confirm}
                      <Icon name="ne" size={15} />
                    </button>
                    <button type="button" className="cmx-link" onClick={() => setStage("login")}>
                      {t.back}
                    </button>
                  </div>
                </form>
                <p className="cmx-quiet cmx-faint">{t.twoDemo}</p>
              </>
            )}

            {stage === "consent" && (
              <>
                <p className="cmx-tag">{t.consentKicker}</p>
                <h1 className="cmx-h1 is-login">{t.consentTitle}</h1>
                <p className="cmx-lead">{t.consentLead}</p>
                <form
                  className="cmx-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!consented) return setConsentErr(true);
                    if (!seenWelcome) setStage("welcome");
                    else goC("home");
                  }}
                >
                  <label className="cmx-consent">
                    <input
                      type="checkbox"
                      checked={consented}
                      onChange={(e) => {
                        setConsented(e.target.checked);
                        setConsentErr(false);
                      }}
                    />
                    <span>{t.consentBox}</span>
                  </label>
                  {consentErr && (
                    <p className="cmx-err" role="alert">
                      {t.consentNeed}
                    </p>
                  )}
                  <div className="cmx-login-actions">
                    <button type="submit" className="cmx-btn">
                      {t.consentGo}
                      <Icon name="ne" size={15} />
                    </button>
                    <a className="cmx-link" href={lang === "de" ? "/datenschutz" : "/en/privacy-policy"} target="_blank" rel="noreferrer">
                      {t.consentLink}
                    </a>
                  </div>
                </form>
                <p className="cmx-quiet cmx-faint">{t.consentNote}</p>
              </>
            )}

            {/* Her welcome message, once, on the first visit (her onboarding, 14 Dec) */}
            {stage === "welcome" && (
              <>
                <p className="cmx-tag">{t.welcomeKicker}</p>
                <div className="cmx-welcome-letter">
                  {tx(welcome)
                    .split("\n")
                    .map((line, i) =>
                      i === 0 ? (
                        <h1 key={i} className="cmx-h1 is-login">
                          {line}
                        </h1>
                      ) : (
                        <p key={i} className={line.startsWith("Think consciously") ? "is-claim" : undefined}>
                          {line}
                        </p>
                      ),
                    )}
                  <p className="cmx-sign script">Alina</p>
                  <p className="cmx-quiet">A.R. ASCENDANCY</p>
                </div>
                <details className="cmx-entry">
                  <summary>
                    <span className="cmx-date">
                      <Icon name="book" size={14} />
                      {t.welcomeGuide}
                    </span>
                    <Icon name="next" size={15} />
                  </summary>
                  <ul className="cmx-list" style={{ padding: "0 1rem 1rem" }}>
                    {guideList.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </details>
                <div className="cmx-login-actions">
                  <button
                    type="button"
                    className="cmx-btn"
                    onClick={() => {
                      setSeenWelcome(true);
                      goC("reflections", "new");
                    }}
                  >
                    {t.welcomeGo}
                    <Icon name="pen" size={15} />
                  </button>
                  <button
                    type="button"
                    className="cmx-link"
                    onClick={() => {
                      setSeenWelcome(true);
                      goC("home");
                    }}
                  >
                    {t.welcomeLater}
                  </button>
                </div>
              </>
            )}

            {stage !== "welcome" && (
              <p className="cmx-login-claim">
                <span>{t.claim}</span>
                <span className="script">Her Ascendancy</span>
              </p>
            )}
          </div>
        </main>
      )}

      {stage === "app" && (
        <div className="cmx-frame">
          <aside className="cmx-side">
            <div className="cmx-brand">
              <Image src="/logo/monogram-original@2x.png" alt="A.R. ASCENDANCY" width={400} height={400} unoptimized />
              <span>
                <strong>{t.product}</strong>
                <span>{role === "client" ? me.programme : "Studio"}</span>
              </span>
            </div>
            {version === 2 && (
              <div className="cmx-side-hello">
                <p>{t.welcomeBack}</p>
                <p className="is-name">{role === "client" ? firstName(me.name) : "Alina"}</p>
                <p className="cmx-quiet">{fmt.long(DEMO_TODAY)}</p>
              </div>
            )}
            <nav className="cmx-nav" aria-label={t.menu}>
              {nav.map((n) => (
                <button key={n.key} type="button" aria-current={n.current ? "page" : undefined} onClick={n.go}>
                  <Icon name={n.icon} />
                  {n.label}
                </button>
              ))}
            </nav>
            {version === 2 &&
              (role === "client" ? (
                <section className="cmx-side-tile">
                  <p className="cmx-h3">{t.ownTitle}</p>
                  <p>{t.ownLead}</p>
                  <button type="button" className="cmx-btn is-light" onClick={() => printHistory(me.id)}>
                    {t.download}
                  </button>
                </section>
              ) : (
                <section className="cmx-side-tile">
                  <p className="cmx-h3">{t.inviteTile}</p>
                  <p>{t.inviteTileLead}</p>
                  <button type="button" className="cmx-btn is-light" onClick={() => goA("new")}>
                    {t.navNewClient}
                  </button>
                </section>
              ))}
            <div className="cmx-me">
              {role === "client" ? <Avatar c={me} size="sm" /> : <Avatar size="sm" />}
              <span>
                <strong>{who}</strong>
                <span className="cmx-quiet">{role === "client" ? me.programme : "Founder & CEO"}</span>
              </span>
              <button type="button" className="cmx-iconbtn" aria-label={t.signOut} title={t.signOut} onClick={signOut}>
                <Icon name="out" size={17} />
              </button>
            </div>
          </aside>

          <div className="cmx-main">
            <header className="cmx-topbar">
              <div className="cmx-brand is-top">
                <Image src="/logo/monogram-original@2x.png" alt="A.R. ASCENDANCY" width={400} height={400} unoptimized />
                <span>
                  <strong>{t.product}</strong>
                  <span>{role === "client" ? me.programme : "Studio"}</span>
                </span>
              </div>
              {version === 2 && (
                <nav className="cmx-tabs" aria-label={t.menu}>
                  {nav
                    .filter((n) => n.key !== "new")
                    .map((n) => (
                      <button key={n.key} type="button" aria-current={n.current ? "page" : undefined} onClick={n.go}>
                        {n.label}
                      </button>
                    ))}
                </nav>
              )}
              <div className="cmx-topbar-end">
                {role === "client" ? <Avatar c={me} size="sm" /> : <Avatar size="sm" />}
                <button type="button" className="cmx-iconbtn" aria-label={t.signOut} title={t.signOut} onClick={signOut}>
                  <Icon name="out" size={17} />
                </button>
              </div>
            </header>
            <div className="cmx-content">
              {EndBanner()}
              {content}
            </div>
            <footer className="cmx-foot">
              <span>{t.footer}</span>
              <span className="script">Her Ascendancy</span>
            </footer>
          </div>

          <nav className="cmx-tabbar" aria-label={t.menu}>
            {nav.map((n, i) => (
              <button key={n.key} type="button" aria-current={n.current ? "page" : undefined} aria-label={n.label} onClick={n.go}>
                <Icon name={n.icon} size={20} />
                <span>{(role === "client" ? t.tabs : t.tabsA)[i]}</span>
              </button>
            ))}
          </nav>
        </div>
      )}

      {/* Print-only layout for the PDF export (hidden on screen) */}
      {(() => {
        const pc = printId ? clients.find((c) => c.id === printId) : undefined;
        if (!pc) return null;
        return (
          <div className="cmx-print" aria-hidden="true">
            <header className="cmx-print-head">
              <Image src="/logo/lockup-original@2x.png" alt="" width={1000} height={1000} unoptimized className="cmx-print-logo" />
              <div>
                <p className="cmx-print-kicker">{t.printTitle}</p>
                <h1>{pc.name}</h1>
                <p>
                  {t.programme}: {pc.programme} · {t.printRange(fmt.long(pc.start), fmt.long(pc.end))}
                </p>
                <p className="cmx-print-made">{t.printMade(fmt.long(DEMO_TODAY))}</p>
              </div>
            </header>
            {[...pc.entries]
              .sort((x, y) => x.date.localeCompare(y.date))
              .map((e) => (
                <section key={e.id} className="cmx-print-entry">
                  <h2>{t.reflectionOf(fmt.long(e.date))}</h2>
                  {e.msgs.map((m, i) => (
                    <div key={i} className={m.from === "a" ? "cmx-print-msg is-alina" : "cmx-print-msg"}>
                      <p className="cmx-print-who">
                        {m.from === "a" ? t.replyFromAlina : firstName(pc.name)} · {fmt.long(m.date)}
                      </p>
                      <p>{tx(m.text)}</p>
                    </div>
                  ))}
                </section>
              ))}
            <footer className="cmx-print-foot">{t.footer}</footer>
          </div>
        );
      })()}

      <div className="cmx-toast" role="status" aria-live="polite">
        {toast && <span>{toast}</span>}
      </div>
    </div>
  );
}
