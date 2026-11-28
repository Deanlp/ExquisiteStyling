// Worker entry: serves the API; everything else is a static file from /public.
import * as config from "./api/config.js";
import * as availability from "./api/availability.js";
import * as book from "./api/book.js";
import * as adminBookings from "./api/admin/bookings.js";
import * as adminCancel from "./api/admin/cancel.js";
import * as adminBlock from "./api/admin/block.js";
import { json } from "./booking.js";

const routes = {
  "/api/config": config,
  "/api/availability": availability,
  "/api/book": book,
  "/api/admin/bookings": adminBookings,
  "/api/admin/cancel": adminCancel,
  "/api/admin/block": adminBlock,
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const mod = routes[url.pathname.replace(/\/$/, "")];
    if (mod) {
      const handler = request.method === "GET" ? mod.onRequestGet : request.method === "POST" ? mod.onRequestPost : null;
      if (!handler) return json({ error: "Method not allowed" }, 405);
      return handler({ request, env, waitUntil: (p) => ctx.waitUntil(p) });
    }
    if (url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404);
    return env.ASSETS.fetch(request);
  },
};
