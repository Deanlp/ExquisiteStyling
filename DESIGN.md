---
type: resource
area: Exquisite Styling
tags: [design, website, awwwards]
updated: 2026-12-11
---

# Exquisite Styling: site design system

The site's planning record from the Awwwards-skill pass. Read this before changing layout or motion, so later passes stay consistent with the concept. Brand rules (logo, colours, voice) live in `BRAND.md`; this file only adds the web design system on top of them.

## 1. Brief

| | |
|---|---|
| Subject | Exquisite Styling, a private hair salon at 154 Belvedere Road, Claremont, Cape Town. One stylist, 15+ years. |
| Audience | Southern Suburbs clients booking cuts, colour and smoothing for themselves and their families; brides and matric-dance clients for occasion styling. |
| Job | Get the visitor to send a booking request on WhatsApp. Everything else supports trust (real work, real prices, the stylist). |
| Assets | Logo mark, stylist photo, 8 real client photos, 1 colour reel. No invented content. |
| Constraints | Static HTML on Cloudflare Workers static assets. Booking form logic lives in `booking-form.js` and must keep its markup. Content must stay visible without JavaScript. |

## 2. Concepts considered

| # | Territory | Idea | Anchor | Orig. | Fit | Code | Portability (lower is better) |
|---|---|---|---|---|---|---|---|
| A | The profession's material | **One gold strand of hair runs through the whole site** and ends at the booking button. | The gold flowing-hair logo mark, BRAND.md's "1 px gold hairlines", and the existing 404 line "This strand has wandered off". | 4 | 5 | 4 | 2 |
| B | A metaphor for how they work | The appointment book: the site as a handwritten day sheet, services as time slots. | The salon's booking-only, one-client-at-a-time model. | 3 | 3 | 4 | 3 |
| C | Place | Belvedere Road light: the page warms from morning ivory to afternoon gold as you scroll. | The Claremont address and Tue to Sat, 09:00 to 17:00 hours. | 3 | 3 | 4 | 4 |

**Picked A.** It comes straight out of this salon's own mark and copy, it gives every hairline on the page a reason to exist, and it ends where the business needs the visitor to end: at "Book via WhatsApp". B would have meant publishing service durations, which the owner does not show. C could belong to any business on that road.

## 3. Concept Card

```
Idea:        Every hairline on the site is one strand of hair, and it leads you to the booking button.
Metaphor:    A single gold strand from the logo mark, combed down through the salon.
Signature:   The strand draws itself down the page as you scroll, threads the four appointment
             steps as beads, and ends inside the "Book via WhatsApp" button, which lights up when it arrives.
             (motion.js: SVG path built from [data-strand] anchors, scroll-mapped draw, idle glint.)
Emotion:     Calm and unhurried, with a quiet sense of being led.
Motion verb: Flow and settle, like hair after the brush.
Screenshot:  The dark appointment section with the gold strand stepping through four lit beads.
```

## 4. Art direction

### Palette (from BRAND.md, by role)

| Role | Name | Hex |
|---|---|---|
| Ground | Ivory / White | `#FBF8F2` / `#FFFFFF` |
| Ink | Ink | `#1C1A17` (secondary `#5A544B`) |
| Line, strand | Gold | `#B08D3C` (small gold text uses Gold Deep `#8A6A22`) |
| Dark ground | Sage Ink | `#2F3628` (gold on dark uses Gold Light `#E3CC8F`) |
| Action | Sage Deep | `#5E6A4E` (white text 5.5:1) |
| Curtain / hover flood | Gold Light | `#E3CC8F` with Sage Ink text |

**Change from the old site:** the gold gradient no longer sits behind white button text. White on the gradient's light middle measured about 2.3:1, which fails AA. Gold is now the strand and the hover flood; buttons rest in Sage Ink or Sage Deep.

### Type

| Role | Family | Size (fluid) | Tracking | Leading |
|---|---|---|---|---|
| Display (h1) | Cormorant Garamond 300, italic for the emphasised words | clamp(44px, 8.4vw, 132px) | -0.02em | 0.92 |
| Section titles (h2) | Cormorant Garamond 300 | clamp(40px, 5.6vw, 84px) | -0.015em | 0.98 |
| Item titles (h3) | Cormorant Garamond 400 | 24 to 34 px | -0.005em | 1.1 |
| Body | Jost 300 | 17 px (16 px on phones) | 0 | 1.6 |
| Labels, nav, buttons | Jost 500, uppercase | 11 to 12 px | 0.22 to 0.3em | 1.2 |

Self-hosted woff2 in `public/fonts/`.

### Grid and rhythm

- 12 columns, 24 px gutter, max width 1240 px, 24 px side padding (16 px under 560 px).
- Text blocks start on a column line. Display type hangs slightly left (-0.04em) to align optically.
- Section padding varies on purpose: hero full height, about 160 px, salon 120 px, services 140 px, process 160 px, gallery 120 px, promise 180 px, book 140 px.

