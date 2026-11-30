import { json, db, BOOKING, busyByDate, freeSlots, resolveServices, localNow, lastBookableDate, withErrors } from "../booking.js";

// GET /api/availability?services=a,b&mode=salon|mobile           -> { days: { 'YYYY-MM-DD': ['08:00', ...] } }
// GET /api/availability?services=a,b&mode=salon|mobile&date=...  -> same, one day only
export const onRequestGet = ({ request, env }) => withErrors(async () => {
  const u = new URL(request.url);
  const svc = resolveServices((u.searchParams.get("services") || "").split(",").filter(Boolean));
  if (!svc) return json({ error: "Please choose at least one service." }, 400);
  const mode = u.searchParams.get("mode") === "mobile" ? "mobile" : "salon";
  if (!BOOKING.onlineModes.includes(mode)) return json({ error: "Home visits are by special request. Please contact us on WhatsApp." }, 400);
  const one = u.searchParams.get("date");
  const from = one || localNow().date;
  const to = one || lastBookableDate();
  const busy = await busyByDate(await db(env), from, to);
  const days = {};
  for (let d = from; d <= to; ) {
    days[d] = freeSlots(d, svc.mins, mode, busy[d]);
    const n = new Date(d + "T00:00:00Z"); n.setUTCDate(n.getUTCDate() + 1); d = n.toISOString().slice(0, 10);
  }
  return json({ minutes: svc.mins, days });
});
