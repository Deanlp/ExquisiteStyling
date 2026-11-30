# Exquisite Styling — Website

Static website hosted on Cloudflare (Workers static assets). All bookings are made via WhatsApp; there is no server code or database.

| Path | What it is |
|---|---|
| `public/index.html` | Main website (services menu with prices, gallery, quick WhatsApp request form) |
| `public/book.html` | Booking request page: choose services (with prices), preferred day/time, details → opens WhatsApp ready to send |
| `public/site.js` | **Contact details** (phone, WhatsApp number, email, hours) |
| `public/services.js` | **Services & prices** used by the booking page |
| `public/images/` | Logo, photos, gallery (`work/`) |
| `brand/` | Brand assets (logos, mark, sage branch, profile pictures) |
| `BRAND.md` | Brand guidelines summary |
| `wrangler.jsonc` | Cloudflare config |

## Changing prices
Update both `public/services.js` (booking page) and the Services menu in `public/index.html`.

## Deploying
Push to `main`; Cloudflare rebuilds automatically.

## Local preview
```
npx wrangler dev
```
