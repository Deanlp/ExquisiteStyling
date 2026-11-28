# Exquisite Styling — Website

Static website plus an online booking system, hosted on Cloudflare Pages.

| File | What it is |
|---|---|
| `index.html` | Main website |
| `book.html` | Online booking page (live availability) |
| `admin.html` | Stylist's private diary: see bookings, cancel, block time off |
| `site.js` | **Contact details** (phone, WhatsApp, address, hours shown on the site) |
| `lib/config.js` | **Booking rules**: working hours, services & durations, notice period, travel buffer, closed dates |
| `functions/api/*` | Booking API (runs on Cloudflare Pages Functions) |

## One-time Cloudflare setup for bookings

1. **Create the database:** Cloudflare dashboard → *Storage & Databases → D1* → **Create database** → name it `exquisite-bookings`.
2. **Connect it to the site:** *Workers & Pages → your project → Settings → Bindings* → **Add → D1 database** → Variable name `DB` → select `exquisite-bookings`. Do this for **Production** (and Preview if you use it).
3. **Set the admin password:** *Settings → Variables and Secrets* → **Add** → type *Secret*, name `ADMIN_PASSWORD`, value = a strong password (at least 8 characters).
4. **Redeploy:** *Deployments* → latest → **Retry deployment** (bindings only apply to new deployments).

The table is created automatically on first use.

### Optional: email alert for every new booking
Create a free account at resend.com, then add these under *Variables and Secrets*:
- `RESEND_API_KEY` (Secret)
- `NOTIFY_EMAIL`: the address that should receive booking alerts (must be the Resend account's email until a domain is verified)

## Day-to-day
- Diary: `https://<your-site>/admin.html`
- Change hours/services/durations: edit `lib/config.js` and commit.
