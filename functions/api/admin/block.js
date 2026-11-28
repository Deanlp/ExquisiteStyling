import { json, db, checkAdmin, makeRef, toMin, withErrors } from "../../../lib/booking.js";

// POST /api/admin/block { date, start?: 'HH:MM', end?: 'HH:MM', note? }  — omit start/end to block the whole day
export const onRequestPost = ({ request, env }) => withErrors(async () => {
  if (!checkAdmin(request, env)) return json({ error: "Wrong password." }, 401);
  const b = await request.json().catch(() => ({}));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date || "")) return json({ error: "Choose a date." }, 400);
  const hhmm = /^\d{2}:\d{2}$/;
  const s = hhmm.test(b.start || "") ? toMin(b.start) : 0;
  const e = hhmm.test(b.end || "") ? toMin(b.end) : 24 * 60;
  if (e <= s) return json({ error: "End time must be after start time." }, 400);
  const note = typeof b.note === "string" ? b.note.slice(0, 200) : "";
  await (await db(env)).prepare(
    `INSERT INTO bookings (ref, kind, date, start_min, end_min, occ_start, occ_end, notes, name, status, created_at)
     VALUES (?, 'block', ?, ?, ?, ?, ?, ?, 'Blocked', 'confirmed', ?)`
  ).bind(makeRef(), b.date, s, e, s, e, note, new Date().toISOString()).run();
  return json({ ok: true });
});
