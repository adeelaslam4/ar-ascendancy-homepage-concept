"use client";

/* ─── Clarity Mirror: clickable design preview, version 2 (16 Dec 2026) ────────────────────────
   One page, six screens, held in memory only. It shows how the client area could look and feel
   in the design of Alina's website: her photos in the gold frames, the same type, buttons, bands
   and fine rules. It is not the product: there is no login, no database, no email.
   Screens: login → client space · Alina's studio → one client · new client · settings.
   What the client writes shows up in the studio, and Alina's reply shows up in the client space,
   so the whole exchange can be walked through in a call. */

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Arrow from "@/components/Arrow";
import { DEFAULTS, DEMO_TODAY, PROGRAMMES, SEED, STR, type Bi, type Client, type Entry, type Lang } from "@/lib/clarity-demo";

type Screen = "login" | "space" | "inbox" | "client" | "new" | "settings";
type T = (typeof STR)["de"];
type Fmt = ReturnType<typeof makeFmt>;

const V = 6;
const PHOTO = {
  login: `/media/home-hero.jpg?v=${V}`,
  letter: `/media/offer-story.jpg?v=${V}`,
  band: `/media/home-cta.jpg?v=${V}`,
};
const WRAP = "mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14";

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

function makeFmt(lang: Lang) {
  const loc = lang === "de" ? "de-DE" : "en-GB";
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, { timeZone: "UTC", ...o });
  const long = f({ day: "numeric", month: "long", year: "numeric" });
  const short = f({ day: "numeric", month: "short" });
  const full = f({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const day = f({ day: "2-digit" });
  const month = f({ month: "long", year: "numeric" });
  return {
    long: (iso: string) => long.format(toDate(iso)),
    short: (iso: string) => short.format(toDate(iso)),
    full: (iso: string) => full.format(toDate(iso)),
    day: (iso: string) => day.format(toDate(iso)).replace(".", ""),
    month: (iso: string) => month.format(toDate(iso)),
  };
}

const waiting = (c: Client) => c.status !== "ended" && c.entries.some((e) => !e.reply);

export default function ClarityDemo() {
  const [lang, setLang] = useState<Lang>("de");
  const [screen, setScreen] = useState<Screen>("login");
  const [clients, setClients] = useState<Client[]>(SEED);
  const [activeId, setActiveId] = useState("helena");
  const [toast, setToast] = useState("");
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [welcome, setWelcome] = useState<Bi>(DEFAULTS.welcome);
  const [guidelines, setGuidelines] = useState<string[] | null>(null);
  const [deleteAfter, setDeleteAfter] = useState(DEFAULTS.deleteAfterDays);
  const top = useRef<HTMLDivElement>(null);

  const t = STR[lang];
  const fmt = useMemo(() => makeFmt(lang), [lang]);
  const tx = (v: Bi) => (typeof v === "string" ? v : v[lang]);
  const me = clients.find((c) => c.id === "helena") ?? clients[0];
  const active = clients.find((c) => c.id === activeId);
  const guideList = guidelines ?? DEFAULTS.guidelines[lang];
  const isStudio = screen === "inbox" || screen === "client" || screen === "new" || screen === "settings";

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 4200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const go = (s: Screen) => {
    setScreen(s);
    top.current?.scrollIntoView({ block: "start" });
  };
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const patch = (id: string, fn: (c: Client) => Client) => setClients((list) => list.map((c) => (c.id === id ? fn(c) : c)));
  const openClient = (id: string) => {
    setActiveId(id);
    go("client");
  };

  const activeClients = clients.filter((c) => c.status === "active" || c.status === "paused");
  const waitingList = clients.filter(waiting);
  const endingSoon = activeClients.filter((c) => daysBetween(DEMO_TODAY, c.end) <= 30).length;

  return (
    <div ref={top} className="cm" lang={lang}>
      <div className="cm-demo" role="note">
        <span>{t.demoNote}</span>
        <div className="cm-demo-switch">
          <div className="cm-seg" role="group" aria-label="View">
            <button type="button" aria-pressed={!isStudio} onClick={() => go("space")}>
              {t.viewClient}
            </button>
            <button type="button" aria-pressed={isStudio} onClick={() => go("inbox")}>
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

      {screen === "login" ? (
        <main key="login" className={`cm-login cm-in ${WRAP}`}>
          <div className="cm-login-photo">
            <div className="arch-wrap">
              <figure className="frame cm-login-frame">
                <Image src={PHOTO.login} alt="Alina Rogall" width={1600} height={2000} unoptimized priority />
              </figure>
            </div>
          </div>
          <div className="cm-login-side">
            <Image src="/logo/lockup-original@2x.png" alt="A.R. ASCENDANCY" width={1000} height={1000} unoptimized className="cm-login-logo" />
            <p className="label cm-login-tag">Clarity - Decision - Ascent</p>
            <h1 className="display cm-login-title">{t.loginTitle}</h1>
            <div className="rule-accent" aria-hidden="true" />
            <p className="copy copy-soft cm-login-lead">{t.loginLead}</p>
            <form
              className="cm-login-form"
              onSubmit={(e) => {
                e.preventDefault();
                go("space");
              }}
            >
              <label className="cm-ufield">
                <span className="label">{t.email}</span>
                <span className="field-wrap">
                  <input className="field" type="email" value="helena.brandt@example.com" readOnly />
                </span>
              </label>
              <label className="cm-ufield">
                <span className="label">{t.password}</span>
                <span className="field-wrap">
                  <input className="field" type="text" value="••••••••••••" readOnly aria-describedby="cm-login-demo" />
                </span>
              </label>
              <div className="cm-login-actions">
                <button type="submit" className="btn btn-solid">
                  {t.signIn}
                  <Arrow />
                </button>
                <span className="cm-quiet">{t.forgot}</span>
              </div>
            </form>
            <p className="cm-quiet">{t.inviteOnly}</p>
            <p id="cm-login-demo" className="cm-quiet cm-faint">
              {t.loginDemo}
            </p>
            <p className="cm-claim">
              <span>{t.claim}</span>
              <span className="script cm-script">Her Ascendancy</span>
            </p>
          </div>
        </main>
      ) : (
        <>
          <header className="cm-head">
            <div className={`cm-head-in ${WRAP}`}>
              <button type="button" className="cm-brand" onClick={() => go(isStudio ? "inbox" : "space")} aria-label={t.product}>
                <Image src="/logo/lockup-original@2x.png" alt="A.R. ASCENDANCY" width={1000} height={1000} unoptimized />
                <span className="label">Clarity Mirror</span>
              </button>
              <nav className="cm-nav" aria-label={t.product}>
                {isStudio ? (
                  <>
                    <button type="button" className="navlink" aria-current={screen === "inbox" || screen === "client" ? "page" : undefined} onClick={() => go("inbox")}>
                      {t.clients}
                    </button>
                    <button type="button" className="navlink" aria-current={screen === "new" ? "page" : undefined} onClick={() => go("new")}>
                      {t.newClient}
                    </button>
                    <button type="button" className="navlink" aria-current={screen === "settings" ? "page" : undefined} onClick={() => go("settings")}>
                      {t.settings}
                    </button>
                  </>
                ) : (
                  <>
                    <button type="button" className="navlink" onClick={() => jump("cm-write")}>
                      {t.composeLabel}
                    </button>
                    <button type="button" className="navlink" onClick={() => jump("cm-history")}>
                      {t.history}
                    </button>
                    <button type="button" className="navlink" onClick={() => jump("cm-guide")}>
                      {t.guidelines}
                    </button>
                  </>
                )}
              </nav>
              <button type="button" className="cm-pill" onClick={() => go("login")}>
                {t.signOut}
              </button>
            </div>
          </header>

          {screen === "space" && me && (
            <main key="space" className="cm-in">
              {/* Greeting and Alina's welcome letter */}
              <section className={`cm-hero ${WRAP}`}>
                <div className="cm-hero-text">
                  <p className="label cm-kicker">{t.spaceKicker(me.programme)}</p>
                  <h1 className="display cm-h1">{t.hello(me.name.split(" ")[0])}</h1>
                  <div className="rule-accent" aria-hidden="true" />
                  <p className="copy cm-lead">{t.spaceLead}</p>
                  <Access client={me} t={t} fmt={fmt} />
                </div>
                {welcomeOpen ? (
                  <aside className="cm-letter-card mat is-visible" aria-label={t.welcomeLabel}>
                    <div className="cm-letter-in">
                      <figure className="frame cm-letter-photo">
                        <Image src={PHOTO.letter} alt="Alina Rogall" width={1600} height={2000} unoptimized />
                      </figure>
                      <div>
                        <div className="cm-letter-head">
                          <p className="label">{t.welcomeLabel}</p>
                          <button type="button" className="cm-x" onClick={() => setWelcomeOpen(false)}>
                            {t.close}
                          </button>
                        </div>
                        <p className="cm-letter">{tx(welcome)}</p>
                        <p className="script cm-sign">Alina</p>
                      </div>
                    </div>
                  </aside>
                ) : (
                  <div className="cm-hero-photo mat is-visible">
                    <figure className="frame">
                      <Image src={PHOTO.letter} alt="Alina Rogall" width={1600} height={2000} unoptimized />
                    </figure>
                  </div>
                )}
              </section>

              {/* Writing */}
              <section id="cm-write" className="cm-band">
                <div className={`cm-write ${WRAP}`}>
                  <div>
                    <h2 className="display cm-h2 is-italic">{t.writeTitle}</h2>
                    <div className="rule-accent" aria-hidden="true" />
                    <p className="copy copy-soft cm-lead">{t.writeLead}</p>
                    <p className="cm-lock">
                      <Lock />
                      {t.onlyYou}
                    </p>
                  </div>
                  <Composer
                    dateLine={fmt.full(DEMO_TODAY)}
                    label={t.composeLabel}
                    placeholder={t.composePlaceholder}
                    button={t.send}
                    rows={7}
                    onSend={(text) => {
                      patch(me.id, (c) => ({ ...c, entries: [{ id: `n${c.entries.length + 1}`, date: DEMO_TODAY, text }, ...c.entries] }));
                      setToast(t.sentToast);
                    }}
                  />
                </div>
              </section>

              {/* History */}
              <section id="cm-history" className={`cm-sec ${WRAP}`}>
                <div className="cm-sec-head">
                  <h2 className="display cm-h2">{t.history}</h2>
                  <div className="rule-accent" aria-hidden="true" />
                  <p className="copy copy-soft">{t.historyLead}</p>
                </div>
                <Thread entries={me.entries} fmt={fmt} t={t} tx={tx} side="client" />
              </section>

              {/* Guidelines */}
              <section id="cm-guide" className="cm-band">
                <div className={`cm-guide-grid ${WRAP}`}>
                  <div>
                    <h2 className="display cm-h2">{t.guidelines}</h2>
                    <div className="rule-accent" aria-hidden="true" />
                    <p className="copy copy-soft cm-lead">{t.guideLead}</p>
                  </div>
                  <ul className="dlist cm-guide">
                    {guideList.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Export */}
              <section className={`cm-own-wrap ${WRAP}`}>
                <div className="cm-own">
                  <div className="haltung-bg on-band" aria-hidden="true">
                    <Image src={PHOTO.band} alt="" width={2400} height={1050} unoptimized />
                  </div>
                  <div className="cm-own-in">
                    <div>
                      <h2 className="display cm-h2">{t.ownTitle}</h2>
                      <p className="copy cm-own-lead">{t.ownLead}</p>
                    </div>
                    <button type="button" className="btn btn-solid" onClick={() => setToast(t.exportToast)}>
                      {t.download}
                      <Arrow />
                    </button>
                  </div>
                </div>
              </section>
            </main>
          )}

          {screen === "inbox" && (
            <main key="inbox" className="cm-in">
              <section className={`cm-hero is-studio ${WRAP}`}>
                <div className="cm-hero-text">
                  <p className="label cm-kicker">{t.studioKicker}</p>
                  <h1 className="display cm-h1">{t.inboxHello}</h1>
                  <div className="rule-accent" aria-hidden="true" />
                  <p className="copy cm-lead">{t.waitingCount(waitingList.length)}</p>
                </div>
                <dl className="cm-stats">
                  <div>
                    <dd className="numeral">{waitingList.length}</dd>
                    <dt className="label">{t.statWaiting}</dt>
                  </div>
                  <div>
                    <dd className="numeral">{activeClients.length}</dd>
                    <dt className="label">{t.statActive}</dt>
                  </div>
                  <div>
                    <dd className="numeral">{endingSoon}</dd>
                    <dt className="label">{t.statEnding}</dt>
                  </div>
                </dl>
              </section>

              <section className="cm-band">
                <div className={WRAP}>
                  <div className="cm-sec-head is-left">
                    <h2 className="display cm-h2 is-italic">{t.waitingTitle}</h2>
                    <div className="rule-accent" aria-hidden="true" />
                  </div>
                  {waitingList.length === 0 ? (
                    <p className="copy copy-soft">{t.allAnswered}</p>
                  ) : (
                    <div className="cm-cards">
                      {waitingList.map((c) => {
                        const e = c.entries.find((x) => !x.reply)!;
                        return (
                          <article key={c.id} className="cm-card">
                            <div className="cm-card-top">
                              <span className="cm-initials" aria-hidden="true">
                                {initials(c.name)}
                              </span>
                              <div>
                                <h3 className="display-sm">{c.name}</h3>
                                <p className="label">
                                  {c.programme} · {fmt.long(e.date)}
                                </p>
                              </div>
                            </div>
                            <p className="cm-excerpt">{tx(e.text)}</p>
                            <button type="button" className="textlink" onClick={() => openClient(c.id)}>
                              {t.answer}
                              <Arrow />
                            </button>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>

              <section className={`cm-sec ${WRAP}`}>
                <div className="cm-sec-head is-left">
                  <h2 className="display cm-h2">{t.allClients}</h2>
                  <div className="rule-accent" aria-hidden="true" />
                </div>
                <div className="cm-ledger" role="table" aria-label={t.allClients}>
                  <div className="cm-row cm-row-head" role="row">
                    <span role="columnheader">{t.colClient}</span>
                    <span role="columnheader">{t.colLast}</span>
                    <span role="columnheader">{t.colStatus}</span>
                    <span role="columnheader">{t.colAccess}</span>
                  </div>
                  {[...clients]
                    .sort((a, b) => Number(waiting(b)) - Number(waiting(a)) || Number(a.status === "ended") - Number(b.status === "ended"))
                    .map((c) => {
                      const last = c.entries[0];
                      const left = daysBetween(DEMO_TODAY, c.end);
                      const total = Math.max(1, daysBetween(c.start, c.end));
                      const status =
                        c.status === "ended"
                          ? t.stEnded
                          : c.status === "paused"
                            ? t.stPaused
                            : c.status === "invited"
                              ? t.stInvited
                              : !last
                                ? t.stEmpty
                                : waiting(c)
                                  ? t.stWaiting
                                  : t.stAnswered;
                      return (
                        <button key={c.id} type="button" role="row" className={`cm-row${c.status === "ended" ? " is-ended" : ""}`} onClick={() => openClient(c.id)}>
                          <span role="cell" className="cm-cell-name">
                            <span className="cm-initials" aria-hidden="true">
                              {initials(c.name)}
                            </span>
                            <span>
                              <strong className="display-sm">{c.name}</strong>
                              <em>{c.programme}</em>
                            </span>
                          </span>
                          <span role="cell" className="cm-cell-last">
                            {last ? (
                              <>
                                <b>{fmt.short(last.date)}</b> {tx(last.text)}
                              </>
                            ) : (
                              "–"
                            )}
                          </span>
                          <span role="cell">
                            <i className={`cm-pill-status${waiting(c) && c.status === "active" ? " is-waiting" : ""}`}>{status}</i>
                          </span>
                          <span role="cell" className="cm-cell-access">
                            {c.status === "ended" ? (
                              t.deletionOn(fmt.short(addDays(c.end, deleteAfter)))
                            ) : (
                              <>
                                {t.daysLeft(Math.max(0, left))}
                                <span className="cm-meter" aria-hidden="true">
                                  <span style={{ width: `${Math.min(100, Math.max(0, (1 - left / total) * 100))}%` }} />
                                </span>
                              </>
                            )}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </section>
            </main>
          )}

          {screen === "client" && active && (
            <main key={`client-${active.id}`} className="cm-in">
              <section className={`cm-client-head ${WRAP}`}>
                <button type="button" className="textlink is-back" onClick={() => go("inbox")}>
                  <Arrow className="cm-flip" />
                  {t.back}
                </button>
                <div className="cm-client-title">
                  <span className="cm-initials is-large" aria-hidden="true">
                    {initials(active.name)}
                  </span>
                  <div>
                    <p className="label cm-kicker">
                      {active.programme} · {active.email}
                    </p>
                    <h1 className="display cm-h1">{active.name}</h1>
                  </div>
                </div>
                {active.status === "ended" && <p className="cm-notice">{t.endedNote}</p>}
                {active.status === "paused" && <p className="cm-notice">{t.pausedNote}</p>}
              </section>
              <section className={`cm-split ${WRAP}`}>
                <div>
                  {active.entries.length === 0 ? (
                    <p className="copy copy-soft">{t.noEntries}</p>
                  ) : (
                    <Thread
                      entries={active.entries}
                      fmt={fmt}
                      t={t}
                      tx={tx}
                      side="alina"
                      canReply={active.status !== "ended"}
                      onReply={(entryId, text) => {
                        patch(active.id, (c) => ({
                          ...c,
                          entries: c.entries.map((e) => (e.id === entryId ? { ...e, reply: { date: DEMO_TODAY, text } } : e)),
                        }));
                        setToast(t.replyToast);
                      }}
                    />
                  )}
                </div>
                <ManagePanel
                  key={active.id}
                  client={active}
                  t={t}
                  fmt={fmt}
                  deleteAfter={deleteAfter}
                  onExtend={() => patch(active.id, (c) => ({ ...c, end: addDays(c.end < DEMO_TODAY ? DEMO_TODAY : c.end, 30), status: c.status === "ended" ? "active" : c.status }))}
                  onPause={() => patch(active.id, (c) => ({ ...c, status: c.status === "paused" ? "active" : "paused" }))}
                  onEnd={() => patch(active.id, (c) => ({ ...c, end: DEMO_TODAY, status: "ended" }))}
                  onExport={() => setToast(t.exportToast)}
                  onRemove={() => {
                    setClients((list) => list.filter((c) => c.id !== active.id));
                    setToast(t.removedToast);
                    go("inbox");
                  }}
                />
              </section>
            </main>
          )}

          {screen === "new" && (
            <main key="new" className={`cm-in cm-formpage ${WRAP}`}>
              <div className="newsletter-band cm-formband">
                <div>
                  <p className="label cm-kicker">{t.studioKicker}</p>
                  <h1 className="display cm-h2 is-italic">{t.newClient}</h1>
                  <div className="rule-accent" aria-hidden="true" />
                  <p className="copy copy-soft cm-lead">{t.newLead}</p>
                  <p className="cm-lock">
                    <Lock />
                    {t.inviteNote}
                  </p>
                </div>
                <form
                  className="cm-uform"
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    const f = new FormData(e.currentTarget);
                    const name = String(f.get("name") ?? "").trim();
                    const email = String(f.get("email") ?? "").trim();
                    if (!name || !email.includes("@")) return setToast(t.needName);
                    setClients((list) => [
                      ...list,
                      {
                        id: `c${Date.now()}`,
                        name,
                        email,
                        programme: String(f.get("programme") ?? PROGRAMMES[0]),
                        start: DEMO_TODAY,
                        end: String(f.get("end") || addDays(DEMO_TODAY, 90)),
                        status: "invited",
                        entries: [],
                      },
                    ]);
                    setToast(t.invitedToast);
                    go("inbox");
                  }}
                >
                  <label className="cm-ufield">
                    <span className="label">{t.name}</span>
                    <span className="field-wrap">
                      <input className="field" name="name" type="text" autoComplete="off" />
                    </span>
                  </label>
                  <label className="cm-ufield">
                    <span className="label">{t.email}</span>
                    <span className="field-wrap">
                      <input className="field" name="email" type="email" autoComplete="off" />
                    </span>
                  </label>
                  <div className="cm-ufield-row">
                    <label className="cm-ufield">
                      <span className="label">{t.programme}</span>
                      <span className="field-wrap">
                        <select className="field" name="programme" defaultValue={PROGRAMMES[1]}>
                          {PROGRAMMES.map((p) => (
                            <option key={p}>{p}</option>
                          ))}
                        </select>
                      </span>
                    </label>
                    <label className="cm-ufield">
                      <span className="label">
                        {t.access}: {t.end}
                      </span>
                      <span className="field-wrap">
                        <input className="field" name="end" type="date" defaultValue={addDays(DEMO_TODAY, 90)} min={DEMO_TODAY} />
                      </span>
                    </label>
                  </div>
                  <button type="submit" className="btn btn-burgundy">
                    {t.invite}
                    <Arrow />
                  </button>
                </form>
              </div>
            </main>
          )}

          {screen === "settings" && (
            <main key="settings" className={`cm-in cm-formpage ${WRAP}`}>
              <div className="newsletter-band cm-formband">
                <div>
                  <p className="label cm-kicker">{t.studioKicker}</p>
                  <h1 className="display cm-h2 is-italic">{t.settings}</h1>
                  <div className="rule-accent" aria-hidden="true" />
                  <p className="copy copy-soft cm-lead">{t.settingsLead}</p>
                </div>
                <form
                  className="cm-uform"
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
                  <label className="cm-ufield">
                    <span className="label">{t.setWelcome}</span>
                    <textarea className="cm-area" name="welcome" rows={5} defaultValue={tx(welcome)} key={`w-${lang}`} />
                  </label>
                  <label className="cm-ufield">
                    <span className="label">{t.setGuidelines}</span>
                    <textarea className="cm-area" name="guidelines" rows={7} defaultValue={guideList.join("\n")} key={`g-${lang}`} />
                  </label>
                  <label className="cm-ufield">
                    <span className="label">{t.setDelete}</span>
                    <span className="cm-inline">
                      <span className="field-wrap">
                        <input className="field" name="days" type="number" min={1} max={365} defaultValue={deleteAfter} />
                      </span>
                      {t.days}
                    </span>
                    <span className="cm-quiet cm-faint">{t.setDeleteNote}</span>
                  </label>
                  <label className="cm-check">
                    <input type="checkbox" className="consent-box" defaultChecked /> <span>{t.setNotify}</span>
                  </label>
                  <button type="submit" className="btn btn-burgundy">
                    {t.save}
                    <Arrow />
                  </button>
                </form>
              </div>
            </main>
          )}

          <footer className="cm-foot">
            <Image src="/logo/monogram-original@2x.png" alt="" width={400} height={400} unoptimized />
            <p className="label">{t.footer}</p>
          </footer>
        </>
      )}

      <div className="cm-toast" role="status" aria-live="polite">
        {toast && <span>{toast}</span>}
      </div>
    </div>
  );
}

function Lock() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="7" width="11" height="8" stroke="currentColor" />
      <path d="M4 7V4.5a3 3 0 0 1 6 0V7" stroke="currentColor" />
    </svg>
  );
}

function Access({ client, t, fmt }: { client: Client; t: T; fmt: Fmt }) {
  const left = Math.max(0, daysBetween(DEMO_TODAY, client.end));
  const total = Math.max(1, daysBetween(client.start, client.end));
  return (
    <div className="cm-access">
      <div className="cm-access-row">
        <span>{t.accessUntil(fmt.long(client.end))}</span>
        <span className="label">{t.daysOf(left)}</span>
      </div>
      <span className="cm-meter" aria-hidden="true">
        <span style={{ width: `${Math.min(100, Math.max(0, (1 - left / total) * 100))}%` }} />
      </span>
    </div>
  );
}

function Composer({
  label,
  placeholder,
  button,
  rows,
  dateLine,
  onSend,
}: {
  label: string;
  placeholder: string;
  button: string;
  rows: number;
  dateLine?: string;
  onSend: (text: string) => void;
}) {
  const [text, setText] = useState("");
  const area = useRef<HTMLTextAreaElement>(null);
  return (
    <form
      className="cm-sheet"
      onSubmit={(e) => {
        e.preventDefault();
        const v = text.trim();
        if (!v) return area.current?.focus();
        onSend(v);
        setText("");
      }}
    >
      <div className="cm-sheet-head">
        <span className="label">{label}</span>
        {dateLine && <span className="cm-sheet-date">{dateLine}</span>}
      </div>
      <textarea ref={area} className="cm-paper" rows={rows} value={text} placeholder={placeholder} aria-label={label} onChange={(e) => setText(e.target.value)} />
      <div className="cm-sheet-foot">
        <button type="submit" className="btn btn-burgundy">
          {button}
          <Arrow />
        </button>
      </div>
    </form>
  );
}

function Thread({
  entries,
  fmt,
  t,
  tx,
  side,
  canReply = false,
  onReply,
}: {
  entries: Entry[];
  fmt: Fmt;
  t: T;
  tx: (v: Bi) => string;
  side: "client" | "alina";
  canReply?: boolean;
  onReply?: (entryId: string, text: string) => void;
}) {
  return (
    <ol className="cm-thread">
      {entries.map((e) => (
        <li key={e.id} className="cm-entry">
          <div className="cm-entry-date">
            <span className="numeral">{fmt.day(e.date)}</span>
            <span className="label">{fmt.month(e.date)}</span>
          </div>
          <div className="cm-entry-body">
            <p className="label cm-entry-who">{side === "client" ? t.you : t.colClient}</p>
            <p className="cm-text">{tx(e.text)}</p>
            {e.reply ? (
              <div className="cm-reply">
                <div className="cm-reply-head">
                  <span className="cm-avatar">
                    <Image src={PHOTO.letter} alt="" width={160} height={200} unoptimized />
                  </span>
                  <span>
                    <strong className="display-sm">Alina Rogall</strong>
                    <span className="label">{fmt.long(e.reply.date)}</span>
                  </span>
                </div>
                <p className="cm-letter">{tx(e.reply.text)}</p>
                <p className="script cm-sign">Alina</p>
              </div>
            ) : side === "client" ? (
              <p className="cm-pending">
                <span aria-hidden="true" />
                {t.waitingClient}
              </p>
            ) : canReply && onReply ? (
              <div className="cm-reply is-open">
                <Composer label={t.replyLabel} placeholder={t.replyPlaceholder} button={t.sendReply} rows={5} onSend={(text) => onReply(e.id, text)} />
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

function ManagePanel({
  client,
  t,
  fmt,
  deleteAfter,
  onExtend,
  onPause,
  onEnd,
  onExport,
  onRemove,
}: {
  client: Client;
  t: T;
  fmt: Fmt;
  deleteAfter: number;
  onExtend: () => void;
  onPause: () => void;
  onEnd: () => void;
  onExport: () => void;
  onRemove: () => void;
}) {
  const [ask, setAsk] = useState(false);
  const left = Math.max(0, daysBetween(DEMO_TODAY, client.end));
  const total = Math.max(1, daysBetween(client.start, client.end));
  return (
    <aside className="cm-panel" aria-label={t.access}>
      <div className="rule-accent" aria-hidden="true" />
      <h2 className="display-sm cm-panel-title">{t.access}</h2>
      {client.status !== "ended" && (
        <>
          <p className="cm-panel-days">
            <span className="numeral">{left}</span>
            <span className="label">{t.days}</span>
          </p>
          <span className="cm-meter" aria-hidden="true">
            <span style={{ width: `${Math.min(100, Math.max(0, (1 - left / total) * 100))}%` }} />
          </span>
        </>
      )}
      <dl className="cm-dl">
        <div>
          <dt>{t.start}</dt>
          <dd>{fmt.long(client.start)}</dd>
        </div>
        <div>
          <dt>{t.end}</dt>
          <dd>{fmt.long(client.end)}</dd>
        </div>
        <div>
          <dt>{t.colStatus}</dt>
          <dd>{client.status === "ended" ? t.deletionOn(fmt.long(addDays(client.end, deleteAfter))) : client.status === "paused" ? t.stPaused : t.daysLeft(left)}</dd>
        </div>
      </dl>
      <div className="cm-actions">
        <button type="button" className="cm-act" onClick={onExtend}>
          {t.extend}
          <Arrow />
        </button>
        {client.status !== "ended" && (
          <button type="button" className="cm-act" onClick={onPause}>
            {client.status === "paused" ? t.resume : t.pause}
            <Arrow />
          </button>
        )}
        {client.status !== "ended" && (
          <button type="button" className="cm-act" onClick={onEnd}>
            {t.endNow}
            <Arrow />
          </button>
        )}
        <button type="button" className="cm-act" onClick={onExport}>
          {t.exportClient}
          <Arrow />
        </button>
      </div>
      <div className="cm-danger">
        {ask ? (
          <>
            <p>{t.removeAsk}</p>
            <div className="cm-danger-row">
              <button type="button" className="cm-x is-danger" onClick={onRemove}>
                {t.removeYes}
              </button>
              <button type="button" className="cm-x" onClick={() => setAsk(false)}>
                {t.cancel}
              </button>
            </div>
          </>
        ) : (
          <button type="button" className="cm-x is-danger" onClick={() => setAsk(true)}>
            {t.remove}
          </button>
        )}
      </div>
    </aside>
  );
}
