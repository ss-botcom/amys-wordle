/* ═════
   MUSÉE DAY · December 2 · "MUSÉE"  (musée wu)

   Needs:  musee/*.jpg   (edit ROOM to change photos, order or plaques)
   In the note: a little gallery wall. Arrows walk through the photos,
   each framed with a plaque. Touch a painting and the guard (me) says no.
   The last frame is empty, saved for the next trip.
   Test it:  index.html?peek=12-02&fresh=1
   ═════ */
(function () {
  "use strict";
  if (typeof Special === "undefined") return;
  const S = Special;

  S.subtitle("hi :)");
  S.title = "Musée Wu";

  /* frame: gold · black · wood. src: null = empty frame */
  const ROOM = [
    { src: "musee/museum.jpg",     frame: "gold",  title: "Two Ladies",       sub: "same pose. one is a painting" },
    { src: "musee/shanghai.jpg",   frame: "black", title: "Shanghai, Night",  sub: "dressed up" },
    { src: "musee/dc.jpg",         frame: "wood",  title: "Reflecting Pool",  sub: "DC, the walk to the hike" },
    { src: "musee/nyc.jpg",        frame: "gold",  title: "Bull, with Wu",    sub: "New York" },
    { src: "musee/pittsburgh.jpg", frame: "black", title: "Mt Washington",    sub: "wasn't looking at the view" },
    { src: "musee/providence.jpg", frame: "wood",  title: "Providence",       sub: "thanksgiving" },
    { src: "musee/lake.jpg",       frame: "gold",  title: "On the Lake",      sub: "boat day" },
    { src: null,                   frame: "gold",  title: "Untitled",         sub: "next trip. reserved" },
  ];
  const GUARD = ["no touching :)", "ma'am", "MA'AM", "ok fine"];

  const plate = S.addToNote("ms",
    '<div class="ms-wall">' +
      '<div class="ms-spot" aria-hidden="true"></div>' +
      '<div class="ms-art"><div class="ms-frame"><img alt="" draggable="false"><span class="ms-empty">?</span></div></div>' +
      '<div class="ms-rope" aria-hidden="true"><i></i><i></i></div>' +
      '<div class="ms-floor" aria-hidden="true"></div>' +
    "</div>" +
    '<div class="ms-plaque"><b></b><span></span><em>Amy Wu &amp; me</em></div>' +
    '<div class="sd-actions">' +
      '<button class="sd-btn ms-prev" type="button" aria-label="previous">‹</button>' +
      '<button class="sd-btn main ms-next" type="button" aria-label="next">›</button>' +
    "</div>" +
    '<p class="sd-count" role="status"></p>');

  const art = plate.querySelector(".ms-art");
  const frame = plate.querySelector(".ms-frame");
  const img = frame.querySelector("img");
  const plaqueTitle = plate.querySelector(".ms-plaque b");
  const plaqueSub = plate.querySelector(".ms-plaque span");
  const count = plate.querySelector(".sd-count");

  let i = 0, touches = 0, moving = false;

  function show() {
    const p = ROOM[i];
    frame.className = "ms-frame " + p.frame + (p.src ? "" : " blank");
    if (p.src) S.photo(img, p.src);
    else img.removeAttribute("src");
    plaqueTitle.textContent = p.title;
    plaqueSub.textContent = p.sub;
    count.textContent = i + 1 + " / " + ROOM.length;
  }

  function go(dir) {
    if (moving) return;
    const next = (i + dir + ROOM.length) % ROOM.length;
    if (S.reducedMotion) { i = next; show(); return; }
    moving = true;
    art.className = "ms-art out" + (dir > 0 ? "L" : "R");
    setTimeout(() => {
      i = next;
      show();
      art.className = "ms-art in" + (dir > 0 ? "R" : "L");
      setTimeout(() => { art.className = "ms-art"; moving = false; }, 380);
    }, 300);
  }

  plate.querySelector(".ms-next").addEventListener("click", () => go(1));
  plate.querySelector(".ms-prev").addEventListener("click", () => go(-1));

  /* the guard */
  frame.addEventListener("click", () => {
    const [x, y] = S.center(frame);
    S.floatText(GUARD[Math.min(touches, GUARD.length - 1)], x, y - 40, { size: "1.2rem" });
    touches++;
    frame.classList.remove("alarm");
    void frame.offsetWidth;
    frame.classList.add("alarm");
  });

  show();
})();
