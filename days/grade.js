/* ═════
   GRADE DAY · December 8 · "GRADE"  (finals)

   In the note: a little final exam. Three questions, every answer is
   right (I'm grading it). Red pen ticks draw themselves, then a big A+
   stamp slams down and the screen shakes.
   Edit QUESTIONS to change them.
   Test it:  index.html?peek=12-08&fresh=1
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;

  S.subtitle("hi :)");
  S.title = "Final exam";

  const QUESTIONS = [
    { q: "best brows?", a: ["the unibrow", "Amy Wu"], right: 1 },
    { q: "biggest simp?", a: ["you", "also you"] },
    { q: "what do I want right now?", a: ["fries", "you", "both"], right: 2 },
  ];

  const TICK = '<svg class="gr-tick" viewBox="0 0 40 30" aria-hidden="true"><path d="M3 16 L14 26 L37 3" /></svg>';
  const STRIKE = '<svg class="gr-strike" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 12 C30 8 70 13 98 7" /></svg>';
  const RING = '<svg class="gr-ring" viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true"><path d="M8 22 C6 8 40 3 64 4 C96 5 116 12 112 24 C108 36 70 38 48 37 C22 36 6 30 10 18" /></svg>';

  const plate = S.addToNote("gr",
    '<div class="gr-paper">' +
      '<div class="gr-head"><span>FINAL EXAM</span><span>name: <b>Amy Wu</b></span></div>' +
      '<ol class="gr-qs">' +
        QUESTIONS.map((x, i) =>
          '<li data-i="' + i + '"><p>' + x.q + "</p>" +
            '<div class="gr-opts">' + x.a.map((o) => '<button type="button" class="gr-opt">' + o + "</button>").join("") + "</div>" +
            TICK +
          "</li>").join("") +
      "</ol>" +
      '<div class="gr-score"><span class="gr-num">__</span>/100</div>' +
      '<div class="gr-stamp" aria-hidden="true"><span>A+</span></div>' +
    "</div>" +
    '<p class="sd-hint gr-line">(tap)</p>');

  const paper = plate.querySelector(".gr-paper");
  const num = plate.querySelector(".gr-num");
  const line = plate.querySelector(".gr-line");
  let answered = 0;

  plate.querySelectorAll(".gr-qs li").forEach((li) => {
    li.querySelectorAll(".gr-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (li.classList.contains("done")) return;
        li.classList.add("done");
        line.classList.add("gone");
        btn.classList.add("picked");
        btn.insertAdjacentHTML("beforeend", RING);
        const q = QUESTIONS[+li.dataset.i];
        const opts = [...li.querySelectorAll(".gr-opt")];
        let wait = 350;
        if (q.right !== undefined && opts.indexOf(btn) !== q.right) {
          // wrong: red pen crosses it out and circles the right one
          S.later(() => { btn.classList.add("struck"); btn.insertAdjacentHTML("beforeend", STRIKE); }, 450);
          S.later(() => { const ok = opts[q.right]; ok.classList.add("fixed"); ok.insertAdjacentHTML("beforeend", RING); }, 900);
          wait = 1400;
        }
        S.later(() => li.classList.add("marked"), wait);
        answered++;
        if (answered === QUESTIONS.length) S.later(grade, wait + 800);
      });
    });
  });

  function grade() {
    let n = 0;
    const count = () => {
      n = Math.min(100, n + 7);
      num.textContent = n;
      if (n < 100) S.later(count, 28);
      else S.later(slam, 250);
    };
    count();
  }

  function slam() {
    paper.classList.add("stamped");
    S.later(() => {
      const modal = document.getElementById("modal-card");
      modal.classList.remove("gr-quake");
      void modal.offsetWidth;
      modal.classList.add("gr-quake");
      modal.addEventListener("animationend", (e) => { if (e.animationName === "gr-quake") modal.classList.remove("gr-quake"); });
      const st = plate.querySelector(".gr-stamp");
      const [x, y] = S.center(st);
      S.burst({ x, y, count: 18, colors: ["#C8262B", "#E04A4F", "#A01E22"], size: [4, 9], spread: [30, 110], lift: 0 });
      S.burst({ x, y, count: 24, colors: ["var(--rose)", "#E3C481", "#A8BBA0", "#C8262B"], size: [8, 16], spread: [120, 280] });
    }, 260);
  }
})();
