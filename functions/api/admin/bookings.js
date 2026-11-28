import { json, db, checkAdmin, localNow, toHHMM, withErrors } from "../../../lib/booking.js";

// GET /api/admin/bookings?from=YYYY-MM-DD&to=YYYY-MM-DD
export const onRequestGet = ({ request, env }) => withErrors(async () => {
  if (!checkAdmin(request, env)) return json({ error: "Wrong password." }, 401);
  const u = new URL(request.url);
  const from = u.searchParams.get("from") || localNow().date;
  const to = u.searchParams.get("to") || "9999-12-31";
  const { results } = await (await db(env)).prepare(
    `SELECT id, ref, kind, date, start_min, end_min, mode, services, name, phone, email, address, notes, status, created_at
     FROM bookings WHERE date BETWEEN ? AND ? ORDER BY date, start_min`
  ).bind(from, to).all();
  return json({ bookings: results.map((r) => ({ ...r, start: toHHMM(r.start_min), end: toHHMM(r.end_min) })) });
});
