import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal, { Line } from "@/components/Reveal";
import Stagger from "@/components/Stagger";
import Drift from "@/components/Drift";
import Arrow from "@/components/Arrow";
import HeaderHeightVar from "@/components/HeaderHeightVar";
import { CALENDLY, SPEAKING_MAIL } from "@/lib/links";

/* ─── Photo options (client, 11 Dec) ──────────────────────────────────────────────────────────────────
   A review page for Alina, not part of the website and not linked in the menu.
   Seven sections of the homepage and the 1:1 page are shown several times, once per photo, so she can
   compare the photos in the real layout and name the version she wants (A1, A2, …).
   The sections are 1:1 copies of the live ones (app/page.tsx, app/angebot/page.tsx); only the photo differs.
   Version 1 is always the photo that is on the website now.
   Once she has chosen: put the chosen file in the place in lib/images.ts and delete this page. */

export const metadata: Metadata = { title: "Photo options (review) | A.R. ASCENDANCY", robots: { index: false, follow: false } };

const V = 1;
const m = (name: string) => `/media/${name}.jpg?v=${V}`;
const live = (name: string) => `/media/${name}.jpg?v=3`; // the file that is on the website now (same address as in lib/images.ts)
const WRAP = "mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14";
type P = { photo: string; pos?: string };

const RESILIENZ = [
  "Stress Resilience",
  "Resilienz Coaching",
  "Nervous System",
  "Regeneration & Sleep",
  "Movement & Breathwork",
  "Conscious Daily Routines",
];

