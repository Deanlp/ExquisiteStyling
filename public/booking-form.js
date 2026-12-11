/* Booking form → WhatsApp. Used on index.html (#book) and book.html.
   Fills the service lists from services.js and opens WhatsApp with the booking details. */
(() => {
  const SITE = window.SITE || {}, SERVICES = window.SERVICES || [], SALON = window.SALON || { openDays: [2, 3, 4, 5, 6], closedDates: [] };
  const wa = "https://wa.me/" + (SITE.whatsapp || "");
  const fmtR = (n) => "R" + Number(n).toLocaleString("en-US");
  const fmtDate = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  const today = new Date(Date.now() + 2 * 3600e3).toISOString().slice(0, 10); // Cape Town date
  const EXTRA = ["Upstyle / Styling (on consultation)", "Not sure, please advise"];

  function options(first) {
    const cats = [...new Set(SERVICES.map((s) => s.cat))];
    return `<option value="">${first}</option>` +
      cats.map((c) => `<optgroup label="${c}">` + SERVICES.filter((s) => s.cat === c)
        .map((s) => `<option value="${s.id}">${s.name} · ${fmtR(s.price)}</option>`).join("") + "</optgroup>").join("") +
      `<optgroup label="Other">` + EXTRA.map((e) => `<option value="${e}">${e}</option>`).join("") + "</optgroup>";
  }
  const label = (v) => { const s = SERVICES.find((x) => x.id === v); return s ? `${s.name} (${fmtR(s.price)})` : v; };

  function dateProblem(d) {
    if (!d) return "Please choose a date.";
    if (d < today) return "Please choose a date from today onwards.";
    if (SALON.closedDates.includes(d)) return "We're closed on this public holiday. Please choose another day.";
    if (!SALON.openDays.includes(new Date(d + "T00:00:00Z").getUTCDay())) return "We're open Tuesday to Saturday. Please choose another day.";
    return "";
  }

  document.querySelectorAll("form[data-wa-book]").forEach((form) => {
    const q = (n) => form.querySelector(`[name="${n}"]`);
    q("service").innerHTML = options("Choose a service");
    q("service2").innerHTML = options("None");
    q("date").min = today;
    const fallback = form.querySelector(".wa-fallback");

    const setErr = (name, msg) => {
      const f = q(name).closest(".fl");
      f.classList.toggle("bad", !!msg);
      f.querySelector(".err-msg").textContent = msg || "";
      if (msg) q(name).setAttribute("aria-invalid", "true"); else q(name).removeAttribute("aria-invalid");
    };
    ["name", "service", "date"].forEach((n) => q(n).addEventListener("input", () => setErr(n, "")));
    q("date").addEventListener("change", () => setErr("date", q("date").value ? dateProblem(q("date").value) : ""));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = q("name").value.trim(), s1 = q("service").value, s2 = q("service2").value, d = q("date").value;
      const errs = { name: name.length < 2 ? "Please enter your name." : "", service: s1 ? "" : "Please choose a service.", date: dateProblem(d) };
      Object.entries(errs).forEach(([k, v]) => setErr(k, v));
      const firstBad = Object.keys(errs).find((k) => errs[k]);
      if (firstBad) { q(firstBad).focus(); return; }

      const msg = [
        "Hello Exquisite Styling, I'd like to book an appointment.",
        "",
        "Name: " + name,
        "Service: " + label(s1),
        s2 ? "Also: " + label(s2) : null,
        "Preferred: " + fmtDate(d) + ", " + q("time").value,
        q("notes").value.trim() ? "Notes: " + q("notes").value.trim() : null,
      ].filter((l) => l !== null).join("\n");
      const url = wa + "?text=" + encodeURIComponent(msg);

      if (fallback) { fallback.querySelector("a").href = url; fallback.hidden = false; }
      if (matchMedia("(pointer: coarse)").matches) location.href = url;
      else window.open(url, "_blank", "noopener");
    });
  });
})();
