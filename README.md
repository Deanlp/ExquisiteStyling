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

## Changing prices
Update both `public/services.js` (booking page) and the Services menu in `public/index.html`.

## Custom domain
When a custom domain is connected, replace `https://exquisitestyling.dean-lepere.workers.dev` in `index.html` and `book.html` (canonical, og:url, og:image, JSON-LD), `sitemap.xml` and `robots.txt`.

## Deploying
Push to `main`; Cloudflare rebuilds automatically.

## Local preview
```
npx wrangler dev
```
