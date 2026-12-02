/* ═════
   UNBOX DAY · December 4 (Friday) · "UNBOX"  (the box from me)

   Needs:  unbox/front.jpg       (card cover)
           unbox/signature.png   (my signature, inside the card)
   In the note: a taped box, seen from above. Swipe down the tape to cut
   it, the flaps swing open, tap inside to pull out each thing that's
   really in her box. Last thing out is a card. Tap it to open.
   Edit CARD for the words inside, ZIP_COLORS for the quarter zips.
   Test it:  index.html?peek=12-04&fresh=1
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;

  S.subtitle("hi :)");
  S.title = "For you";

  const CARD = [
    "wu,",
    "I know we've talked about the girlfriend effect, and I think we've seen the changes...",
    "so then I started thinking about the boyfriend effect. maybe it's time you start too :)",
    "here's 2 of my quarter zips to get you started",
    "Miss you :)",
  ];
  const ZIP_COLORS = [["#5B6573", "#454E5A"], ["#2E3A52", "#212A3D"]];   // [main, shadow] for each zip

  const zip = ([c, d]) =>
    '<svg viewBox="0 0 64 60" aria-hidden="true">' +
      '<path d="M20 6 L26 3 H38 L44 6 L58 14 L62 40 L54 42 L52 24 V58 H12 V24 L10 42 L2 40 L6 14 Z" fill="' + c + '" stroke="' + d + '" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M26 3 L32 10 L38 3" fill="none" stroke="' + d + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M32 9 V26" stroke="#D9D9D9" stroke-width="1.6"/><rect x="30.4" y="24" width="3.2" height="6" rx="1.2" fill="#E6E6E6"/>' +
      '<path d="M12 54 H52 M3 37 L10 39 M61 37 L54 39" stroke="' + d + '" stroke-width="2.4"/>' +
    "</svg>";
  const PILLS =
    '<svg viewBox="0 0 40 64" aria-hidden="true">' +
      '<rect x="8" y="2" width="24" height="12" rx="2.5" fill="#F2F2F2" stroke="#D4D4D4"/>' +
      '<path d="M11 4v8M15 4v8M19 4v8M23 4v8M27 4v8" stroke="#DADADA" stroke-width="1"/>' +
      '<rect x="5" y="13" width="30" height="49" rx="6" fill="#FFFFFF" stroke="#DDDDDD"/>' +
      '<rect x="5" y="25" width="30" height="24" fill="#D3242C"/>' +
      '<text x="20" y="40" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="6.6" fill="#fff">TYLENOL</text>' +
      '<rect x="5" y="49" width="30" height="3" fill="#F2C14E"/>' +
    "</svg>";
  const MMS =
    '<svg viewBox="0 0 56 64" aria-hidden="true">' +
      '<path d="M6 6 L50 6 L48 58 L8 58 Z" fill="#E0A33A"/>' +
      '<path d="M6 6 L50 6 L50 10 L6 10 Z M8 54 L48 54 L48 58 L8 58 Z" fill="#B9802A"/>' +
      '<path d="M6 6 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l2 4" fill="#B9802A"/>' +
      '<text x="28" y="25" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="9" fill="#5A2E12">m&amp;m\'s</text>' +
      '<text x="28" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="5.6" fill="#fff" textLength="36" lengthAdjust="spacingAndGlyphs">HONEY ROASTED</text>' +
      '<circle cx="19" cy="45" r="4.5" fill="#6B3A1E"/><circle cx="29" cy="47" r="4.5" fill="#F2C14E"/><circle cx="38" cy="44" r="4.5" fill="#C7562B"/>' +
    "</svg>";

  const ITEMS = [
    { svg: zip(ZIP_COLORS[0]), name: "quarter zip" },
    { svg: zip(ZIP_COLORS[1]), name: "quarter zip" },
    { svg: PILLS, name: "tylenol" },
    { svg: MMS, name: "m&ms" },
  ];

  const plate = S.addToNote("ub",
    '<div class="ub-scene">' +
      '<div class="ub-box">' +
        '<div class="ub-inside"><div class="ub-tissue"></div><div class="ub-tissue t2"></div></div>' +
        '<div class="ub-flap l"><div class="ub-face"><div class="ub-label"><b>to:</b> Amy Wu<br><b>from:</b> me</div><span class="ub-tape-half"></span></div><div class="ub-back"></div></div>' +
        '<div class="ub-flap r"><div class="ub-face"><span class="ub-tape-half"></span></div><div class="ub-back"></div></div>' +
        '<div class="ub-cut" aria-hidden="true"></div>' +
        '<button class="ub-hit" type="button" aria-label="cut the tape"></button>' +
      "</div>" +
      '<div class="ub-card" aria-hidden="true">' +
        '<div class="ub-card-in"><div class="ub-words"></div><img class="ub-sig" alt="" draggable="false"></div>' +
        '<div class="ub-card-front"><div class="ub-cf"><img alt="" draggable="false"><span>for wu</span></div>' +
          '<div class="ub-cb"><svg viewBox="0 0 40 36" aria-hidden="true"><path d="M20 33 C6 22 2 14 6 8 C10 2 18 4 20 10 C22 4 30 2 34 8 C38 14 34 22 20 33 Z" fill="none" stroke="#D9A0A5" stroke-width="2"/></svg></div></div>' +
      "</div>" +
    "</div>" +
    '<div class="ub-tray"></div>' +
    '<span class="sd-line ub-line" role="status">swipe down the tape</span>');

  const box = plate.querySelector(".ub-box");
  const cut = plate.querySelector(".ub-cut");
  const hit = plate.querySelector(".ub-hit");
  const tray = plate.querySelector(".ub-tray");
  const card = plate.querySelector(".ub-card");
  const line = plate.querySelector(".ub-line");
  S.photo(card.querySelector(".ub-card-front img"), "unbox/front.jpg");
  S.photo(card.querySelector(".ub-sig"), "unbox/signature.png", " ");
  card.querySelector(".ub-words").innerHTML = CARD.map((l) => "<p>" + l.replace(/&/g, "&amp;") + "</p>").join("");

  let openedAt = 0;
  let stage = "taped";   // taped → open → card → read
  let pulled = 0;

  /* ── cutting the tape: drag down the seam (or just tap) ── */
  let dragY0 = null, progress = 0;
  function setCut(p) {
    progress = Math.max(progress, Math.min(1, p));
    cut.style.transform = "scaleY(" + progress + ")";
    if (progress >= 1) openBox();
  }
  hit.addEventListener("pointerdown", (e) => {
    if (stage !== "taped") return;
    dragY0 = e.clientY;
    hit.setPointerCapture(e.pointerId);
  });
  hit.addEventListener("pointermove", (e) => {
    if (dragY0 === null || stage !== "taped") return;
    const h = box.getBoundingClientRect().height;
    setCut((e.clientY - dragY0) / (h * 0.7));
  });
  hit.addEventListener("pointerup", () => {
    if (stage !== "taped") { if (dragY0 !== null) openedAt = Date.now(); dragY0 = null; return; }
    const finish = progress < 0.08 || progress > 0.35;
    dragY0 = null;
    if (finish) {                                  // a tap, or most of a swipe, finishes the cut for her
      cut.classList.add("auto");
      setCut(1);
    }
  });

  function openBox() {
    if (stage !== "taped") return;
    stage = "open";
    openedAt = Date.now();
    box.classList.add("cut");
    S.later(() => {
      box.classList.add("open");
      line.textContent = "tap inside";
      hit.setAttribute("aria-label", "take something out");
    }, 350);
    const [x, y] = S.center(box);
    S.later(() => S.burst({ x, y, count: 14, colors: ["#F3D7DA", "#FFFFFF", "#E8C9A8"], size: [8, 14], spread: [60, 150] }), 500);
  }

  /* ── taking things out ── */
  hit.addEventListener("click", () => {
    if (stage === "open" && Date.now() - openedAt > 450) pull();
    else if (stage === "card") openCard();
  });
  card.addEventListener("click", () => { if (stage === "card") openCard(); });

  function pull() {
    if (pulled >= ITEMS.length) return showCard();
    const it = ITEMS[pulled++];
    const slot = document.createElement("div");
    slot.className = "ub-item";
    slot.innerHTML = it.svg;
    slot.setAttribute("aria-label", it.name);
    tray.appendChild(slot);
    if (!S.reducedMotion) {
      // fly from the middle of the box to its spot in the tray
      const b = box.getBoundingClientRect(), s = slot.getBoundingClientRect();
      slot.style.setProperty("--fx", b.left + b.width / 2 - (s.left + s.width / 2) + "px");
      slot.style.setProperty("--fy", b.top + b.height / 2 - (s.top + s.height / 2) + "px");
      slot.classList.add("fly");
    }
    box.classList.remove("rustle");
    void box.offsetWidth;
    box.classList.add("rustle");
    line.textContent = pulled < ITEMS.length ? "tap inside" : "one more thing";
  }

  function showCard() {
    stage = "card";
    box.classList.add("empty");
    card.classList.add("up");
    card.setAttribute("aria-hidden", "false");
    line.textContent = "tap the card";
    hit.setAttribute("aria-label", "open the card");
  }

  function openCard() {
    if (stage !== "card") return;
    stage = "read";
    plate.classList.add("reading");
    card.classList.add("opened");
    line.textContent = "";
    hit.hidden = true;
    S.later(() => {
      const [x, y] = S.center(card);
      S.burst({ x, y, count: 26, html: "♥", colors: ["var(--rose)", "#E3C481", "#C26A6A"], size: [12, 22], spread: [100, 260] });
    }, 700);
  }

  S.on("win", () => S.later(() =>
    S.burst({ count: 18, colors: ["#C89B6A", "#F3D7DA", "#E3C481"], size: [8, 16] }), 400));
})();
