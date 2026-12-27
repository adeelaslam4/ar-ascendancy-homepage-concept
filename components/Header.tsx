"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CALENDLY } from "@/lib/links";
import { NAV, NAV_EN, otherLanguagePath, type NavItem } from "@/lib/nav";

const T = {
  de: { home: "A.R. ASCENDANCY – Startseite", main: "Hauptnavigation", lang: "Sprache", cta: "Kostenfreies Erstgespräch", ctaTitle: "Link zu Calendly", close: "Menü schließen", open: "Menü öffnen", mobile: "Mobile Navigation", toDe: "Deutsche Version", toEn: "English version", client: "Kunden-Login", clientHref: "/clarity-mirror" },
  en: { home: "A.R. ASCENDANCY – Home", main: "Main navigation", lang: "Language", cta: "Free initial consultation", ctaTitle: "Link to Calendly", close: "Close menu", open: "Open menu", mobile: "Mobile navigation", toDe: "Deutsche Version", toEn: "English version", client: "Client Login", clientHref: "/clarity-mirror?lang=en" },
};

/** DE | EN. The current language is plain text, the other one links to the same page in that language. */
function LangSwitch({ lang, className }: { lang: "de" | "en"; className: string }) {
  const t = T[lang];
  const pathname = usePathname() || "/";
  return (
    <span className={className} aria-label={t.lang}>
      {lang === "de" ? (
        <span className="text-brown" aria-current="true">DE</span>
      ) : (
        <Link href={otherLanguagePath(pathname, "de")} hrefLang="de" title={t.toDe} className="transition-colors duration-300 hover:text-burgundy">DE</Link>
      )}
      <span className="h-3 w-px bg-gold-line" />
      {lang === "en" ? (
        <span className="text-brown" aria-current="true">EN</span>
      ) : (
        <Link href={otherLanguagePath(pathname, "en")} hrefLang="en" title={t.toEn} className="transition-colors duration-300 hover:text-burgundy">EN</Link>
      )}
    </span>
  );
}

/** Discreet "Client Login" for the Clarity Mirror (client, 14 Dec): a small lock, the word only on wide screens */
function ClientLogin({ lang, mobile = false }: { lang: "de" | "en"; mobile?: boolean }) {
  const t = T[lang];
  const lock = (
    <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <rect x="4.5" y="9" width="11" height="7.5" rx="1.5" />
      <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
  return mobile ? (
    <a href={t.clientHref} className="flex items-center gap-2 text-[0.75rem] tracking-[0.18em] uppercase text-brown-soft transition-colors duration-300 hover:text-burgundy">
      {lock}
      {t.client}
    </a>
  ) : (
    <a
      href={t.clientHref}
      title={t.client}
      aria-label={t.client}
      className="ml-1 flex items-center gap-1.5 whitespace-nowrap text-[0.72rem] tracking-[0.14em] uppercase text-brown-soft transition-colors duration-300 hover:text-burgundy"
    >
      {lock}
      <span className="hidden min-[1400px]:inline">{t.client}</span>
    </a>
  );
}

/** `current` marks the page you are on; `lang="en"` is set by the English pages under /en. */
export default function Header({ nav, current, lang = "de" }: { nav?: NavItem[]; current?: string; lang?: "de" | "en" } = {}) {
  // the page language for browsers and screen readers (the shared layout says "de")
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const t = T[lang];
  nav = nav ?? (lang === "en" ? NAV_EN : NAV);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      /* While the phone menu is open the header has no blur: a backdrop-filter makes the header the frame for
         the fixed full-screen menu, which then only covered the header and let the page show through
         (client screenshot, 17 Dec). */
      className={`sticky top-0 z-40 ${
        open
          ? "bg-cream"
          : `transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
              scrolled ? "bg-cream/85 backdrop-blur-md shadow-[0_1px_0_0_rgba(201,173,140,0.45)]" : "bg-transparent"
            }`
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3 md:px-10 md:py-4 lg:px-14">
        {/* Logo: original artwork, stacked — monogram, wordmark, then the tagline beneath in the logo colour */}
        <Link href={lang === "en" ? "/en" : "/"} className="group flex flex-col items-center gap-[6px]" aria-label={t.home}>
          <Image
            src="/logo/monogram-original@2x.png"
            alt=""
            width={654}
            height={660}
            priority
            unoptimized
            className="h-10 w-auto transition-opacity duration-500 group-hover:opacity-80 md:h-12"
          />
          <Image
            src="/logo/wordmark-original@2x.png"
            alt="A.R. ASCENDANCY"
            width={926}
            height={66}
            priority
            unoptimized
            className="h-[9px] w-auto md:h-[11px]"
          />
          <span className="label mt-[5px] whitespace-nowrap text-[0.44rem] leading-none tracking-[0.22em] text-brown md:mt-[7px] md:text-[0.5rem]">
            Clarity - Decision - Ascent
          </span>
        </Link>

        {/* Desktop nav */}
        {/* from 1280px the button is in the bar (client, 1 Dec); five entries, the language switch and the button
            share one line at every width */}
        <nav className="main-nav hidden items-center gap-8 lg:flex lg:gap-9" aria-label={t.main}>
          {nav.map((n) => (
            <a
              key={n.label}
              href={n.href}
              title={n.title}
              aria-current={current && n.label === current ? "page" : undefined}
              className="navlink whitespace-nowrap text-[0.82rem] font-medium tracking-[0.12em] uppercase text-brown transition-colors duration-300 hover:text-burgundy"
            >
              {n.label}
            </a>
          ))}
          <LangSwitch lang={lang} className="ml-2 flex items-center gap-2 text-[0.74rem] tracking-[0.16em] text-brown-soft" />
          <ClientLogin lang={lang} />
          <a href={CALENDLY} className="btn-pill ml-1 hidden whitespace-nowrap xl:inline-flex min-[1400px]:ml-4" title={t.ctaTitle}>
            {t.cta}
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.close : t.open}
          className="relative z-50 flex h-10 w-10 items-center justify-center lg:hidden"
        >
          <span className="relative block h-3.5 w-6">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-brown transition-transform duration-300 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-px w-full bg-brown transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 bottom-0 h-px w-full bg-brown transition-transform duration-300 ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col bg-cream px-8 pt-32 pb-12 transition-opacity duration-400 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-7" aria-label={t.mobile}>
          {nav.map((n) => (
            <a
              key={n.label}
              href={n.href}
              onClick={() => setOpen(false)}
              className="display text-[2rem] text-brown"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="mt-auto flex items-center justify-between gap-4">
          <LangSwitch lang={lang} className="flex items-center gap-3 text-[0.75rem] tracking-[0.18em] text-brown-soft" />
          <ClientLogin lang={lang} mobile />
        </div>
      </div>
    </header>
  );
}