### Shape

Square corners everywhere. The one exception is the arch: the hero photo sits in a full-radius arch with a 1 px gold frame, from BRAND.md.

### Motion language

- One ease: `cubic-bezier(.22,1,.36,1)` ("settle"). Big things 0.9 to 1.2 s, small things 0.35 to 0.5 s. Stagger 60 to 90 ms.
- **Flow:** the strand and the hover floods travel in the direction the pointer or the page is going.
- **Settle:** things arrive with a long ease-out and no bounce.
- One clock: GSAP's ticker drives Lenis and the strand. No scroll listeners, no rAF loops of our own. The header and the floating WhatsApp button use IntersectionObserver.
- Reduced motion: no Lenis, no intro, no glint; the strand is drawn in full and still; every section is visible.
- Without JavaScript: no strand, content fully visible, CSS-only hero intro that ends visible.

### Interactions (one treatment per role)

| Role | Treatment |
|---|---|
| Buttons | A Gold Light fill floods in from the side the pointer entered; label turns Sage Ink. Press scales to 0.98. |
| Nav links | A wavy gold strand underline draws in from the left (clip-path). Current section keeps it drawn. |
| Service tabs | A short strand line grows in front of the tab; the label slides right 6 px. |
| Gallery tiles | Image eases to 1.06 inside its frame and the caption settles up. Captions always show on touch. |
| Inline links | Underlined at rest; the underline thickens and turns gold on hover. |
| WhatsApp float | Steps aside (fades and slides down) while the booking form or footer is on screen. On phones it also tucks away while you scroll down and comes back when you scroll up, so it never sits on top of text. |
| Page change | Cross-document View Transition: the old page fades out first (0.28 s), then the new page is revealed by a clip-path wipe (0.9 s, 0.18 s delay), so two layouts never overlap; the logo holds its place. |

### Idle state

The drawn strand keeps a slow gold glint travelling down its visible length, about every four seconds, on the GSAP ticker. It stops off screen and under reduced motion.

On the booking page and the 404 the strand is a single CSS-drawn line: it unveils with a clip-path, then sways a few pixels on a nine-second loop (CSS animation on transform only, off under reduced motion). These pages have no scroll story, so a slow sway is their idle state.

On phones the home strand runs in the side gutters (5% and 95% of the content width) instead of through the copy, so it never crosses text.

## 5. Composition plan (one layout family per section)

```
HERO (split frame)                     ABOUT (asymmetric pair)
+---------------------------+-------+  +----------------+----------+
| kicker                    |  ___  |  |   stylist      |  h2      |
| HAIR, CRAFTED             | /   \ |  |   photo        |  copy    |
| WITH OVER 15 YEARS        ||photo||  |   (7 cols) +---+---+ stats|
| OF ARTISTRY.              ||     ||  |            | quote  |     |
| lead     [Book] [Services]|+-----+|  +------------+--------+-----+
+---------------------------+---|---+
| salon address | hours | home visits  (meta row)
+--------------------------------------

SALON (dominant + offset)              SERVICES (sticky index)
+------------------+                   +--------+---------------------+
| h2               |                   | h2     | Ladies cut ...  R385|
| +-----------+    |                   | tabs   | Cut & blow  ... R605|
| | In the    |  +-------+             | (sticky| ...                 |
| | salon     |  | Home  |             |  col)  |                     |
| | (dark)    |  | visits|             +--------+---------------------+
| +-----------+  +-------+

PROCESS (staircase, dark)              GALLERY (packed wall)
  o 01 Book                            +----+----+----+----+
       o 02 Consultation               |tall|    |reel|tall|
            o 03 Your service          |    +----+    |    |
                 o 04 Leave radiant    +----+----+----+----+

PROMISE (big quote + 2x2 list)         BOOK (info + form; strand ends at the button)
"Every client leaves ..."              contact list | [form ...  (Book via WhatsApp)]

FOOTER: columns, then a full-width "Exquisite" wordmark.
```

## 6. Genericness test

- A generic pass would keep a centred hero with a gradient blob, a marquee, and three equal cards. Changed: split hero with a real client photo in the arch, marquee removed, salon panels made unequal and offset.
- A generic pass would put an eyebrow label over every heading. Changed: labels only where they carry information (hero location, step numbers).
- A generic pass would fade up every section. Changed: the strand is the only scroll-driven motion; sections reveal once, quietly.

## 7. Files

| File | What it holds |
|---|---|
| `public/index.html` | Home page markup and its CSS |
| `public/book.html` | Booking page (same form, strand drawn in CSS) |
| `public/404.html` | Not-found page (a loose strand drawn in CSS) |
| `public/motion.js` | Lenis, the strand, button floods, the WhatsApp float, smooth anchors |
| `public/vendor/` | GSAP 3.15.1 core and Lenis 1.3.30, vendored so nothing loads from a CDN |
| `public/booking-form.js` | Unchanged booking logic |
