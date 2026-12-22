/* Section 3: the vintage camera. One film strip runs behind the camera and a bright copy runs
   inside the window; both move with --cur, the number of the photo in the window. */
(() => {
  const { $, fit, words } = App, C = CONTENT.camera, A = Art.camera, root = $("#camera"), last = C.photos.length - 1;
  const HEARTS = [[.28, .05, .9, "#dc4a69"], [.5, .03, .8, "#fff3e6"], [.73, .055, 1, "#c92449"]];
  const STEP = 184, ENOUGH = Math.min(3, last);   // Next appears after this many photos
  let cam, win, cap, snapBtn, foot, frames, at = 0, busy = false, scale = 1, capSize = 21, timers = [];

  const wait = (ms, f) => timers.push(setTimeout(f, ms));
  const place = n => cam.style.setProperty("--cur", n);

  function layout() {
    const w = root.clientWidth, h = root.clientHeight;
    if (!w || !h) return;
    const tall = w / h < .9, low = !tall && h < 480;
    root.classList.toggle("wide", !tall);
    const snapY = tall ? Math.min(.776 * h, h - 134) : Math.min(.892 * h, h - 66);
    const bottom = low ? snapY - 10 : (tall ? .665 : .789) * h, t = bottom - (tall ? .025 : .045) * h;
    scale = Math.min(tall ? .811 * w / 320 : .5 * w / 320, (tall ? .44 * h : .556 * h) / 320, (bottom - 8) / 412);
    const left = w / 2 - 160 * scale;
    cam.style.transform = `translate(${left}px,${bottom - 346 * scale}px) scale(${scale})`;
    // The film reaches both edges of the screen, wherever the strip has moved to
    const film = $(".film", cam), side = w / scale, strip = $(".strip", film);
    film.style.left = -left / scale + "px"; film.style.width = side + "px";
    strip.style.setProperty("--x0", left / scale + 76 + "px"); strip.style.setProperty("--pad", side + STEP + "px");
    for (const [sel, art] of [[".sky", A.sky(w, h, t)], [".table", A.table(w, h, t)]]) { const s = $(sel, root); s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.innerHTML = art; }
    root.querySelectorAll(".thread").forEach((e, n) => { const [x, len, s, c] = HEARTS[n]; e.style.left = x * w - 12 * s + "px"; e.innerHTML = Art.thread(len * h, s, c); });
    snapBtn.style.top = snapY + "px";
    const top = low ? snapY : bottom + 14 * scale + 4;
    Object.assign(cap.style, { top: top + "px", height: (low ? 52 : snapY - top - 8) + "px", left: "20px", right: low ? w / 2 + 100 + "px" : "20px" });
    capSize = tall ? 21 : Math.min(26, Math.max(17, .036 * h));
    fit(cap, capSize, 11);
  }

  /* Everything that follows from the photo in the window */
  function paint() {
    place(at);
    $(".counter", cam).textContent = `${at + 1} / ${last + 1}`;
    frames.forEach((f, n) => f.classList.toggle("seen", n < at));
    [...$(".strip", win).children].forEach((f, n) => f.setAttribute("aria-hidden", n !== at));
    snapBtn.textContent = at === last ? C.againText : C.snapText;
  }
  function caption() {
    cap.textContent = words(C.photos[at].caption); fit(cap, capSize, 11);
    cap.animate([{ opacity: 0 }, { opacity: 1 }], 350);
  }
  function paintFoot() {
    if ((App.progress.photoMoves || 0) < ENOUGH || $(".pill", foot)) return;
    const b = document.createElement("button");
    b.className = "pill"; b.textContent = C.nextText; b.onclick = () => App.next();
    foot.append(b);
  }
  function moveTo(n) {
    if (n === at + 1) App.save({ photoMoves: (App.progress.photoMoves || 0) + 1 });
    at = n; App.save({ photoAt: at }); paint();
  }

  /* Next Photo: press, one soft flash, shutter, film slides, shutter opens */
  function snap() {
    if (busy || last < 1) return;
    const rewind = at === last, to = rewind ? 0 : at + 1;
    if (App.reduced()) { moveTo(to); win.animate([{ opacity: 0 }, { opacity: 1 }], 450); caption(); return paintFoot(); }
    busy = true; cam.classList.toggle("rewind", rewind);
    cam.classList.add("press"); wait(170, () => cam.classList.remove("press"));
    if (!rewind) $(".flash", cam).animate([{ opacity: 0 }, { opacity: 1, offset: .16 }, { opacity: 0 }], { duration: 620, easing: "ease-out" });
    wait(50, () => { cam.classList.add("shut"); cap.animate([{}, { opacity: 0 }], { duration: 180, fill: "forwards" }); });
    wait(230, () => moveTo(to));
    const slide = rewind ? 950 : 480;
    wait(230 + slide * .72, () => cam.classList.remove("shut"));
    wait(230 + slide, () => { cap.getAnimations().forEach(a => a.cancel()); caption(); });
    wait(430 + slide, () => { busy = false; cam.classList.remove("rewind"); paintFoot(); });
  }
  function settle() {                        // stop midway through and show the right photo
    timers.forEach(clearTimeout); timers = []; busy = false;
    cam.classList.remove("press", "shut", "rewind", "drag"); cap.getAnimations().forEach(a => a.cancel());
  }

  function swipes() {
    let d = null;
    win.addEventListener("pointerdown", e => d = !busy && e.isPrimary && e.button === 0 ? { id: e.pointerId, x: e.clientX, t: e.timeStamp } : null);
    win.addEventListener("pointermove", e => {
      if (!d || e.pointerId !== d.id || busy) return;
      const dx = e.clientX - d.x;
      if (!d.on && Math.abs(dx) > 8) { d.on = true; win.setPointerCapture(d.id); cam.classList.add("drag"); }
      if (d.on) { const go = Math.max(-1, Math.min(1, -dx / scale / STEP)); place(at + ((at === 0 && go < 0) || (at === last && go > 0) ? go * .2 : go)); }
    });
    const drop = e => {
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x, fast = Math.abs(dx) / Math.max(1, e.timeStamp - d.t) > .4, on = d.on, n = at + (dx < 0 ? 1 : -1);
      d = null; cam.classList.remove("drag");
      if (!on || busy) return;
      if (e.type === "pointerup" && n >= 0 && n <= last && (Math.abs(dx) > STEP * scale * .3 || (fast && Math.abs(dx) > 20))) { moveTo(n); caption(); paintFoot(); } else place(at);
    };
    win.addEventListener("pointerup", drop); win.addEventListener("pointercancel", drop);
  }

  App.handlers.camera = {
    init() {
      root.innerHTML = `<svg class="sky" aria-hidden="true"></svg>${HEARTS.map((_, n) => `<div class="thread" style="animation-delay:${-n * 1.4}s"></div>`).join("")}<svg class="table" aria-hidden="true"></svg>
        <div class="cam">${A.back}<div class="film" aria-hidden="true"><div class="strip"></div></div><div class="kick">${A.shutter}${A.body}
          <div class="win"><div class="strip"></div>${Array.from({ length: 6 }, (_, i) => `<i class="blade" style="--a:${i * 60 + 17}deg"></i>`).join("")}<div class="glare"></div></div></div>
          <button class="trigger" tabindex="-1" aria-hidden="true"></button><div class="flash">${A.star}</div></div>
        <p class="cap" aria-live="polite"></p><button class="pill snap"></button><div class="foot"></div>`;
      cam = $(".cam", root); win = $(".win", cam); cap = $(".cap", root); snapBtn = $(".snap", root); foot = $(".foot", root);
      $(".plate", cam).textContent = words(C.nameplate);
      const frame = (p, n) => {
        const f = document.createElement("div"), name = document.createElement("span");
        f.className = "frame"; f.style.setProperty("--n", n);
        f.append(App.picture(p, n, ok => { if (!ok) { name.textContent = p.file; f.append(name); } }));
        return f;
      };
      frames = C.photos.map(frame);
      $(".film .strip", cam).append(...frames); $(".strip", win).append(...C.photos.map(frame));
      snapBtn.onclick = $(".trigger", cam).onclick = snap;
      swipes();
      new ResizeObserver(layout).observe(root);
      const plate = () => { const p = $(".plate", cam); if (root.hidden) return; p.style.fontSize = "18px"; const l = p.getComputedTextLength(); if (l > 128) p.style.fontSize = 18 * 128 / l + "px"; };
      document.fonts?.ready.then(() => { plate(); if (!root.hidden) layout(); }); this.plate = plate;
    },
    enter() {
      at = Math.min(last, Math.max(0, App.progress.photoAt | 0));
      cam.classList.add("still"); paint(); cap.textContent = words(C.photos[at].caption); layout(); this.plate(); cam.offsetWidth; cam.classList.remove("still");
      paintFoot(); App.music.reveal();
    },
    leave: settle,
    reset() { foot.replaceChildren(); }
  };
})();
