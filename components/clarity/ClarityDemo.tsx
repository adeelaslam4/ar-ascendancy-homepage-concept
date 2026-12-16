"use client";

/* ─── Clarity Mirror: clickable design preview (16 Dec 2026) ───────────────────────────────────
   One page, six screens, held in memory only. It shows how the client area could look and feel
   in Alina's design. It is not the product: there is no login, no database, no email.
   Screens: login → client space · Alina's inbox → one client · new client · settings.
   What the client writes here shows up in Alina's inbox, and her reply shows up in the client
   space, so the whole exchange can be walked through in a call. */

import { useEffect, useMemo, useRef, useState } from "react";
import { Monogram } from "@/components/Logo";
import { DEFAULTS, DEMO_TODAY, PROGRAMMES, SEED, STR, type Bi, type Client, type Entry, type Lang } from "@/lib/clarity-demo";

type Screen = "login" | "space" | "inbox" | "client" | "new" | "settings";

const DAY = 86400000;
const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
const addDays = (iso: string, n: number) => new Date(toDate(iso).getTime() + n * DAY).toISOString().slice(0, 10);
const daysBetween = (a: string, b: string) => Math.round((toDate(b).getTime() - toDate(a).getTime()) / DAY);

function useFmt(lang: Lang) {
  return useMemo(() => {
    const long = new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    const short = new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
    return { long: (iso: string) => long.format(toDate(iso)), short: (iso: string) => short.format(toDate(iso)) };
  }, [lang]);
}

const waiting = (c: Client) => c.status !== "ended" && c.entries.some((e) => !e.reply);

