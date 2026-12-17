import Header from "@/components/Header";
import Footer from "@/components/Footer";

/** One row of a legal page: a paragraph, a sub-heading, a list, an address block,
    a labelled link, or a marked place where the client's own wording still goes. */
export type LegalRow =
  | string
  | { slot: string }
  | { label: string; link: string }
  | { h3: string }
  | { h4: string }
  | { ul: string[] }
  | { lines: string[] }
  /** a paragraph the law wants to stand out (Art. 21 objection right): normal case, set apart in a framed block */
  | { box: string };
/** `added`: the section was written by PENAXIS, not taken from the client's own legal text (shown with a mark for her review). */
export type LegalSection = { h2?: string; rows: LegalRow[]; added?: boolean };

/** Web addresses inside a paragraph become links. A full stop at the very end of the sentence stays outside the link. */
function Linked({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (!/^https?:\/\//.test(part)) return part;
        const url = part.replace(/[.,;:]+$/, "");
        return (
          <span key={i}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="legal-link">
              {url}
            </a>
            {part.slice(url.length)}
          </span>
        );
      })}
    </>
  );
}

const T = {
  de: { label: "Rechtliches", draft: "Entwurf", slot: "Folgt", added: "Ergänzt von PENAXIS · bitte prüfen" },
  en: { label: "Legal", draft: "Draft", slot: "To follow", added: "Added by PENAXIS · please review" },
};

/**
 * Layout for Impressum and Datenschutzerklärung (and their English pages).
 * The legal wording comes from the client; until then every open place is a visible, marked slot,
 * so nothing here can be mistaken for finished legal text.
 */
export default function LegalPage({
  lang = "de",
  title,
  note,
  remark,
  sections,
}: {
  lang?: "de" | "en";
  title: string;
  /** shown with the word "Draft" while the client's wording is still open */
  note?: string;
  /** a plain remark without the draft mark, e.g. which language version is binding */
  remark?: string;
  sections: LegalSection[];
}) {
  const t = T[lang];
  return (
    <>
      <Header lang={lang} />
      <main className="sub" lang={lang}>
        <article className="legal mx-auto max-w-[820px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16">
          <header>
            <span className="label text-brown-soft">{t.label}</span>
            <h1 className="display legal-h1 mt-6 text-brown">{title}</h1>
            {note ? (
              <p className="legal-note">
                <strong>{t.draft}.</strong> {note}
              </p>
            ) : null}
            {remark ? <p className="legal-note">{remark}</p> : null}
          </header>

          {sections.map((s, n) => (
            <section key={s.h2 ?? n} className={s.h2 ? undefined : "is-plain"}>
              {/* a zero-width space after each slash lets long compound headings break there on phones */}
              {s.added ? <span className="legal-added">{t.added}</span> : null}
              {s.h2 ? <h2>{s.h2.replace(/\//g, "/\u200b")}</h2> : null}
              {s.rows.map((r, i) =>
                typeof r === "string" ? (
                  <p key={i}>
                    <Linked text={r} />
                  </p>
                ) : "h3" in r ? (
                  <h3 key={i}>{r.h3}</h3>
                ) : "h4" in r ? (
                  <h4 key={i}>{r.h4}</h4>
                ) : "ul" in r ? (
                  <ul key={i}>
                    {r.ul.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ) : "lines" in r ? (
                  <p key={i} className="legal-lines">
                    {r.lines.map((line, k) => (
                      <span key={k}>{line}</span>
                    ))}
                  </p>
                ) : "box" in r ? (
                  <p key={i} className="legal-box">
                    <Linked text={r.box} />
                  </p>
                ) : "link" in r ? (
                  <p key={i}>
                    {r.label ? <>{r.label} </> : null}
                    <a href={r.link} target="_blank" rel="noopener noreferrer" className="legal-link">
                      {r.link}
                    </a>
                  </p>
                ) : (
                  <p key={i} className="legal-slot">
                    <span>{t.slot}</span>
                    {r.slot}
                  </p>
                ),
              )}
            </section>
          ))}
        </article>
      </main>
      <Footer lang={lang} />
    </>
  );
}
