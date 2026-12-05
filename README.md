# Exquisite Styling — Website

Static website hosted on Cloudflare (Workers static assets). All bookings are made via WhatsApp; there is no server code or database.

| Path | What it is |
|---|---|
| `public/index.html` | Main website (services menu with prices, gallery, quick WhatsApp request form) |
| `public/404.html` | "Page not found" page (served automatically for unknown URLs) |
| `public/book.html` | Booking request page: choose services (with prices), preferred day/time, details → opens WhatsApp ready to send |
| `public/site.js` | **Contact details** (phone, WhatsApp number, email, hours) |
| `public/services.js` | **Services & prices** used by the booking page |
| `public/images/` | Logo, photos, gallery (`work/`), social share image (`og.jpg`) |
| `public/fonts/` | Self-hosted Cormorant Garamond and Jost (woff2) |
| `brand/` | Brand assets (logos, mark, sage branch, profile pictures) |
| `BRAND.md` | Brand guidelines summary |
| `wrangler.jsonc` | Cloudflare config |

## Changing prices, hours or contact details
Prices: update `public/services.js` (booking page), the Services menu in `public/index.html`, the JSON-LD block in the `<head>` of `public/index.html`, and `public/llms.txt`.
Hours/phone/email: update `public/site.js`, the static hours in `public/index.html` (`#hours`), the JSON-LD block, and `public/llms.txt`.

## SEO files
| File | Purpose |
|---|---|
| `public/robots.txt` | Allows search engines and AI crawlers; points to the sitemap |
| `public/sitemap.xml` | Page list for search engines |
| `public/llms.txt` | Plain-language business summary for AI assistants |
| JSON-LD in `index.html` | Machine-readable business details (HairSalon schema) |


Live domain: https://exquisitestylings.co.za (set in canonical/og tags and JSON-LD in `index.html` and `book.html`, plus `sitemap.xml`, `robots.txt` and `llms.txt`).

## Deploying
Push to `main`; Cloudflare rebuilds automatically.

## Local preview
```
npx wrangler dev
```
