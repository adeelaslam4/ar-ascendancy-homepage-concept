import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import { OFFER_PHOTOS } from "@/lib/images";
import { BLOG_DEMO } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Blog | A.R. ASCENDANCY",
  description:
    "Der Blog von A.R. ASCENDANCY: Beiträge von Alina Rogall zu Klarheit, Entscheidungen, Selbstführung und Veränderung.",
};

/* Layout after the client's example (her screenshot "Blog-Designbeispiel", 29 Nov):
   the newest article large at the top with its text card overlapping the picture,
   the other articles beneath in rows of three.
   Only her first article exists so far — the three cards below are marked placeholders. */

const FEATURED = {
  title: "Warum Erholung nicht reicht, wenn du anschließend in dasselbe System zurückkehrst",
  // the opening lines of her article, unchanged
  excerpt:
    "Du kommst nach ein oder zwei Wochen zurück und bist nach dem Urlaub wieder erschöpft. Hello, Post-Holiday-Syndrom. Doch vielleicht liegt es nicht daran, dass du dich im Urlaub falsch erholt hast.",
  href: BLOG_DEMO,
};

const WRAP = "mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14";

export default function BlogIndex() {
  return (
    <>
      <Header current="Blog" />

      <main className="sub">
        <section className={`${WRAP} pb-20 pt-10 md:pb-28 md:pt-16`}>
          <Reveal>
            <h1 className="display text-[2.6rem] leading-[1.05] text-brown sm:text-[3.4rem] lg:text-[4.2rem]">Blog</h1>
            <div className="rule rule-draw mt-8 w-20" />
          </Reveal>

          {/* ───────── Neuester Beitrag: großes Bild, Textkarte überlappt ───────── */}
          <article className="post-feature mt-12 md:mt-16">
            <a href={FEATURED.href} className="post-feature-img frame" aria-hidden="true" tabIndex={-1}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={OFFER_PHOTOS.blog} alt="" fetchPriority="high" />
            </a>
            <div className="post-feature-card">
              <span className="label text-brown-soft">Neuester Beitrag</span>
              <h2 className="display mt-5 text-[1.55rem] leading-[1.18] text-brown md:text-[1.9rem] xl:text-[2.15rem]">
                <a href={FEATURED.href} className="post-title-link">
                  {FEATURED.title}
                </a>
              </h2>
              <p className="mt-5 text-[1rem] leading-[1.75] text-brown-soft">{FEATURED.excerpt}</p>
              <a href={FEATURED.href} className="textlink mt-7">
                Weiterlesen
                <Arrow />
              </a>
            </div>
          </article>

          {/* ───────── Weitere Beiträge: Dreierreihe ───────── */}
          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <article key={n} className="post-card is-placeholder">
                <div className="post-card-img" aria-hidden="true">
                  <span>Beitragsbild</span>
                </div>
                <span className="label mt-6 block text-brown-soft">Datum</span>
                <h2 className="display mt-3 text-[1.3rem] leading-[1.25] text-brown">Titel deines nächsten Artikels</h2>
                <p className="mt-3 text-[0.97rem] leading-[1.7] text-brown-soft">
                  Hier stehen automatisch die ersten Zeilen des Artikels, zwei bis drei Zeilen lang.
                </p>
                <span className="textlink mt-5 opacity-60">
                  Weiterlesen
                  <Arrow />
                </span>
              </article>
            ))}
          </div>

          <aside className="mx-auto mt-20 max-w-[820px] border border-dashed border-gold-line bg-cream-soft px-6 py-8 md:mt-24 md:px-10 md:py-10">
            <span className="label text-brown-soft">Hinweis zur Vorschau · nicht Teil der Seite</span>
            <p className="copy mt-5">
              Die drei unteren Karten sind Platzhalter. Sobald du weitere Artikel veröffentlichst, erscheinen sie hier
              von selbst: der neueste groß oben, die anderen darunter in Dreierreihen, jeweils mit Beitragsbild, Datum,
              Titel und den ersten Zeilen.
            </p>
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
}
