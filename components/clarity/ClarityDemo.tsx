"use client";

/* ─── Clarity Mirror: clickable design preview, version 3 (16 Dec 2026) ────────────────────────
   One page, held in memory only: no login, no database, no email. Layout idea from the reference
   Adeel shared (a soft dashboard: icon rail, list of cards, reading pane, small widgets), drawn
   entirely in Alina's own colours, type and photos.
   Client view:  rail · her reflections as cards · one reflection with Alina's reply · widgets
   Alina's view: rail · her clients as cards · one client's exchange with reply field · widgets
   What the client writes shows up in Alina's view and her reply shows up in the client view,
   so the whole exchange can be walked through in a call. */

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { DEFAULTS, DEMO_TODAY, PROGRAMMES, SEED, STR, isOpen, lastDate, type Bi, type Client, type Entry, type Lang } from "@/lib/clarity-demo";

type Screen = "login" | "consent" | "space" | "studio";
type StudioMode = "thread" | "new" | "settings";
type T = (typeof STR)["de"];
type Fmt = ReturnType<typeof makeFmt>;

const V = 6;
const PHOTO = {
  login: `/media/home-hero.jpg?v=${V}`,
  alina: `/media/offer-story.jpg?v=${V}`,
  welcome: `/media/home-cta.jpg?v=${V}`,
};

const DAY = 86400000;
const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
const addDays = (iso: string, n: number) => new Date(toDate(iso).getTime() + n * DAY).toISOString().slice(0, 10);
const daysBetween = (a: string, b: string) => Math.round((toDate(b).getTime() - toDate(a).getTime()) / DAY);
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
const pct = (c: Client) => {
  const left = daysBetween(DEMO_TODAY, c.end);
  const total = Math.max(1, daysBetween(c.start, c.end));
  return Math.min(100, Math.max(0, (1 - left / total) * 100));
};
const waiting = (c: Client) => c.status !== "ended" && c.entries.some(isOpen);
/* The thread that moved last: shown on the client's card in Alina's view */
const latest = (c: Client): Entry | undefined => [...c.entries].sort((x, y) => lastDate(y).localeCompare(lastDate(x)))[0];

function makeFmt(lang: Lang) {
  const loc = lang === "de" ? "de-DE" : "en-GB";
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, { timeZone: "UTC", ...o });
  const long = f({ day: "numeric", month: "long", year: "numeric" });
  const short = f({ day: "numeric", month: "short" });
  const mid = f({ day: "numeric", month: "long" });
  return {
    long: (iso: string) => long.format(toDate(iso)),
    short: (iso: string) => short.format(toDate(iso)),
    mid: (iso: string) => mid.format(toDate(iso)),
  };
}

