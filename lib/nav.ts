/** One menu for every page (client feedback 29 Nov: "1:1" instead of "Angebot", "About" instead of
    "Über mich", "Speaking" back in). */
export const BLOG_DEMO = "/blog/nach-dem-urlaub-wieder-erschoepft";

/** The About page (/about) and the blog overview (/blog) exist as first designs but are not linked yet.
    Set to true once Penaxis has released them to the client: the menu, "Read my story" on the homepage
    and "Alle Beiträge" under the article then lead to them. */
export const NEW_PAGES_LIVE = true; // released to the client on 2 Dec
const ABOUT_HREF = NEW_PAGES_LIVE ? "/about" : "/#ueber-mich";
const BLOG_HREF = NEW_PAGES_LIVE ? "/blog" : BLOG_DEMO;

export type NavItem = { label: string; href: string; title?: string };

export const NAV: NavItem[] = [
  { label: "Startseite", href: "/" },
  { label: "1:1", href: "/angebot", title: "1:1 – Angebotsseite" },
  { label: "About", href: ABOUT_HREF },
  { label: "Speaking", href: "/#speaking" },
  { label: "Blog", href: BLOG_HREF },
  { label: "Kontakt", href: "#kontakt" },
];

/** English menu for the trial translation (/en). */
export const NAV_EN: NavItem[] = [
  { label: "Home", href: "/en" },
  { label: "1:1", href: "/angebot", title: "1:1 – offer page (German for now)" },
  { label: "About", href: ABOUT_HREF },
  { label: "Speaking", href: "/#speaking" },
  { label: "Blog", href: BLOG_HREF },
  { label: "Contact", href: "#kontakt" },
];

/** @deprecated kept so older imports keep working */
export const SUBPAGE_NAV = NAV;
