/** One menu for every page (client feedback 29 Nov: "1:1" instead of "Angebot", "About" instead of
    "Über mich", "Speaking" back in). */
export const BLOG_DEMO = "/blog/nach-dem-urlaub-wieder-erschoepft";

export type NavItem = { label: string; href: string; title?: string };

export const NAV: NavItem[] = [
  { label: "Startseite", href: "/" },
  { label: "1:1", href: "/angebot", title: "1:1 – Angebotsseite" },
  { label: "About", href: "/#ueber-mich", title: "About-Seite folgt" },
  { label: "Speaking", href: "/#speaking" },
  { label: "Blog", href: BLOG_DEMO },
  { label: "Kontakt", href: "#kontakt" },
];

/** English menu for the trial translation (/en). */
export const NAV_EN: NavItem[] = [
  { label: "Home", href: "/en" },
  { label: "1:1", href: "/angebot", title: "1:1 – offer page (German for now)" },
  { label: "About", href: "/#ueber-mich", title: "About page to follow" },
  { label: "Speaking", href: "/#speaking" },
  { label: "Blog", href: BLOG_DEMO },
  { label: "Contact", href: "#kontakt" },
];

/** @deprecated kept so older imports keep working */
export const SUBPAGE_NAV = NAV;
