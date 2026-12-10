# A.R. Ascendancy: Elementor build sheet

Source: `adeelaslam4/ar-ascendancy-homepage-concept`, `main` at commit `89fa7fc` (9 Dec 2026). Read only, nothing in the Next.js code was changed. Every text, in German and English, is in the companion file **copy-deck.md** (pulled from the rendered pages, so it matches the preview word for word, with the client's bold and underline kept).

Rules this sheet follows: free plugins only (no Elementor Pro), plain Elementor widgets so Alina can edit, German at `/`, English at `/en/`.

---

## 1. Pages and routes

| # | German page (URL) | English page (URL) | Build in | Notes |
|---|---|---|---|---|
| 1 | Startseite `/` | Home `/en/` | Elementor page, set as front page (Polylang translates the front page) | |
| 2 | 1:1 `/angebot/` | 1:1 `/en/offers/` | Elementor page | Longest page: 13 sections, 3 price cards |
| 3 | About `/about/` | About `/en/about/` | Elementor page | Story with photo per stage (see gap G6) |
| 4 | Blog `/blog/` | Blog `/en/blog/` | WP posts page (see gap G8) | 1 real article, 3 placeholder cards |
| 5 | Article `/blog/nach-dem-urlaub-wieder-erschoepft/` | `/en/blog/why-rest-is-not-enough/` | WordPress post (Gutenberg editor is easiest for Alina) | SEO title, meta and alt text are set in the concept |
| 6 | Impressum `/impressum/` | Legal notice `/en/legal-notice/` | Elementor page or plain page | Her eRecht24 text is already in (9 Dec). German is binding |
| 7 | Datenschutzerklärung `/datenschutz/` | Privacy policy `/en/privacy-policy/` | Elementor page or plain page | Still only headings and "Text von Alina" slots |

Do **not** rebuild: `/typografie` (font comparison), `/bilder` (photo contact sheet), `/zugang` (password gate), `/about-v2` (now just shows /about), `/api/img` (photo proxy). The password gate is replaced by staging password protection + noindex.

Language switch pairs (for Polylang "translations" links): `/`↔`/en`, `/angebot`↔`/en/offers`, `/about`↔`/en/about`, `/blog`↔`/en/blog`, article↔article, `/impressum`↔`/en/legal-notice`, `/datenschutz`↔`/en/privacy-policy`.

Polylang settings: URL modifications = "language set from the directory name", "hide URL language information for default language" = on (DE at `/`, EN at `/en/`). Slugs differ per language anyway, so Polylang Pro's shared slugs are not needed.

---

## 2. Global design system (Elementor → Site Settings)

### 2.1 Colors (Global Colors)

| Elementor name | HEX | Used for |
|---|---|---|
| Cream (background) | `#EFE6DF` | Page background, buttons' text on dark |
| Cream soft | `#F4EDE7` | Alternating section bands, footer surround, plan cards |
| Cream deep | `#E7DCD3` | Image placeholder background |
| Gold / Champagne (accent) | `#D2B799` | Accent rules, champagne button, card top borders |
| Gold line | `#C9AD8C` | Hairlines, FAQ borders, field underlines, year numbers |
| Logo | `#D6C1A3` | Logo colour (brand rule) |
| Brown (text) | `#4A3434` | All headings and body, solid button |
| Brown soft | `#6E5A5A` | Secondary text, labels, FAQ answers |
| Burgundy | `#7C4242` | "Her Ascendancy" script, hover colour |
| Offer panel tint | `#EADED4` | Home offer panels, Secret Space box (gold 16% on cream) |
| Band tint | `#E7D9CB` | Newsletter band, final CTA cards (gold 28% on cream) |

Brand rule from the client (README): Background `#EFE6DF`, Logo `#D6C1A3`, Accents `#D2B799`, Text `#4A3434`, "Her Ascendancy" `#7C4242`. The others are derived tints.

### 2.2 Fonts

| Role | Family | Weights | Where to get it (free) |
|---|---|---|---|
| Body, nav, buttons | **Manrope** | 400, 500, 600 | Google Fonts (OFL) |
| Headlines | **Bodoni Moda** | 400–540 + italic | Google Fonts (OFL) |
| Labels, tagline "CLARITY - DECISION - ASCENT" | **Caviar Dreams** | 400, 700 (always used bold, uppercase) | Not on Google. Files are in the repo: `public/fonts/CaviarDreams-*.woff2` (see gap G1) |
| Script ("Her Ascendancy", quotes, plan taglines, signature) | **Pinyon Script** | 400 | Google Fonts (OFL) |

Note: the README recommends Great Vibes as the script font, but the live CSS actually renders **Pinyon Script** everywhere (`.script`, `.quote-script`, `.plan-tag`). Build with Pinyon Script, since that is what Alina has been approving. Confirm with Adeel.

GDPR: set Elementor → Settings → Advanced → Google Fonts loading to **local** (or "disabled" and self-host), so no requests go to Google. The concept self-hosts all fonts.

### 2.3 Typography (Global Fonts + per-widget). Desktop 1440 px → phone 390 px

| Style | Font | Size desktop / phone | Weight | Line height | Letter spacing / case |
|---|---|---|---|---|---|
| H1 hero (Home, 1:1) | Bodoni Moda | 44 / 25 px (fits 3 lines exactly) | 460 | 1.08–1.2 | none |
| H1 About | Bodoni Moda italic | 66 / 30 px | 430 | 1.06 | none |
| H1 Blog | Bodoni Moda | 86 / 48 px | 460 | 1.08 | none |
| H1 article, legal | Bodoni Moda | 54 / 38 px | 460 | 1.08 | none |
| H2 section | Bodoni Moda | 46–48 / 24–35 px | 460 | 1.08 | none |
| Big claim / final CTA | Bodoni Moda | 45–56 / 29–34 px | 460 | 1.05–1.3 | none |
| Newsletter headline | Bodoni Moda italic | 48 / 35 px | 460 | 1.12 | none |
| H3 card title, FAQ question | Bodoni Moda | 28 / 24 px; FAQ 22 / 19 px | 480 | 1.2 | none |
| Plan name | Bodoni Moda | 19.5 px | 540 | 1.2 | 0.1em, UPPERCASE |
| Body copy | Manrope | 17.6 / 16.6 px | 400 | 1.8 | none |
| Small copy (plan terms) | Manrope | 14.9 px | 400 | 1.7 | none |
| Article body | Manrope | 17.9 / 17 px | 400 | 1.85 | none |
| Article H2, legal H2 | Manrope | 26 / 22 px; legal 19 / 18 px | 600 | 1.3 | 0.005em |
| Label (eyebrow) | Caviar Dreams | 11.5 px | 700 | 1.5 | 0.24em, UPPERCASE |
| Label strong (CTA lead-in) | Caviar Dreams | 15.2 / 13.8 px | 700 | 1.5 | 0.2em, UPPERCASE |
| Script accent | Pinyon Script | 35 / 32 px | 400 | 1.0 | none |
| Quote (1:1 page) | Pinyon Script | 46 / 31 px (2.9rem / 1.95rem) | 400 | 1.38 | none |
| Nav link | Manrope | 13 px | 500 | 1.5 | 0.12em, UPPERCASE |
| Footer link | Manrope | 16 px | 400 | 1.5 | none |

### 2.4 Buttons (Site Settings → Buttons + one CSS class each)

| Style | Look | Hover | Used for |
|---|---|---|---|
| **Solid** (primary) | BG Brown `#4A3434`, text Cream, 1 px brown border, no radius, padding 16 × 30 px, Manrope 500 13.4 px, 0.14em, UPPERCASE, arrow icon right | Burgundy fill wipes in from the left | All Calendly CTAs ("Kostenfreies Erstgespräch …", "Book your free Client Check-In"), "Weiterlesen", "View my exceptional offers" |
| **Champagne** | BG Gold `#D2B799`, text Brown, no radius | Brown fill, cream text | "Podcast & Speaking Anfragen", newsletter "Join A.R. ASCENDANCY" |
| **Pill** (header) | Transparent, 1 px brown border, radius 999 px, padding 10 × 20 px, 11.5 px, 0.12em | Brown fill, cream text | Header "Kostenfreies Erstgespräch" (shows from 1280 px) |
| **Text link** | Manrope 500 13.4 px UPPERCASE 0.14em, 1 px Gold-line underline, arrow | Burgundy text + line, arrow moves 4 px | "Mehr dazu", "Read my story", "Zum Angebot …", "Alle Beiträge" |
| Social circle | 42 px brown circle, cream icon | Burgundy, lifts 2 px | Footer LinkedIn, mail, YouTube |

Arrow icon: a thin 18 × 10 px line arrow. Use Elementor's button icon with an uploaded SVG (Icons → Upload SVG is free) or Font Awesome "long-arrow-alt-right".

### 2.5 Layout, spacing, breakpoints

- Content width: **1400 px** max (Site Settings → Layout → Content width 1400). Side padding 56 px desktop, 40 px tablet, 24 px phone.
- Section padding (top/bottom): **144–160 px** desktop, **128 px** tablet, **96 px** phone. Hero top is tighter: 64 px desktop, 32 px phone.
- Grid: 12 columns; text column capped at **38 rem (≈ 608 px)**.
- Rounded cards (newsletter, final CTA, footer): radius **32 px** desktop, **28 px** phone, inset 48 / 32 / 16 px from the page edge.
- Hairline rule: 64 px × 1 px Gold line at 70% opacity. Accent rule: 64 px × 2 px Gold.
- Image ratios: portraits **4:5**, quote portrait **3:4**, faint background photos **16:7** (home) / **16:9** (1:1), blog feature 16:10.5.
- Concept breakpoints: 640 / 768 / 1024 / 1280 px. Elementor defaults: Mobile ≤ 767, Tablet ≤ 1024. Add the "Laptop" breakpoint (1366) only if needed. Header switches to the burger menu below **1024 px**.

---

## 3. Free stack per feature

| Feature | Free tool |
|---|---|
| Page building | Elementor (free) + Flexbox/Grid Containers |
| Header + footer, per language | Ultimate Addons Header Footer Builder (UAE HFB): Site Logo, Navigation Menu, Copyright widgets |
| Languages, switcher | Polylang (free): language switcher inside the WP menus |
| Booking | Plain links to Calendly (`https://calendly.com/cocoxchanels/clientcheck-in`, still to be confirmed). No embed in the concept |
| Newsletter | Mailchimp. WPForms Lite and CF7 have no free Mailchimp link, so use **MC4WP: Mailchimp for WordPress** (free) or Mailchimp's own embed code in an HTML widget (see gap G9) |
| Global CSS for the pieces Elementor free cannot style | WordPress → Appearance → Customize → **Additional CSS** + CSS classes set under Elementor → Advanced → CSS Classes (both free) |
| Cache, security, migration | LiteSpeed Cache, Wordfence, All-in-One WP Migration |

---

## 4. Header and footer (UAE HFB, one template per language)

### Header (sticky, transparent → cream 85% with blur and a hairline once scrolled)

| Element | Widget | Content DE / EN |
|---|---|---|
| Logo stack (centred column): monogram, wordmark, tagline | UAE **Site Logo** (or Image) ×2 + Heading for the tagline | `monogram-original@2x.png` (h 48 px desktop / 40 px phone), `wordmark-original@2x.png` (h 11 / 9 px), label "Clarity - Decision - Ascent" 8 px Caviar 0.22em. Links to `/` or `/en/` |
| Menu | UAE **Navigation Menu** (burger below 1024 px, full-screen cream overlay, items in Bodoni 32 px) | DE: Start · 1:1 · About · Speaking · Blog · Kontakt. EN: Home · 1:1 · About · Speaking · Blog · Contact |
| Language switch | Polylang switcher added as a menu item (show names as "DE" / "EN", hide current = off) | "DE \| EN", current language plain, other one links to the same page |
| CTA | Button (Pill style), hidden below 1280 px | DE "Kostenfreies Erstgespräch" / EN "Free initial consultation" → Calendly |

Menu links: Start `/`, 1:1 `/angebot/`, About `/about/`, Speaking `/#speaking`, Blog `/blog/`, Kontakt `#kontakt` (footer anchor). EN same with `/en/…`.

### Footer (cream card with rounded corners on a cream-soft band; notched corners on desktop)

| Element | Widget | Content |
|---|---|---|
| Left: logo lock-up + tagline | Image (`lockup-original@2x.png`, h 208 px desktop / 176 px phone) + Heading (label) | "CLARITY - DECISION - ASCENT" |
| Line under the logo | Text Editor | DE "Führungskräfte Coaching, Consulting, Mentoring & Strategic Advisory. Berlin." / EN "Executive Coaching, Consulting, Mentoring & Strategic Advisory. Berlin." |
| Contact block (anchor id `kontakt`) | Heading (label "KONTAKT" / "CONTACT", gold-line colour) + Text Editor | `office@ar-ascendancy.com` (mailto), "Berlin" |
| Social icons | **Social Icons** widget, circle, brown, 42 px | LinkedIn `https://www.linkedin.com/in/alina-rogall-502749411/`, Mail `mailto:office@ar-ascendancy.com`, YouTube (link still to come) |
| Right: Navigation | Heading (label "NAVIGATION") + UAE Navigation Menu (vertical) or Icon List | Same 6 items as header |
| Right: Legal | Heading (label "RECHTLICHES" / "LEGAL") + Icon List (no icons) | Impressum, Datenschutzerklärung / Legal notice, Privacy policy |
| Copyright | UAE **Copyright** widget | "© 2026 A.R. ASCENDANCY · Alina Rogall" (use `[hfe_current_year]`) |

---

## 5. Page by page: sections → widgets

Abbreviations: **C** = Container, **H** = Heading, **TE** = Text Editor, **IMG** = Image, **BTN** = Button, **DIV** = Divider. "Lines" = headline set on fixed line breaks (use `<br>` in the Heading).

### 5.1 Startseite / Home (8 sections)

| # | Section (background) | Layout | Widgets | Text (see copy deck) | Image |
|---|---|---|---|---|---|
| 1 | Hero (cream) | 2 cols 5/12 photo left, 6/12 text right; CTA row centred below | IMG (offset gold outline, CSS class `mat`), H1 (3 fixed lines), DIV (64 px gold line), TE ×2, TE bold tagline, H (script, burgundy), H label-strong, BTN solid | "Führungskräfte Coaching - / CONSULTING, MENTORING / & STRATEGIC ADVISORY", intro, mission, "Think consciously. Change everything.", "Her Ascendancy", "Ready to meet the standard?", "Kostenfreies Erstgespräch vereinbaren" | Portrait, 4:5, ~1400 px wide, seated on lit steps |
| 2 | Haltung (cream soft, faint photo behind at 16% opacity) | 1 col centred | H label, H (claim, 2 lines) | "Clarity - Decision - Ascent", "Klarheit, die Entscheidungen trägt / und Führung verändert." | Interior photo 16:7, 1800 px, as container background image + cream overlay 84% |
| 3 | Angebote (cream) | H2 centred, 2 equal cards, links centred below | H2, 2 × C (bg `#EADED4`, 1 px gold border 45%, padding 48/44/52) each with DIV (2 px gold, 64 px), H3, TE ×2–3; Text link + BTN solid | "Für Menschen in Entscheidungspositionen", 2 offer texts, "Mehr dazu" → `/angebot/`, "Kostenfreies Erstgespräch buchen" | none |
| 4 | Über mich / story (cream soft, id `ueber-mich`) | 2 cols text 6/12 left, photo 4/12 right | H (3 lines, not an H-tag in the concept; use a `p`-level Heading), DIV, TE, TE (name bold + role), Text link | "Ich weiß, wie es ist …", "Genau daraus ist **A.R. ASCENDANCY** entstanden …", "Alina Rogall", "Founder & CEO, A.R. ASCENDANCY • Berlin", "Read my story" → `/about/` | Portrait standing, 4:5, max 440 px, gold outline offset to the left |
| 5 | Speaking (cream, id `speaking`) | photo 5/12 left, text right | IMG, H2, DIV, TE, BTN champagne | "Speaking & Podcasts", text, "Podcast & Speaking Anfragen" → `mailto:office@ar-ascendancy.com?subject=Podcast%20%26%20Speaking%20Anfrage` | Interior 4:5 (placeholder) |
| 6 | Newsletter (rounded band `#E7D9CB`, radius 32) | 5/12 headline, 6/12 form | H label, H italic (2 lines), newsletter form (G9) | "Newsletter", "Think consciously. / Stay connected.", fields Vorname / E-Mail, consent checkbox text, button "Join A.R. ASCENDANCY", double opt-in note | none |
| 7 | FAQ (cream, id `faq`) | 3/12 title, 8/12 accordion | H2 + DIV, **Accordion** (5 items, first open, plus/minus icon, gold-line borders top/bottom) | "FAQ's" + 5 Q&As | none |
| 8 | Final CTA (rounded band `#E7D9CB` with faint photo) | 7/12 headline, button bottom right | H (2 lines), BTN solid | "Ready for your / new reality?", "Kostenfreies Erstgespräch vereinbaren" | Interior 16:7 faint bg (placeholder, client has not chosen) |

### 5.2 1:1 Angebot / Offers (13 parts)

| # | Section (bg) | Widgets | Key text | Image |
|---|---|---|---|---|
| 1 | Intro (cream): text 7/12 left, arched photo right | H1 (3 lines), DIV, TE ×2, BTN solid; IMG with arch top (radius 999 999 0 0) + offset gold arch outline (CSS) | "Coaching von Führungskräften - / CONSULTING, MENTORING / & STRATEGIC ADVISORY" | Portrait 4:5, arch |
| 2 | Muster (cream soft + faint photo) | H2 centred; **Icon List** in 2 columns (or 2 Text Editors), each item with gold dash and hairline under it | "Spiegeln sich folgende Muster bei dir wieder?" + 8 items with her bold | Faint 16:9 bg |
| 3 | So arbeite ich (cream) | H2 + DIV; **6-step "stair" graphic** (G4); 5 explanations below as a definition grid (H + TE pairs in a 5-column container, stacks on phone) | "So arbeite ich in meinem Coaching von Führungskräften:" Mindset & Clarity → Decision → Conscious Leadership → Change → Embodiment → Ascent | none |
| 4 | Zitat (cream soft) | IMG 4/12 (3:4) + quote 8/12: **Blockquote via TE** in Pinyon Script, accent rule, byline (Manrope 500 12.5 px, 0.14em caps), BTN solid | „Ascendancy is what happens when clarity becomes a decision …“ | Portrait 3:4, no arch |
| 5 | Mental Reconditioning (cream) | H2 4/12 + TE 7/12; then rounded band with H3 and **4 numbered rings** (G4) | 3 paragraphs + summary; methods Metacognition / Deconditioning / Mental Rehearsal / Reconditioning with subtitle and text | none |
| 6 | Golden frame (cream soft, inner box cream with 2 px gold border, padding 72 px) | 2 halves split by a 1 px gold vertical line. Left: IMG, small intro, H2, TE ×2, Icon List (6). Right: small intro, H2, TE ×3, script line. Below centred: H, 2 Text links | "Resilienz Coaching: Finish what you started!", "Cycle-Informed Self-Leadership for the Pre-menopausal Years", "Zum Angebot Ascent" → `#ascent`, "Zum Angebot Ascendancy" → `#ascendancy` | Portrait (fills height of left half) |
| 7 | Nach unserer Zusammenarbeit (cream + faint photo) | H2 + DIV in 4/12 (sticky on desktop, G5), list 7/12 (Icon List / TE with hairlines) | 9 outcomes with bold | Faint 16:9 bg |
| 8 | Story (cream soft) | accent rule, TE ×2, H label-strong, BTN solid; IMG right | "Ready to do the invisible work?", "Book your intensive 1:1 with me" | Portrait 4:5 |
| 9–10 | Three offers (cream, id `angebote`) | H2 centred; **3 plan cards** side by side ≥ 1024 px (C bg cream soft, 2 px gold top border, padding 44/36/36). Each card: H3 plan name (caps) + price pill (H with border, radius 999), accent rule, TE intro, TE bold duration, H script tagline (burgundy), H "Included", **Icon List** (tick icon), footnote, Secret Space box (Ascendancy only, bg `#EADED4`), divider, TE investment + instalment list + company note (3 lines, bold) | Clarity Intensive 1.595,- €, Ascent 3.095,- €, Ascendancy 8.145,- € (full lists in copy deck) | none |
| 10a | "Verbindlich" box inside the first card | **Toggle** widget (open by default on desktop; free Toggle can't open by width, see G7) with: Clarity Mirror + pill "48 Std. Antwortzeit", Telegram Support-Slot + pill "24 Std. Antwortzeit / Montag-Freitag", Investition, 2 closing paragraphs | "Die folgenden Punkte sind für alle Angebote verbindlich:" | none |
| 11 | Ready to invest | H with gold lines left/right (CSS `gold-line-title`, or Divider widget with text, free); 3 columns each plan name + BTN solid | "Ready to invest in yourself?", 3 × "Kostenfreies Erstgespräch buchen" | none |
| 12 | FAQ (cream soft) | H2 + Accordion (6 items) | "FAQ's" | none |
| 13 | Final CTA (rounded band) | H centred + BTN solid large | "Ready for your new reality?", "Book your free Client Check-In" | none |

Also on this page: 2 px gold reading-progress line at the very top (G3).

### 5.3 About (one story column + photo, then claim, then CTA)

| Part | Widgets | Text | Image |
|---|---|---|---|
| Opening | H1 italic ("Transformative Führung / at its highest level"), DIV, TE (opening, weight 560), byline in 2 lines | "2023 zog ich allein nach Berlin …" | Stage 1 portrait 4:5 |
| Stage "2023" | Year heading (Bodoni italic 34 px, gold-line, with a hairline to the right: Heading + Divider in a row), TE blocks, 3 pull-quotes ("I was locked in. For years.", "Nobody's coming to rescue you. / You have to do this on your own.") in Bodoni italic 29 px | 4 text blocks | same photo |
| Stage "2025" | Year + TE lead | 1 paragraph | Stage 2 photo (interior) |
| Stage "2026" | Year + TE ×6 + italic aside + TE; BTN solid "View my exceptional offers" → `/angebot/` | | Stage 3 photo (interior) |
| Stage "Heute" | Year + TE ×7 incl. pull-quote "Think consciously. Change everything." | | Stage 4 portrait |
| Claim band | TE, H (Bodoni italic 51 px), H script | "I became the best version of myself.", "I became HER. Now I give her back to the world.", "Her Ascendancy." | none |
| Final CTA | Rounded band: H + BTN solid | "Ready to step into your new reality?", "Book your free Client Check-In" | none |

Body text colour on this page is slightly softer: `#64504F`; bold is set at weight 570 (lighter than normal bold), per client feedback.

Desktop: text left, photo right that stays in view and changes per year, with a small 4-dot timeline (2023 · 2025 · 2026 · Heute) under it. Phone: each stage opens with its photo and the timeline sticks under the header. See G6 for the free way to do this.

### 5.4 Blog overview

| Part | Widgets | Text |
|---|---|---|
| Title | H1 "Blog" + DIV | |
| Featured post | Large IMG (8/12) with a cream card overlapping it (label "Neuester Beitrag" burgundy + "4 Min. Lesezeit", accent rule, H2 title link, excerpt, BTN "Weiterlesen") | |
| More posts | Gold-line title "Weitere Beiträge" + 3-column post cards (image, date, reading time, title, excerpt, "Weiterlesen") | |
| Newsletter | Same band as Home (save it as a reusable template) | |

The grey "Hinweis zur Vorschau" box is a preview note, **not** part of the real page.

### 5.5 Blog article

Label "Blog", H1 centred (Bodoni 54 px, max 980 px), wide feature image 16:7 (alt "Ruhiges Interieur in warmem Licht"), body column **760 px**: Manrope 18 px / 1.85, H2s in Manrope 600 26 px with the **first letter in heavy Bodoni** (CSS `::first-letter`, G10), text link "Alle Beiträge" → `/blog/`. SEO title: "Nach dem Urlaub wieder erschöpft? Warum Erholung nicht reicht"; meta in copy deck.

### 5.6 Impressum, Datenschutz (and EN)

Narrow column 820 px: label "Rechtliches", H1, sections with H2 (Manrope 600 19 px) separated by hairlines, paragraphs. Impressum text is final (her eRecht24 text of 9 Dec, incl. "Redaktionell verantwortlich" and picture sources). Datenschutz has only the 10 headings; wording to come from Alina. EN pages carry the remark that the German version is binding. No legal wording to be written by us.

---

## 6. Images

### Brand files (in the repo, `public/logo/`), upload to Media

| File | Use |
|---|---|
| `monogram-original@2x.png` (654 × 660) | Header monogram, favicon (Site Identity → Site Icon; `monogram.svg` is the concept favicon) |
| `wordmark-original@2x.png` (926 × 66) | Header wordmark |
| `lockup-original@2x.png` (1000 × 1000) | Footer lock-up |
| `monogram.svg`, `wordmark.svg` | Vector traces; WordPress blocks SVG uploads by default, so use the PNGs unless a free SVG plugin is approved |
| `variant-1-gold.png`, `variant-2-embossed.jpg` | Reference only |

### Photo slots (all current photos are stand-ins from her old site's CDN; final photos come via Akram/iCloud)

| Slot | Page | Ratio | Export size (WebP) | Current stand-in |
|---|---|---|---|---|
| Hero portrait | Home | 4:5 | 1400 × 1750 | seated portrait (old-site photo #16) |
| Story portrait | Home | 4:5 | 1200 × 1500 | standing portrait (#1) |
| Speaking | Home | 4:5 | 1400 × 1750 | interior (#5) |
| Haltung background | Home | 16:7 | 1800 × 788 | interior (#5), 16% opacity |
| Final CTA background | Home | 16:7 | 1800 × 788 | interior (#6), not chosen yet |
| Intro (arch) | 1:1 | 4:5 | 1200 × 1500 | portrait #1 |
| Pain points background | 1:1 | 16:9 | 1800 × 1013 | interior #6, not chosen yet |
| Quote portrait | 1:1 | 3:4 | 1000 × 1333 | portrait #16 |
| Golden frame photo | 1:1 | free height | 1200 wide | portrait #1 |
| Outcomes background | 1:1 | 16:9 | 1800 × 1013 | interior #5 |
| Story portrait | 1:1 | 4:5 | 1200 × 1500 | portrait #16 |
| About stages 1–4 | About | 4:5 | 1200 × 1500 each | #16, #5, #6, #1 |
| Blog feature / article | Blog | 16:9 (16:7 crop) | 1800 × 1013 | interior #5 |

The concept tints photos: "portrait" grade (slightly warm) and "warm" grade. Do this in the export, not in CSS.

---

## 7. What free Elementor can't copy exactly, and the free workaround

| # | Concept feature | Why it's a gap | Free workaround |
|---|---|---|---|
| G1 | Caviar Dreams font | Custom font upload is Elementor Pro | Free **Custom Fonts** plugin (Brainstorm Force) or an `@font-face` rule in Additional CSS pointing at the uploaded woff2 files. Licence: free for commercial use (per README) |
| G2 | Line-by-line masked headline reveal, blur fade-up, image settle, self-drawing rules, fill-wipe buttons | No per-line animation in free; button hover wipe needs CSS | Use Elementor's free **Entrance Animation "Fade In Up"** (slow, 0–300 ms delays). Button wipe + nav underline-draw + rule draw: 20 lines of Additional CSS on classes `btn-solid`, `btn-champagne`, `textlink` |
| G3 | ±14 px image drift on scroll; gold reading-progress line (1:1 page) | Scrolling effects are Pro | Drop the drift (it's subtle). Progress line: skip, or a tiny script in an HTML widget. Recommend skip |
| G4 | "Stair" 6-step graphic and 4 numbered rings, drawn as live text | No such widget | Build as a 6-column container of Heading widgets with a CSS class that draws the line/nodes (text stays editable). Simpler fallback: Icon Box widgets in a row with numbers. No image, so it stays translatable |
| G5 | Sticky headline (1:1 outcomes) and sticky price cards side by side | Sticky is Pro | `position: sticky; top: 112px` in Additional CSS on a class. Works as long as no parent container has overflow hidden |
| G6 | About: photo that stays beside the story and swaps per year, timeline that fills | Needs JS + sticky | Make each stage its own 2-column container: text left, photo right with CSS `position: sticky`. The photo then changes naturally when the next stage starts. Timeline: static 4-dot row under each photo with the current year highlighted (Icon List / Heading). On phones the photo just sits above each stage, as in the concept |
| G7 | "Verbindlich" box open on desktop, closed on phone | Free Toggle has one default state | Two copies with Elementor's free Responsive → hide on mobile/desktop (one open, one closed). Or keep it open everywhere |
| G8 | Blog overview with featured post + card grid; styled single post | Posts widget and Theme Builder (single/archive templates) are Pro | Use Hello Elementor's own blog templates styled with Additional CSS, or one free post-grid add-on (needs Adeel's OK, since it isn't in the agreed stack). With only 1 article now, a hand-built Elementor overview page that Alina updates per post is also acceptable but less convenient for her |
| G9 | Newsletter form with consent + double opt-in (Mailchimp) | Elementor Form is Pro; WPForms Lite/CF7 don't connect to Mailchimp for free | **MC4WP: Mailchimp for WordPress** (free, double opt-in, shortcode into a Shortcode widget) styled with the `.field` CSS. Needs her Mailchimp account (open item) |
| G10 | Article H2 with a heavy Bodoni first letter | No widget setting | `.single-post h2::first-letter { font-family: Bodoni Moda; font-weight: 800; }` in Additional CSS |
| G11 | Footer card with notched corners; offset gold outline behind portraits; arch outline | Pseudo-elements, no widget setting | Additional CSS on classes `fcard`, `mat`, `arch-wrap`. Fallback: plain rounded card and a simple border |
| G12 | Hero H1 always exactly 3 lines at any width | Container-query font sizing | Fixed `<br>` breaks + responsive font sizes (44 / 34 / 25 px); check at 1024 and 390 px |
| G13 | Header turns cream + blur on scroll | UAE HFB has no sticky-change setting | Additional CSS: make the header `position: sticky` with a cream 85% background from the start (simplest), or a 5-line script that adds a class on scroll |

All Additional CSS lives in one place (Customizer), so Alina never sees it while editing texts and photos.

---

## 8. Open points for Adeel

1. **Contact form:** the plan mentions a contact form, but the concept has none. "Kontakt" scrolls to the footer email. Build one (CF7/WPForms Lite), or keep the mailto only?
2. **Script font:** Pinyon Script (what the site shows) vs Great Vibes (what the README says).
3. **Blog overview:** which free route (G8)? Is one extra free plugin OK?
4. **Newsletter:** MC4WP plugin OK? Mailchimp account still open on the client side.
5. Still waiting on the client: Calendly link, YouTube channel link, final photos, Datenschutz text, approved English copy.
6. The repo is current (last commit 9 Dec, About on phones + Impressum). It is newer than anything I'd expect in `v2-ar-ascendancy-homepage-concept`, which I did not open, since it's outside this session's access.
