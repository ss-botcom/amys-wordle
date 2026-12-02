/* ═════
   FROST DAY · December 5 · "FROST"  (wipe the window)

   Needs:  frost/us.jpg   (the photo behind the window)
   When the note opens the whole screen frosts over, crystals growing in
   from the edges. She wipes it clear with her finger. Once most of it is
   gone the rest melts away. In the note: the photo, behind a frosty window
   she can wipe again.
   Test it:  index.html?peek=12-05&fresh=1
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;

  S.subtitle("hi :)");
  S.title = "Frosty";
  S.ambient.set("snow", 40);

  const PHOTO = "frost/us.jpg";
  const isNight = () => document.body.dataset.tod === "night";

  /* ---------- a frost painter that works on any canvas ---------- */
  function paintFrost(ctx, w, h, { grow = 1, seed = 1, night = false } = {}) {
    let r = seed;
    const rand = () => ((r = (r * 16807) % 2147483647) / 2147483647);
    ctx.clearRect(0, 0, w, h);
    // the fog: heavier at the edges
    const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.15, w / 2, h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, (night ? "rgba(52,62,76," : "rgba(228,237,244,") + 0.93 * grow + ")");
    g.addColorStop(1, (night ? "rgba(70,82,98," : "rgba(246,250,253,") + 0.98 * grow + ")");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // speckle
    for (let i = 0; i < (w * h) / 260; i++) {
      ctx.fillStyle = (night ? "rgba(200,215,232," : "rgba(255,255,255,") + rand() * 0.7 + ")";
      ctx.fillRect(rand() * w, rand() * h, 1.4, 1.4);
    }
    // crystals: branching strokes growing in from the edges
    ctx.lineCap = "round";
    const ink = night ? "rgba(200,215,232," : "rgba(255,255,255,";
    const branch = (x, y, ang, len, depth) => {
      if (depth <= 0 || len < 3) return;
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      ctx.strokeStyle = ink + (0.4 + depth * 0.12) + ")";
      ctx.lineWidth = depth * 0.6;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
      // short feathery spikes at 60 degrees, like real window frost
      const spikes = 5 + Math.floor(rand() * 2);
      ctx.lineWidth = Math.max(0.5, depth * 0.35);
      ctx.beginPath();
      for (let k = 1; k <= spikes; k++) {
        const t = k / (spikes + 1), bx = x + (x2 - x) * t, by = y + (y2 - y) * t;
        const sl = len * 0.22 * (1 - t * 0.6);
        ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(ang + 1.05) * sl, by + Math.sin(ang + 1.05) * sl);
        ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(ang - 1.05) * sl, by + Math.sin(ang - 1.05) * sl);
      }
      ctx.stroke();
      if (depth > 1) branch(x + (x2 - x) * 0.5, y + (y2 - y) * 0.5, ang + (rand() > 0.5 ? 1 : -1) * (0.9 + rand() * 0.3), len * 0.55, depth - 1);
      branch(x2, y2, ang + (rand() - 0.5) * 0.5, len * 0.75, depth - 1);
    };
    const seeds = Math.round((w + h) / 30);
    for (let i = 0; i < seeds; i++) {
      const side = i % 4;
      const t = rand();
      const len = (Math.min(w, h) * (0.05 + rand() * 0.09)) * grow;
      if (side === 0) branch(t * w, 0, Math.PI / 2 + (rand() - 0.5), len, 3);
      if (side === 1) branch(w, t * h, Math.PI + (rand() - 0.5), len, 3);
      if (side === 2) branch(t * w, h, -Math.PI / 2 + (rand() - 0.5), len, 3);
      if (side === 3) branch(0, t * h, (rand() - 0.5), len, 3);
    }
  }

  /* wiping: erase soft circles, keep a coarse grid of what's been cleared */
  function wiper(canvas, { onProgress } = {}) {
    const ctx = canvas.getContext("2d");
    const COLS = 16, ROWS = 24;
    const seen = new Uint8Array(COLS * ROWS);
    let cleared = 0, last = null;
    function wipe(x, y) {
      const rr = canvas.width / (canvas.clientWidth || 1);
      x *= rr; y *= rr;
      const rad = 34 * rr;
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      const steps = last ? Math.ceil(Math.hypot(x - last[0], y - last[1]) / (rad * 0.35)) : 1;
      for (let s = 1; s <= steps; s++) {
        const px = last ? last[0] + (x - last[0]) * (s / steps) : x;
        const py = last ? last[1] + (y - last[1]) * (s / steps) : y;
        const g = ctx.createRadialGradient(px, py, rad * 0.35, px, py, rad);
        g.addColorStop(0, "rgba(0,0,0,0.95)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.fill();
        const cx = Math.floor((px / canvas.width) * COLS), cy = Math.floor((py / canvas.height) * ROWS);
        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
          const gx = cx + dx, gy = cy + dy;
          if (gx < 0 || gy < 0 || gx >= COLS || gy >= ROWS) continue;
          if (!seen[gy * COLS + gx]) { seen[gy * COLS + gx] = 1; cleared++; }
        }
      }
      ctx.restore();
      last = [x, y];
      if (onProgress) onProgress(cleared / (COLS * ROWS));
    }
    const pos = (e) => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    canvas.addEventListener("pointerdown", (e) => { last = null; canvas.setPointerCapture(e.pointerId); wipe(...pos(e)); });
    canvas.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "touch") wipe(...pos(e)); });
    canvas.addEventListener("pointerup", () => { last = null; });
    return { reset() { seen.fill(0); cleared = 0; last = null; } };
  }

  /* ---------- in the note: the photo behind a frosty window ---------- */
  const plate = S.addToNote("fr",
    '<div class="fr-window">' +
      '<img class="fr-photo" alt="" draggable="false">' +
      '<canvas class="fr-glass"></canvas>' +
      '<div class="fr-bars" aria-hidden="true"><i></i></div>' +
    "</div>" +
    '<div class="sd-actions"><button class="sd-btn fr-breathe" type="button">breathe on it</button></div>');
  S.photo(plate.querySelector(".fr-photo"), PHOTO);
  const glass = plate.querySelector(".fr-glass");
  let glassWiper = null;
  function frostGlass() {
    const w = glass.clientWidth || 260, h = glass.clientHeight || 180;
    glass.width = w * 2; glass.height = h * 2;
    const ctx = glass.getContext("2d");
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    paintFrost(ctx, w, h, { seed: 7, night: isNight() });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (!glassWiper) glassWiper = wiper(glass);
    else glassWiper.reset();
  }
  plate.querySelector(".fr-breathe").addEventListener("click", () => {
    glass.classList.remove("fog");
    void glass.offsetWidth;
    glass.classList.add("fog");
    frostGlass();
  });

  /* ---------- the big one: the whole screen frosts over ---------- */
  let done = false;
  S.on("open", () => {
    S.later(frostGlass, 60);
    if (done || S.reducedMotion) return;
    done = true;
    const cover = document.createElement("div");
    cover.className = "fr-cover";
    cover.innerHTML = '<canvas></canvas><p class="fr-hint">wipe the window</p>';
    document.body.appendChild(cover);
    const cv = cover.querySelector("canvas");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const W = window.innerWidth, H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext("2d");
    const night = isNight();
    if (night) cover.classList.add("night");

    // where the frost still is, at quarter size: the blur behind it follows this
    const mk = document.createElement("canvas");
    mk.width = Math.ceil(W / 4); mk.height = Math.ceil(H / 4);
    const mctx = mk.getContext("2d");
    let maskQueued = false;
    function syncMask() {
      if (maskQueued) return;
      maskQueued = true;
      setTimeout(() => {
        maskQueued = false;
        if (!cover.isConnected) return;
        mctx.clearRect(0, 0, mk.width, mk.height);
        mctx.drawImage(cv, 0, 0, mk.width, mk.height);
        const url = "url(" + mk.toDataURL() + ")";
        cover.style.webkitMaskImage = cover.style.maskImage = url;
      }, 120);
    }

    // grow the frost in over ~1.4s
    const t0 = performance.now();
    (function grow(now) {
      const k = Math.min(1, (now - t0) / 1400);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintFrost(ctx, W, H, { grow: 0.25 + 0.75 * k, seed: 3, night });
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (k < 1) requestAnimationFrame(grow);
      else { cover.classList.add("ready"); syncMask(); }
    })(t0);
    setTimeout(() => { if (!cover.classList.contains("ready")) { cover.classList.add("ready"); syncMask(); } }, 1800);   // in case frames are slow

    let melting = false;
    function melt() {
      if (melting) return;
      melting = true;
      cover.classList.add("melt");
      setTimeout(() => cover.remove(), 1300);
    }
    wiper(cv, {
      onProgress(p) {
        if (!cover.classList.contains("ready")) return;
        cover.classList.add("wiping");
        syncMask();
        if (p > 0.5) melt();
      },
    });
    // never trap her: double tap, or it melts on its own after a while
    cover.addEventListener("dblclick", melt);
    setTimeout(melt, 20000);
  });
})();
