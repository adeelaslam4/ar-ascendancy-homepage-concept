import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal, { Line } from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import HeaderHeightVar from "@/components/HeaderHeightVar";
import { CALENDLY } from "@/lib/links";
import { PHOTOS } from "@/lib/images";

/* ─── Review page, round 4 (client, 14 Dec) ───────────────────────────────────────────────────────────
   A review page for Alina, not part of the website and not linked in the menu.
   The photo choices are all made and on the real pages. One layout question is left: on desktop, where
   should "Her Ascendancy" sit in the homepage header? She asked to see an alternative before deciding.
     S1  as on the website now: centred under the claim, the claim stays left
     S2  claim and signature centred in the text column
     S3  claim and signature centred across the whole header, above the button
   The header is a 1:1 copy of the live one (app/page.tsx). The versions differ from 1024px only;
   on phones and tablets all three look like the website.
   Once she has chosen: apply it in app/page.tsx and app/en/page.tsx and delete this page,
   components/HeaderHeightVar.tsx, the "Photo options" CSS block and the public/media/opt-*.jpg files. */

export const metadata: Metadata = { title: "Header options (review) | A.R. ASCENDANCY", robots: { index: false, follow: false } };

const HERO = PHOTOS.hero;
const WRAP = "mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14";
type Sign = "under" | "column" | "page";

function HomeHero({ sign }: { sign: Sign }) {
  return (
        <section className="mx-auto max-w-[1400px] px-6 pb-24 pt-8 md:px-10 md:pb-32 md:pt-12 lg:px-14 lg:pt-16">
          <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-20">
            <Reveal variant="image" className="mat md:col-span-6 lg:col-span-5">
              <figure className="frame drift ratio w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={HERO} alt="Alina Rogall, Founder & CEO A.R. ASCENDANCY" loading="lazy" />
              </figure>
            </Reveal>

            <div className="hero-copy md:col-span-6 lg:col-span-6 lg:col-start-7">
              {/* One typography for the whole positioning line, exactly as in the Miro board.
                  .hero-h1 sizes the type to the column so the three lines never re-wrap
                  (desktop, MacBook or phone: always exactly three lines). */}
              <Reveal as="p" variant="lines" delay={80} className="display hero-h1 text-[1.9rem] leading-[1.2] text-brown sm:text-[2.2rem] lg:text-[2.6rem] xl:text-[2.85rem]">
                <Line>Führungskräfte Coaching -</Line>
                <Line>CONSULTING, MENTORING</Line>
                <Line>&amp; STRATEGIC ADVISORY</Line>
              </Reveal>

              <Reveal delay={360}>
                <div className="rule rule-draw mt-9 w-16" />
                <p className="copy measure mt-9">
                  Als Consultant, Mentor &amp; Strategic Advisor unterstütze ich Menschen mit
                  Veränderungswunsch dabei Klarheit zu finden, selbstsichere Entscheidungen zu
                  treffen und sich selbst zu führen.
                </p>
                <p className="copy measure mt-5">
                  Meine Mission ist es, dich zu begleiten, diesen hohen Standard zu erreichen.
                </p>
              </Reveal>

              <Reveal delay={480} className={sign === "page" ? "lg:hidden" : undefined}>
                <div className={`hero-sign mt-9${sign === "column" ? " is-column" : ""}`}>
                  <p className="text-[1.1rem] font-semibold tracking-[0.01em] text-brown">
                    Think consciously. Change everything.
                  </p>
                  <p className="script mt-3 text-[2rem] text-burgundy md:text-[2.2rem]" aria-label="Her Ascendancy">
                    Her Ascendancy
                  </p>
                </div>
              </Reveal>

            </div>
          </div>

          {sign === "page" ? (
            <Reveal delay={480} className="hero-sign-page hidden lg:block">
              <p className="text-[1.1rem] font-semibold tracking-[0.01em] text-brown">
                Think consciously. Change everything.
              </p>
              <p className="script mt-3 text-[2rem] text-burgundy md:text-[2.2rem]" aria-label="Her Ascendancy">
                Her Ascendancy
              </p>
            </Reveal>
          ) : null}

          {/* CTA centred beneath the self-presentation (client wish 30 Oct), label bold for emphasis */}
          <Reveal delay={200} className="mt-16 flex flex-col items-center gap-5 text-center md:mt-20">
            <span className="label-strong text-brown">Ready to meet the standard?</span>
            <a href={CALENDLY} className="btn btn-solid" title="Kostenfreies Erstgespräch – Calendly">
              Kostenfreies Erstgespräch vereinbaren
              <Arrow />
            </a>
          </Reveal>
        </section>
  );
}

const OPTIONS: { code: string; sign: Sign; what: string; note?: string }[] = [
  { code: "S1", sign: "under", what: "Centred under the line “Think consciously. Change everything.”", note: "on the website now" },
  { code: "S2", sign: "column", what: "Both lines centred in the text column" },
  { code: "S3", sign: "page", what: "Both lines centred across the whole header, above the button" },
];

export default function HeaderOptions() {
  return (
    <>
      <Header />
      <HeaderHeightVar />

      <main className="opts">
        <section className={`${WRAP} pb-16 pt-10 md:pb-20 md:pt-16`}>
          <p className="label text-burgundy">Review page · not part of the website</p>
          <h1 className="display mt-6 text-[2.6rem] leading-[1.05] text-brown sm:text-[3.4rem] lg:text-[4.4rem]">Header options</h1>
          <div className="rule mt-8 w-20" />
          <p className="copy measure mt-8">
            You asked to see an alternative for “Her Ascendancy” in the homepage header on desktop. Here are three
            versions of the header, one below the other. Please open this page on a desktop screen and tell us the
            code you prefer.
          </p>
          <p className="copy measure mt-4">On phones all three look the same as the website, so nothing changes there.</p>
          <ul className="opts-index mt-10">
            {OPTIONS.map((o) => (
              <li key={o.code}>
                <a href={`#${o.code}`}>
                  <span className="opts-code">{o.code}</span>
                  <span>{o.what}</span>
                  {o.note ? <span className="opts-count">{o.note}</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="opts-group">
          <div className="opts-head">
            <div className={WRAP}>
              <span className="opts-code is-large">S</span>
              <h2 className="display text-[1.7rem] leading-[1.15] md:text-[2.3rem]">Homepage: “Her Ascendancy” in the header</h2>
              <p>3 versions, one below the other</p>
            </div>
          </div>
          {OPTIONS.map((o) => (
            <div key={o.code} id={o.code} className="opt">
              <div className="opt-bar">
                <div className={`${WRAP} opt-bar-in`}>
                  <span className="opts-code">{o.code}</span>
                  <span className="opt-what">
                    <strong>Version {o.code}</strong>
                    {o.note ? ` · ${o.note}` : ""}
                  </span>
                  <span className="opt-file">{o.what}</span>
                </div>
              </div>
              <HomeHero sign={o.sign} />
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