export default function ClarityDemo() {
  const [lang, setLang] = useState<Lang>("de");
  const [screen, setScreen] = useState<Screen>("login");
  const [clients, setClients] = useState<Client[]>(SEED);
  const [activeId, setActiveId] = useState("helena");
  const [toast, setToast] = useState("");
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [guideOpen, setGuideOpen] = useState(false);
  const [welcome, setWelcome] = useState<Bi>(DEFAULTS.welcome);
  const [guidelines, setGuidelines] = useState<string[] | null>(null);
  const [deleteAfter, setDeleteAfter] = useState(DEFAULTS.deleteAfterDays);
  const top = useRef<HTMLDivElement>(null);

  const t = STR[lang];
  const fmt = useFmt(lang);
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
  const patch = (id: string, fn: (c: Client) => Client) => setClients((list) => list.map((c) => (c.id === id ? fn(c) : c)));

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
        <main className="cm-login">
          <Monogram className="cm-login-mark" />
          <h1 className="display cm-login-title">{t.loginTitle}</h1>
          <p className="cm-login-lead">{t.loginLead}</p>
          <form
            className="cm-form cm-login-form"
            onSubmit={(e) => {
              e.preventDefault();
              go("space");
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
            <button type="submit" className="cm-btn cm-btn-main">
              {t.signIn}
            </button>
            <p className="cm-quiet">
              <span className="cm-link is-static">{t.forgot}</span>
            </p>
          </form>
          <p className="cm-quiet">{t.inviteOnly}</p>
          <p id="cm-login-demo" className="cm-quiet cm-faint">
            {t.loginDemo}
          </p>
        </main>
      ) : (
        <>
          <header className="cm-bar">
            <div className="cm-bar-in">
              <button type="button" className="cm-brand" onClick={() => go(isStudio ? "inbox" : "space")}>
                <Monogram className="cm-brand-mark" />
                <span className="display-sm">{t.product}</span>
              </button>
              <nav className="cm-nav" aria-label={t.product}>
                {isStudio ? (
                  <>
                    <button type="button" aria-current={screen === "inbox" || screen === "client" ? "page" : undefined} onClick={() => go("inbox")}>
                      {t.clients}
                    </button>
                    <button type="button" aria-current={screen === "new" ? "page" : undefined} onClick={() => go("new")}>
                      {t.newClient}
                    </button>
                    <button type="button" aria-current={screen === "settings" ? "page" : undefined} onClick={() => go("settings")}>
                      {t.settings}
                    </button>
                  </>
                ) : (
                  <>
                    <button type="button" aria-expanded={guideOpen} onClick={() => setGuideOpen((v) => !v)}>
                      {t.guidelines}
                    </button>
                    <button type="button" onClick={() => setToast(t.exportToast)}>
                      {t.exportMine}
                    </button>
                  </>
                )}
                <button type="button" onClick={() => go("login")}>
                  {t.signOut}
                </button>
              </nav>
            </div>
          </header>

          {screen === "space" && me && (
            <main className="cm-page cm-narrow">
              <h1 className="display cm-h1">{t.hello(me.name.split(" ")[0])}</h1>
              <p className="cm-quiet">{t.accessUntil(fmt.long(me.end))}</p>

              {guideOpen && (
                <section className="cm-sheet" aria-label={t.guidelines}>
                  <div className="cm-sheet-head">
                    <h2 className="label">{t.guidelines}</h2>
                    <button type="button" className="cm-link" onClick={() => setGuideOpen(false)}>
                      {t.close}
                    </button>
                  </div>
                  <ul className="cm-guide">
                    {guideList.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </section>
              )}

              {welcomeOpen && (
                <section className="cm-sheet cm-welcome" aria-label={t.welcomeLabel}>
                  <div className="cm-sheet-head">
                    <h2 className="label">{t.welcomeLabel}</h2>
                    <button type="button" className="cm-link" onClick={() => setWelcomeOpen(false)}>
                      {t.close}
                    </button>
                  </div>
                  <p className="cm-letter">{tx(welcome)}</p>
                  <p className="cm-sign">Alina</p>
                </section>
              )}

              <Composer
                label={t.composeLabel}
                placeholder={t.composePlaceholder}
                button={t.send}
                note={t.onlyYou}
                rows={6}
                onSend={(text) => {
                  patch(me.id, (c) => ({ ...c, entries: [{ id: `n${c.entries.length + 1}`, date: DEMO_TODAY, text }, ...c.entries] }));
                  setToast(t.sentToast);
                }}
              />

              <h2 className="label cm-section">{t.history}</h2>
              <Thread entries={me.entries} lang={lang} fmt={fmt} t={t} tx={tx} side="client" />
            </main>
          )}

          {screen === "inbox" && (
            <main className="cm-page">
              <h1 className="display cm-h1">{t.inboxHello}</h1>
              <p className="cm-quiet">{t.waitingCount(clients.filter(waiting).length)}</p>

              <div className="cm-ledger" role="table" aria-label={t.clients}>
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
                      <button
                        key={c.id}
                        type="button"
                        role="row"
                        className={`cm-row${c.status === "ended" ? " is-ended" : ""}`}
                        onClick={() => {
                          setActiveId(c.id);
                          go("client");
                        }}
                      >
                        <span role="cell" className="cm-cell-name">
                          <strong className="display-sm">{c.name}</strong>
                          <em>{c.programme}</em>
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
                          <i className={`cm-pill${waiting(c) && c.status === "active" ? " is-waiting" : ""}`}>{status}</i>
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
            </main>
          )}

          {screen === "client" && active && (
            <main className="cm-page">
              <button type="button" className="cm-link cm-back" onClick={() => go("inbox")}>
                ← {t.back}
              </button>
              <h1 className="display cm-h1">{active.name}</h1>
              <p className="cm-quiet">
                {t.programme}: {active.programme} · {active.email}
              </p>
              {active.status === "ended" && <p className="cm-notice">{t.endedNote}</p>}
              {active.status === "paused" && <p className="cm-notice">{t.pausedNote}</p>}

              <div className="cm-split">
                <div>
                  {active.entries.length === 0 ? (
                    <p className="cm-quiet">{t.noEntries}</p>
                  ) : (
                    <Thread
                      entries={active.entries}
                      lang={lang}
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
              </div>
            </main>
          )}

          {screen === "new" && (
            <NewClient
              t={t}
              onCreate={(c) => {
                setClients((list) => [...list, c]);
                setToast(t.invitedToast);
                go("inbox");
              }}
              onInvalid={() => setToast(t.needName)}
            />
          )}

          {screen === "settings" && (
            <main className="cm-page cm-narrow">
              <h1 className="display cm-h1">{t.settings}</h1>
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
                <label className="cm-field cm-field-inline">
                  <span>{t.setDelete}</span>
                  <span className="cm-inline">
                    <input name="days" type="number" min={1} max={365} defaultValue={deleteAfter} /> {t.days}
                  </span>
                </label>
                <p className="cm-quiet cm-faint">{t.setDeleteNote}</p>
                <label className="cm-check">
                  <input type="checkbox" defaultChecked /> <span>{t.setNotify}</span>
                </label>
                <button type="submit" className="cm-btn cm-btn-main">
                  {t.save}
                </button>
              </form>
            </main>
          )}
        </>
      )}

      <div className="cm-toast" role="status" aria-live="polite">
        {toast && <span>{toast}</span>}
      </div>
    </div>
  );
}

type T = (typeof STR)["de"];
type Fmt = { long: (iso: string) => string; short: (iso: string) => string };

function Composer({
  label,
  placeholder,
  button,
  note,
  rows,
  onSend,
}: {
  label: string;
  placeholder: string;
  button: string;
  note?: string;
  rows: number;
  onSend: (text: string) => void;
}) {
  const [text, setText] = useState("");
  return (
    <form
      className="cm-compose"
      onSubmit={(e) => {
        e.preventDefault();
        const v = text.trim();
        if (!v) return;
        onSend(v);
        setText("");
      }}
    >
      <label className="cm-field">
        <span>{label}</span>
        <textarea rows={rows} value={text} placeholder={placeholder} onChange={(e) => setText(e.target.value)} />
      </label>
      <div className="cm-compose-foot">
        {note ? <p className="cm-quiet cm-faint">{note}</p> : <span />}
        <button type="submit" className="cm-btn cm-btn-main" disabled={!text.trim()}>
          {button}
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
  lang: Lang;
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
          <p className="cm-date display-sm">{fmt.long(e.date)}</p>
          <p className="cm-text">{tx(e.text)}</p>
          {e.reply ? (
            <div className="cm-reply">
              <p className="cm-reply-meta">
                {side === "client" ? t.replyFrom : t.replyLabel} · {fmt.long(e.reply.date)}
              </p>
              <p className="cm-letter">{tx(e.reply.text)}</p>
              <p className="cm-sign">Alina</p>
            </div>
          ) : side === "client" ? (
            <p className="cm-pending">{t.waitingClient}</p>
          ) : canReply && onReply ? (
            <div className="cm-reply is-open">
              <Composer label={t.replyLabel} placeholder={t.replyPlaceholder} button={t.sendReply} rows={5} onSend={(text) => onReply(e.id, text)} />
            </div>
          ) : null}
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
  return (
    <aside className="cm-panel" aria-label={t.access}>
      <h2 className="label">{t.access}</h2>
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
        <button type="button" className="cm-btn" onClick={onExtend}>
          {t.extend}
        </button>
        {client.status !== "ended" && (
          <button type="button" className="cm-btn" onClick={onPause}>
            {client.status === "paused" ? t.resume : t.pause}
          </button>
        )}
        {client.status !== "ended" && (
          <button type="button" className="cm-btn" onClick={onEnd}>
            {t.endNow}
          </button>
        )}
        <button type="button" className="cm-btn" onClick={onExport}>
          {t.exportClient}
        </button>
      </div>
      <div className="cm-danger">
        {ask ? (
          <>
            <p>{t.removeAsk}</p>
            <div className="cm-actions is-row">
              <button type="button" className="cm-btn cm-btn-main" onClick={onRemove}>
                {t.removeYes}
              </button>
              <button type="button" className="cm-btn" onClick={() => setAsk(false)}>
                {t.cancel}
              </button>
            </div>
          </>
        ) : (
          <button type="button" className="cm-link is-danger" onClick={() => setAsk(true)}>
            {t.remove}
          </button>
        )}
      </div>
    </aside>
  );
}

function NewClient({ t, onCreate, onInvalid }: { t: T; onCreate: (c: Client) => void; onInvalid: () => void }) {
  return (
    <main className="cm-page cm-narrow">
      <h1 className="display cm-h1">{t.newClient}</h1>
      <form
        className="cm-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const name = String(f.get("name") ?? "").trim();
          const email = String(f.get("email") ?? "").trim();
          if (!name || !email.includes("@")) return onInvalid();
          onCreate({
            id: `c${Date.now()}`,
            name,
            email,
            programme: String(f.get("programme") ?? PROGRAMMES[0]),
            start: DEMO_TODAY,
            end: String(f.get("end") || addDays(DEMO_TODAY, 90)),
            status: "invited",
            entries: [],
          });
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
        <p className="cm-quiet cm-faint">{t.inviteNote}</p>
        <button type="submit" className="cm-btn cm-btn-main">
          {t.invite}
        </button>
      </form>
    </main>
  );
}
