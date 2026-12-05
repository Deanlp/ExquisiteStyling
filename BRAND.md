---
type: resource
area: Exquisite Styling
tags: [brand, guidelines, design]
updated: 2026-11-30
---

# Exquisite Styling — Brand Guidelines

## 1. Brand essence
**A luxury private hair salon.** Over 15 years of expertise, delivered with calm, personal, unhurried care for ladies, gents, boys and girls. Home visits are a special-request service, not the headline offer.

Personality: refined · warm · natural · trustworthy. Never loud, discount-led or trendy-for-the-sake-of-it.

## 2. Logo
| Element | Detail |
|---|---|
| Mark | Gold flowing-hair illustration (`public/images/logo-mark.webp`) |
| Wordmark | "Exquisite" in Cormorant Garamond 500, letter-spacing 0.06em, with "STYLING" below in Jost 400, uppercase, letter-spacing 0.55em, gold |
| Lock-up | Mark to the left of the wordmark, mark height ≈ 1.6 × the "Exquisite" cap height |
| Clear space | At least the width of the mark's face opening on every side |
| Minimum size | Mark 32 px tall on screen / 12 mm in print |
| Backgrounds | Ivory, white, sage mist, or deep sage / sage ink. Never on busy photos without a soft overlay |
| Don't | Recolour the mark, stretch it, add outlines or drop it onto bright colours |

> ⚠️ The current mark was cut out of a mock-up image (295 × 433 px). It is fine for the website but **too small for print** (signage, business cards). Ask the designer for the original file, ideally SVG/AI/PDF, or a PNG of at least 2000 px.

## 3. Colour palette

### Primary
| Name | Hex | Use |
|---|---|---|
| White | `#FFFFFF` | Page backgrounds, cards |
| Ivory | `#FBF8F2` | Section backgrounds, hero |
| Gold | `#B08D3C` | Accents, lines, icons, logo |
| Gold Deep | `#8A6A22` | Small gold text (eyebrows, labels) — passes contrast on white |
| Gold Light | `#E3CC8F` | Accents on dark (sage ink) backgrounds |
| Gold gradient | `#8A6A22 → #C9A54E → #F1E0A6 → #C9A54E → #8A6A22` (135°) | "Book Now" buttons, badges, the 15+ figure |

### Sage (secondary)
| Name | Hex | Use |
|---|---|---|
| Sage | `#7A8769` | Leaf illustrations, large decorative accents |
| Sage Deep | `#5E6A4E` | Primary action buttons ("Book an Appointment"), marquee band, selected states, headline accent ("15 years") |
| Sage Ink | `#2F3628` | Dark sections, featured card, footer, button hover |
| Sage Light | `#C9D1B9` | Borders and dividers on sage backgrounds |
| Sage Mist | `#EEF1E7` | Soft backgrounds, hero wave, selected list items |

### Neutrals
| Name | Hex | Use |
|---|---|---|
| Ink | `#1C1A17` | Headings and body text |
| Ink Soft | `#5A544B` | Secondary text |

**Balance:** roughly 70% white/ivory · 15% sage · 10% gold · 5% ink. Gold is the jewellery; use it sparingly so it stays special. Sage brings calm and the "natural care" feel.

**Accessibility:** white text on Sage (#7A8769) fails WCAG AA for normal text (3.8:1), so buttons and small white text sit on Sage Deep (5.5:1) or Sage Ink. Gold Light text needs Sage Ink behind it. Never set body text in gold.

## 4. Typography
| Role | Font | Style |
|---|---|---|
| Headings | Cormorant Garamond | Light/Regular 300–400; *italic* for the emphasised word ("*your sanctuary*", "*15 years*") |
| Body | Jost | Light 300, 16–17 px, generous line height (1.7) |
| Labels / buttons | Jost | Medium 500, UPPERCASE, letter-spacing 0.25–0.38em, 11–12 px |

Both are free Google Fonts. The website self-hosts them as woff2 files in `public/fonts/`. For Word/Canva use: Cormorant Garamond + Jost (fallbacks: Georgia + Century Gothic).

## 5. Imagery & graphic elements
- **Photos:** warm, natural light; real clients and real work. The stylist at work is the most valuable image (trust). No stock photos in "Recent work".
- **Arch frame:** rounded-top arch with a thin gold outline — used to frame the hero image.
- **Botanicals:** soft sage leaf sprigs and gentle sage waves, low opacity, in corners only.
- **Lines:** 1 px gold hairlines and short gold dashes beside labels.
- **Consent:** written permission before posting any recognisable client; a parent's consent for children (POPIA).

## 6. Voice
- Calm, warm, confident; South African English (colour, centre, organise).
- Speak to the client: "your hair", "your appointment", "our private salon".
- Short sentences. No slang, no exclamation marks in headlines, no "cheap/discount".
- Key phrases: *Luxury Hair Salon* · *Over 15 years of artistry* · *Your private salon sanctuary* · *Home visits by special request*.

## 7. Contact block (standard)
- Salon: **154 Belvedere Road, Claremont, Cape Town**
- WhatsApp / call: **071 499 4433**
- Email: **Xquisitestyling@gmail.com**
- Instagram: **@xquisite_styling**
- Facebook: **facebook.com/exquisitstyling**
- Salon hours: Tue – Sat 09:00 – 17:00 · Monday: home visits by request · Sunday: closed
- Bookings: all appointments are requested on WhatsApp and confirmed personally (no online booking)
- Home visits: by special request via WhatsApp

## 8. Where it lives in the website
- Colours: CSS variables at the top of `public/index.html` and `public/book.html` (`--sage`, `--gold`, …)
- Contact details: `public/site.js`
- Logo files: `public/images/`
