/* ═════
   TREES DAY · December 6 · "TREES"  (decorate it)

   Uses the photos in faces/ as ornaments (edit ORNAMENTS to swap them).
   In the note: a bare tree and a row of ornaments, each one her face.
   Tap an ornament and it flies onto the tree. When they're all on, the
   star drops in. Tap the star and the lights come on.
   Test it:  index.html?peek=12-06&fresh=1
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;

  S.subtitle("hi :)");
  S.title = "Our tree";

  const ORNAMENTS = [
    "faces/smile.jpg", "faces/cheeks.png", "faces/giggle.jpg", "faces/pout.jpg",
    "faces/smug.png", "faces/nose.png", "faces/talk.png", "faces/sleepy.png",
  ];
  const RIMS = ["#C0392B", "#D4A93A", "#2F6B4F", "#D9A0A5"];
  // where each one hangs, in % of the tree box
  const SLOTS = [[50, 25], [37, 41], [63, 43], [27, 59], [50, 61], [73, 62], [38, 79], [63, 80]];

  // fairy lights along a zig-zag garland
  const GARLAND = [[42, 30, 58, 34], [30, 47, 70, 52], [22, 66, 78, 70], [18, 84, 82, 88]];
  let bulbs = "", wire = "";
  const BULB_COLORS = ["#FF5A5A", "#FFD25A", "#7CE38B", "#6FB7FF", "#FF8FD0"];
  GARLAND.forEach(([x1, y1, x2, y2], gi) => {
    wire += '<path d="M' + x1 * 2 + " " + y1 * 2.6 + " Q" + (x1 + x2) + " " + ((y1 + y2) * 1.3 + 10) + " " + x2 * 2 + " " + y2 * 2.6 + '" />';
    const n = 4 + gi;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = (1 - t) * (1 - t) * x1 * 2 + 2 * (1 - t) * t * (x1 + x2) + t * t * x2 * 2;
      const y = (1 - t) * (1 - t) * y1 * 2.6 + 2 * (1 - t) * t * ((y1 + y2) * 1.3 + 10) + t * t * y2 * 2.6;
      const k = bulbs.split("<circle").length - 1;
      bulbs += '<circle class="tr-bulb" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.3" fill="' + BULB_COLORS[k % BULB_COLORS.length] +
        '" style="color:' + BULB_COLORS[k % BULB_COLORS.length] + ";animation-delay:" + (k * 0.13).toFixed(2) + 's"/>';
    }
  });

  const TREE =
    '<svg class="tr-svg" viewBox="0 0 200 260" aria-hidden="true">' +
      '<defs><linearGradient id="trG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2E6B47"/><stop offset=".55" stop-color="#3F8A5C"/><stop offset="1" stop-color="#245A3B"/></linearGradient></defs>' +
      '<rect x="88" y="222" width="24" height="30" rx="3" fill="#7A4E2D"/>' +
      '<path d="M100 40 L150 120 L128 118 L172 190 L144 188 L190 232 L10 232 L56 188 L28 190 L72 118 L50 120 Z" fill="url(#trG)"/>' +
      '<path d="M100 40 L118 70 M72 118 L94 122 M128 118 L106 124 M56 188 L84 192 M144 188 L116 194" stroke="#1F4D33" stroke-width="2" fill="none" opacity=".5"/>' +
      '<g class="tr-wire" fill="none" stroke="#3A3A2A" stroke-width="1.1" opacity=".6">' + wire + "</g>" +
      '<g class="tr-bulbs">' + bulbs + "</g>" +
    "</svg>";
  const STAR =
    '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 L25 15 L39 15 L28 24 L32 38 L20 29 L8 38 L12 24 L1 15 L15 15 Z" fill="#F7C948" stroke="#D69E1E" stroke-width="1.5" stroke-linejoin="round"/></svg>';

  const plate = S.addToNote("tr",
    '<div class="tr-stage">' +
      '<div class="tr-tree">' + TREE + '<button class="tr-star" type="button" aria-label="put the star on">' + STAR + "</button></div>" +
    "</div>" +
    '<div class="tr-tray"></div>' +
    '<span class="sd-line tr-line" role="status">tap the ornaments</span>');

  const treeEl = plate.querySelector(".tr-tree");
  const tray = plate.querySelector(".tr-tray");
  const star = plate.querySelector(".tr-star");
  const line = plate.querySelector(".tr-line");

  let hung = 0;
  ORNAMENTS.forEach((src, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tr-orn";
    b.style.setProperty("--rim", RIMS[i % RIMS.length]);
    b.style.animationDelay = (i * 0.07).toFixed(2) + "s";
    b.setAttribute("aria-label", "hang ornament " + (i + 1));
    b.innerHTML = '<i class="tr-cap"></i><span class="tr-ball"><img alt="" draggable="false"></span>';
    S.photo(b.querySelector("img"), src);
    b.addEventListener("click", () => hang(b));
    tray.appendChild(b);
  });

  function hang(b) {
    if (b.classList.contains("on")) { swing(b); return; }
    const slot = SLOTS[hung++];
    const before = b.getBoundingClientRect();
    b.classList.add("on");
    b.style.left = slot[0] + "%";
    b.style.top = slot[1] + "%";
    treeEl.appendChild(b);
    if (!S.reducedMotion) {
      const after = b.getBoundingClientRect();
      b.animate([
        { transform: "translate(" + (before.left - after.left) + "px," + (before.top - after.top) + "px) scale(1.1)" },
        { transform: "translate(" + (before.left - after.left) * 0.4 + "px," + ((before.top - after.top) * 0.4 - 60) + "px) scale(1.3) rotate(-14deg)", offset: 0.5 },
        { transform: "translate(0,0) scale(1)" },
      ], { duration: 620, easing: "cubic-bezier(.3,.7,.4,1)" });
      setTimeout(() => swing(b), 600);
    }
    if (hung === ORNAMENTS.length) S.later(() => {
      tray.style.display = "none";
      star.classList.add("show");
      line.textContent = "now the star";
    }, 700);
  }

  function swing(b) {
    b.classList.remove("swing");
    void b.offsetWidth;
    b.classList.add("swing");
  }

  star.addEventListener("click", () => {
    if (plate.classList.contains("lit")) {
      const [x, y] = S.center(star);
      S.burst({ x, y, count: 14, html: "✦", colors: ["#F7C948", "#FFFFFF", "#FFD25A"], size: [10, 18], spread: [40, 140] });
      return;
    }
    plate.classList.add("lit");
    line.textContent = "";
    // lights out in the room, then the tree lights come on one by one along the wire
    S.forceNight();
    plate.querySelectorAll(".tr-bulb").forEach((b, i) => S.later(() => b.classList.add("on"), 250 + i * 70));
    const [x, y] = S.center(star);
    S.burst({ x, y, count: 30, html: ["✦", "❄"], colors: ["#F7C948", "#FFFFFF", "#9FD3FF", "#FF8FD0"], size: [10, 20], spread: [80, 260] });
    S.ambient.set("snow", 40);
  });
})();