function HomeHero({ photo }: P) {
  return (
        <section className="mx-auto max-w-[1400px] px-6 pb-24 pt-8 md:px-10 md:pb-32 md:pt-12 lg:px-14 lg:pt-16">
          <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-20">
            <Reveal variant="image" className="mat md:col-span-6 lg:col-span-5">
              <figure className="frame drift ratio w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="Alina Rogall, Founder & CEO A.R. ASCENDANCY" loading="lazy" />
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

              <Reveal delay={480}>
                <p className="mt-9 text-[1.1rem] font-semibold tracking-[0.01em] text-brown">
                  Think consciously. Change everything.
                </p>
                <p className="script mt-3 text-[2rem] text-burgundy md:text-[2.2rem]" aria-label="Her Ascendancy">
                  Her Ascendancy
                </p>
              </Reveal>

            </div>
          </div>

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

function HomeStory({ photo }: P) {
  return (
        <section className="bg-cream-soft">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40">
            <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
              <div className="story-copy md:col-span-7 lg:col-span-6">
                <Reveal as="p" variant="lines" className="display story-h lines-flow-sm text-[1.65rem] leading-[1.35] text-brown sm:text-[1.9rem] lg:text-[2.3rem]">
                  <Line>Ich weiß, wie es ist, eine vertraute</Line>
                  <Line>Realität zu verlassen, bevor die</Line>
                  <Line>nächste vollständig sichtbar ist.</Line>
                </Reveal>
                <Reveal delay={200}>
                  <div className="rule rule-draw mt-9 w-16" />
                  <p className="copy measure mt-9">
                    Genau daraus ist <strong className="font-semibold">A.R. ASCENDANCY</strong>{" "}
                    entstanden: klar sehen, bewusst entscheiden und die eigene Richtung halten, bis
                    Veränderung zur gelebten Realität wird.
                  </p>
                </Reveal>
                <Reveal delay={320}>
                  <div className="mt-9">
                    <p className="text-[1.05rem] font-semibold text-brown">Alina Rogall</p>
                    <p className="mt-1 text-[0.95rem] text-brown-soft">Founder &amp; CEO, A.R. ASCENDANCY <span className="mx-1 text-gold-line">•</span> Berlin</p>
                  </div>
                  <a href="/about" className="textlink mt-9" title="Zur About-Seite">
                    Read my story
                    <Arrow />
                  </a>
                </Reveal>
              </div>

              <Reveal variant="image" delay={120} className="mat is-left w-full md:col-span-5 md:ml-auto md:max-w-[440px] lg:col-span-4 lg:col-start-9">
                <figure className="frame drift ratio w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="Alina Rogall" loading="lazy" />
                </figure>
              </Reveal>
            </div>
          </div>
        </section>
  );
}

function HomeSpeaking({ photo }: P) {
  return (
        <section>
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40">
            <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
              <Reveal as="figure" variant="image" className="frame drift ratio w-full md:col-span-5 md:max-w-[460px] lg:col-span-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="Alina Rogall" loading="lazy" />
              </Reveal>

              <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
                <Reveal as="h2" variant="lines" className="display text-[2.2rem] leading-[1.08] text-brown lg:text-[2.9rem]">
                  <Line>Speaking &amp; Podcasts</Line>
                </Reveal>
                <Reveal delay={160}>
                  <div className="rule rule-draw mt-8 w-16" />
                  <p className="copy measure mt-8">
                    Für Bühnen, Interviews und Gespräche rund um meine Arbeit und zu meiner Person,
                    die neue Perspektiven auf Mindset, Entscheidungen, Self-Leadership und Veränderung
                    eröffnen.
                  </p>
                </Reveal>
                <Reveal delay={280}>
                  <a href={SPEAKING_MAIL} className="btn btn-champagne mt-10">
                    Podcast &amp; Speaking Anfragen
                    <Arrow />
                  </a>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
  );
}

function HomeCta({ photo }: P) {
  return (
          <div className="px-4 pb-5 md:px-8 md:pb-8 lg:px-12">
            <Stagger className="cta-card newsletter-band mx-auto max-w-[1400px] text-brown">
              {/* faint photograph behind the call to action, as behind the Haltung claim (client 3 Dec) */}
              <div className="haltung-bg on-band" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="" loading="lazy" />
              </div>
              {/* heading and button sit side by side only where both fit (from 1280px); below that the button goes under the heading */}
              <div className="grid gap-10 px-6 py-16 md:px-14 md:py-24 lg:px-20 lg:py-28 xl:grid-cols-12 xl:gap-8">
                <div className="xl:col-span-7">
                  <p data-s className="display text-[2.15rem] leading-[1.05] text-brown sm:text-[2.7rem] lg:text-[3.5rem]">
                    Ready for your
                    <br />
                    new reality?
                  </p>
                </div>
                <div className="flex xl:col-span-5 xl:col-start-8 xl:items-end xl:justify-end">
                  <a data-s href={CALENDLY} className="btn btn-solid" title="Kostenfreies Erstgespräch – Calendly">
                    Kostenfreies Erstgespräch vereinbaren
                    <Arrow />
                  </a>
                </div>
              </div>
            </Stagger>
          </div>
  );
}

function OfferHero({ photo }: P) {
  return (
        <section className={`${WRAP} pb-24 pt-8 md:pb-32 md:pt-14 lg:pt-20`}>
          <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
            <div className="hero-copy md:col-span-7">
              {/* one typography for the whole line, as on the homepage */}
              <Reveal as="p" variant="lines" delay={80} className="display offer-h1 lines-flow-sm text-[1.5rem] leading-[1.2] text-brown">
                <Line>Coaching von Führungskräften -</Line>
                <Line>CONSULTING, MENTORING</Line>
                <Line>&amp; STRATEGIC ADVISORY</Line>
              </Reveal>
              <Reveal delay={360}>
                <div className="rule rule-draw mt-9 w-20" />
              </Reveal>
              <Reveal delay={420} className="measure mt-9 space-y-5">
                <p className="copy">
                  Was, wenn deine aktuelle Realität nicht bestimmt, was als Nächstes für dich möglich ist? In meiner
                  Arbeit geht es darum, das Bestehende klar zu sehen, ohne dich davon begrenzen zu lassen.
                </p>
                <p className="copy">
                  Ich führe dich in meinem Coaching von Führungskräften mit Mental Reconditioning gezielt dabei, alte
                  Perspektiven und Denkweisen zu durchbrechen und neu zu definieren, was für dich möglich ist.
                </p>
              </Reveal>
              <Reveal delay={520}>
                <a href={CALENDLY} className="btn btn-solid mt-10" title="Kostenfreies Erstgespräch – Calendly">
                  Kostenfreies Erstgespräch vereinbaren
                  <Arrow />
                </a>
              </Reveal>
            </div>
            <Reveal variant="image" delay={150} className="mx-auto w-full max-w-[420px] pr-4 pt-4 md:col-span-5 md:max-w-none md:pl-4 lg:pl-10">
              <div className="arch-wrap">
              <figure className="frame drift ratio">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt="Alina Rogall, Founder & CEO von A.R. ASCENDANCY"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </figure>
              </div>
            </Reveal>
          </div>
        </section>
  );
}

function OfferFrame({ photo, pos }: P) {
  return (
        <section className="bg-cream-soft">
          <div className={`${WRAP} py-24 md:py-32`}>
            <Reveal className="gold-frame">
              <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
                {/* left half: picture on top, text below — the picture takes up the difference so both columns end level */}
                <div className="flex flex-col">
                  <figure className="frame-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo} alt="Alina Rogall" loading="lazy" style={pos ? { objectPosition: pos } : undefined} />
                  </figure>
                  <p className="mt-9 text-[1rem] tracking-[0.02em] text-brown-soft">Beyond the mental work..</p>
                  <h2 className="display mt-3 text-[1.75rem] leading-[1.16] text-brown md:text-[2.2rem]">
                    Resilienz Coaching: Finish what you started!
                  </h2>
                  <div className="mt-8 space-y-5">
                    <p className="copy">
                      Wie klar, belastbar und leistungsfähig du im Business bist, hängt davon ab, welche Grundlage du
                      dir in deinem Alltag legst.
                    </p>
                    <p className="copy">
                      Deshalb fließen neben meinem Coaching von Führungskräften auch individuell Aspekte bewusster
                      Lebensführung in die Zusammenarbeit ein:
                    </p>
                  </div>
                  <ul className="dlist is-plain mt-6">
                    {RESILIENZ.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>

                <div className="gold-divider" aria-hidden="true" />

                <div>
                  <p className="text-[1rem] tracking-[0.02em] text-brown-soft">&amp; specially for Women:</p>
                  <h2 className="display mt-3 text-[1.75rem] leading-[1.16] text-brown md:text-[2.2rem]">
                    Cycle-Informed <span className="whitespace-nowrap">Self-Leadership</span> for the{" "}
                    <span className="whitespace-nowrap">Pre-menopausal</span> Years
                  </h2>
                  <div className="mt-8 space-y-5">
                    <p className="copy">
                      Als Frau bedeutet Self-Leadership für mich auch, den eigenen Körper nicht auszublenden, sondern
                      bewusst mit dem eigenen Zyklus zu arbeiten: in der Art, wie du arbeitest, trainierst,
                      regenerierst und dich ernährst.
                    </p>
                    <p className="copy">
                      Ich habe an einem 1-wöchigen Seminar zu Fasten und Ernährung mit begleitenden Fachvorträgen
                      teilgenommen, selbst gefastet und die vermittelten Prinzipien anschließend in meinen Alltag
                      integriert. <span className="block" />
                      Während des Fastens hatte ich große Sorge, bestehende Muskelmasse zu verlieren, da
                      ich bewusst auf Protein und Creatin verzichtet habe. Ich war selbst überrascht, wie schnell mein
                      Muskelaufbau danach wieder anlief.
                    </p>
                    <p className="copy">
                      Auch meine <strong className="font-semibold">darauffolgende Menstruation</strong> habe ich
                      persönlich als <strong className="font-semibold">außergewöhnlich leicht und angenehm</strong>{" "}
                      erlebt. Diese Erfahrung hat meinen Blick darauf verändert, wie bewusst Ernährung, Training,
                      Regeneration und Körperwahrnehmung in die eigene Selbstführung einbezogen werden können.
                    </p>
                  </div>
                  <p className="script mt-9 text-[1.6rem] !leading-[1.3] text-burgundy md:text-[1.9rem]">
                    Genau dieses Wissen und meine persönliche Erfahrung sind mein Geschenk an dich.
                  </p>
                </div>
              </div>

              <div className="mt-12 text-center md:mt-16">
                <p className="display mx-auto max-w-[900px] text-[1.35rem] leading-[1.35] text-brown md:text-[1.8rem]">
                  Wir integrieren genau das dann in deinen eigenen, persönlichen weekly private &amp; business plan.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-x-9 gap-y-4">
                  <a href="/angebot#ascent" className="textlink">
                    Zum Angebot Ascent
                    <Arrow />
                  </a>
                  <a href="/angebot#ascendancy" className="textlink">
                    Zum Angebot Ascendancy
                    <Arrow />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
  );
}

function OfferStory({ photo }: P) {
  return (
        <section className="bg-cream-soft">
          <div className={`${WRAP} py-24 md:py-32`}>
            <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
              <Stagger className="md:col-span-7">
                <div data-s className="rule-accent" />
                {/* Written together as on the board — not set as a headline, so it does not repeat the homepage
                    (client feedback 29 Nov) */}
                <div className="mt-9 space-y-6">
                  <p data-s className="copy story-lead measure">
                    Ich weiß, wie es ist, eine vertraute Realität zu verlassen, bevor die nächste vollständig sichtbar
                    ist. Über Jahre habe ich Beziehungen, Gewohnheiten, vermeintliche Sicherheiten und schließlich
                    meine Beamtenlaufbahn losgelassen, um ein Leben aufzubauen, das meinen eigenen Werten und meiner
                    Vision entspricht.
                  </p>
                  <p data-s className="copy story-lead measure">
                    Aus dieser Story ist <strong className="font-semibold">A.R. ASCENDANCY</strong> entstanden: klar
                    sehen, bewusst entscheiden und die eigene Richtung halten, bis Veränderung zur gelebten Realität
                    wird.
                  </p>
                </div>
                <div data-s className="mt-11 flex flex-col items-start gap-5">
                  <span className="label-strong text-brown">Ready to do the invisible work?</span>
                  <a href={CALENDLY} className="btn btn-solid" title="Link zu Calendly">
                    Book your intensive 1:1 with me
                    <Arrow />
                  </a>
                </div>
              </Stagger>
              <Reveal variant="image" className="mat mx-auto w-full max-w-[420px] md:col-span-5 md:max-w-none md:pr-6">
                <figure className="frame drift ratio">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt="Alina Rogall" loading="lazy" className="h-full w-full object-cover" />
                </figure>
              </Reveal>
            </div>
          </div>
        </section>
  );
}

type Option = { src: string; file: string; note?: string; pos?: string };
type Group = { code: string; page: string; place: string; sub?: boolean; Section: (p: P) => React.ReactNode; options: Option[] };

const NOW = "on the website now";
const GROUPS: Group[] = [
  { code: "A", page: "Homepage", place: "Header", Section: HomeHero, options: [
    { src: live("home-hero"), file: "HeaderHomepage", note: NOW },
    { src: m("opt-home-hero-2"), file: "IMG_0522", note: "white jumper" },
    { src: m("opt-home-hero-3"), file: "habtihreineideezumverwenden_" },
  ] },
  { code: "B", page: "Homepage", place: "Self-introduction", Section: HomeStory, options: [
    { src: live("home-story"), file: "SelbstvorstellungHomepage", note: NOW },
    { src: m("opt-home-story-2"), file: "IMG_0525", note: "white jumper" },
    { src: m("opt-home-story-3"), file: "where_" },
  ] },
  { code: "C", page: "Homepage", place: "Speaking & Podcasts", Section: HomeSpeaking, options: [
    { src: live("home-speaking"), file: "speaking1favorite", note: NOW },
    { src: m("opt-home-speaking-2"), file: "speaking2favorite" },
    { src: m("opt-home-speaking-3"), file: "speaking3" },
    { src: m("opt-home-speaking-4"), file: "speaking4beautiful.ruhig" },
    { src: m("opt-home-speaking-5"), file: "speaking5favoriteaberwirktSEHRunruhig" },
  ] },
  { code: "D", page: "Homepage", place: "“Ready for your new reality?”", Section: HomeCta, options: [
    { src: live("home-cta"), file: "Readyforyournewreality_2Start", note: NOW },
    { src: m("opt-home-cta-2"), file: "Readyforyournewreality_1Start" },
    { src: m("opt-home-cta-3"), file: "IMG_0503", note: "white jumper" },
  ] },
  { code: "E", page: "1:1 page", place: "Header in the arch", sub: true, Section: OfferHero, options: [
    { src: live("offer-hero"), file: "HeaderOffersPage.final.favorite", note: NOW },
    { src: m("opt-offer-hero-2"), file: "für die OffersPage_", note: "with the bag" },
    { src: m("opt-offer-hero-3"), file: "IMG_0521", note: "white jumper" },
  ] },
  { code: "F", page: "1:1 page", place: "Golden box, “Beyond the mental work”", sub: true, Section: OfferFrame, options: [
    { src: live("offer-frame"), file: "beyondthemental1.favorite", note: NOW },
    { src: m("opt-offer-frame-2"), file: "beyondthemental2.favorite", pos: "50% 50%" },
    { src: m("opt-offer-frame-3"), file: "beyondthementalwork__", pos: "62% 40%" },
  ] },
  { code: "G", page: "1:1 page", place: "Self-introduction", sub: true, Section: OfferStory, options: [
    { src: live("offer-story"), file: "SelbstvorstellungOffersPage", note: NOW },
    { src: m("opt-offer-story-2"), file: "IMG_0566", note: "with the laptop" },
    { src: m("opt-offer-story-3"), file: "whichpage" },
  ] },
];

export default function PhotoOptions() {
  return (
    <>
      <Header />
      <HeaderHeightVar />
      <Drift />

      <main className="opts">
        <section className={`${WRAP} pb-16 pt-10 md:pb-20 md:pt-16`}>
          <p className="label text-burgundy">Review page · not part of the website</p>
          <h1 className="display mt-6 text-[2.6rem] leading-[1.05] text-brown sm:text-[3.4rem] lg:text-[4.4rem]">Photo options</h1>
          <div className="rule mt-8 w-20" />
          <p className="copy measure mt-8">
            Seven sections are shown here several times, each time with a different photo and exactly as they look on
            the website. Every version has a code, for example A2. Please tell us the code you like best for each
            section.
          </p>
          <p className="copy measure mt-4">Version 1 is always the photo that is on the website now.</p>
          <ul className="opts-index mt-10">
            {GROUPS.map((g) => (
              <li key={g.code}>
                <a href={`#${g.code}`}>
                  <span className="opts-code">{g.code}</span>
                  <span>
                    <strong>{g.page}</strong> · {g.place}
                  </span>
                  <span className="opts-count">{g.options.length} versions</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {GROUPS.map((g) => (
          <div key={g.code} id={g.code} className={`opts-group${g.sub ? " sub" : ""}`}>
            <div className="opts-head">
              <div className={WRAP}>
                <span className="opts-code is-large">{g.code}</span>
                <h2 className="display text-[1.7rem] leading-[1.15] md:text-[2.3rem]">
                  {g.page}: {g.place}
                </h2>
                <p>{g.options.length} versions, one below the other</p>
              </div>
            </div>
            {g.options.map((o, i) => (
              <div key={o.src} id={`${g.code}${i + 1}`} className="opt">
                <div className="opt-bar">
                  <div className={`${WRAP} opt-bar-in`}>
                    <span className="opts-code">
                      {g.code}
                      {i + 1}
                    </span>
                    <span className="opt-what">
                      <strong>
                        Version {i + 1} of {g.options.length}
                      </strong>
                      {o.note ? ` · ${o.note}` : ""}
                    </span>
                    <span className="opt-file">Photo: {o.file}</span>
                  </div>
                </div>
                <g.Section photo={o.src} pos={o.pos} />
              </div>
            ))}
          </div>
        ))}
      </main>

      <Footer />
    </>
  );
}
