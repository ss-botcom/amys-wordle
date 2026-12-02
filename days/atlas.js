/* ═════
   ATLAS DAY · December 9 · "ATLAS"  (everywhere so far)

   Needs:  atlas/<place>.jpg   (the ink sketches, one per place)
   In the note: an old paper map. A little plane flies the route and
   draws it in, dropping a pin at every place we've been. Tap a pin to
   see that place. The last pin is a question mark.
   Edit PLACES to change names, order or where the pins sit (x, y in %).
   Test it:  index.html?peek=12-09&fresh=1
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;

  S.subtitle("hi :)");

  const PLACES = [
    { name: "Ithaca",     img: "atlas/ithaca.jpg",     x: 24, y: 19 },
    { name: "Pittsburgh", img: "atlas/pittsburgh.jpg", x: 12, y: 37 },
    { name: "DC",         img: "atlas/dc.jpg",         x: 18, y: 63 },
    { name: "New York",   img: "atlas/nyc.jpg",        x: 34, y: 48 },
    { name: "Providence", img: "atlas/providence.jpg", x: 43, y: 29 },
    { name: "Shanghai",   img: "atlas/shanghai.jpg",   x: 83, y: 31 },
    { name: "Moganshan",  img: "atlas/moganshan.jpg",  x: 69, y: 49 },
    { name: "Bali",       img: "atlas/bali.jpg",       x: 80, y: 82 },
    { name: "paris?",     img: null,                   x: 58, y: 15 },
  ];
  const VW = 320, VH = 220;
  const px = (p) => [(p.x / 100) * VW, (p.y / 100) * VH];

  // the route: smooth curve through every place; the jump over the ocean arcs up
  const ROUTE = PLACES.filter((p) => p.img);       // the "?" pin isn't on the route yet
  let d = "";
  ROUTE.forEach((p, i) => {
    const [x, y] = px(p);
    if (!i) { d = "M" + x + " " + y; return; }
    const [x0, y0] = px(ROUTE[i - 1]);
    const far = Math.abs(x - x0) > 90;
    const cx = (x0 + x) / 2, cy = (y0 + y) / 2 - (far ? 70 : 16);
    d += " Q" + cx.toFixed(1) + " " + cy.toFixed(1) + " " + x + " " + y;
  });

  let waves = "";
  for (let i = 0; i < 9; i++) {
    const x = 130 + (i % 3) * 30 + (i > 5 ? 10 : 0), y = 80 + Math.floor(i / 3) * 34;
    waves += '<path d="M' + x + " " + y + " q5 -5 10 0 t10 0 t10 0\"/>";
  }

  const MAP =
    '<svg class="at-svg" viewBox="0 0 ' + VW + " " + VH + '" aria-hidden="true">' +
      '<defs><mask id="atReveal"><path class="at-mask" d="' + d + '" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></mask></defs>' +
      '<path class="at-land" d="M12 30 C30 6 92 10 132 34 C146 60 128 86 110 110 C90 150 52 160 30 150 C6 136 -4 70 12 30 Z"/>' +
      '<path class="at-land" d="M206 52 C232 30 296 34 312 70 C320 110 300 150 286 192 C268 214 236 206 224 180 C204 140 186 84 206 52 Z"/>' +
      '<path class="at-land" d="M156 24 C170 12 196 14 200 30 C204 44 186 58 170 54 C156 50 148 36 156 24 Z"/>' +
      '<g class="at-waves">' + waves + "</g>" +
      '<g class="at-compass" transform="translate(286 30)"><circle r="15"/><path d="M0 -14 L4 0 L0 14 L-4 0 Z"/><text y="-18">N</text></g>' +
      '<path class="at-route" d="' + d + '" mask="url(#atReveal)"/>' +
      '<g class="at-plane"><path d="M8 0 L-2 -1.2 L-6 -7 L-8 -7 L-5 -1.2 L-9 -1 L-11 -3.5 L-12.5 -3.5 L-11 0 L-12.5 3.5 L-11 3.5 L-9 1 L-5 1.2 L-8 7 L-6 7 L-2 1.2 Z"/></g>' +
    "</svg>";

  const plate = S.addToNote("at",
    '<div class="at-map">' + MAP +
      PLACES.map((p, i) =>
        '<button type="button" class="at-pin' + (p.img ? "" : " q") + '" data-i="' + i + '" style="left:' + p.x + "%;top:" + p.y + '%"' +
          ' aria-label="' + p.name + '"><i></i><span>' + p.name + "</span></button>").join("") +
      '<div class="at-card" hidden><img alt="" draggable="false"><span></span></div>' +
    "</div>" +
    '<span class="sd-line at-line">tap a pin</span>');

  const map = plate.querySelector(".at-map");
  const svg = plate.querySelector(".at-svg");
  const mask = plate.querySelector(".at-mask");
  const route = plate.querySelector(".at-route");
  const plane = plate.querySelector(".at-plane");
  const pins = [...plate.querySelectorAll(".at-pin")];
  const card = plate.querySelector(".at-card");

  // preload the sketches
  PLACES.forEach((p) => { if (p.img) new Image().src = p.img; });

  let flown = false;
  function fly() {
    const L = route.getTotalLength();
    // where along the route each pin sits
    const at = ROUTE.map((p) => {
      const [x, y] = px(p);
      let best = 0, bd = 1e9;
      for (let s = 0; s <= L; s += 2) {
        const q = route.getPointAtLength(s);
        const dd = (q.x - x) ** 2 + (q.y - y) ** 2;
        if (dd < bd) { bd = dd; best = s; }
      }
      return best;
    });
    mask.style.strokeDasharray = L;
    if (S.reducedMotion) {
      mask.style.strokeDashoffset = 0;
      pins.forEach((p) => p.classList.add("in"));
      return;
    }
    const DUR = 6500;
    const t0 = performance.now();
    let dropped = 0;
    plane.style.opacity = 1;
    (function step(now) {
      const k = Math.min(1, (now - t0) / DUR);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const s = e * L;
      mask.style.strokeDashoffset = L - s;
      const a = route.getPointAtLength(s), b = route.getPointAtLength(Math.min(L, s + 1));
      const ang = Math.atan2(b.y - a.y, b.x - a.x) * 57.3;
      plane.setAttribute("transform", "translate(" + a.x + " " + a.y + ") rotate(" + ang + ")");
      while (dropped < ROUTE.length && s >= at[dropped] - 1) {
        pins[dropped].classList.add("in");
        dropped++;
      }
      if (k < 1) requestAnimationFrame(step);
      else {
        plane.style.opacity = 0;
        S.later(() => pins.slice(ROUTE.length).forEach((p) => p.classList.add("in", "pulse")), 500);
      }
    })(t0);
  }

  pins.forEach((pin) => pin.addEventListener("click", () => {
    const p = PLACES[+pin.dataset.i];
    if (!p.img) {
      const [x, y] = S.center(pin);
      S.floatText("one day", x, y - 30, { size: "1.3rem" });
      return;
    }
    S.photo(card.querySelector("img"), p.img);
    card.querySelector("span").textContent = p.name;
    card.hidden = false;
    card.classList.remove("pop");
    void card.offsetWidth;
    card.classList.add("pop");
    pins.forEach((x) => x.classList.toggle("on", x === pin));
  }));
  card.addEventListener("click", () => { card.hidden = true; pins.forEach((x) => x.classList.remove("on")); });

  S.on("open", () => { if (flown) return; flown = true; S.later(fly, 600); });
  svg.style.overflow = "visible";
  map.addEventListener("dblclick", (e) => e.preventDefault());
})();
