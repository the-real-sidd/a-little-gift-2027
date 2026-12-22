/* Section 2: the scrapbook greeting card, and the open card with its pages */
(() => {
  const { $, fit, words } = App, C = CONTENT.card, A = Art.card, root = $("#card");
  const HEARTS = [[.27, .05, .9, "#fff3e6"], [.5, .095, 1.1, "#c92449"], [.72, .04, .9, "#dc4a69"]];
  const TURN = -108;                         // how far a page swings when turned, in degrees
  let el, desk, leafs, pages, i = 0, shown = false, quick = false, closing, anims = [], foot;

  /* ---- The card on the table ---- */
  function layout() {
    const w = root.clientWidth, h = root.clientHeight;
    if (!w || !h) return;
    const tall = w / h < .9, t = (tall ? .703 : .653) * h, W = tall ? Math.min(.733 * w, .36 * h) : Math.min(.458 * h, .5 * w);
    const set = (k, v) => root.style.setProperty(k, v + "px");
    root.classList.toggle("wide", !tall);
    set("--W", W); set("--cy", (tall ? .232 : .144) * h); set("--cuesize", Math.min(tall ? 36 : 44, h * .09));
    root.style.setProperty("--cue", tall ? "91.8%" : "93%");
    for (const [sel, art] of [[".sky", A.sky(w, h, t)], [".table", A.table(w, h, t, !tall)]]) { const s = $(sel, root); s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.innerHTML = art; }
    root.querySelectorAll(".thread").forEach((e, n) => { const [x, len, s, c] = HEARTS[n]; e.style.left = x * w - 12 * s + "px"; e.innerHTML = Art.thread(len * h, s, c); });
    fit($(".covertitle", root), W * .08, 9);
  }
  function paintFoot() {
    const read = !!App.progress.cardRead;
    root.classList.toggle("read", read);
    if (!read || $(".pill", foot)) return;
    const b = document.createElement("button");
    b.className = "pill"; b.textContent = C.nextText; b.onclick = () => App.next();
    foot.append(b);
  }

  /* ---- The open card ---- */
  function bookLayout() {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    const W = w / h >= .9, low = h <= 480;
    const top = W ? (low ? 14 : 58) : 74, room = h - top - (W ? (low ? 14 : 96) : 92), side = W ? (low ? 160 : 130) : 34;
    const pw = W ? 900 : 326, ph = W ? 540 : Math.max(440, Math.min(600, room / ((w - side) / 326))), s = Math.min((w - side) / pw, room / ph);
    Object.assign(leafs.style, { width: pw + "px", height: ph + "px", left: (w - pw * s) / 2 - (W ? 0 : 2) + "px", top: top + (room - ph * s) / 2 + "px", transform: `scale(${s})` });
    const box = (e, b) => Object.assign(e.style, { left: b.x + "px", top: b.y + "px", width: b.w + "px" });
    pages.forEach((p, n) => {
      const m = $(".msg", p);
      let d;
      for (const k of [1, .85, .72, .6, .5]) {
        d = A.pages[n % 3](pw, ph, W, k);
        box(m, d.msg); m.style.height = d.msg.h + "px"; m.style.lineHeight = d.msg.lh;
        if (fit(m, d.msg.f, d.msg.f * (d.ruled && k > .5 ? .85 : .4)) || !d.ruled) break;
      }
      p.style.background = d.color; p.classList.toggle("center", !!d.center);
      const art = $(".art", p), f = $(".bphoto", p), H = $("h2", p);
      art.setAttribute("viewBox", `0 0 ${pw} ${ph}`); art.innerHTML = d.art;
      box(f, d.photo); f.style.transform = `rotate(${d.photo.r}deg)`;
      $(".tapeslot", p).innerHTML = A.tape(d.tape[0], d.tape[2]); $(".tape", p).style.transform = `translate(-50%,-50%) rotate(${d.tape[1]}deg)`;
      box(H, d.head); H.style.height = d.head.f * 1.12 + "px"; fit(H, d.head.f, d.head.f * .4);
    });
  }
  function paint() {
    pages.forEach((p, n) => { p.style.transform = ""; p.classList.toggle("turned", n < i); p.inert = n !== i; });
    pages[i].classList.add("on");
    $(".under", el).style.opacity = i === pages.length - 1 ? 0 : 1;
    $(".count", el).textContent = `${i + 1} of ${pages.length}`;
    $(".prev", el).setAttribute("aria-disabled", i === 0);
    $(".next", el).setAttribute("aria-disabled", i === pages.length - 1);
  }
  function go(n) {
    if (!shown || n < 0 || n >= pages.length) return paint();
    i = n; App.replaceOverlay(i); paint();
  }
  const stop = () => { anims.forEach(a => a.cancel()); anims = []; };
  const fromCard = () => {                   // where the small card sits, for growing and shrinking
    const c = $(".tapbox", root).getBoundingClientRect(), a = $(".stand", root).getBoundingClientRect(), r = el.getBoundingClientRect(), b = leafs.getBoundingClientRect();
    const k = Math.min(a.height / b.height, 1);
    return `translate(${c.x + c.width / 2 - r.width / 2}px,${a.y + a.height / 2 - (b.y + b.height / 2)}px) scale(${k})`;
  };

  App.overlays.book = {
    show(o) {
      i = Math.min(pages.length - 1, Math.max(0, o.i | 0));
      if (shown) return paint();
      const calm = quick || App.reduced(); quick = false;
      shown = true; clearTimeout(closing); stop();
      el.hidden = false; el.style.pointerEvents = "";
      pages.forEach(p => p.classList.remove("on"));
      el.classList.add("still"); el.style.setProperty("--d", calm ? "0s" : "1.3s"); bookLayout(); paint(); leafs.offsetWidth; el.classList.remove("still");
      root.classList.add("opening");
      if (!calm) {
        const f = { delay: 900, fill: "backwards" }, t = fromCard();
        anims = [$(".veil", el).animate([{ opacity: 0 }, {}], { ...f, duration: 480 }),
          desk.animate([{ transform: t, opacity: 0 }, { opacity: 1, offset: .35 }, { transform: "none", opacity: 1 }], { ...f, duration: 620, easing: "cubic-bezier(.3,.8,.3,1)" }),
          ...[".close", ".controls"].map(s => $(s, el).animate([{ opacity: 0 }, {}], { delay: 1250, duration: 300, fill: "backwards" }))];
      } else if (App.reduced()) anims = [el.animate([{ opacity: 0 }, {}], 400)];
      setTimeout(() => el.style.setProperty("--d", ".3s"), 1700);
      $(".close", el).focus({ preventScroll: true });
    },
    hide() {
      if (!shown) return;
      shown = false; stop(); el.style.pointerEvents = "none";
      const done = () => { if (!shown) { el.hidden = true; stop(); } };
      if (App.reduced()) done();
      else {
        const o = { duration: 340, easing: "ease-in", fill: "forwards" };
        anims = [desk.animate([{ opacity: 1 }, { opacity: 1, offset: .6 }, { transform: fromCard(), opacity: 0 }], o), el.animate([{}, { opacity: 0 }], { ...o, delay: 120, duration: 260 })];
        closing = setTimeout(done, 380);
      }
      root.classList.remove("opening");
      App.save({ cardRead: true }); paintFoot();
      $("#app").inert = false; $(".tapbox", root).focus({ preventScroll: true });
    }
  };

  function build() {
    document.body.insertAdjacentHTML("beforeend", `<div id="book" class="overlay" role="dialog" aria-modal="true" aria-label="Greeting card" hidden>
      <div class="veil"></div><div class="desk"><div class="leafs"><div class="under"></div></div></div></div>`);
    el = $("#book"); desk = $(".desk", el); leafs = $(".leafs", el);
    el.append(...["close", "controls"].map(k => $(`#viewer .${k}`).cloneNode(true)));   // same buttons as the photo viewer
    $(".close", el).setAttribute("aria-label", "Close card"); $(".prev", el).setAttribute("aria-label", "Previous page"); $(".next", el).setAttribute("aria-label", "Next page");
    pages = C.pages.slice(0, 3).map((p, n) => {
      const d = document.createElement("article"), k = p.photo;
      d.className = "page"; d.style.zIndex = 10 - n;
      d.innerHTML = `<svg class="art" aria-hidden="true"></svg><div class="bphoto pop"><span class="label"></span><div class="tapeslot"></div></div><h2></h2><p class="msg"></p>`;
      const label = $(".label", d);
      label.before(App.picture(k, n === 2 ? 3 : n, ok => label.textContent = ok ? k.label : k.file));
      $("h2", d).textContent = words(p.title); $(".msg", d).textContent = words(p.message);
      return d;
    });
    leafs.append(...pages);
    $(".close", el).onclick = App.back; $(".prev", el).onclick = () => go(i - 1); $(".next", el).onclick = () => go(i + 1);
    addEventListener("keydown", e => {
      if (!shown) return;
      if (e.key === "Escape") App.back(); else if (e.key === "ArrowLeft") go(i - 1); else if (e.key === "ArrowRight") go(i + 1); else if (e.key === "Tab") App.tabInside(e, el);
    });

    // Swipe: the page follows her finger
    let d = null;
    desk.addEventListener("pointerdown", e => d = e.isPrimary && e.button === 0 ? { id: e.pointerId, x: e.clientX, t: e.timeStamp } : null);
    desk.addEventListener("pointermove", e => {
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x;
      if (!d.on && Math.abs(dx) > 8) { d.on = true; desk.setPointerCapture(d.id); el.classList.add("drag"); }
      if (!d.on || App.reduced()) return;
      const part = Math.min(1, Math.abs(dx) / (leafs.getBoundingClientRect().width * .9)), fwd = dx < 0, p = pages[fwd ? i : i - 1];
      pages.forEach(q => { if (q !== p) q.style.transform = ""; });
      if (p) p.style.transform = `rotateY(${fwd ? (i === pages.length - 1 ? part * -14 : part * TURN) : (1 - part) * TURN}deg)`;
      if (fwd && pages[i + 1]) pages[i + 1].classList.add("on");
    });
    const drop = e => {
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x, fast = Math.abs(dx) / Math.max(1, e.timeStamp - d.t) > .4, on = d.on;
      d = null; el.classList.remove("drag");
      if (!on) return;
      leafs.offsetWidth;
      if (e.type === "pointerup" && (Math.abs(dx) > innerWidth * .2 || (fast && Math.abs(dx) > 24))) go(i + (dx < 0 ? 1 : -1)); else paint();
    };
    desk.addEventListener("pointerup", drop); desk.addEventListener("pointercancel", drop);
    new ResizeObserver(() => { if (shown) { el.classList.add("still"); bookLayout(); leafs.offsetWidth; el.classList.remove("still"); } }).observe(el);
  }

  App.handlers.card = {
    init() {
      root.innerHTML = `<svg class="sky" aria-hidden="true"></svg>${HEARTS.map((_, n) => `<div class="thread" style="animation-delay:${-n * 1.6}s"></div>`).join("")}<svg class="table" aria-hidden="true"></svg>
        <div class="stand"><div class="flat">${A.shadow}</div><div class="lean"><div class="flat">${A.block}</div><div class="flat cover">${A.cover}<div class="covertitle"></div></div><div class="flat band">${A.band}</div><div class="flat posy">${A.posy}</div></div></div>
        <div class="cue" aria-hidden="true"><span></span></div><button class="tapbox"></button><div class="foot"></div>`;
      $(".covertitle", root).textContent = words(C.coverTitle); $(".cue span", root).textContent = C.tapText;
      const tap = $(".tapbox", root); tap.setAttribute("aria-label", C.tapText); tap.onclick = () => App.open("book", 0);
      foot = $(".foot", root);
      build();
      new ResizeObserver(layout).observe(root);
      document.fonts?.ready.then(() => { layout(); if (shown) bookLayout(); });
    },
    enter(resumed) { quick = resumed; layout(); paintFoot(); App.music.reveal(); if (resumed) setTimeout(() => quick = false); },
    reset() { foot.replaceChildren(); root.classList.remove("read"); }
  };
})();
