/* ═════
   DRAWN DAY · December 3 · "DRAWN"  (us, in pencil)

   Needs:  drawn/sketch.jpg   (the pencil drawing of us on the bench; .png is fine too)
           drawn/photo.jpg    (the real photo it came from)
   In the note: blank paper, then the sketch gets drawn in, stroke by
   stroke, with a pencil moving across. When it's done the real photo
   drops in as a polaroid clipped to the corner. Tap it to see it big.
   Test it:  index.html?peek=12-03&fresh=1
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;

  S.subtitle("hi :)");
  S.title = "Us, in pencil";

  const SKETCH = "drawn/sketch.jpg";
  const PHOTO = "drawn/photo.jpg";
  const DRAW_MS = 4200;

  const PENCIL =
    '<svg viewBox="0 0 24 64" aria-hidden="true">' +
      '<path d="M4 6 h16 v40 l-8 14 l-8 -14 Z" fill="#E7B53C"/>' +
      '<path d="M4 46 h16 l-8 14 Z" fill="#E9CFA6"/><path d="M9.6 55.8 h4.8 l-2.4 4.2 Z" fill="#3B3330"/>' +
      '<rect x="4" y="0" width="16" height="7" rx="2" fill="#E59A9A"/><rect x="4" y="6" width="16" height="3" fill="#B9B4AA"/>' +
      '<path d="M9.3 9 v37 M14.7 9 v37" stroke="#C99528" stroke-width="1"/>' +
    "</svg>";

  const plate = S.addToNote("dr",
    '<div class="dr-paper">' +
      '<canvas class="dr-canvas"></canvas>' +
      '<img class="dr-fallback" alt="" hidden>' +
      '<div class="dr-pencil">' + PENCIL + "</div>" +
      '<button class="dr-polaroid" type="button" aria-label="see the real photo">' +
        '<span class="dr-tape" aria-hidden="true"></span><img alt="" draggable="false"><span class="dr-cap">the real one</span>' +
      "</button>" +
    "</div>" +
    '<div class="sd-actions"><button class="sd-btn dr-again" type="button" disabled>draw it again</button></div>');

  const paper = plate.querySelector(".dr-paper");
  const canvas = plate.querySelector(".dr-canvas");
  const ctx = canvas.getContext("2d");
  const pencil = plate.querySelector(".dr-pencil");
  const polaroid = plate.querySelector(".dr-polaroid");
  const cap = polaroid.querySelector(".dr-cap");
  const again = plate.querySelector(".dr-again");
  S.photo(polaroid.querySelector("img"), PHOTO);

  const mask = document.createElement("canvas");
  const mctx = mask.getContext("2d");
  const sketch = new Image();
  let ready = false, drawn = false, running = false, startedOnce = false;

  sketch.onload = () => {
    const cssW = paper.clientWidth || 240;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(cssW * dpr);
    const h = Math.round(w * sketch.naturalHeight / sketch.naturalWidth);
    canvas.width = mask.width = w;
    canvas.height = mask.height = h;
    canvas.style.aspectRatio = w + " / " + h;
    ready = true;
    if (startedOnce && !drawn && !running) draw();
  };
  let triedPng = false;
  sketch.onerror = () => {
    if (!triedPng) { triedPng = true; sketch.src = SKETCH.replace(/\.jpg$/, ".png"); return; }   // .png works too
    canvas.hidden = true;
    const fb = plate.querySelector(".dr-fallback");
    fb.hidden = false;
    S.photo(fb, SKETCH, "us");
    finish();
  };
  sketch.src = SKETCH;

  /* the strokes: loose zigzag hatching from top to bottom, like shading */
  function strokes(w, h) {
    const pts = [];
    const brush = w / 7;
    let dir = 1;
    for (let y = -brush * 0.3; y < h + brush; y += brush * 0.62) {
      const xs = dir > 0 ? [-brush, w + brush] : [w + brush, -brush];
      const steps = 7;
      for (let k = 0; k <= steps; k++) {
        const x = xs[0] + (xs[1] - xs[0]) * (k / steps);
        pts.push([x, y + (k % 2 ? brush * 0.5 : -brush * 0.15) + (Math.random() - 0.5) * brush * 0.3]);
      }
      dir = -dir;
    }
    return { pts, brush };
  }

  function paint() {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = "source-in";
    ctx.drawImage(sketch, 0, 0, canvas.width, canvas.height);
  }

  function draw() {
    if (!ready) return;
    running = true;
    drawn = false;
    again.disabled = true;
    polaroid.classList.remove("in", "big");
    cap.textContent = "the real one";

    if (S.reducedMotion) {
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(sketch, 0, 0, canvas.width, canvas.height);
      finish();
      return;
    }

    const { pts, brush } = strokes(canvas.width, canvas.height);
    mctx.clearRect(0, 0, mask.width, mask.height);
    mctx.lineCap = mctx.lineJoin = "round";
    mctx.lineWidth = brush;
    mctx.strokeStyle = "#000";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    paper.classList.add("drawing");

    const scale = canvas.clientWidth / canvas.width;
    let done = 1;
    const t0 = performance.now();
    (function frame(now) {
      const target = Math.min(pts.length, Math.ceil(((now - t0) / DRAW_MS) * pts.length));
      if (done < target) {
        mctx.beginPath();
        mctx.moveTo(pts[done - 1][0], pts[done - 1][1]);
        for (; done < target; done++) mctx.lineTo(pts[done][0], pts[done][1]);
        mctx.stroke();
        paint();
        const [x, y] = pts[done - 1];
        pencil.style.transform = "translate(" + x * scale + "px," + (y * scale - 58) + "px) rotate(18deg)";
      }
      if (done < pts.length) requestAnimationFrame(frame);
      else {
        mctx.fillRect(0, 0, mask.width, mask.height);
        paint();
        finish();
      }
    })(t0);
  }

  function finish() {
    running = false;
    drawn = true;
    paper.classList.remove("drawing");
    again.disabled = false;
    S.later(() => polaroid.classList.add("in"), 500);
  }

  polaroid.addEventListener("click", () => {
    const big = polaroid.classList.toggle("big");
    cap.textContent = big ? "ok back to the drawing" : "the real one";
  });
  again.addEventListener("click", draw);

  S.on("open", () => {
    if (startedOnce) return;
    startedOnce = true;
    S.later(draw, 700);
  });
})();
