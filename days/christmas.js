/* ═════
   CHRISTMAS · all of December (loads on top of each day's own file)

   String lights across the top, a santa hat on the coffee cup, holly
   where the lily is, a countdown under the title, snow sitting on every
   coloured tile, ink drawings: pine boughs at the edges and a snowy hill
   with a cabin along the bottom (on a laptop: a tree with presents on the
   left, the two of us on a bench under a lamp post on the right). Night
   turns navy with a moon. The note becomes a Christmas card with a wreath.
   Turn it off: delete the two christmas files (the page just skips them).
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;
  document.body.classList.add("xmas");

  const header = document.querySelector(".site-header");
  const inner = header && header.querySelector(".header-inner");
  if (!header || !inner) return;

  /* ---------- string lights across the very top ---------- */
  const COLORS = ["#D6453B", "#E0B23E", "#3E8A5C", "#4A86C5"];
  const lights = document.createElement("div");
  lights.className = "xm-lights";
  lights.setAttribute("aria-hidden", "true");
  header.prepend(lights);
  function drawLights() {
    const W = Math.max(320, header.clientWidth);
    const span = 64, n = Math.ceil(W / span) + 1;
    let wire = "M0 3", bulbs = "", defs = "";
    COLORS.forEach((c, i) => {
      defs += '<radialGradient id="xmH' + i + '"><stop offset="0" stop-color="' + c + '" stop-opacity=".7"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>';
    });
    for (let i = 0; i < n; i++) {
      const x0 = i * span;
      wire += " Q" + (x0 + span / 2) + " 21 " + (x0 + span) + " 3";
      const x = x0 + span / 2, ci = i % COLORS.length, delay = ((i * 0.37) % 2.2).toFixed(2);
      bulbs += '<g transform="translate(' + x + ' 13)">' +
        '<circle class="xm-halo" cx="0" cy="6" r="12" fill="url(#xmH' + ci + ')" style="animation-delay:' + delay + 's"/>' +
        '<rect x="-2" y="-3" width="4" height="4" rx="1" fill="#4A4A3A"/>' +
        '<ellipse class="xm-bulb" cx="0" cy="6" rx="4" ry="6" fill="' + COLORS[ci] + '" style="animation-delay:' + delay + 's"/></g>';
    }
    lights.innerHTML = '<svg width="' + W + '" height="34" viewBox="0 0 ' + W + ' 34"><defs>' + defs + '</defs>' +
      '<path class="xm-wire" d="' + wire + '" fill="none" stroke-width="1.2"/>' + bulbs + "</svg>";
  }
  drawLights();
  window.addEventListener("resize", drawLights);

  /* ---------- santa hat on the coffee cup ---------- */
  const cup = inner.querySelector("svg");
  if (cup) {
    const wrap = document.createElement("span");
    wrap.className = "xm-cup";
    cup.parentNode.insertBefore(wrap, cup);
    wrap.appendChild(cup);
    wrap.insertAdjacentHTML("beforeend",
      '<svg class="xm-hat" viewBox="0 0 40 30" aria-hidden="true">' +
        '<path d="M6 22 C8 10 18 3 28 6 C33 8 36 14 37 19 L31 18 C30 14 28 12 25 12 C20 13 16 17 14 22 Z" fill="#B3423A"/>' +
        '<rect x="3" y="20" width="22" height="7" rx="3.5" fill="#FFFFFF" stroke="#E4DCD1" stroke-width=".8"/>' +
        '<circle cx="35" cy="21" r="4" fill="#FFFFFF" stroke="#E4DCD1" stroke-width=".8"/>' +
      "</svg>");
  }

  /* ---------- holly where the lily is ---------- */
  const lily = inner.querySelector(".lily-icon");
  if (lily) lily.insertAdjacentHTML("afterend",
    '<svg class="xm-holly" width="30" height="30" viewBox="0 0 34 34" aria-hidden="true">' +
      '<path d="M8 12 C4 8 6 3 11 4 C13 8 12 11 8 12 Z M8 12 C12 16 10 21 5 20 C3 16 4 13 8 12 Z" fill="#3E8A5C" stroke="#2F5D46" stroke-width="1"/>' +
      '<path d="M26 22 C30 18 28 13 23 14 C21 18 22 21 26 22 Z M26 22 C22 26 24 31 29 30 C31 26 30 23 26 22 Z" fill="#3E8A5C" stroke="#2F5D46" stroke-width="1"/>' +
      '<circle cx="15" cy="15" r="2.6" fill="#D6453B"/><circle cx="19" cy="18" r="2.6" fill="#D6453B"/><circle cx="16" cy="20" r="2.6" fill="#B3423A"/>' +
    "</svg>");

  /* ---------- countdown ---------- */
  const text = inner.querySelector(".header-text");
  const month = Number(S.key.split("-")[0]), day = Number(S.key.split("-")[1]);
  if (text && month === 12) {
    const left = 25 - day;
    const p = document.createElement("p");
    p.className = "xm-count";
    p.textContent = left > 1 ? left + " days till christmas" : left === 1 ? "christmas eve" : left === 0 ? "merry christmas wu" : "";
    if (p.textContent) text.appendChild(p);
  }

  /* ---------- ink drawings behind the game ---------- */
  const PINE = (x, base, h) => {
    const w = h * 0.36;
    return '<path class="xm-fill" d="M' + x + " " + (base - h) + " L" + (x - w * 0.55) + " " + (base - h * 0.55) + " L" + (x - w * 0.3) + " " + (base - h * 0.55) +
      " L" + (x - w) + " " + base + " L" + (x + w) + " " + base + " L" + (x + w * 0.3) + " " + (base - h * 0.55) + " L" + (x + w * 0.55) + " " + (base - h * 0.55) + ' Z"/>' +
      '<path d="M' + x + " " + base + " v" + (h * 0.14).toFixed(1) + '"/>';
  };
  const BOUGH =
    '<svg viewBox="0 0 64 230">' +
      '<path d="M2 10 C18 60 26 120 30 220"/>' +
      '<path d="M8 40 l22 -10 M10 52 l26 -6 M13 66 l26 -2 M16 82 l28 2 M19 98 l26 6 M21 116 l26 8 M24 134 l22 10 M26 152 l20 12"/>' +
      '<path d="M8 40 l-6 6 M13 66 l-8 4 M19 98 l-10 2 M24 134 l-10 4"/>' +
      '<path d="M40 69 v-6 M36 136 v-5"/>' +
      '<circle cx="40" cy="74" r="5" fill="#D6453B" stroke="none"/><circle cx="36" cy="140" r="4" fill="#E0B23E" stroke="none"/>' +
    "</svg>";
  const CABIN =
    '<svg viewBox="0 0 70 50">' +
      '<path class="xm-fill" d="M12 46 V28 H58 V46"/>' +
      '<path class="xm-fill" d="M5 30 L35 10 L65 30"/>' +
      '<path d="M48 20 V8 H55 V25"/>' +
      '<path d="M30 46 V35 H40 V46"/>' +
      '<rect class="xm-window" x="17" y="33" width="8" height="7" fill="#E0B23E" stroke-width="1"/>' +
      '<rect class="xm-window" x="45" y="33" width="8" height="7" fill="#E0B23E" stroke-width="1"/>' +
      '<path d="M52 6 c-3 -4 3 -6 0 -10" opacity=".5"/>' +
    "</svg>";
  const TREE =
    '<svg viewBox="0 0 340 520">' +
      '<path d="M170 34 L186 30 L176 42 L182 58 L170 48 L158 58 L164 42 L154 30 Z" fill="#E0B23E" stroke="#A8811F"/>' +
      '<path class="xm-fill" d="M170 60 L126 140 L146 138 L98 226 L122 224 L70 320 L96 318 L42 420 L298 420 L244 318 L270 320 L218 224 L242 226 L194 138 L214 140 Z"/>' +
      '<g stroke-opacity=".55" stroke-width="1.1"><path d="M150 104 l14 -6 M180 98 l12 8 M132 172 l20 -8 M188 166 l22 8 M112 250 l24 -8 M204 244 l26 10 M90 340 l26 -10 M222 334 l30 12 M70 392 l28 -8 M244 388 l30 10"/></g>' +
      '<path d="M128 132 C160 150 186 146 210 134 M104 214 C150 238 200 236 236 216 M80 306 C140 334 210 332 262 308 M56 402 C130 428 220 426 286 404" stroke="#B3423A" stroke-opacity=".6" stroke-dasharray="2 5"/>' +
      '<g stroke="none"><circle cx="152" cy="122" r="7" fill="#D6453B"/><circle cx="194" cy="148" r="7" fill="#4A86C5"/><circle cx="122" cy="204" r="8" fill="#E0B23E"/><circle cx="214" cy="226" r="8" fill="#D6453B"/><circle cx="168" cy="250" r="7" fill="#3E8A5C"/><circle cx="96" cy="298" r="8" fill="#4A86C5"/><circle cx="238" cy="300" r="8" fill="#E0B23E"/><circle cx="150" cy="330" r="8" fill="#D6453B"/><circle cx="78" cy="392" r="8" fill="#3E8A5C"/><circle cx="262" cy="396" r="8" fill="#D6453B"/><circle cx="198" cy="380" r="8" fill="#4A86C5"/></g>' +
      '<path d="M158 420 V452 H182 V420"/>' +
      '<rect x="80" y="430" width="62" height="50" fill="#D6453B" fill-opacity=".9"/><path d="M111 430 V480 M80 452 H142 M111 430 C100 416 90 422 98 430 M111 430 C122 416 132 422 124 430" stroke="#F3E3B5" stroke-width="3"/>' +
      '<rect x="196" y="444" width="74" height="36" fill="#3E8A5C" fill-opacity=".9"/><path d="M233 444 V480 M196 460 H270" stroke="#E0B23E" stroke-width="3"/>' +
      '<rect x="150" y="458" width="40" height="22" fill="#E0B23E" fill-opacity=".9"/><path d="M170 458 V480" stroke="#B3423A" stroke-width="3"/>' +
    "</svg>";
  const BENCH =
    '<svg viewBox="0 0 340 520">' +
      '<circle class="xm-lampglow" cx="250" cy="120" r="64" fill="#FFE6A8" stroke="none" fill-opacity=".45"/>' +
      '<path d="M250 486 V150 M238 486 H262 M244 150 H256"/>' +
      '<path d="M232 150 L238 108 H262 L268 150 Z" fill="#FFF1C9"/>' +
      '<path d="M234 108 L250 92 L266 108 Z" fill="currentColor"/>' +
      '<path d="M232 104 C240 96 260 96 268 104" stroke="#FFFFFF" stroke-width="4"/>' +
      '<path d="M40 420 H200 M44 420 V472 M196 420 V472 M40 402 H200 M40 384 H200 M52 384 V420 M188 384 V420" stroke-width="2"/>' +
      '<path d="M40 382 C70 376 110 380 140 376 C170 374 190 378 200 382" stroke="#FFFFFF" stroke-width="4"/>' +
      '<circle cx="92" cy="322" r="16" fill="#F7E6D6"/><path d="M76 318 C78 300 106 300 108 316" fill="#2C211B"/>' +
      '<circle cx="86" cy="324" r="4.5"/><circle cx="99" cy="324" r="4.5"/><path d="M90.5 324 h4"/>' +
      '<path d="M70 402 C70 362 76 344 92 342 C108 344 114 362 114 402 Z" fill="#DDE6F0"/>' +
      '<path d="M74 402 L70 452 L84 452 L90 402 M96 402 L102 452 L116 452 L112 402" fill="#E9DCC5"/><path d="M66 452 H86 M100 452 H120" stroke-width="3"/>' +
      '<path d="M128 336 C124 306 140 294 152 296 C166 298 176 310 172 340 C168 356 132 356 128 336 Z" fill="#2C211B"/>' +
      '<circle cx="150" cy="320" r="15" fill="#F7E6D6"/><path d="M136 318 C138 304 162 302 166 316" fill="#2C211B"/>' +
      '<path d="M144 324 q2 2 4 0 M154 324 q2 2 4 0 M147 331 q4 3 8 0"/>' +
      '<path d="M130 402 C130 364 136 348 150 346 C164 348 170 364 170 402 Z" fill="#3B3B45"/>' +
      '<path d="M136 346 C144 354 158 354 166 346 L164 354 C156 360 144 360 136 354 Z M158 354 L162 378 L168 376 L164 354" fill="#C0392B" stroke="#8E2F28"/>' +
      '<path d="M134 402 L132 452 L146 452 L150 402 M152 402 L156 452 L170 452 L168 402" fill="#3B3B45"/><path d="M128 452 H148 M154 452 H174" stroke-width="3"/>' +
      '<path d="M120 286 C114 278 112 270 120 268 C124 268 126 272 126 276 C126 272 128 268 132 268 C140 270 138 278 132 286 L126 292 Z" fill="#D9A0A5" stroke="#B3423A" stroke-width="1"/>' +
    "</svg>";
  const MOON =
    '<svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="30" fill="none" stroke="#F6EBCB" stroke-opacity=".18" stroke-width="10"/>' +
    '<circle cx="35" cy="35" r="22" fill="#F6EBCB" stroke="none"/><path d="M27 27 c3 -2 6 0 5 3 M40 42 c2 -1 4 1 3 3 M44 26 c1 0 2 1 1 2" stroke="#C9B98E" stroke-width="1.2"/></svg>';

  const decor = document.createElement("div");
  decor.className = "xm-decor";
  decor.setAttribute("aria-hidden", "true");
  decor.innerHTML =
    '<div class="xm-moon">' + MOON + "</div>" +
    '<div class="xm-bough l">' + BOUGH + "</div>" +
    '<div class="xm-bough r">' + BOUGH + "</div>" +
    '<div class="xm-side l">' + TREE + "</div>" +
    '<div class="xm-side r">' + BENCH + "</div>" +
    '<div class="xm-ground">' +
      '<svg class="xm-hill" viewBox="0 0 390 60" preserveAspectRatio="none"><path d="M0 24 C70 4 130 16 190 10 S320 -2 390 16 V60 H0 Z"/></svg>' +
      '<svg class="xm-pines l" viewBox="0 0 90 60">' + PINE(28, 44, 38) + PINE(62, 40, 28) + "</svg>" +
      '<div class="xm-cabin">' + CABIN + "</div>" +
      '<svg class="xm-pines r" viewBox="0 0 90 60">' + PINE(30, 34, 38) + PINE(64, 40, 28) + "</svg>" +
    "</div>";
  document.body.prepend(decor);

  /* ---------- the note as a Christmas card ---------- */
  const card = document.getElementById("modal-card");
  if (card) {
    let leaves = "", dark = "";
    for (let i = 0; i < 14; i++) leaves += '<path d="M60 18 c6 -8 14 -4 12 4 c-6 4 -10 2 -12 -4 Z" transform="rotate(' + i * 26 + ' 60 60)"/>';
    for (let i = 0; i < 7; i++) dark += '<path d="M60 26 c-6 -6 -12 -2 -10 4 c5 3 8 1 10 -4 Z" transform="rotate(' + (13 + i * 52) + ' 60 60)"/>';
    const wreath = document.createElement("div");
    wreath.className = "xm-wreath";
    wreath.setAttribute("aria-hidden", "true");
    wreath.innerHTML =
      '<svg viewBox="0 0 120 120" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="60" cy="60" r="38" fill="none" stroke="#2F5D46" stroke-width="10" stroke-opacity=".18"/>' +
        '<g fill="#3E8A5C" stroke="#2F5D46" stroke-width="1">' + leaves + "</g>" +
        '<g fill="#2F6B4F" stroke="#24523C" stroke-width="1">' + dark + "</g>" +
        '<g fill="#D6453B"><circle cx="34" cy="40" r="3"/><circle cx="86" cy="38" r="3"/><circle cx="96" cy="70" r="3"/><circle cx="26" cy="72" r="3"/></g>' +
        '<g stroke="#8E2F28" stroke-width="1"><path d="M60 96 C48 86 40 92 44 100 C48 104 56 100 60 96 Z" fill="#C0392B"/><path d="M60 96 C72 86 80 92 76 100 C72 104 64 100 60 96 Z" fill="#C0392B"/>' +
        '<path d="M58 98 L50 114 M62 98 L70 114" fill="none" stroke="#C0392B" stroke-width="3"/><circle cx="60" cy="97" r="4" fill="#A93226"/></g>' +
      "</svg>";
    card.prepend(wreath);
    const corner = (cls) => '<svg class="xm-corner ' + cls + '" viewBox="0 0 44 36" aria-hidden="true">' +
      '<path d="M6 10 C2 4 8 0 13 3 C14 8 11 11 6 10 Z" fill="#3E8A5C" stroke="#2F5D46"/><path d="M16 6 C20 0 27 2 27 8 C22 11 18 10 16 6 Z" fill="#3E8A5C" stroke="#2F5D46"/>' +
      '<circle cx="14" cy="12" r="3" fill="#D6453B"/><circle cx="19" cy="14" r="3" fill="#B3423A"/></svg>';
    card.insertAdjacentHTML("afterbegin", corner("l") + corner("r"));
    const divider = card.querySelector(".divider-heart");
    if (divider) divider.insertAdjacentHTML("beforeend",
      '<svg class="xm-divider" width="26" height="16" viewBox="0 0 26 16" aria-hidden="true"><path d="M5 6 C2 2 6 -1 9 2 C10 5 8 7 5 6 Z M21 6 C24 2 20 -1 17 2 C16 5 18 7 21 6 Z" fill="#3E8A5C"/>' +
      '<circle cx="11" cy="9" r="2.4" fill="#D6453B"/><circle cx="15" cy="9" r="2.4" fill="#D6453B"/><circle cx="13" cy="12" r="2.4" fill="#B3423A"/></svg>');
  }

  /* every win: a little flurry */
  S.on("win", () => setTimeout(() =>
    S.burst({ count: 14, html: ["❄", "✦"], colors: ["#9FC3E6", "#7FA7CF", "#E3C481"], size: [10, 18], spread: [80, 220] }), 700));
})();
