/* ═════
   BELLS DAY · December 10 · "BELLS"  (ring them)

   In the note: five gold bells on a garland. Tap one to ring it (real
   sound, made in the browser). "play" rings out Jingle Bells on its own,
   each bell swinging on its note. When the song ends a sleigh flies
   across the screen.
   Test it:  index.html?peek=12-10&fresh=1
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;

  S.subtitle("hi :)");

  // C D E F G
  const NOTES = [523.25, 587.33, 659.25, 698.46, 783.99];
  const NAMES = ["C", "D", "E", "F", "G"];
  const SONG = [["E", 1], ["E", 1], ["E", 2], ["E", 1], ["E", 1], ["E", 2], ["E", 1], ["G", 1], ["C", 1.5], ["D", 0.5], ["E", 4],
    ["F", 1], ["F", 1], ["F", 1.5], ["F", 0.5], ["F", 1], ["E", 1], ["E", 1], ["E", 0.5], ["E", 0.5], ["E", 1], ["D", 1], ["D", 1], ["E", 1], ["D", 2], ["G", 2]];
  const SIZES = [60, 56, 52, 49, 46];   // low bells are bigger, like a real handbell set

  const BOW =
    '<svg class="bl-bow" viewBox="0 0 30 16" aria-hidden="true">' +
      '<path d="M15 8 C10 1 2 1 3 7 C4 13 11 11 15 8 Z M15 8 C20 1 28 1 27 7 C26 13 19 11 15 8 Z" fill="#C0392B"/>' +
      '<path d="M13 9 L9 16 M17 9 L21 16" stroke="#A93226" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="15" cy="8" r="2.8" fill="#A93226"/>' +
    "</svg>";
  const BELL = (i) =>
    '<svg viewBox="0 0 60 70" aria-hidden="true">' +
      '<path d="M30 6 C44 6 48 20 48 34 C48 44 52 50 56 54 L4 54 C8 50 12 44 12 34 C12 20 16 6 30 6 Z" fill="url(#blG' + i + ')" stroke="#9C7420" stroke-width="1.5"/>' +
      '<rect x="2" y="52" width="56" height="7" rx="3.5" fill="#C9962C"/>' +
      '<circle class="bl-clapper" cx="30" cy="62" r="5.5" fill="#8A6418"/>' +
      '<path d="M20 16 C18 24 18 34 19 42" stroke="rgba(255,255,255,.6)" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<defs><linearGradient id="blG' + i + '" x1="0" x2="1"><stop offset="0" stop-color="#C9962C"/><stop offset=".45" stop-color="#F7D774"/><stop offset="1" stop-color="#B8862B"/></linearGradient></defs>' +
    "</svg>";

  const SLEIGH =
    '<svg viewBox="0 0 260 80" aria-hidden="true">' +
      '<g fill="#5A3820">' +
        '<path d="M150 46 C150 30 168 22 186 26 L240 26 C248 26 250 36 244 42 C238 50 228 54 214 54 L160 54 C154 54 150 52 150 46 Z" fill="#B3261E"/>' +
        '<path d="M146 62 L246 62 C254 62 258 56 256 50" stroke="#D4A93A" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M170 54 L166 62 M228 54 L232 62" stroke="#D4A93A" stroke-width="3"/>' +
        '<rect x="196" y="12" width="16" height="16" rx="2" fill="#2F6B4F"/><rect x="214" y="16" width="14" height="12" rx="2" fill="#D9A0A5"/><rect x="203" y="12" width="3" height="16" fill="#F7D774"/>' +
        '<path d="M8 40 C14 30 26 30 30 34 L44 34 C50 28 58 28 60 34 L58 50 L52 50 L50 42 L24 42 L20 50 L14 50 Z"/>' +
        '<path d="M56 30 L54 20 L58 24 L60 16 L62 26 Z"/>' +
        '<path d="M74 40 C80 30 92 30 96 34 L110 34 C116 28 124 28 126 34 L124 50 L118 50 L116 42 L90 42 L86 50 L80 50 Z"/>' +
        '<path d="M122 30 L120 20 L124 24 L126 16 L128 26 Z"/>' +
        '<path d="M58 38 L78 38 M124 38 L152 40" stroke="#5A3820" stroke-width="1.5"/>' +
      "</g>" +
      '<circle cx="128" cy="36" r="2.6" fill="#FF5A5A"/>' +
    "</svg>";

  const plate = S.addToNote("bl",
    '<div class="bl-garland">' +
      '<svg class="bl-rope" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6 Q30 20 60 6 T120 6 T180 6 T240 6 T300 6" /></svg>' +
      '<div class="bl-row">' + NOTES.map((_, i) =>
        '<button type="button" class="bl-bell" data-i="' + i + '" style="--s:' + SIZES[i] + 'px" aria-label="bell ' + NAMES[i] + '">' + BOW + BELL(i) + "</button>").join("") +
      "</div>" +
    "</div>" +
    '<div class="sd-actions"><button class="sd-btn main bl-play" type="button">play</button></div>' +
    '<p class="sd-hint">(or tap the bells)</p>');

  const bells = [...plate.querySelectorAll(".bl-bell")];
  const playBtn = plate.querySelector(".bl-play");
  const hint = plate.querySelector(".sd-hint");

  let ac = null;
  function audio() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* older Safari */ }   // play even with the ring switch off
      ac = new AC();
    }
    if (ac.state === "suspended") ac.resume();
    return ac;
  }
  // a bell: a few inharmonic partials with a quick strike and long ring
  function ding(freq, when = 0, vol = 0.22) {
    const a = audio();
    if (!a) return;
    const t = a.currentTime + when;
    const out = a.createGain();
    out.gain.value = vol;
    out.connect(a.destination);
    [[1, 1, 1.6], [2.0, 0.45, 1.0], [2.76, 0.25, 0.7], [5.4, 0.12, 0.35], [0.5, 0.25, 1.9]].forEach(([m, g, dur]) => {
      const o = a.createOscillator();
      const e = a.createGain();
      o.type = "sine";
      o.frequency.value = freq * m;
      e.gain.setValueAtTime(0.0001, t);
      e.gain.exponentialRampToValueAtTime(g, t + 0.008);
      e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(e).connect(out);
      o.start(t);
      o.stop(t + dur + 0.05);
    });
  }

  function ring(i, when = 0) {
    ding(NOTES[i], when / 1000);
    S.later(() => {
      const b = bells[i];
      b.classList.remove("ring");
      void b.offsetWidth;
      b.classList.add("ring");
      if (!S.reducedMotion) {
        const [x, y] = S.center(b);
        S.floatText("♪", x + (Math.random() - 0.5) * 30, y - 40, { size: "1.2rem", color: "#C9962C" });
      }
    }, when);
  }

  bells.forEach((b, i) => b.addEventListener("click", () => { hint.classList.add("gone"); ring(i); }));

  let playing = false;
  playBtn.addEventListener("click", () => {
    if (playing) return;
    playing = true;
    playBtn.disabled = true;
    hint.classList.add("gone");
    const BEAT = 260;
    let t = 0;
    SONG.forEach(([n, b]) => { ring(NAMES.indexOf(n), t); t += BEAT * b; });
    S.later(() => { playing = false; playBtn.disabled = false; playBtn.textContent = "again"; sleigh(); }, t + 300);
  });

  function sleigh() {
    if (S.reducedMotion) return;
    const moon = document.createElement("div");
    moon.className = "bl-moon";
    document.body.appendChild(moon);
    setTimeout(() => moon.remove(), 4200);
    const s = document.createElement("div");
    s.className = "bl-sleigh";
    s.innerHTML = SLEIGH;
    document.body.appendChild(s);
    for (let i = 0; i < 14; i++) {
      S.later(() => {
        const r = s.getBoundingClientRect();
        if (!r.width) return;
        const sp = document.createElement("i");
        sp.className = "bl-spark";
        sp.style.left = r.left + r.width * 0.12 + "px";
        sp.style.top = r.top + r.height * 0.75 + "px";
        document.body.appendChild(sp);
        setTimeout(() => sp.remove(), 1200);
      }, 150 + i * 190);
    }
    // jingle as it passes
    [0, 300, 600, 1200, 1500, 1800].forEach((w) => ding(NOTES[2] * 2, w / 1000, 0.05));
    setTimeout(() => s.remove(), 3400);
  }

})();
