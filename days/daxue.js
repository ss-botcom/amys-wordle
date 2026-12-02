/* ═════
   DAXUE DAY · December 7 · "DAXUE · 大雪"  (heavy snow)

   Needs:  daxue/us.jpg   (the photo inside the snow globe)
   大雪 is the solar term that starts today. When the note opens, a night
   sky fills with snow, the flakes drift together into 大雪, hold, then
   fall apart again. In the note: a snow globe. Tap to shake it.
   Test it:  index.html?peek=12-07&fresh=1
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;

  S.subtitle("hi :)");
  S.ambient.set("snow", 46);

  /* ---------- the snow globe in the note ---------- */
  const plate = S.addToNote("dx",
    '<div class="dx-globe" role="button" aria-label="shake the snow globe">' +
      '<div class="dx-glass"><img alt="" draggable="false"><canvas></canvas></div>' +
      '<div class="dx-base"><span>ithaca</span></div>' +
    "</div>" +
    '<p class="sd-hint">(tap to shake)</p>');
  const globe = plate.querySelector(".dx-globe");
  const gcv = plate.querySelector(".dx-glass canvas");
  const hint = plate.querySelector(".sd-hint");
  S.photo(plate.querySelector(".dx-glass img"), "daxue/us.jpg");

  const flakes = [];
  let gctx = null, size = 0, running = false, shakeT = 0;
  // the snow settles on a curved drift, not a straight line across their faces
  const floorAt = (x) => size * 0.8 + ((x - size / 2) / (size / 2)) ** 2 * size * 0.1;
  function setupGlobe() {
    size = gcv.clientWidth || 200;
    gcv.width = gcv.height = size * 2;
    gctx = gcv.getContext("2d");
    gctx.setTransform(2, 0, 0, 2, 0, 0);
    flakes.length = 0;
    for (let i = 0; i < 110; i++) {
      const x = size * (0.15 + Math.random() * 0.7);
      flakes.push({ x, y: floorAt(x) - Math.random() * 6, vx: 0, vy: 0, r: 0.8 + Math.random() * 1.8 });
    }
    draw();
  }
  function draw() {
    gctx.clearRect(0, 0, size, size);
    // the drift at the bottom
    gctx.fillStyle = "rgba(255,255,255,0.9)";
    gctx.beginPath();
    gctx.moveTo(0, size);
    for (let x = 0; x <= size; x += 4) gctx.lineTo(x, floorAt(x) + 3 + Math.sin(x / 9) * 1.2);
    gctx.lineTo(size, size); gctx.closePath(); gctx.fill();
    gctx.fillStyle = "rgba(255,255,255,0.94)";
    gctx.beginPath();
    flakes.forEach((f) => { gctx.moveTo(f.x + f.r, f.y); gctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); });
    gctx.fill();
  }
  function shake(user) {
    if (user) hint.classList.add("gone");
    if (S.reducedMotion) return;
    globe.classList.remove("shake");
    void globe.offsetWidth;
    globe.classList.add("shake");
    shakeT = performance.now();
    flakes.forEach((f) => { f.vx = (Math.random() - 0.5) * 7; f.vy = -2 - Math.random() * 7; });
    if (!running) { running = true; requestAnimationFrame(tick); }
  }
  function tick() {
    let moving = false;
    const c = size / 2;
    flakes.forEach((f) => {
      const floor = floorAt(f.x), air = f.y < floor - 0.5;
      f.vy += 0.045; f.vx *= 0.985; f.vy *= 0.985;
      f.x += f.vx + (air ? Math.sin((f.y + f.r * 40) / 18) * 0.25 : 0);
      f.y += Math.min(f.vy, 1.1);
      const dx = f.x - c, dy = f.y - c, d = Math.hypot(dx, dy);
      if (d > c - 8) { f.x = c + (dx / d) * (c - 9); f.y = c + (dy / d) * (c - 9); f.vx *= -0.3; f.vy *= -0.2; }
      if (f.y > floorAt(f.x)) { f.y = floorAt(f.x); f.vy = 0; f.vx *= 0.6; }
      if (air || Math.abs(f.vx) > 0.05) moving = true;
    });
    draw();
    if (moving && performance.now() - shakeT < 8000) requestAnimationFrame(tick);
    else running = false;
  }
  globe.addEventListener("click", () => shake(true));
  S.on("close", () => flakes.forEach((f) => { f.vx = 0; f.vy = 0; }));

  /* ---------- the big one: snow that spells 大雪 ---------- */
  let introDone = false;
  S.on("open", () => {
    S.later(() => { setupGlobe(); shake(false); }, 300);
    if (introDone || S.reducedMotion) return;
    introDone = true;

    const st = S.stage('<canvas class="dx-sky"></canvas>', { className: "dx-stage" });
    const cv = st.el.querySelector("canvas");
    const W = window.innerWidth, H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext("2d");
    ctx.scale(dpr, dpr);

    // sample the characters into target points
    const off = document.createElement("canvas");
    const fs = Math.min(W * 0.4, 200);
    off.width = W; off.height = H;
    const o = off.getContext("2d");
    o.fillStyle = "#000";
    o.font = "900 " + fs + "px 'Noto Serif SC','Songti SC','SimSun',serif";
    o.textAlign = "center"; o.textBaseline = "middle";
    o.fillText("大雪", W / 2, H * 0.42);
    const data = o.getImageData(0, 0, W, H).data;
    const targets = [];
    const step = Math.max(3, Math.round(fs / 46));
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 128) targets.push([x + (Math.random() - 0.5) * step * 0.6, y + (Math.random() - 0.5) * step * 0.6]);
    targets.sort(() => Math.random() - 0.5);

    if (targets.length > 1700) targets.length = 1700;
    const N = targets.length + 150;
    const P = [];
    for (let i = 0; i < N; i++) {
      P.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 40 + Math.random() * 80, r: 0.8 + Math.random() * 1.8, t: targets[i] || null, w: Math.random() * 6.28 });
    }

    // the glow behind the letters, drawn once
    const glowCv = document.createElement("canvas");
    glowCv.width = W; glowCv.height = H;
    const gx = glowCv.getContext("2d");
    gx.font = o.font; gx.textAlign = "center"; gx.textBaseline = "middle";
    gx.shadowColor = "#BFD8FF"; gx.shadowBlur = 26; gx.fillStyle = "#DCE9FF";
    gx.fillText("大雪", W / 2, H * 0.42);

    // fall → gather → hold → scatter, by the clock so slow phones stay in sync
    const T_GATHER = 1.2, T_HOLD = 3.2, T_SCATTER = 5.8, T_END = 9.0;
    S.later(() => st.done(), T_END * 1000);

    const drift = new Float32Array(Math.ceil(W / 6) + 1);
    const t0 = performance.now();
    let last = t0, scattered = false;
    (function frame(now) {
      if (!st.el.isConnected) return;
      const time = (now - t0) / 1000;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const phase = time < T_GATHER ? "fall" : time < T_HOLD ? "gather" : time < T_SCATTER ? "hold" : "scatter";
      if (phase === "scatter" && !scattered) {
        scattered = true;
        P.forEach((p) => { p.vx = (Math.random() - 0.5) * 40; p.vy = Math.random() * 30; });
      }
      ctx.clearRect(0, 0, W, H);
      const glow = phase === "hold" ? Math.min(1, (time - T_HOLD) / 0.8) : phase === "scatter" ? Math.max(0, 1 - (time - T_SCATTER) / 0.4) : 0;
      if (glow > 0) { ctx.globalAlpha = 0.3 * glow; ctx.drawImage(glowCv, 0, 0, W, H); }

      const pull = 1 - Math.pow(1 - (phase === "gather" ? 0.065 : 0.22), dt * 60);
      ctx.fillStyle = "#FFFFFF";
      const formedPath = new Path2D(), loosePath = new Path2D();
      for (const p of P) {
        const formed = p.t && (phase === "gather" || phase === "hold");
        if (formed) {
          p.x += (p.t[0] + (phase === "hold" ? Math.sin(time * 2 + p.w) * 0.7 : 0) - p.x) * pull;
          p.y += (p.t[1] - p.y) * pull;
          const fr = p.r * 0.45 + 0.75;
          formedPath.moveTo(p.x + fr, p.y);
          formedPath.arc(p.x, p.y, fr, 0, 6.283);
        } else {
          if (p.stuck) { /* sitting in the drift */ }
          else {
            if (phase === "scatter") { p.vy = Math.min(p.vy + 260 * dt, 260); p.vx *= 0.98; }
            p.x += (p.vx + Math.sin(time + p.w) * 22) * dt;
            p.y += p.vy * dt;
            const ground = H - 18 - Math.sin(p.x / 40) * 8 - Math.sin(p.x / 13) * 3 - drift[Math.max(0, Math.min(drift.length - 1, Math.floor(p.x / 6)))];
            if (phase === "scatter" && p.t && p.y >= ground) {
              p.y = ground; p.stuck = true;
              const k = Math.floor(p.x / 6);
              if (k >= 0 && k < drift.length) drift[k] += 0.35;
            } else if (p.y > H + 5) { p.y = -5; p.x = Math.random() * W; p.vy = 40 + Math.random() * 80; p.vx = 0; }
          }
          loosePath.moveTo(p.x + p.r, p.y);
          loosePath.arc(p.x, p.y, p.r, 0, 6.283);
        }
      }
      ctx.globalAlpha = 1; ctx.fill(formedPath);
      ctx.globalAlpha = phase === "hold" ? 0.35 : 0.8; ctx.fill(loosePath);
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    })(t0);
  });
})();
