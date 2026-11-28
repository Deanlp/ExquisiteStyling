import { json, db, checkAdmin, withErrors } from "../../../lib/booking.js";

// POST /api/admin/cancel { id }
export const onRequestPost = ({ request, env }) => withErrors(async () => {
  if (!checkAdmin(request, env)) return json({ error: "Wrong password." }, 401);
  const { id } = await request.json().catch(() => ({}));
  if (!Number.isInteger(id)) return json({ error: "Missing id." }, 400);
  await (await db(env)).prepare(`UPDATE bookings SET status='cancelled' WHERE id = ?`).bind(id).run();
  return json({ ok: true });
});