/* Line icons, drawn for this page */
const ICONS: Record<string, React.ReactNode> = {
  mirror: (
    <>
      <path d="M10 2.5c3 0 5 2.6 5 6s-2 6-5 6-5-2.6-5-6 2-6 5-6Z" />
      <path d="M10 14.500V18M7 18h6" />
    </>
  ),
  users: (
    <>
      <circle cx="7.5" cy="7" r="2.8" />
      <path d="M2.5 16.500c.400-2.8 2.4-4.3 5-4.300s4.6 1.5 5 4.3" />
      <path d="M13 4.600a2.6 2.6 0 0 1 0 5M15 12.500c1.5.600 2.3 1.9 2.5 3.7" />
    </>
  ),
  book: (
    <>
      <path d="M4 3.500h9.500a2 2 0 0 1 2 2v11H6a2 2 0 0 1-2-2v-11Z" />
      <path d="M4 14.500a2 2 0 0 1 2-2h9.500M7.5 7h5" />
    </>
  ),
  download: <path d="M10 3v9.500m0 0 3.5-3.500M10 12.5 6.5 9M4 16.500h12" />,
  plus: <path d="M10 4v12M4 10h12" />,
  gear: (
    <>
      <circle cx="10" cy="10" r="2.6" />
      <path d="M10 2.500v2.200M10 15.300v2.200M2.5 10h2.200M15.3 10h2.200M4.7 4.700l1.6 1.600M13.7 13.700l1.6 1.600M4.7 15.300l1.6-1.600M13.7 6.300l1.6-1.6" />
    </>
  ),
  search: (
    <>
      <circle cx="9" cy="9" r="5.2" />
      <path d="m13 13 4 4" />
    </>
  ),
  out: <path d="M8 3.500H4.500v13H8M12.5 6.5 16 10l-3.5 3.500M16 10H8" />,
  up: <path d="M10 16V4.500m0 0L5.5 9M10 4.5 14.5 9" />,
  ne: <path d="M6 14 14 6M7.5 6H14v6.5" />,
  pause: <path d="M7 4.500v11M13 4.500v11" />,
  play: <path d="M7 4.500v11l8.5-5.500L7 4.500Z" />,
  trash: <path d="M4 6h12M8 6V4h4v2M6 6l.700 10.500h6.600L14 6M8.5 9v5M11.5 9v5" />,
  stop: <rect x="5" y="5" width="10" height="10" />,
  clock: (
    <>
      <circle cx="10" cy="10" r="7" />
      <path d="M10 6v4.300l2.7 1.7" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="9" width="11" height="7.5" rx="1.5" />
      <path d="M7 9V6.500a3 3 0 0 1 6 0V9" />
    </>
  ),
  cal: (
    <>
      <rect x="3.5" y="4.5" width="13" height="12" rx="2" />
      <path d="M3.5 8.500h13M7 3v3M13 3v3" />
    </>
  ),
};
function Icon({ name, size = 18 }: { name: keyof typeof ICONS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export default function ClarityDemo() {
  const [lang, setLang] = useState<Lang>("de");
  const [screen, setScreen] = useState<Screen>("login");
  const [clients, setClients] = useState<Client[]>(SEED);
  const [entryId, setEntryId] = useState<string>("h8");
  const [clientId, setClientId] = useState("helena");
  const [mode, setMode] = useState<StudioMode>("thread");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");
  const [welcome, setWelcome] = useState<Bi>(DEFAULTS.welcome);
  const [guidelines, setGuidelines] = useState<string[] | null>(null);
  const [deleteAfter, setDeleteAfter] = useState(DEFAULTS.deleteAfterDays);
  const [askDelete, setAskDelete] = useState(false);
  const [consented, setConsented] = useState(false);
  const [consentErr, setConsentErr] = useState(false);
  const [printId, setPrintId] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const pane = useRef<HTMLElement>(null);

  const t = STR[lang];
  const fmt = useMemo(() => makeFmt(lang), [lang]);
  const tx = (v: Bi) => (typeof v === "string" ? v : v[lang]);
  const me = clients.find((c) => c.id === "helena") ?? clients[0];
  const active = clients.find((c) => c.id === clientId) ?? clients[0];
  const guideList = guidelines ?? DEFAULTS.guidelines[lang];
  const q = query.trim().toLowerCase();

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 4200);
    return () => window.clearTimeout(id);
  }, [toast]);

  /* PDF export: the history is laid out in a print-only block and the browser makes the PDF.
     Nothing is sent to a server, as promised to Alina on 21 Dec. */
  const printHistory = (id: string) => {
    setPrintId(id);
    setToast(STR[lang].printToast);
    window.setTimeout(() => window.print(), 250);
  };
  const go = (s: Screen) => {
    setScreen(s);
    setQuery("");
    setAskDelete(false);
    top.current?.scrollIntoView({ block: "start" });
  };
  const showPane = () => {
    if (window.matchMedia("(max-width: 1023.98px)").matches) pane.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    else pane.current?.querySelector(".cm-body, .cm-formpane")?.scrollTo({ top: 0 });
  };
  const patch = (id: string, fn: (c: Client) => Client) => setClients((list) => list.map((c) => (c.id === id ? fn(c) : c)));
  const focusCompose = () => document.getElementById("cm-compose")?.focus();
  /* After sending, bring the new lines into view (the pane scrolls on desktop, the page on phones) */
  const reveal = (sel: string) =>
    window.setTimeout(() => {
      const el = pane.current?.querySelector(sel);
      el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 120);
  const startNew = () => {
    setEntryId("new");
    showPane();
    window.setTimeout(focusCompose, 60);
  };
  const toWidget = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "nearest" });

  const activeClients = clients.filter((c) => c.status === "active" || c.status === "paused");
  const waitingList = clients.filter(waiting);
  const endingSoon = activeClients.filter((c) => daysBetween(DEMO_TODAY, c.end) <= 30);
  const ended = clients.filter((c) => c.status === "ended");

  /* ── Client view ─────────────────────────────────────────────────────────── */
  const myEntries = me ? me.entries.filter((e) => !q || e.msgs.some((m) => tx(m.text).toLowerCase().includes(q))) : [];
  const entry = me?.entries.find((e) => e.id === entryId);
  const special = entryId === "welcome" || entryId === "new" || !entry;
  const meLeft = me ? Math.max(0, daysBetween(DEMO_TODAY, me.end)) : 0;

  /* ── Alina's view ────────────────────────────────────────────────────────── */
  const shownClients = [...clients]
    .filter((c) => !q || c.name.toLowerCase().includes(q) || c.programme.toLowerCase().includes(q))
    .sort((a, b) => Number(waiting(b)) - Number(waiting(a)) || Number(a.status === "ended") - Number(b.status === "ended"));
  const openEntry = active ? [...active.entries].reverse().find(isOpen) : undefined;
  const activeLeft = active ? Math.max(0, daysBetween(DEMO_TODAY, active.end)) : 0;
  const statusOf = (c: Client) =>
    c.status === "ended" ? t.stEnded : c.status === "paused" ? t.stPaused : c.status === "invited" ? t.stInvited : !c.entries.length ? t.stEmpty : waiting(c) ? t.stWaiting : t.stAnswered;

  return (
    <div ref={top} className="cm" lang={lang}>
      <div className="cm-demo" role="note">
        <span>{t.demoNote}</span>
        <div className="cm-demo-switch">
          <div className="cm-seg" role="group" aria-label="View">
            <button type="button" aria-pressed={screen !== "studio"} onClick={() => go("space")}>
              {t.viewClient}
            </button>
            <button type="button" aria-pressed={screen === "studio"} onClick={() => go("studio")}>
              {t.viewAlina}
            </button>
          </div>
          <div className="cm-seg" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === "de"} onClick={() => setLang("de")}>
              DE
            </button>
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
          </div>
        </div>
      </div>

      <div className="cm-canvas">
        {screen === "login" && (
          <main key="login" className="cm-shell cm-login cm-in">
            <figure className="cm-login-photo">
              <Image src={PHOTO.login} alt="Alina Rogall" width={1600} height={2000} unoptimized priority />
              <figcaption>
                <span>{t.claim}</span>
                <span className="cm-script">Her Ascendancy</span>
              </figcaption>
            </figure>
            <div className="cm-login-side">
              <Image src="/logo/lockup-original@2x.png" alt="A.R. ASCENDANCY" width={1000} height={1000} unoptimized className="cm-login-logo" />
              <p className="label cm-login-tag">Clarity - Decision - Ascent</p>
              <h1 className="display cm-login-title">{t.loginTitle}</h1>
              <p className="cm-login-lead">{t.loginLead}</p>
              <form
                className="cm-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  go(consented ? "space" : "consent");
                }}
              >
                <label className="cm-field">
                  <span>{t.email}</span>
                  <input type="email" value="helena.brandt@example.com" readOnly />
                </label>
                <label className="cm-field">
                  <span>{t.password}</span>
                  <input type="text" value="••••••••••••" readOnly aria-describedby="cm-login-demo" />
                </label>
                <div className="cm-login-actions">
                  <button type="submit" className="cm-primary">
                    {t.signIn}
                    <Icon name="ne" size={16} />
                  </button>
                  <button type="button" className="cm-quiet cm-linkbtn" onClick={() => setToast(t.forgotToast)}>
                    {t.forgot}
                  </button>
                </div>
              </form>
              <p className="cm-quiet cm-lockline">
                <Icon name="lock" size={15} />
                {t.inviteOnly}
              </p>
              <p id="cm-login-demo" className="cm-quiet cm-faint">
                {t.loginDemo}
              </p>
            </div>
          </main>
        )}

        {screen === "consent" && (
          <main key="consent" className="cm-shell cm-login cm-in">
            <figure className="cm-login-photo">
              <Image src={PHOTO.login} alt="Alina Rogall" width={1600} height={2000} unoptimized />
              <figcaption>
                <span>{t.claim}</span>
                <span className="cm-script">Her Ascendancy</span>
              </figcaption>
            </figure>
            <div className="cm-login-side">
              <p className="label cm-login-tag">{t.consentKicker}</p>
              <h1 className="display cm-login-title">{t.consentTitle}</h1>
              <p className="cm-login-lead">{t.consentLead}</p>
              <form
                className="cm-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!consented) return setConsentErr(true);
                  go("space");
                }}
              >
                <label className="cm-consent">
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
                  <p className="cm-consent-err" role="alert">
                    {t.consentNeed}
                  </p>
                )}
                <div className="cm-login-actions">
                  <button type="submit" className="cm-primary">
                    {t.consentGo}
                    <Icon name="ne" size={16} />
                  </button>
                  <a className="cm-quiet" href={lang === "de" ? "/datenschutz" : "/en/privacy"} target="_blank" rel="noreferrer">
                    {t.consentLink}
                  </a>
                </div>
              </form>
              <p className="cm-quiet cm-faint">{t.consentNote}</p>
            </div>
          </main>
        )}

        {screen !== "login" && screen !== "consent" && (
          <div key={screen} className="cm-shell cm-app cm-in">
            {/* Rail */}
            <aside className="cm-rail">
              <span className="cm-rail-logo">
                <Image src="/logo/monogram-original@2x.png" alt="A.R. ASCENDANCY" width={400} height={400} unoptimized />
              </span>
              <nav className="cm-rail-nav" aria-label={t.product}>
                {screen === "space" ? (
                  <>
                    <RailBtn icon="mirror" label={t.reflections} current onClick={showPane} />
                    <RailBtn icon="clock" label={t.yourAccess} onClick={() => toWidget("cm-access")} />
                    <RailBtn icon="book" label={t.guidelines} onClick={() => toWidget("cm-guide")} />
                    <RailBtn icon="download" label={t.exportMine} onClick={() => toWidget("cm-own")} />
                  </>
                ) : (
                  <>
                    <RailBtn icon="users" label={t.clients} current={mode !== "settings"} onClick={() => setMode("thread")} />
                    <RailBtn icon="gear" label={t.settings} current={mode === "settings"} onClick={() => (setMode("settings"), showPane())} />
                  </>
                )}
              </nav>
              <div className="cm-rail-end">
                <RailBtn icon="out" label={t.signOut} onClick={() => go("login")} />
                {screen === "space" ? (
                  <span className="cm-rail-me">{initials(me.name)}</span>
                ) : (
                  <span className="cm-rail-me is-photo">
                    <Image src={PHOTO.alina} alt="Alina Rogall" width={160} height={200} unoptimized />
                  </span>
                )}
              </div>
            </aside>

            <div className="cm-main">
              {/* Top bar */}
              <div className="cm-top">
                <label className="cm-search">
                  <Icon name="search" />
                  <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={screen === "space" ? t.searchMine : t.searchClients} aria-label={screen === "space" ? t.searchMine : t.searchClients} />
                </label>
                <div className="cm-top-end">
                  <p className="cm-top-brand">
                    <span className="display-sm">Clarity Mirror</span>
                    <span className="label">{screen === "space" ? me.programme : "Studio"}</span>
                  </p>
                  {screen === "space" ? (
                    <button type="button" className="cm-primary" onClick={startNew}>
                      <Icon name="plus" size={16} />
                      {t.newReflection}
                    </button>
                  ) : (
                    <button type="button" className="cm-primary" onClick={() => (setMode("new"), showPane())}>
                      <Icon name="plus" size={16} />
                      {t.newClient}
                    </button>
                  )}
                </div>
              </div>

              <div className={`cm-cols is-${screen}`}>
                {/* ── Column 1: cards ── */}
                <section className="cm-list" aria-label={screen === "space" ? t.history : t.clients}>
                  {screen === "space" ? (
                    <>
                      {!q && (
                        <button type="button" className={`cm-card is-welcome${entryId === "welcome" ? " is-current" : ""}`} onClick={() => (setEntryId("welcome"), showPane())}>
                          <span className="cm-card-photo" aria-hidden="true">
                            <Image src={PHOTO.welcome} alt="" width={2400} height={1050} unoptimized />
                          </span>
                          <span className="cm-card-welcome">
                            <span className="label">{t.fromAlina}</span>
                            <strong className="display-sm">{t.welcomeLabel}</strong>
                          </span>
                          <span className="cm-go">
                            <Icon name="ne" size={15} />
                          </span>
                        </button>
                      )}
                      {myEntries.map((e) => (
                        <button key={e.id} type="button" className={`cm-card${entryId === e.id ? " is-current" : ""}`} onClick={() => (setEntryId(e.id), showPane())}>
                          <span className="cm-card-head">
                            <span className="cm-date-chip">
                              <Icon name="cal" size={14} />
                              {e.date === DEMO_TODAY ? t.today : fmt.long(e.date)}
                            </span>
                            <span className="cm-go">
                              <Icon name="ne" size={15} />
                            </span>
                          </span>
                          <strong className="display-sm cm-card-title is-excerpt">{tx(e.msgs[0].text)}</strong>
                          <span className="cm-card-foot">
                            <span className={`cm-tag${isOpen(e) ? " is-wait" : " is-done"}`}>{isOpen(e) ? t.pendingShort : t.repliedShort}</span>
                            <span className="cm-count">{t.msgCount(e.msgs.length)}</span>
                          </span>
                        </button>
                      ))}
                      {myEntries.length === 0 && <p className="cm-empty">{t.noResults}</p>}
                    </>
                  ) : (
                    <>
                      {shownClients.map((c) => {
                        const last = latest(c);
                        const lastOwn = last ? [...last.msgs].reverse().find((m) => m.from === "c") : undefined;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            className={`cm-card${mode === "thread" && clientId === c.id ? " is-current" : ""}${c.status === "ended" ? " is-ended" : ""}`}
                            onClick={() => {
                              setClientId(c.id);
                              setMode("thread");
                              setAskDelete(false);
                              showPane();
                            }}
                          >
                            <span className="cm-card-head">
                              <span className="cm-who">
                                <span className="cm-initials">{initials(c.name)}</span>
                                <span>{c.programme}</span>
                              </span>
                              <span className="cm-go">
                                <Icon name="ne" size={15} />
                              </span>
                            </span>
                            <strong className="display-sm cm-card-title">{c.name}</strong>
                            <span className="cm-card-time">{last ? t.reflectionOf(fmt.mid(last.date)) : t.stEmpty}</span>
                            {lastOwn && <span className="cm-card-text">{tx(lastOwn.text)}</span>}
                            <span className="cm-card-foot">
                              <span className={`cm-tag${waiting(c) && c.status === "active" ? " is-wait" : c.status === "ended" ? " is-off" : " is-done"}`}>{statusOf(c)}</span>
                              {c.status !== "ended" && (
                                <span className="cm-stripe" aria-hidden="true">
                                  <span style={{ width: `${pct(c)}%` }} />
                                </span>
                              )}
                            </span>
                          </button>
                        );
                      })}
                      {shownClients.length === 0 && <p className="cm-empty">{t.noResults}</p>}
                    </>
                  )}
                </section>

                {/* ── Column 2: reading pane ── */}
                <section ref={pane} className="cm-pane" aria-live="polite">
                  {screen === "space" && (
                    <>
                      <div className="cm-pane-head">
                        {special ? (
                          <span className="cm-tag is-off">{entryId === "new" ? t.newReflection : t.fromAlina}</span>
                        ) : (
                          <span className={`cm-tag${isOpen(entry) ? " is-wait" : " is-done"}`}>{isOpen(entry) ? t.pendingShort : t.repliedShort}</span>
                        )}
                        <span className="cm-pane-date">{entryId === "new" ? fmt.long(DEMO_TODAY) : special ? fmt.long(me.start) : fmt.long(entry.date)}</span>
                      </div>
                      <div className="cm-person is-ruled">
                        <span className="cm-portrait">
                          <Image src={PHOTO.alina} alt="Alina Rogall" width={320} height={400} unoptimized />
                        </span>
                        <strong className="display-sm">Alina Rogall</strong>
                        <span>{t.role}</span>
                      </div>

                      <div className="cm-body" key={entryId}>
                        {entryId === "new" ? (
                          <div className="cm-blank">
                            <p className="display cm-blank-title">{t.writeTitle}</p>
                            <p className="cm-quiet">{t.writeLead}</p>
                          </div>
                        ) : special ? (
                          <div className="cm-reply">
                            <p className="label">{t.welcomeLabel}</p>
                            <p className="cm-letter">{tx(welcome)}</p>
                            <p className="cm-sign">Alina</p>
                          </div>
                        ) : (
                          <>
                            {entry.msgs.map((m, i) =>
                              m.from === "c" ? (
                                <div key={i} className="cm-own">
                                  <p className="label">{i === 0 ? t.you : `${t.youShort} · ${fmt.long(m.date)}`}</p>
                                  <p className="cm-text">{tx(m.text)}</p>
                                </div>
                              ) : (
                                <div key={i} className="cm-reply">
                                  <p className="label">
                                    {t.replyFrom} · {fmt.long(m.date)}
                                  </p>
                                  <p className="cm-letter">{tx(m.text)}</p>
                                  <p className="cm-sign">Alina</p>
                                </div>
                              ),
                            )}
                            {isOpen(entry) && (
                              <p className="cm-pending">
                                <Icon name="clock" size={16} />
                                {t.waitingClient}
                              </p>
                            )}
                          </>
                        )}
                      </div>

                      <Composer
                        id="cm-compose"
                        placeholder={entryId === "new" ? t.writeShort : special ? t.writeHere : t.continueHere}
                        sendLabel={t.send}
                        note={special ? `${t.today} · ${fmt.long(DEMO_TODAY)}` : t.continueOn(fmt.mid(entry.date))}
                        onSend={(text) => {
                          if (special) {
                            const id = `n${me.entries.length + 1}`;
                            patch(me.id, (c) => ({ ...c, entries: [{ id, date: DEMO_TODAY, msgs: [{ from: "c", date: DEMO_TODAY, text }] }, ...c.entries] }));
                            setEntryId(id);
                          } else {
                            patch(me.id, (c) => ({ ...c, entries: c.entries.map((e) => (e.id === entry.id ? { ...e, msgs: [...e.msgs, { from: "c" as const, date: DEMO_TODAY, text }] } : e)) }));
                          }
                          reveal(".cm-body > :last-child");
                          setToast(t.sentToast);
                        }}
                      />
                    </>
                  )}

                  {screen === "studio" && mode === "thread" && active && (
                    <>
                      <div className="cm-pane-head">
                        <span className={`cm-tag${waiting(active) && active.status === "active" ? " is-wait" : active.status === "ended" ? " is-off" : " is-done"}`}>{statusOf(active)}</span>
                        <span className="cm-pane-date">{active.email}</span>
                      </div>
                      <div className="cm-person">
                        <span className="cm-initials is-large">{initials(active.name)}</span>
                        <strong className="display-sm">{active.name}</strong>
                        <span>{active.programme}</span>
                      </div>
                      <div className="cm-pills">
                        <button type="button" className="cm-pill" onClick={() => patch(active.id, (c) => ({ ...c, end: addDays(c.end < DEMO_TODAY ? DEMO_TODAY : c.end, 30), status: c.status === "ended" ? "active" : c.status }))}>
                          <Icon name="cal" size={15} />
                          {t.extendShort}
                        </button>
                        {active.status !== "ended" && (
                          <button type="button" className="cm-pill" onClick={() => patch(active.id, (c) => ({ ...c, status: c.status === "paused" ? "active" : "paused" }))}>
                            <Icon name={active.status === "paused" ? "play" : "pause"} size={15} />
                            {active.status === "paused" ? t.resume : t.pause}
                          </button>
                        )}
                        {active.status !== "ended" && (
                          <button type="button" className="cm-pill is-icon" aria-label={t.endNow} onClick={() => patch(active.id, (c) => ({ ...c, end: DEMO_TODAY, status: "ended" }))}>
                            <Icon name="stop" size={15} />
                            <span className="cm-pill-label">{t.endNow}</span>
                          </button>
                        )}
                        <button type="button" className="cm-pill is-icon" aria-label={t.exportClient} onClick={() => printHistory(active.id)}>
                          <Icon name="download" size={15} />
                          <span className="cm-pill-label">{t.exportClient}</span>
                        </button>
                        <button type="button" className="cm-pill is-icon" aria-label={t.remove} onClick={() => setAskDelete(true)}>
                          <Icon name="trash" size={15} />
                          <span className="cm-pill-label">{t.remove}</span>
                        </button>
                      </div>
                      {askDelete && (
                        <div className="cm-confirm">
                          <span>{t.removeAsk}</span>
                          <button
                            type="button"
                            className="cm-primary is-burgundy"
                            onClick={() => {
                              const rest = clients.filter((c) => c.id !== active.id);
                              setClients(rest);
                              setClientId(rest[0]?.id ?? "");
                              setAskDelete(false);
                              setToast(t.removedToast);
                            }}
                          >
                            {t.removeYes}
                          </button>
                          <button type="button" className="cm-pill" onClick={() => setAskDelete(false)}>
                            {t.cancel}
                          </button>
                        </div>
                      )}
                      {active.status === "ended" && <p className="cm-notice">{t.endedNote}</p>}
                      {active.status === "paused" && <p className="cm-notice">{t.pausedNote}</p>}

                      <div className="cm-body">
                        {active.entries.length === 0 && <p className="cm-empty">{t.noEntries}</p>}
                        {active.entries.map((e: Entry) => (
                          <article key={e.id} className="cm-entry" data-entry={e.id}>
                            <p className="label">
                              {fmt.long(e.date)}
                              {isOpen(e) && <span className="cm-dot">{t.open}</span>}
                            </p>
                            {e.msgs.map((m, i) =>
                              m.from === "c" ? (
                                <div key={i} className="cm-own">
                                  {i > 0 && (
                                    <p className="label">
                                      {active.name.split(" ")[0]} · {fmt.long(m.date)}
                                    </p>
                                  )}
                                  <p className="cm-text">{tx(m.text)}</p>
                                </div>
                              ) : (
                                <div key={i} className="cm-reply">
                                  <p className="label">
                                    {t.replyLabel} · {fmt.long(m.date)}
                                  </p>
                                  <p className="cm-letter">{tx(m.text)}</p>
                                  <p className="cm-sign">Alina</p>
                                </div>
                              ),
                            )}
                          </article>
                        ))}
                      </div>

                      {active.status !== "ended" &&
                        (openEntry ? (
                          <Composer
                            id="cm-compose"
                            placeholder={t.replyPlaceholder}
                            sendLabel={t.sendReply}
                            note={t.replyTo(fmt.mid(openEntry.date))}
                            onSend={(text) => {
                              patch(active.id, (c) => ({ ...c, entries: c.entries.map((e) => (e.id === openEntry.id ? { ...e, msgs: [...e.msgs, { from: "a" as const, date: DEMO_TODAY, text }] } : e)) }));
                              reveal(`[data-entry="${openEntry.id}"] > :last-child`);
                              setToast(t.replyToast);
                            }}
                          />
                        ) : (
                          active.entries.length > 0 && <p className="cm-allgood">{t.allAnsweredShort}</p>
                        ))}
                    </>
                  )}

                  {screen === "studio" && mode === "new" && (
                    <div className="cm-formpane">
                      <p className="label">Studio</p>
                      <h2 className="display cm-pane-title">{t.newClient}</h2>
                      <p className="cm-quiet">{t.newLead}</p>
                      <form
                        className="cm-form"
                        noValidate
                        onSubmit={(e) => {
                          e.preventDefault();
                          const f = new FormData(e.currentTarget);
                          const name = String(f.get("name") ?? "").trim();
                          const email = String(f.get("email") ?? "").trim();
                          if (!name || !email.includes("@")) return setToast(t.needName);
                          const id = `c${Date.now()}`;
                          setClients((list) => [
                            ...list,
                            { id, name, email, programme: String(f.get("programme") ?? PROGRAMMES[0]), start: DEMO_TODAY, end: String(f.get("end") || addDays(DEMO_TODAY, 90)), status: "invited", entries: [] },
                          ]);
                          setClientId(id);
                          setMode("thread");
                          setToast(t.invitedToast);
                        }}
                      >
                        <label className="cm-field">
                          <span>{t.name}</span>
                          <input name="name" type="text" autoComplete="off" />
                        </label>
                        <label className="cm-field">
                          <span>{t.email}</span>
                          <input name="email" type="email" autoComplete="off" />
                        </label>
                        <div className="cm-field-row">
                          <label className="cm-field">
                            <span>{t.programme}</span>
                            <select name="programme" defaultValue={PROGRAMMES[1]}>
                              {PROGRAMMES.map((p) => (
                                <option key={p}>{p}</option>
                              ))}
                            </select>
                          </label>
                          <label className="cm-field">
                            <span>
                              {t.access}: {t.end}
                            </span>
                            <input name="end" type="date" defaultValue={addDays(DEMO_TODAY, 90)} min={DEMO_TODAY} />
                          </label>
                        </div>
                        <p className="cm-quiet cm-lockline">
                          <Icon name="lock" size={15} />
                          {t.inviteNote}
                        </p>
                        <button type="submit" className="cm-primary">
                          {t.invite}
                          <Icon name="ne" size={16} />
                        </button>
                      </form>
                    </div>
                  )}

                  {screen === "studio" && mode === "settings" && (
                    <div className="cm-formpane">
                      <p className="label">Studio</p>
                      <h2 className="display cm-pane-title">{t.settings}</h2>
                      <p className="cm-quiet">{t.settingsLead}</p>
                      <form
                        className="cm-form"
                        onSubmit={(e) => {
                          e.preventDefault();
                          const f = new FormData(e.currentTarget);
                          setWelcome(String(f.get("welcome") ?? ""));
                          setGuidelines(
                            String(f.get("guidelines") ?? "")
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          );
                          setDeleteAfter(Math.max(1, Number(f.get("days")) || DEFAULTS.deleteAfterDays));
                          setToast(t.savedToast);
                        }}
                      >
                        <label className="cm-field">
                          <span>{t.setWelcome}</span>
                          <textarea name="welcome" rows={5} defaultValue={tx(welcome)} key={`w-${lang}`} />
                        </label>
                        <label className="cm-field">
                          <span>{t.setGuidelines}</span>
                          <textarea name="guidelines" rows={7} defaultValue={guideList.join("\n")} key={`g-${lang}`} />
                        </label>
                        <div className="cm-field-row">
                          <label className="cm-field">
                            <span>
                              {t.setDelete} ({t.days})
                            </span>
                            <input name="days" type="number" min={1} max={365} defaultValue={deleteAfter} />
                          </label>
                          <label className="cm-switchrow">
                            <input type="checkbox" className="cm-switch" defaultChecked />
                            <span>{t.setNotify}</span>
                          </label>
                        </div>
                        <p className="cm-quiet">{t.setDeleteNote}</p>
                        <button type="submit" className="cm-primary">
                          {t.save}
                          <Icon name="ne" size={16} />
                        </button>
                      </form>
                      <section className="cm-sec" aria-labelledby="cm-sec-title">
                        <h3 id="cm-sec-title" className="cm-widget-title">
                          <Icon name="lock" />
                          {t.secTitle}
                        </h3>
                        <p className="cm-quiet">{t.secLead}</p>
                        <ul className="cm-rows">
                          {t.secNow.map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                        <p className="label cm-sec-later">{t.secLaterTitle}</p>
                        <ul className="cm-rows is-later">
                          {t.secLater.map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                      </section>
                    </div>
                  )}
                </section>

                {/* ── Column 3: widgets ── */}
                <aside className="cm-side">
                  {screen === "space" ? (
                    <>
                      <section className="cm-widget" id="cm-access">
                        <h2 className="cm-widget-title">
                          <Icon name="clock" />
                          {t.yourAccess}
                        </h2>
                        <div className="cm-tiles">
                          <div className="cm-tile">
                            <span className="cm-tile-top">{t.until(fmt.short(me.end))}</span>
                            <strong className="cm-num">{meLeft}</strong>
                            <span>{t.daysRemaining}</span>
                          </div>
                          <div className="cm-tile">
                            <span className="cm-tile-top">{t.since(fmt.short(me.start))}</span>
                            <strong className="cm-num is-word">{me.programme}</strong>
                            <span>{t.programme}</span>
                          </div>
                        </div>
                        <span className="cm-stripe is-wide" aria-hidden="true">
                          <span style={{ width: `${pct(me)}%` }} />
                        </span>
                      </section>

                      <section className="cm-widget" id="cm-guide">
                        <h2 className="cm-widget-title">
                          <Icon name="book" />
                          {t.guidelines}
                        </h2>
                        <ul className="cm-rows">
                          {guideList.map((g) => (
                            <li key={g}>{g}</li>
                          ))}
                        </ul>
                      </section>

                      <section className="cm-widget is-dark" id="cm-own">
                        <h2 className="cm-widget-title">
                          <Icon name="download" />
                          {t.ownTitle}
                        </h2>
                        <p>{t.ownLead}</p>
                        <button type="button" className="cm-primary is-light" onClick={() => printHistory(me.id)}>
                          {t.download}
                          <Icon name="ne" size={16} />
                        </button>
                      </section>
                    </>
                  ) : (
                    <>
                      <section className="cm-widget">
                        <h2 className="cm-widget-title">
                          <Icon name="mirror" />
                          {t.overview}
                        </h2>
                        <div className="cm-tiles">
                          <div className="cm-tile">
                            <span className="cm-tile-top">{t.today}</span>
                            <strong className="cm-num">{waitingList.length}</strong>
                            <span>{t.statWaiting}</span>
                          </div>
                          <div className="cm-tile">
                            <span className="cm-tile-top">{fmt.short(DEMO_TODAY)}</span>
                            <strong className="cm-num">{activeClients.length}</strong>
                            <span>{t.statActive}</span>
                          </div>
                        </div>
                      </section>

                      {mode === "thread" && active && (
                        <section className="cm-widget">
                          <h2 className="cm-widget-title">
                            <Icon name="cal" />
                            {t.access}
                            <span className="cm-widget-aside">{active.name.split(" ")[0]}</span>
                          </h2>
                          <dl className="cm-dl">
                            <div>
                              <dt>{t.start}</dt>
                              <dd>{fmt.long(active.start)}</dd>
                            </div>
                            <div>
                              <dt>{t.end}</dt>
                              <dd>{fmt.long(active.end)}</dd>
                            </div>
                            <div>
                              <dt>{active.status === "ended" ? t.plannedDeletion : t.colAccess}</dt>
                              <dd>{active.status === "ended" ? fmt.long(addDays(active.end, deleteAfter)) : t.daysLeft(activeLeft)}</dd>
                            </div>
                          </dl>
                          {active.status !== "ended" && (
                            <>
                              <span className="cm-stripe is-wide" aria-hidden="true">
                                <span style={{ width: `${pct(active)}%` }} />
                              </span>
                            </>
                          )}
                        </section>
                      )}

                      <section className="cm-widget">
                        <h2 className="cm-widget-title">
                          <Icon name="clock" />
                          {t.endingSoonTitle}
                        </h2>
                        <ul className="cm-rows is-split">
                          {endingSoon.map((c) => (
                            <li key={c.id}>
                              <span>
                                <b>{c.name}</b>
                                {fmt.long(c.end)}
                              </span>
                              <span className="cm-tag is-wait">{t.daysLeft(Math.max(0, daysBetween(DEMO_TODAY, c.end)))}</span>
                            </li>
                          ))}
                          {ended.map((c) => (
                            <li key={c.id}>
                              <span>
                                <b>{c.name}</b>
                                {t.deletionOn(fmt.short(addDays(c.end, deleteAfter)))}
                              </span>
                              <span className="cm-tag is-off">{t.stEnded}</span>
                            </li>
                          ))}
                          {endingSoon.length + ended.length === 0 && <li className="is-plain">{t.nobody}</li>}
                        </ul>
                      </section>
                    </>
                  )}
                </aside>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Print-only layout for the PDF export (hidden on screen) */}
      {(() => {
        const pc = printId ? clients.find((c) => c.id === printId) : undefined;
        if (!pc) return null;
        return (
          <div className="cm-print" aria-hidden="true">
            <header className="cm-print-head">
              <Image src="/logo/lockup-original@2x.png" alt="" width={1000} height={1000} unoptimized className="cm-print-logo" />
              <div>
                <p className="cm-print-kicker">{t.printTitle}</p>
                <h1>{pc.name}</h1>
                <p>
                  {t.programme}: {pc.programme} · {fmt.long(pc.start)} – {fmt.long(pc.end)}
                </p>
                <p className="cm-print-made">{t.printMade(fmt.long(DEMO_TODAY))}</p>
              </div>
            </header>
            {[...pc.entries]
              .sort((x, y) => x.date.localeCompare(y.date))
              .map((e) => (
                <section key={e.id} className="cm-print-entry">
                  <h2>{t.reflectionOf(fmt.long(e.date))}</h2>
                  {e.msgs.map((m, i) => (
                    <div key={i} className={m.from === "a" ? "cm-print-msg is-alina" : "cm-print-msg"}>
                      <p className="cm-print-who">
                        {m.from === "a" ? t.replyFrom : t.you} · {fmt.long(m.date)}
                      </p>
                      <p>{tx(m.text)}</p>
                    </div>
                  ))}
                </section>
              ))}
            <footer className="cm-print-foot">{t.footer}</footer>
          </div>
        );
      })()}

      <div className="cm-toast" role="status" aria-live="polite">
        {toast && <span>{toast}</span>}
      </div>
    </div>
  );
}

