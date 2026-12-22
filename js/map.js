/* Section 4: "Our little world". The map, and the page for each place on top of it.
   Everything is laid out in design pixels inside a box that is scaled to the screen. */
(() => {
  const { $, fit, words, area, size, put } = App, C = CONTENT.map, A = Art.map, KEYS = ["movies", "agra", "jaipur"], root = $("#map");
  let zoom, box, el, pages = {}, spots = {}, nextBtn, cue, shown = null, quick = false, closing, anims = [], timers = [];
  const visited = () => new Set(App.progress.places || []);
  const wait = (ms, f) => timers.push(setTimeout(f, ms));

  /* ---- The map ---- */
  function layout() {
    if (!root.clientWidth) return;
    const a = area(root, 640), p = A.plan(a.vw, a.vh, a.wide), W = a.wide;
    size(box, a);
    const ls = !W ? 1 : a.s < .6 ? 1.9 : 1.3;   // names stay readable on a sideways phone
    const bg = $(".paper", box); bg.setAttribute("viewBox", `0 0 ${a.vw} ${a.vh}`); bg.innerHTML = A.paper(a.vw, a.vh, W, p);
    const hit = W ? { w: 300, h: 226, x: 150, y: 128 } : { w: 170, h: 142, x: 85, y: 68 };
    KEYS.forEach(k => {
      const b = spots[k], [x, y] = p.spots[k], P = C.places[k], words2 = P.stamp.split(" "), half = Math.ceil(words2.length / 2);
      put(b, { x: x - hit.x, y: y - hit.y, w: hit.w, h: hit.h });
      const svg = $("svg", b); svg.setAttribute("viewBox", `${-hit.x} ${-hit.y} ${hit.w} ${hit.h}`); svg.innerHTML = A.place(k, W, P.name, ls);
      $(".pl", svg).textContent = P.name; $(".s1", svg).textContent = words2.slice(0, half).join(" "); $(".s2", svg).textContent = words2.slice(half).join(" ");
      b.dataset.x = x * a.s; b.dataset.y = y * a.s;
    });
    put(nextBtn, { x: p.next[0] - 80, y: p.next[1] - 96, w: 160, h: 142 });
    $("svg", nextBtn).innerHTML = A.next(C.nextLabel, ls); $(".pl", nextBtn).textContent = C.nextLabel;
    const t = $(".maptitle", box); put(t, { x: a.vw / 2 - (W ? 180 : 120), y: p.py + (W ? 20 : 16), w: W ? 360 : 240, h: W ? 60 : 46 }); fit(t, W ? 38 : 27, 12);
    put(cue, { x: 16, y: a.vh - (W ? 68 : 78), w: a.vw - 32, h: W ? 54 : 56 });
    paintCue();
  }
  function paintCue() {
    const all = root.classList.contains("all");
    cue.textContent = words(all ? C.doneText : C.tapText); cue.classList.toggle("done", all);
    const W = root.clientWidth / root.clientHeight >= .9; fit(cue, all ? (W ? 26 : 21) : (W ? 34 : 30), 12);
  }
  /* Stamps, gold pins and the last road, exactly as saved */
  function paint() {
    const v = visited(), all = KEYS.every(k => v.has(k));
    KEYS.forEach(k => { spots[k].classList.toggle("been", v.has(k)); spots[k].setAttribute("aria-label", C.places[k].name + (v.has(k) ? ", visited" : "")); });
    root.classList.toggle("all", all); nextBtn.inert = !all;
    paintCue();
  }
  /* She comes back from a page: stamp it, and after the third one draw the road to the heart */
  function award(k) {
    const v = visited(); if (v.has(k)) return;
    App.save({ places: [...v, k] });
    const last = v.size + 1 === KEYS.length;
    if (App.reduced()) return paint();
    wait(420, () => {
      spots[k].classList.add("been", "fresh"); spots[k].setAttribute("aria-label", C.places[k].name + ", visited");
      wait(900, () => { spots[k].classList.remove("fresh"); if (last) { root.classList.add("draw"); paint(); wait(2300, () => root.classList.remove("draw")); } });
    });
  }

  /* ---- A place's page ---- */
  function pageLayout(k) {
    if (!el.clientWidth) return;
    const pg = pages[k], a = area(el, 720), d = A.pages[k](a.vw, a.vh, a.wide);
    size($(".pgbox", pg.el), a);
    for (const c of ["back", "front"]) { const s = $("." + c, pg.el); s.setAttribute("viewBox", `0 0 ${a.vw} ${a.vh}`); s.innerHTML = d[c]; }
    d.photos.forEach((p, n) => {
      const b = pg.photos[n]; if (!b) return;
      put(b, p); b.style.transform = `rotate(${p.r}deg)`;
      $(".fr", b).innerHTML = p.frame || ""; $(".cut", b).style.clipPath = p.clip ? `path("${p.clip}")` : "";
      const name = $(".name", b); if (name) name.style.fontSize = Math.min(20, Math.max(12, p.w * .085)) + "px";
    });
    for (const [q, t] of [[".pgtitle", d.title], [".pgmsg", d.msg]]) { const n = $(q, pg.el); put(n, t); n.style.color = t.color; n.classList.toggle("left", !!t.left); fit(n, t.f, t.f * .45); }
  }
  const stop = () => { anims.forEach(x => x.cancel()); anims = []; };
  const zoomTo = k => { zoom.style.transformOrigin = `${spots[k].dataset.x}px ${spots[k].dataset.y}px`; };

  App.overlays.place = {
    show(o) {
      const k = KEYS[Math.min(KEYS.length - 1, Math.max(0, o.i | 0))];
      if (shown) return;
      const calm = quick || App.reduced(); quick = false;
      shown = k; clearTimeout(closing); stop(); el.hidden = false; el.style.pointerEvents = "";
      KEYS.forEach(q => pages[q].el.hidden = q !== k);
      el.setAttribute("aria-label", C.places[k].title); pageLayout(k);
      const pg = pages[k].el; pg.classList.remove("enter");
      if (!calm) {
        zoomTo(k);
        anims = [zoom.animate([{ transform: "none" }, { transform: "scale(2.4)" }], { duration: 620, easing: "cubic-bezier(.5,0,.8,.6)", fill: "forwards" }), el.animate([{ opacity: 0 }, {}], { delay: 300, duration: 300, fill: "backwards" })];
        pg.offsetWidth; pg.classList.add("enter"); wait(2300, () => pg.classList.remove("enter"));
      } else if (App.reduced()) anims = [el.animate([{ opacity: 0 }, {}], 400)];
      $(".close", el).focus({ preventScroll: true });
    },
    hide() {
      if (!shown) return;
      const k = shown; shown = null; stop(); el.style.pointerEvents = "none";
      const done = () => { if (!shown) { el.hidden = true; stop(); } };
      if (App.reduced()) done();
      else {
        zoomTo(k);
        anims = [el.animate([{}, { opacity: 0 }], { duration: 300, fill: "forwards" }), zoom.animate([{ transform: "scale(1.7)" }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.8,.3,1)" })];
        closing = setTimeout(done, 540);
      }
      if (App.state.s === "map") { spots[k].focus({ preventScroll: true }); award(k); }
      else App.save({ places: [...visited().add(k)] });
    }
  };

  function build() {
    document.body.insertAdjacentHTML("beforeend", `<div id="place" class="overlay" role="dialog" aria-modal="true" hidden></div>`);
    el = $("#place");
    KEYS.forEach(k => {
      const P = C.places[k], pg = document.createElement("div");
      pg.className = "pg " + k; pg.hidden = true;
      pg.innerHTML = `<div class="pgbox"><svg class="back" aria-hidden="true"></svg><h2 class="pgtitle"></h2><div class="shots"></div><svg class="front" aria-hidden="true"></svg><p class="pgmsg"></p></div>${{ movies: '<i class="curt l"></i><i class="curt r"></i>', agra: '<i class="mist a"></i><i class="mist b"></i><i class="mist c"></i>', jaipur: "" }[k]}`;
      $(".pgtitle", pg).textContent = words(P.title); $(".pgmsg", pg).textContent = words(P.message);
      const photos = P.photos.slice(0, 4).map((p, n) => {
        const b = document.createElement("button"), cut = document.createElement("span");
        b.className = "shot"; b.style.setProperty("--n", n); b.setAttribute("aria-label", `Open ${P.name} photo ${n + 1} of ${P.photos.length}`);
        b.innerHTML = '<span class="fr" aria-hidden="true"></span>'; cut.className = "cut";
        cut.append(App.picture(p, n, ok => { if (!ok) { const s = document.createElement("span"); s.className = "name"; s.textContent = p.file; cut.append(s); } }));
        b.append(cut); b.onclick = () => App.open("viewer", n, k); return b;
      });
      $(".shots", pg).append(...photos); el.append(pg); pages[k] = { el: pg, photos };
      App.Viewer.register(k, { photos: P.photos, thumb: n => photos[n], onClose: n => photos[n]?.focus({ preventScroll: true }) });
    });
    const x = $("#viewer .close").cloneNode(true); x.setAttribute("aria-label", "Back to the map"); x.onclick = App.back; el.append(x);
    addEventListener("keydown", e => { if (App.top !== "place") return; if (e.key === "Escape") App.back(); else if (e.key === "Tab") App.tabInside(e, el); });
    new ResizeObserver(() => shown && pageLayout(shown)).observe(el);
  }

  App.handlers.map = {
    init() {
      root.innerHTML = `<div class="zoom"><div class="mapbox"><svg class="paper" aria-hidden="true"></svg><h2 class="maptitle"></h2></div></div>`;
      zoom = $(".zoom", root); box = $(".mapbox", root); $(".maptitle", box).textContent = words(C.title);
      KEYS.forEach((k, i) => { const b = spots[k] = document.createElement("button"); b.className = "spot"; b.style.setProperty("--n", i); b.innerHTML = '<svg aria-hidden="true"></svg>'; b.onclick = () => App.open("place", i); box.append(b); });
      nextBtn = document.createElement("button"); nextBtn.className = "spot nextspot"; nextBtn.setAttribute("aria-label", C.nextLabel); nextBtn.innerHTML = '<svg viewBox="-80 -96 160 142" aria-hidden="true"></svg>'; nextBtn.onclick = () => App.next(); box.append(nextBtn);
      cue = document.createElement("p"); cue.className = "mapcue"; box.append(cue);
      build();
      new ResizeObserver(layout).observe(root);
      document.fonts?.ready.then(() => { layout(); if (shown) pageLayout(shown); });
    },
    enter(resumed) { quick = resumed; root.classList.remove("draw"); layout(); paint(); App.music.reveal(); if (resumed) setTimeout(() => quick = false); },
    leave() { timers.forEach(clearTimeout); timers = []; KEYS.forEach(k => spots[k].classList.remove("fresh")); },
    reset() { root.classList.remove("all", "draw"); }
  };
})();
