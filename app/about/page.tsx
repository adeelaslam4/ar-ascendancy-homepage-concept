import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Drift from "@/components/Drift";
import Stagger from "@/components/Stagger";
import Arrow from "@/components/Arrow";
import { ABOUT_PHOTOS } from "@/lib/images";
import { CALENDLY } from "@/lib/links";

export const metadata: Metadata = {
  title: "About – Transformative Führung at its highest level | A.R. ASCENDANCY",
  description:
    "Alina Rogall, Founder & CEO von A.R. ASCENDANCY: ihre Geschichte von Berlin 2023 bis zur Gründung – transformative Führung, Selbstführung und emotionale Kontrolle.",
};

/* All copy is the client's wording from her Miro board ("3. Über Mich", 29 Nov), unchanged.
   Her instruction: every word she set in extra bold stays bold, so that readers who only skim still
   follow the journey. Bold = <B>. Her keywords were red on the board only; here they are normal text.
   Line breaks inside a paragraph are hers as well.
   The long text is deliberately NOT inside a scroll animation: it must always be readable. */

const B = ({ children }: { children: React.ReactNode }) => <strong>{children}</strong>;

const WRAP = "mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14";

export default function About() {
  return (
    <>
      <Header current="About" />
      <Drift />

      <main className="sub">
        {/* ───────── 1 · 2023, Berlin — Text links, Foto rechts ───────── */}
        <section className={`${WRAP} pb-24 pt-8 md:pb-32 md:pt-14 lg:pt-20`}>
          {/* the headline runs across the page, text and picture follow beneath */}
          <Reveal>
            <h1 className="display about-h1 text-brown">Transformative Führung at its highest level</h1>
            <div className="rule rule-draw mt-9 w-20" />
          </Reveal>
          <div className="mt-12 grid gap-14 md:mt-16 md:grid-cols-12 md:gap-10 lg:gap-16">
            <div className="md:col-span-7">
              <div className="about-body">
                <p className="about-lead">
                  2023 zog ich allein nach Berlin: raus aus dem Bekannten, raus aus vermeintlicher Sicherheit und
                  hinein in ein Leben, das ich zu diesem Zeitpunkt selbst noch nicht greifen konnte.
                </p>
                <p>
                  Je mehr Zeit ich dort mit mir selbst verbrachte, desto bewusster nahm ich wahr, was ich jahrelang
                  übergangen hatte: meinen Körper, meine Gewohnheiten, meine Beziehungen und schließlich meine gesamte
                  bisherige Lebensführung.
                </p>
                <p>
                  Ich veränderte meine Ernährung, begann konsequent zu trainieren, hinterfragte meine Routinen und zog
                  mich immer stärker zurück. Ich konsumierte andere Inhalte, verbrachte unglaublich viel Zeit mit mir
                  selbst und begann, meine eigene Gedankenwelt vollständig neu zu betrachten. Genau hier fand
                  transformative Führung statt.
                </p>
                <p className="about-lead" lang="en">
                  I was locked in. For years.
                </p>
              </div>
            </div>
            <Reveal
              variant="image"
              delay={150}
              className="mat mx-auto w-full max-w-[420px] pr-5 md:col-span-5 md:max-w-none md:self-start md:pr-6 lg:col-span-4 lg:col-start-9"
            >
              <figure className="frame drift aspect-[4/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ABOUT_PHOTOS.one} alt="Alina Rogall, Founder & CEO von A.R. ASCENDANCY" fetchPriority="high" />
              </figure>
            </Reveal>
          </div>
        </section>

        {/* ───────── 2 · Loslassen, Prägung, Mangel — Foto rechts neben dem Schluss ───────── */}
        <section className="bg-cream-soft">
          <div className={`${WRAP} py-24 md:py-32`}>
            <div className="grid gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
              <div className="about-body md:col-span-7">
                <p>
                  Durch transformative Führung kam ich meinem inneren Selbst und meiner eigenen Spiritualität immer
                  näher. Ich nutzte auch die <B>Astrologie als persönliches Instrument der Selbstreflexion</B> und
                  Selbstführung. Dadurch gewann ich <B>tiefgreifende Perspective Shifts</B> über mich selbst, meine
                  Beziehungen und meine berufliche Richtung.
                  <br />
                  Und je klarer ich wurde, desto weniger konnte ich Dinge weiterführen, nur weil sie einmal Teil
                  meiner Realität gewesen waren.
                </p>
                <p>
                  <B>Ich begann loszulassen. Ohne Rechtfertigung. Von heute auf morgen.</B>
                  <br />
                  Menschen. Beziehungen. Freundschaften. Gewohnheiten. Vorstellungen davon, wie mein Leben auszusehen
                  hatte. Mein Standard: emotionale Kontrolle
                  <br />
                  Und irgendwann wurde dieser Wandel so radikal, dass es sich anfühlte, als würde mir meine gesamte
                  bisherige Realität weggerissen.{" "}
                  <B>
                    <span lang="en">I quit the Illusion!</span>
                  </B>
                </p>
                <p className="about-lead">Hinter dieser Entwicklung stand aber auch eine sehr verletzte Seite von mir:</p>
                <p>
                  Ich bin mit schwierigen familiären Erfahrungen aufgewachsen. Später prägte mich auch, dass ich über
                  ein Jahrzehnt keinen Kontakt zu meinem Vater hatte. Ich war immer ein <B>Vaterkind</B> und somit
                  lernte ich <B>Selbstführung</B> bereits in jungen Jahren.
                  <br />
                  Meine Oma und mein Bruder waren dagegen ein großer Teil meiner Kindheit.
                </p>
                <p>
                  <B>Ich bin außerdem mit sehr viel Mangel aufgewachsen. Materiell, aber auch mental.</B> Mir wurde
                  früh vermittelt, dass Mangel normal ist: dass wenig zu haben, wenig zu erwarten und sich damit
                  abzufinden ein selbstverständlicher Teil des Lebens ist. <B>25 Jahre lang</B> war genau das meine{" "}
                  <B>vertraute Realität</B>, weil ich nach den Vorstellungen einer prägenden Bezugsperson gelebt habe.
                  Bis ich Jahre später anfing, mein <B>subconscious mind</B> bewusst zu <B>brainwashen</B>: weg von
                  Mangel, rein in emotionale Kontrolle und eine neue innere Realität.
                </p>
                <p>
                  Für mich gab es nur diese eine Option, weil ich wusste:
                  <br />
                  <B>
                    <span lang="en">Nobody’s coming to rescue you. You have to do this on your own.</span>
                  </B>
                  <br />
                  Das war transformative Führung auf höchstem Niveau.
                </p>
              </div>
              {/* on the board this picture sits to the right of the closing lines */}
              <Reveal
                variant="image"
                className="mx-auto w-full max-w-[380px] md:col-span-5 md:max-w-none md:self-end lg:col-span-4 lg:col-start-9"
              >
                <figure className="frame drift aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ABOUT_PHOTOS.two} alt="Alina Rogall" loading="lazy" />
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────── 3 · Fülle, Dubai, Gründung — reine Lesestrecke ───────── */}
        <section className={`${WRAP} py-24 md:py-32 lg:py-36`}>
          <div className="about-body mx-auto max-w-[760px]">
            <p>
              Je länger ich in Berlin lebte und mich Stück für Stück aus dieser Prägung löste, desto mehr entstand in
              mir etwas vollkommen Gegenteiliges: <B>wahre Fülle.</B> Nicht, weil plötzlich im Außen alles da war.{" "}
              <B>
                Sondern weil ich innerlich aufgehört hatte, Mangel zu meiner Normalität und zur Grenze meiner Zukunft
                zu machen.
              </B>
              <br />
              Mit meiner Selbstführung begann ich aus einer anderen inneren Grundlage heraus zu denken, zu wählen und
              schließlich auch zu kreieren.
            </p>
            <p className="about-lead">
              Ende 2025 gewann meine Vision endgültig an Volumen und Richtung. Und ich schützte sie zunächst
              vollkommen für mich.
            </p>
            <p>
              Im Januar 2026 verlor ich meine Oma. <B>Meine Kindheit und Vergangenheit holten mich ein.</B>
              <br />
              Da Selbstführung für mich gelebter Alltag ist, packte ich eine Woche später meinen Koffer und flog für
              drei Wochen alleine nach Dubai.
              <br />
              Die Mentalität dort resonierte tief mit dem, was ich längst in mir etabliert hatte:{" "}
              <B>
                <span lang="en">Think bigger. Create on your own.</span>
              </B>{" "}
              Möglichkeiten sehen und nicht die gegenwärtige Realität zur Grenze dessen machen, was als Nächstes
              entstehen kann.
            </p>
            <p>
              Weil transformative Führung längst mein eigener Standard geworden war, begann ich nur wenige Wochen
              später <B>A.R. ASCENDANCY</B> als Solopreneurship aufzubauen.
              <br />
              Ohne finanzielles Sicherheitsnetz.
              <br />
              Ohne Erfahrung darin, ein Unternehmen aufzubauen.
              <br />
              <B>Ohne meiner Familie oder meinem bisherigen Umfeld davon zu erzählen.</B>
              <br />
              <B>Ich arbeitete monatelang bewusst im Stillen.</B> Jeden Abend zusätzlich zu meiner 40h-Woche im
              Gericht.
            </p>
            {/* italic on the board */}
            <p className="about-aside" lang="en">
              I call it <B>uncompromising self-commitment:</B> Go all in for yourself, everyyy time. Even when you have
              nothing and no one on your side!
            </p>
            <p>
              <B>Ich begann auf meinem iPad zu gründen.</B> Zu diesem Zeitpunkt hatte ich keine anderen Mittel.
              <br />
              I mean: build from wherever you are. <B>Meine Vision war groß genug dafür.</B>
            </p>
            <p>
              Und ich erzählte meiner Mutter und meinem Bruder davon erst, als die großen Entscheidungen längst
              gefallen waren: als <B>A.R. ASCENDANCY bereits online war und ich mein Beamtenverhältnis beendet hatte.</B>
            </p>
            <p>
              Weil ich wusste: Menschen, die meinen Schmerz oder meine Richtung früher nicht verstanden hatten, mussten
              meine neue Vision nicht plötzlich verstehen, damit sie für mich richtig sein durfte.
            </p>
          </div>
        </section>

        {/* ───────── 4 · Verlust und Wendepunkt — Foto links, danach Button zur Angebotsseite ───────── */}
        <section className="bg-cream-soft">
          <div className={`${WRAP} py-24 md:py-32`}>
            <div className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
              <Reveal variant="image" className="mat mx-auto w-full max-w-[380px] pr-5 md:col-span-5 md:max-w-none md:pr-6 lg:col-span-4">
                <figure className="frame drift aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ABOUT_PHOTOS.three} alt="Alina Rogall im Porträt" loading="lazy" />
                </figure>
              </Reveal>
              <div className="md:col-span-7 lg:col-start-6">
                <div className="about-body">
                  <p>
                    Monate später, noch in meinem Gründungsjahr, <B>verlor</B> ich auch meinen <B>Vater.</B>
                    <br />
                    <B>Meine Kindheit und meine alte Realität holten mich damit noch einmal mit voller Wucht ein.</B>
                    <br />
                    <span lang="en">But after every lesson comes a blessing:</span>
                    <br />
                    In diesem Verlust wurde transformative Führung für mich vollkommen real. Ich ging bewusst durch den
                    Schmerz und sah gleichzeitig zwei Versionen von mir: die, die ich einmal war, und die, die ich
                    heute bin. Und ich wusste, dass ich diese neue Version von mir aus tiefstem Herzen begrüße - mit
                    allem, was es gebraucht hatte, um zu ihr zu werden.
                    <br />
                    Und heute bin ich an einem Punkt, an dem du diese Zeilen von mir lesen darfst.
                  </p>
                </div>
                <div className="mt-10">
                  <a href="/angebot" className="btn btn-solid" title="Zur Angebotsseite">
                    View my exceptional offers
                    <Arrow />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── 5 · Heute ───────── */}
        <section className={`${WRAP} py-24 md:py-32 lg:py-36`}>
          <div className="about-body mx-auto max-w-[760px]">
            <p className="about-lead">Heute habe ich alles und binde mich aus Wahl, statt aus Bedürftigkeit.</p>
            <p>
              <B>Ich kann eine Realität verlassen, bevor die nächste vollständig sichtbar ist.</B>
              <br />
              Und ich kann meine Richtung halten, auch wenn niemand neben mir steht und sagt:
              <br />
              <em>Das wird funktionieren.</em>
              <br />
              Darin zeigt sich für mich emotionale Kontrolle.
            </p>
            <p>
              Genau daraus ist <B>A.R. ASCENDANCY</B> entstanden. Gelebte transformative Führung und der Überzeugung,
              dass deine bisherige Realität nicht darüber bestimmen muss, was als Nächstes für dich möglich ist.
            </p>
            <p>
              Heute arbeite ich mit Menschen, die spüren, dass ihre bisherige Realität nicht mehr zu dem passt, was sie
              eigentlich aufbauen wollen. Menschen, die bereit sind, klar hinzusehen, bewusst zu entscheiden und{" "}
              <B>Verantwortung für ihre nächste Version zu übernehmen.</B>
            </p>
            <p>
              Ich will weitergeben, was ich selbst lernen musste: Klarheit zu schaffen, bewusst zu entscheiden{" "}
              <B>und die eigene Richtung so lange zu halten, bis aus einer Vision gelebte Realität wird.</B>
            </p>
            <p className="about-lead" lang="en">
              Think consciously. Change everything.
            </p>
            <p>
              PS: Heute bin ich Ende 20, unendlich dankbar und zugleich privilegiert, genau das an dich weitergeben zu
              dürfen.
            </p>
            <p lang="en">
              I became the best version of myself.
              <br />
              <B>I became HER. Now I give her back to the world.</B>
            </p>
            <p className="script about-sign" lang="en">
              Her Ascendancy.
            </p>
          </div>
        </section>

        {/* ───────── Abschluss-CTA ───────── */}
        <section className="bg-cream-soft">
          <div className="px-4 pb-5 pt-5 md:px-8 md:pb-8 md:pt-8 lg:px-12">
            <Stagger className="cta-card newsletter-band mx-auto max-w-[1400px] text-brown">
              <div className="flex flex-col items-center gap-9 px-8 py-16 text-center md:px-14 md:py-24">
                <p data-s className="display text-[2.2rem] leading-[1.08] text-brown sm:text-[3rem] lg:text-[3.8rem]" lang="en">
                  Ready to step into your new reality?
                </p>
                <a data-s href={CALENDLY} className="btn btn-solid btn-lg" title="Link zu Calendly">
                  Book your free Client Check-In
                  <Arrow />
                </a>
              </div>
            </Stagger>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