function RailBtn({ icon, label, current = false, onClick }: { icon: keyof typeof ICONS; label: string; current?: boolean; onClick: () => void }) {
  return (
    <button type="button" className="cm-rail-btn" aria-label={label} aria-current={current ? "page" : undefined} onClick={onClick}>
      <span className="cm-tip" aria-hidden="true">
        {label}
      </span>
      <Icon name={icon} />
    </button>
  );
}

function Composer({ id, placeholder, sendLabel, note, onSend }: { id: string; placeholder: string; sendLabel: string; note: string; onSend: (text: string) => void }) {
  const [text, setText] = useState("");
  const area = useRef<HTMLTextAreaElement>(null);
  return (
    <form
      className="cm-compose"
      onSubmit={(e) => {
        e.preventDefault();
        const v = text.trim();
        if (!v) return area.current?.focus();
        onSend(v);
        setText("");
      }}
    >
      <textarea ref={area} id={id} rows={2} value={text} placeholder={placeholder} aria-label={note} onChange={(e) => setText(e.target.value)} />
      <div className="cm-compose-foot">
        <span className="cm-compose-note">{note}</span>
        <button type="submit" className="cm-send" aria-label={sendLabel}>
          <span className="cm-tip is-left" aria-hidden="true">
            {sendLabel}
          </span>
          <Icon name="up" />
        </button>
      </div>
    </form>
  );
}
