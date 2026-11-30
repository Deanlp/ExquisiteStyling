import {
  json, db, BOOKING, busyByDate, freeSlots, resolveServices, occupied, toMin, makeRef, withErrors,
} from "../booking.js";

const clean = (v, max) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "");

export const onRequestPost = ({ request, env, waitUntil }) => withErrors(async () => {
  let b;
  try { b = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }
  if (b.website) return json({ ok: true, ref: "ES-000000" }); // honeypot: silently ignore bots

  const mode = b.mode === "mobile" ? "mobile" : "salon";
  if (!BOOKING.onlineModes.includes(mode)) return json({ error: "Home visits are by special request. Please contact us on WhatsApp." }, 400);
  const svc = resolveServices(b.services);
  const name = clean(b.name, 80), phone = clean(b.phone, 30), email = clean(b.email, 120);
  const address = clean(b.address, 200), notes = clean(b.notes, 500);
  const date = clean(b.date, 10), time = clean(b.time, 5);

  if (!svc) return json({ error: "Please choose your service(s)." }, 400);
  if (name.length < 2) return json({ error: "Please enter your name." }, 400);
  if (phone.replace(/\D/g, "").length < 9) return json({ error: "Please enter a valid phone number." }, 400);
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: "Please check your email address." }, 400);
  if (mode === "mobile" && address.length < 5) return json({ error: "Please enter the address for your home visit." }, 400);
  if (!b.consent) return json({ error: "Please accept the privacy notice to book." }, 400);

  const DB = await db(env);
  const busy = await busyByDate(DB, date, date);
  if (!freeSlots(date, svc.mins, mode, busy[date]).includes(time))
    return json({ error: "Sorry, that time has just been taken. Please choose another slot.", taken: true }, 409);

  const start = toMin(time), end = start + svc.mins;
  const [occS, occE] = occupied(start, svc.mins, mode);
  const ref = makeRef();
  const services = svc.list.map((s) => s.name).join(", ");

  // Insert only if nothing overlaps (single atomic statement prevents double booking).
  const res = await DB.prepare(
    `INSERT INTO bookings (ref, kind, date, start_min, end_min, occ_start, occ_end, mode, services, name, phone, email, address, notes, status, created_at)
     SELECT ?, 'booking', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?
     WHERE NOT EXISTS (SELECT 1 FROM bookings WHERE date = ? AND status = 'confirmed' AND occ_start < ? AND occ_end > ?)`
  ).bind(ref, date, start, end, occS, occE, mode, services, name, phone, email, address, notes, new Date().toISOString(),
         date, occE, occS).run();

  if (!res.meta || res.meta.changes !== 1)
    return json({ error: "Sorry, that time has just been taken. Please choose another slot.", taken: true }, 409);

  waitUntil?.(notify(env, { ref, date, time, mins: svc.mins, mode, services, name, phone, email, address, notes }));
  return json({ ok: true, ref, date, time, minutes: svc.mins, mode, services });
});

// Optional e-mail alert to the stylist via Resend (set RESEND_API_KEY + NOTIFY_EMAIL in Cloudflare).
async function notify(env, b) {
  if (!env.RESEND_API_KEY || !env.NOTIFY_EMAIL) return;
  const lines = [
    `New booking ${b.ref}`, "",
    `When: ${b.date} at ${b.time} (${b.mins} min)`,
    `Where: ${b.mode === "mobile" ? "HOME VISIT — " + b.address : "Salon"}`,
    `Services: ${b.services}`,
    `Client: ${b.name}`, `Phone: ${b.phone}`, b.email ? `Email: ${b.email}` : "",
    b.notes ? `Notes: ${b.notes}` : "",
  ].filter((l, i) => l || i === 1);
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: env.NOTIFY_FROM || "Exquisite Styling Bookings <onboarding@resend.dev>",
      to: [env.NOTIFY_EMAIL],
      subject: `New booking: ${b.name}, ${b.date} ${b.time}`,
      text: lines.join("\n"),
    }),
  }).catch((e) => console.error("notify failed", e));
}
