# Exquisite Styling — Website

Website plus online booking, deployed as a Cloudflare Worker (static assets + API).

| Path | What it is |
|---|---|
| `public/index.html` | Main website |
| `public/book.html` | Online booking page (live availability) |
| `public/admin.html` | Stylist's private diary: see bookings, cancel, block time off |
| `public/site.js` | **Contact details** shown on the site (phone, WhatsApp, address, hours) |
| `src/config.js` | **Booking rules**: working hours, services & durations, notice period, travel buffer, closed dates |
| `src/index.js`, `src/api/*` | Booking API |
| `wrangler.jsonc` | Cloudflare config (Worker name, D1 database binding) |

## One-time Cloudflare setup
1. **Storage & Databases → D1 → Create** a database named `exquisite-bookings`. Copy its **Database ID** into `wrangler.jsonc` (`database_id`).
2. Make sure `"name"` in `wrangler.jsonc` matches the Worker's name in the dashboard.
3. **Workers & Pages → the Worker → Settings → Variables and Secrets → Add** → type *Secret*, name `ADMIN_PASSWORD`.
4. Commit/push; Cloudflare rebuilds automatically. The database table is created on first use.

Optional email alert per booking: add secrets `RESEND_API_KEY` and `NOTIFY_EMAIL` (resend.com, free tier).

## Day-to-day
- Diary: `https://<your-site>/admin.html`
- Change hours/services/durations: edit `src/config.js` and push.

## Local development
```
echo "ADMIN_PASSWORD=testpass123" > .dev.vars
npx wrangler dev
```
