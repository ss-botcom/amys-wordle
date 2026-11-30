/* ═════
   BROWS DAY · November 30 · "BROWS"  (best brows wu :)

   Needs:  brows/face.png   (close-up, both brows on display)
           brows/pout.png   (pout, for when she votes against herself)
           brows/brow.png   (tight crop of one brow, for "enhance")
   When the note opens, eyebrows pop up all over the screen.
   In the note: THE BROW-OFF. Two brows per round, tap the better one.
   The final is the champion vs her. If she votes against herself, the
   pout shows up and the judges overrule her. She wins either way, gets
   framed like a painting, and "enhance" zooms in on the brow.
   Test it:  index.html?peek=11-30&fresh=1
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;

  S.subtitle("hi :)");                                  // no brow talk until she's solved it
  S.title = "The Brow-Off";

  const INK = "#3B2A22";
  const FACE = "brows/face.png";
  const POUT = "brows/pout.png";
  const BROW = "brows/brow.png";

  /* ---- drawn eyebrows: [left brow path, right brow path, stroke width, extra class] ---- */
  const KINDS = {
    caterpillars: { d: ["M16 28 Q36 12 56 24", "M64 24 Q84 12 104 28"], w: 11, fuzzy: true },
    sharpie:      { d: ["M20 28 Q36 2 54 22",  "M66 22 Q84 2 100 28"],  w: 2.2, eyes: 5 },
    unibrow:      { d: ["M14 28 Q36 14 60 23 Q84 14 106 28"],           w: 8 },
    rock:         { d: ["M18 30 Q36 24 54 28", "M66 20 Q84 2 102 16"],  w: 6 },
    angry:        { d: ["M20 16 Q38 20 56 30", "M64 30 Q82 20 100 16"], w: 7 },
    worried:      { d: ["M20 30 Q36 22 54 14", "M66 14 Q84 22 100 30"], w: 5 },
  };

  function browSVG(kind, cls = "") {
    const k = KINDS[kind];
    const eyeR = k.eyes || 3.4;
    let s = '<svg class="bw-svg bw-' + kind + " " + cls + '" viewBox="0 0 120 60" aria-hidden="true">';
    k.d.forEach((d, i) => {
      s += '<path class="bw-b bw-b' + i + '" d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + k.w +
        '" stroke-linecap="round"' + (k.fuzzy ? ' stroke-dasharray="1.6 1.4"' : "") + "/>";
    });
    s += '<circle cx="37" cy="44" r="' + eyeR + '" fill="' + INK + '"/><circle cx="83" cy="44" r="' + eyeR + '" fill="' + INK + '"/>';
    return s + "</svg>";
  }

  const CONTESTANTS = {
    caterpillars: { name: "the caterpillars", tag: "they wiggle" },
    sharpie:      { name: "the sharpie",      tag: "always surprised" },
    unibrow:      { name: "the unibrow",      tag: "just one" },
    rock:         { name: "the people's brow", tag: "🤨" },
    amy:          { name: "Amy Wu",           tag: "wu" },
  };
  const ROUNDS = [
    ["caterpillars", "sharpie"],
    [null, "unibrow"],          // null = whoever won the last round
    [null, "rock"],
    [null, "amy"],
  ];
  const REMARKS = {
    caterpillars: "caterpillars win this one",
    sharpie: "sharpie wins this one",
    unibrow: "unibrow wins this one",
    rock: "🤨 wins this one",
  };

  const plate = S.addToNote("bw",
    '<div class="bw-arena">' +
      '<p class="bw-round">round 1</p>' +
      '<div class="bw-ring">' +
        '<button class="bw-card a" type="button"></button>' +
        '<span class="bw-vs">vs</span>' +
        '<button class="bw-card b" type="button"></button>' +
      "</div>" +
      '<div class="bw-pout" aria-hidden="true"><img alt="" draggable="false"></div>' +
    "</div>" +
    '<div class="bw-champ" hidden>' +
      '<div class="bw-crown" aria-hidden="true">' +
        '<svg viewBox="0 0 60 30"><path d="M4 28 L8 8 L20 18 L30 2 L40 18 L52 8 L56 28 Z" fill="#E2B44C" stroke="#B8862B" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<circle cx="30" cy="14" r="2.6" fill="var(--rose)"/></svg>' +
      "</div>" +
      '<div class="bw-frame"><div class="bw-canvas"><img class="bw-face" alt="Amy" draggable="false"><img class="bw-brow" alt="" draggable="false"></div></div>' +
      '<div class="bw-plaque"><b>best brows 2026</b><span>Amy Wu · not for sale</span></div>' +
    "</div>" +
    '<span class="sd-line bw-line" role="status">pick the better brows</span>' +
    '<div class="sd-actions bw-btns" hidden>' +
      '<button class="sd-btn main bw-enhance" type="button">enhance</button>' +
      '<button class="sd-btn bw-again" type="button">rematch</button>' +
    "</div>");

  const arena = plate.querySelector(".bw-arena");
  const roundEl = plate.querySelector(".bw-round");
  const cardA = plate.querySelector(".bw-card.a");
  const cardB = plate.querySelector(".bw-card.b");
  const pout = plate.querySelector(".bw-pout");
  const champ = plate.querySelector(".bw-champ");
  const canvas = plate.querySelector(".bw-canvas");
  const plaque = plate.querySelector(".bw-plaque");
  const line = plate.querySelector(".bw-line");
  const btns = plate.querySelector(".bw-btns");
  const enhanceBtn = plate.querySelector(".bw-enhance");
  S.photo(pout.querySelector("img"), POUT);
  S.photo(plate.querySelector(".bw-face"), FACE);
  S.photo(plate.querySelector(".bw-brow"), BROW);

  function fill(card, who) {
    card.dataset.who = who;
    const c = CONTESTANTS[who];
    const pic = who === "amy"
      ? '<div class="bw-pic photo"><img alt="" draggable="false"></div>'
      : '<div class="bw-pic">' + browSVG(who) + "</div>";
    card.innerHTML = pic + '<span class="bw-name">' + c.name + '</span><span class="bw-tag">' + c.tag + "</span>";
    card.setAttribute("aria-label", "vote for " + c.name);
    if (who === "amy") S.photo(card.querySelector("img"), FACE);
    card.className = "bw-card " + (card === cardA ? "a" : "b") + " enter";
  }

  let round = 0, holder = null, busy = false;

  function startRound() {
    const [l, r] = ROUNDS[round];
    roundEl.textContent = round === ROUNDS.length - 1 ? "the final" : "round " + (round + 1);
    fill(cardA, l || holder);
    fill(cardB, r);
    line.textContent = round === ROUNDS.length - 1 ? "last one wu" : "pick the better brows";
    busy = false;
  }

  function vote(card) {
    if (busy) return;
    busy = true;
    const other = card === cardA ? cardB : cardA;
    const who = card.dataset.who;
    const final = round === ROUNDS.length - 1;

    if (final && who !== "amy") { overruled(card, other); return; }

    card.classList.add("win");
    other.classList.add("lose");
    const [x, y] = S.center(card);
    S.floatText(final ? "duh :)" : "+1", x, y - 70, { size: "1.3rem" });

    if (final) { S.later(() => crown("correct :)"), 900); return; }
    holder = who;
    line.textContent = REMARKS[who];
    round++;
    S.later(startRound, 1300);
  }

  /* she voted against herself */
  function overruled(card, amyCard) {
    card.classList.add("nope");
    pout.classList.add("show");
    const [x, y] = S.center(arena);
    S.floatText("excuse me??", x, y - 90, { size: "1.5rem" });
    line.textContent = "nope. I'm the judge";
    S.later(() => {
      pout.classList.remove("show");
      card.classList.remove("nope");
      card.classList.add("lose");
      amyCard.classList.add("win");
    }, 1500);
    S.later(() => crown("you win anyway :)"), 2500);
  }

  function crown(text) {
    arena.hidden = true;
    champ.hidden = false;
    btns.hidden = false;
    champ.classList.remove("go");
    void champ.offsetWidth;
    champ.classList.add("go");
    line.textContent = text;
    const [x, y] = S.center(champ);
    S.burst({ x, y, count: 18, html: browSVG("sharpie", "mini"), colors: [INK], size: [26, 40], spread: [90, 220] });
  }

  /* enhance: zoom into the brow, then swap to the crisp crop */
  let zoom = 0;
  enhanceBtn.addEventListener("click", () => {
    zoom++;
    if (zoom === 1) {
      canvas.classList.add("zoom");
      plaque.innerHTML = "<b>zooming in…</b><span>hold on</span>";
      S.later(() => {
        canvas.classList.add("crop");
        plaque.innerHTML = "<b>the brow</b><span>Amy Wu</span>";
        line.textContent = "look at that brow :)";
      }, 900);
    } else {
      const [x, y] = S.center(canvas);
      S.floatText("that's as close as it goes :)", x, y - 60, { size: "1rem" });
      enhanceBtn.disabled = true;
    }
  });

  plate.querySelector(".bw-again").addEventListener("click", () => {
    S.clearLater();
    round = 0; holder = null; zoom = 0;
    enhanceBtn.disabled = false;
    canvas.classList.remove("zoom", "crop");
    plaque.innerHTML = "<b>best brows 2026</b><span>Amy Wu · not for sale</span>";
    champ.hidden = true;
    btns.hidden = true;
    arena.hidden = false;
    startRound();
  });

  cardA.addEventListener("click", () => vote(cardA));
  cardB.addEventListener("click", () => vote(cardB));
  startRound();

  /* ── when the note opens (first time): eyebrows pop up everywhere ── */
  let introDone = false;
  S.on("open", () => {
    if (introDone || S.reducedMotion) return;
    introDone = true;
    const kinds = Object.keys(KINDS);
    let brows = "";
    for (let i = 0; i < 22; i++) {
      const kind = kinds[i % kinds.length];
      const left = (4 + Math.random() * 80).toFixed(1);
      const top = (4 + Math.random() * 78).toFixed(1);
      const size = (70 + Math.random() * 70).toFixed(0);
      const tilt = (Math.random() * 30 - 15).toFixed(0);
      brows += '<div class="bw-pop" style="left:' + left + "%;top:" + top + "%;width:" + size + "px;--tilt:" + tilt +
        "deg;animation-delay:" + (i * 0.11).toFixed(2) + 's">' + browSVG(kind) + "</div>";
    }
    const st = S.stage('<div class="bw-pops">' + brows + "</div>", { className: "bw-stage" });
    S.later(() => st.say("eyebrow competition"), 500);
    S.later(() => st.say("there's only one winner :)"), 2400);
    S.later(() => st.done(), 4400);
  });

  S.on("win", () => S.later(() => {
    S.burst({ count: 16, html: browSVG("caterpillars", "mini"), colors: [INK], size: [28, 44], spread: [90, 240] });
  }, 400));
})();
