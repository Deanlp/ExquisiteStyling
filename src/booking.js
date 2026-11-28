import { BOOKING, SERVICES } from "./config.js";

// ---------- helpers ----------
export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
export const toHHMM = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** "Now" in Cape Town as { date: 'YYYY-MM-DD', minutes: n } */
export function localNow() {
  const d = new Date(Date.now() + BOOKING.utcOffsetHours * 3600e3);
  return { date: d.toISOString().slice(0, 10), minutes: d.getUTCHours() * 60 + d.getUTCMinutes(), ms: d.getTime() };
}

const addDays = (date, n) => {
  const d = new Date(date + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10);
};
const weekday = (date) => new Date(date + "T00:00:00Z").getUTCDay();

export function openingHours(date, mode = "salon") {
  if (!DATE_RE.test(date) || BOOKING.closedDates.includes(date)) return null;
  const h = (BOOKING.hours[mode] || BOOKING.hours.salon)[weekday(date)];
  return h ? [toMin(h[0]), toMin(h[1])] : null;
}

export function lastBookableDate() { return addDays(localNow().date, BOOKING.horizonDays); }

export function resolveServices(ids) {
  if (!Array.isArray(ids) || !ids.length || ids.length > BOOKING.maxServicesPerBooking) return null;
  const list = ids.map((id) => SERVICES.find((s) => s.id === id));
  if (list.some((s) => !s)) return null;
  return { list, mins: list.reduce((a, s) => a + s.mins, 0) };
}

/** Time window a booking blocks in the diary (travel buffer for home visits). */
export function occupied(start, mins, mode) {
  const buf = mode === "mobile" ? BOOKING.mobileTravelMinutes : 0;
  return [start - buf, start + mins + buf];
}

// ---------- database ----------
let ready = false;
export async function db(env) {
  if (!env.DB) throw new Error("NO_DB");
  if (!ready) {
    await env.DB.batch([
      env.DB.prepare(`CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ref TEXT NOT NULL,
        kind TEXT NOT NULL DEFAULT 'booking',     -- 'booking' | 'block'
        date TEXT NOT NULL,
        start_min INTEGER NOT NULL,
        end_min INTEGER NOT NULL,
        occ_start INTEGER NOT NULL,
        occ_end INTEGER NOT NULL,
        mode TEXT,
        services TEXT,
        name TEXT, phone TEXT, email TEXT, address TEXT, notes TEXT,
        status TEXT NOT NULL DEFAULT 'confirmed', -- 'confirmed' | 'cancelled'
        created_at TEXT NOT NULL
      )`),
      env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings(date, status)`),
    ]);
    ready = true;
  }
  return env.DB;
}

export async function busyByDate(DB, from, to) {
  const { results } = await DB.prepare(
    `SELECT date, occ_start, occ_end FROM bookings WHERE status='confirmed' AND date BETWEEN ? AND ?`
  ).bind(from, to).all();
  const map = {};
  for (const r of results) (map[r.date] ||= []).push([r.occ_start, r.occ_end]);
  return map;
}

/** Free start times for a date, given total service minutes and mode. */
export function freeSlots(date, mins, mode, busy = []) {
  const hrs = openingHours(date, mode);
  if (!hrs) return [];
  const now = localNow();
  if (date < now.date || date > lastBookableDate()) return [];
  const earliestMs = now.ms + BOOKING.minNoticeHours * 3600e3;
  const dayMs = new Date(date + "T00:00:00Z").getTime();
  const out = [];
  for (let t = hrs[0]; t + mins <= hrs[1]; t += BOOKING.slotStepMinutes) {
    if (dayMs + t * 60e3 < earliestMs) continue;
    const [a, b] = occupied(t, mins, mode);
    if (busy.some(([s, e]) => a < e && b > s)) continue;
    out.push(toHHMM(t));
  }
  return out;
}

export function checkAdmin(request, env) {
  const pw = env.ADMIN_PASSWORD;
  const got = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!pw || pw.length < 8 || got.length !== pw.length) return false;
  let diff = 0;
  for (let i = 0; i < pw.length; i++) diff |= pw.charCodeAt(i) ^ got.charCodeAt(i);
  return diff === 0;
}

export const makeRef = () => {
  const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const b = crypto.getRandomValues(new Uint8Array(6));
  return "ES-" + Array.from(b, (x) => c[x % c.length]).join("");
};

export async function withErrors(fn) {
  try { return await fn(); }
  catch (e) {
    if (e.message === "NO_DB") return json({ error: "Online booking is not connected yet. Please contact us on WhatsApp." }, 503);
    console.error(e);
    return json({ error: "Something went wrong. Please try again or contact us on WhatsApp." }, 500);
  }
}

export { BOOKING, SERVICES };
