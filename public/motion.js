/* Motion for Exquisite Styling. Design notes: DESIGN.md.
   - Smooth scroll (Lenis) and the gold strand both run on GSAP's one ticker.
   - Everything here is an enhancement: if this file, GSAP or Lenis fails, the page still works and stays visible.
   - Reduced motion: no smooth scroll, the strand is drawn in full and holds still. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gsap = window.gsap;
  const hasTicker = !!(gsap && gsap.ticker) && !reduce;

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (hasTicker && window.Lenis) {
    try {
      lenis = new window.Lenis({ autoRaf: false, lerp: 0.11, wheelMultiplier: 0.95 });
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      window.lenis = lenis;
    } catch (e) { lenis = null; }
  }

  /* ---------- WhatsApp button on phones: steps aside while you scroll down, back on scroll up ---------- */
  const float = document.querySelector(".wa-float");
  if (float && hasTicker) {
    let lastY = scrollY, acc = 0;
    gsap.ticker.add(() => {
      if (innerWidth >= 900) { float.classList.remove("tuck"); return; }
      const y = scrollY, dy = y - lastY; lastY = y;
      if (!dy) return;
      acc = Math.sign(dy) === Math.sign(acc) ? acc + dy : dy;
      if (acc > 24 && y > 400) float.classList.add("tuck");
      else if (acc < -24 || y < 400) float.classList.remove("tuck");
    });
  }

  /* In-page links: scroll smoothly, then move keyboard focus to the target. */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const target = id === "#top" ? document.body : document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const focusTarget = id === "#top" ? document.getElementById("main") : target;
    const land = () => {
      if (!focusTarget.hasAttribute("tabindex")) focusTarget.setAttribute("tabindex", "-1");
      focusTarget.focus({ preventScroll: true });
    };
    if (id !== "#main") history.pushState(null, "", id === "#top" ? location.pathname : id);
    if (lenis) {
      lenis.scrollTo(id === "#top" ? 0 : target, { offset: id === "#main" ? 0 : -76, duration: 1.3, onComplete: land });
    } else {
      if (id === "#top") scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      land();
    }
  });

  /* ---------- Buttons: the fill floods in from the side the pointer came from ---------- */
  document.addEventListener("pointerover", (e) => {
    const b = e.target.closest(".btn");
    if (!b || b.contains(e.relatedTarget)) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty("--ox", (e.clientX - r.left < r.width / 2 ? "left" : "right") + " center");
  });
  document.addEventListener("pointerout", (e) => {
    const b = e.target.closest(".btn");
    if (!b || b.contains(e.relatedTarget)) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty("--ox", (e.clientX - r.left < r.width / 2 ? "left" : "right") + " center");
  });

  /* ---------- The strand ---------- */
  const main = document.getElementById("main");
  const anchors = main ? [...main.querySelectorAll("[data-strand]")] : [];
  if (!main || anchors.length < 2) return;

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "strand");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const mk = (tag, cls) => { const n = document.createElementNS(NS, tag); n.setAttribute("class", cls); svg.appendChild(n); return n; };
  const base = mk("path", "s-base");
  const glint = mk("path", "s-glint");
  const tip = mk("circle", "s-tip");
  tip.setAttribute("r", "3.2");
  main.appendChild(svg);

  const GLINT = 90;           // length of the travelling highlight, px
  let L = 0, sx = [], sy = [], my = [], N = 0, lit = [], mainTop = 0, built = false;
  let drawn = 0, glintT = 0;

  // Position of an element inside <main>, ignoring transforms (reveals move things while they fade in).
  function pos(el) {
    let x = 0, y = 0, n = el;
    while (n && n !== main) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return [x, y];
  }

  function build() {
    const W = main.clientWidth, H = main.offsetHeight;
    if (!W || !H) return;
    const mobile = W < 900;
    mainTop = main.getBoundingClientRect().top + scrollY;
    const pts = anchors.map((el) => {
      const spec = (el.dataset.strand || "c").split(",");
      const xs = (mobile ? spec[1] : spec[0]) || spec[0];
      const [ex, ey] = pos(el);
      const w = el.offsetWidth, h = el.offsetHeight;
      const x = xs === "c" ? ex + w / 2 : (parseFloat(xs) / 100) * W;
      const ym = el.dataset.strandY;
      const y = ey + (ym === "t" ? 0 : ym === "b" ? h : h / 2);
      return [x, y, el];
    });
    // Smooth curve through every anchor (Catmull-Rom turned into cubic Beziers)
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.style.height = H + "px";
    base.setAttribute("d", d);
    glint.setAttribute("d", d);
    L = base.getTotalLength();
    // Sample the path once, so scroll position maps to drawn length without measuring every frame
    N = Math.max(200, Math.round(L / 12));
    sx = new Float32Array(N + 1); sy = new Float32Array(N + 1); my = new Float32Array(N + 1);
    let m = -Infinity;
    for (let i = 0; i <= N; i++) {
      const p = base.getPointAtLength((L * i) / N);
      sx[i] = p.x; sy[i] = p.y; m = Math.max(m, p.y); my[i] = m;
    }
    // The beads and the booking button light up when the strand reaches them
    lit = pts.filter((p) => p[2].matches(".bead, .wa-btn")).map((p) => {
      let best = 0, bd = Infinity;
      for (let i = 0; i <= N; i++) { const dd = (sx[i] - p[0]) ** 2 + (sy[i] - p[1]) ** 2; if (dd < bd) { bd = dd; best = i; } }
      return { el: p[2], at: (L * best) / N, on: false };
    });
    base.style.strokeDasharray = `${L} ${L}`;
    glint.style.strokeDasharray = `${GLINT} ${L + GLINT}`;
    built = true;
    if (!hasTicker) paint(L, false);
  }

  // Length of strand whose lowest point is above page-y `y`
  function lengthAtY(y) {
    if (y <= my[0]) return 0;
    if (y >= my[N]) return L;
    let lo = 0, hi = N;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (my[mid] < y) lo = mid; else hi = mid; }
    const f = (y - my[lo]) / Math.max(1e-3, my[hi] - my[lo]);
    return ((lo + f) / N) * L;
  }
  function pointAt(len) {
    const t = Math.max(0, Math.min(N, (len / L) * N)), i = Math.floor(t), f = t - i, j = Math.min(N, i + 1);
    return [sx[i] + (sx[j] - sx[i]) * f, sy[i] + (sy[j] - sy[i]) * f];
  }

  let lastDrawn = -1;
  function paint(len, showGlint) {
    if (Math.abs(len - lastDrawn) > 0.4) {
      base.style.strokeDashoffset = (L - len).toFixed(1);
      const [x, y] = pointAt(len);
      tip.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      tip.style.opacity = len > 4 && len < L - 2 ? 1 : 0;
      lastDrawn = len;
      for (const b of lit) {
        const on = len >= b.at - 2;
        if (on !== b.on) { b.on = on; b.el.classList.toggle("lit", on); }
      }
    }
    glint.style.opacity = showGlint ? 0.95 : 0;
  }

  function tick(time, dt) {
    if (!built) return;
    const vh = innerHeight;
    const target = lengthAtY(scrollY - mainTop + vh * 0.78);
    drawn += (target - drawn) * Math.min(1, 0.075 * (dt / 16.7));
    if (Math.abs(target - drawn) < 0.3) drawn = target;
    // Idle: a gold glint travels down the part of the strand that is on screen, about every 4 seconds
    const from = lengthAtY(scrollY - mainTop);
    const span = drawn - from;
    let show = false;
    if (span > GLINT * 2) {
      glintT = (glintT + dt / 4200) % 1;
      const e = glintT < 0.75 ? glintT / 0.75 : 1; // travel, then rest
      const at = from + (span - GLINT) * (1 - Math.pow(1 - e, 2));
      glint.style.strokeDashoffset = (-at).toFixed(1);
      show = glintT < 0.75;
    }
    paint(drawn, show);
  }

  let pending = null;
  const rebuild = () => {
    if (pending) clearTimeout(pending);
    pending = setTimeout(() => { pending = null; build(); }, 120);
  };
  build();
  if ("ResizeObserver" in window) new ResizeObserver(rebuild).observe(main);
  addEventListener("load", rebuild);
  if (document.fonts) document.fonts.ready.then(rebuild);

  if (hasTicker) {
    // Start the strand already drawn to the top of the first screen on reload partway down the page
    drawn = lengthAtY(scrollY - mainTop);
    gsap.ticker.add(tick);
  } else {
    document.documentElement.classList.add("no-strand-motion");
  }
})();
