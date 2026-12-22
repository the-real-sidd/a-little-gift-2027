/* Section 5: the final letter.
   data-stage on the section: intro (lines) -> mem (memory cards) -> sealed (closed card) -> done (button into 2027) */
(() => {
  const { $, fit, words, write, area, size, put } = App, clock = App.clock(), C = CONTENT.letter, A = Art.letter, root = $("#letter");
  let box, lines = [], mems = [], nextBtn, goBtn, tap, el, spread, line = 0, writing = false, at = 0, wire = () => 0, plan = {};
  let shown = false, quick = false, closing, anims = [], drag = null;
  const stage = s => s ? root.dataset.stage = s : root.dataset.stage;
  const save = () => App.save({ letter: { s: stage(), i: stage() === "intro" ? line : at } });

  function layout() {
    if (!root.clientWidth) return;
    const low = root.clientHeight < 480, a = area(root, 660, low ? 470 : 720), { vw, vh, wide: W, s } = a, t = (W ? .75 : .765) * vh, cx = vw / 2;
    size(box, a); root.classList.toggle("wide", W);
    const y0 = low ? 14 : W ? 64 : 92, sag = low ? 20 : W ? 34 : 22; wire = q => y0 + 4 * sag * q * (1 - q);
    for (const [c, late] of [[".ldusk", 0], [".lnight", 1]]) { const g = $(c, box); g.setAttribute("viewBox", `0 0 ${vw} ${vh}`); g.innerHTML = A.stars(vw, t * (late ? .72 : .42), (late ? 70 : 34) * (W ? 2 : 1), late ? 9 : 5) + A.hills(vw, vh, t, late ? "#6b2d62" : "#a34a6c"); }
    for (const [c, art] of [[".lights", A.lights(vw, wire, W ? 15 : 8)], [".ltable", A.table(vw, vh, t, W)]]) { const g = $(c, box); g.setAttribute("viewBox", `0 0 ${vw} ${vh}`); g.innerHTML = art; }

    // Buttons keep their real size; the card stops above them
    const goY = Math.min((W ? .842 : .845) * root.clientHeight, root.clientHeight - 80), nextY = Math.min(.857 * root.clientHeight, root.clientHeight - 68);
    goBtn.style.top = goY + "px"; nextBtn.style.top = W ? "" : nextY + "px";
    const cand = (x, y, k) => `translate(${x}px,${y}px) scale(${k})`;
    box.style.setProperty("--candA", cand(cx, low ? vh * .93 : (W ? .87 : .865) * vh, low ? .7 : W ? 1.05 : .95)); box.style.setProperty("--candB", cand(W ? cx + (low ? 270 : 285) : cx + 144, low ? vh * .86 : (W ? .85 : .815) * vh, W ? (low ? .7 : 1.05) : .62));

    // Introduction: laid out once, so nothing jumps while it is being written
    const io = $(".intro", box), top = low ? 60 : (W ? .15 : .19) * vh, flame = low ? vh * .93 - 85 : W ? .87 * vh - 122 : .865 * vh - 112;
    put(io, { x: W ? cx - 330 : cx - 164, y: top, w: W ? 660 : 328, h: flame - top - 14 }); fit(io, low ? 25 : W ? 33 : 26, 12);

    // Memory cards hang from the wire
    const hang = wire(.5) + (low ? 18 : 24), mw = Math.min(W ? 250 : 236, (t - hang - 14 - (low ? 88 : 104)) / .983 + 22);
    plan = { vw, cx, mw, gap: W ? mw + 26 : 220 };
    mems.forEach(m => { m.style.width = mw + "px"; m.style.setProperty("--f", mw / 236); fit($("h3", m), 22 * Math.min(1, mw / 230), 11); fit($("p", m), 17 * Math.min(1.05, mw / 230), 10); });
    put($(".count2", box), { x: cx - 80, y: low ? t + 26 : t + 30, w: 160, h: 28 });
    placeMems();

    // The sealed card stands on the table
    const bottom = Math.min(t + (W ? 24 : 6), goY / s - 14), ch = Math.min((W ? 264 : 232) * 1.357, bottom - wire(.5) - (low ? 26 : 44)), cw = ch / 1.357, card = $(".lcard", box);
    put(card, { x: cx - cw / 2, y: bottom - ch, w: cw, h: ch }); fit($(".lctitle", card), cw * .096, 8); put(tap, { x: cx - cw / 2 - 8, y: bottom - ch - 8, w: cw + 16, h: vh - bottom + ch });
    put($(".cue2", box), { x: 16, y: low ? vh * .87 : .872 * vh, w: vw - 32, h: 44 }); $(".cue2", box).style.fontSize = (W ? 36 : 30) + "px";
  }
  function placeMems() {
    const on = stage() === "mem", { vw, cx, mw, gap } = plan;
    mems.forEach((m, n) => {
      const d = n - at, k = d < 0 ? .83 : 1, x = !on ? (d <= 0 && stage() !== "intro" ? cx - vw : cx + vw * .8) : d <= 0 ? cx + d * gap : cx + vw * .8;
      m.style.transform = `translate(${x - mw / 2}px,${wire(Math.min(1, Math.max(0, x / vw))) + 22}px) scale(${k})`;
      m.style.opacity = on && d === 0 ? 1 : on && d < 0 ? .75 : 0; m.classList.toggle("now", on && d === 0); m.inert = !(on && d === 0);
    });
    $(".count2", box).textContent = `${at + 1} of ${mems.length}`;
  }

  /* ---- Introduction: words are revealed whole, left to right, with a spark leading the way ---- */
  const spark = () => $(".spark", box);
  function dim() { lines.forEach((l, n) => l.p.dataset.age = Math.max(-1, Math.min(2, line - n))); }
  function writeLine() {
    if (line >= lines.length) return clock.later(700, () => go(0));
    const l = lines[line]; writing = true; dim(); save();
    if (App.reduced()) { l.w.forEach(w => w.classList.add("on")); l.p.animate([{ opacity: 0 }, { opacity: 1 }], 600); return finishLine(1500 + l.text.length * 45); }
    let t = line ? 250 : 700;
    l.w.forEach(w => {
      const ms = Math.max(120, w.textContent.length * 48);
      clock.later(t, () => {
        w.classList.add("on"); w.animate([{ clipPath: "inset(-30% 100% -30% 0)" }, { clipPath: "inset(-30% -8% -30% 0)" }], ms);
        const x = w.offsetLeft + l.p.offsetLeft, y = w.offsetTop + l.p.offsetTop + w.offsetHeight * .55, sp = spark();
        sp.style.opacity = 1; sp.style.transform = `translate(${x + w.offsetWidth}px,${y}px)`;
        sp.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: `translate(${x + w.offsetWidth}px,${y}px)` }], ms);
      });
      t += ms + 42;
    });
    clock.later(t, () => finishLine(1300));
  }
  function finishLine(pause) {
    writing = false; spark().style.opacity = 0;
    clock.later(pause + (line === lines.length - 1 ? 900 : 0), () => { line++; writeLine(); });
  }
  function skip() {
    clock.clear();
    if (writing) { lines[line].w.forEach(w => { w.getAnimations().forEach(a => a.cancel()); w.classList.add("on"); }); finishLine(1300); }
    else { line++; writeLine(); }
  }

  /* ---- Memory cards, then the sealed card ---- */
  function go(n) {
    if (n < 0) return;
    clock.clear(); spark().style.opacity = 0;
    if (n >= mems.length) { at = mems.length - 1; stage("sealed"); }
    else { at = n; stage("mem"); mems.forEach(m => m.classList.remove("lit")); }
    placeMems(); refresh(); save();
    if (App.reduced()) box.animate([{ opacity: 0 }, { opacity: 1 }], 450);
  }
  function refresh() {
    const s = stage();
    nextBtn.hidden = s !== "mem"; goBtn.hidden = s !== "done"; tap.hidden = s !== "sealed" && s !== "done";
    tap.setAttribute("aria-label", s === "done" ? "Read the card again" : C.sealText);
    $(".lcard", box).classList.toggle("cracked", s === "done");
  }

  /* ---- The open card ---- */
  function openLayout() {
    if (!el.clientWidth) return;
    const low = el.clientHeight < 480, a = area(el, 660, low ? 470 : 720), { vw, vh, wide: W } = a; size($(".openbox", el), a); el.classList.toggle("wide", W);
    const top = low ? 14 : W ? 62 : 78, H = vh - top - (low ? 14 : W ? 62 : Math.min(42, 24 + (vh - 660) * .2)), [sa, sb] = ["a", "b"].map(c => $(".sheet2." + c, el)), ph = $(".lphoto", el), msg = $(".words", el);
    let pw, h;
    if (W) {
      const w = H * .755, x = vw / 2; put(sa, { x: x - w, y: top, w, h: H }); put(sb, { x, y: top, w, h: H });
      pw = w * .79; h = H * .76; put(ph, { x: w * .1, y: H * .11, w: pw, h }); put(msg, { x: w * .13, y: H * .15, w: w * .755, h: H * .69 });
    } else {
      const w = 320, x = vw / 2 - 160, ha = Math.min(290, H * .468); put(sa, { x, y: top, w, h: ha }); put(sb, { x, y: top + ha, w, h: H - ha });
      pw = h = ha - 54; put(ph, { x: (w - pw) / 2, y: 24, w: pw, h }); put(msg, { x: 26, y: 26, w: 268, h: H - ha - 56 });
    }
    [[sa, W ? "left" : "top"], [sb, W ? "right" : "bottom"]].forEach(([s, side]) => { const g = $(".grain", s), w = parseFloat(s.style.width), hh = parseFloat(s.style.height); g.setAttribute("viewBox", `0 0 ${w} ${hh}`); g.innerHTML = A.paper(w, hh, side); });
    $(".cornerslot", ph).innerHTML = A.corners(pw, h); const nm = $(".name", ph); if (nm) nm.style.fontSize = pw * .068 + "px";
    fit(msg, W ? 26 * H / 596 : 17.5, 8);
  }
  const stop = () => { anims.forEach(x => x.cancel()); anims = []; };
  const fromCard = () => { const c = $(".lcard", box).getBoundingClientRect(), r = el.getBoundingClientRect(), b = spread.getBoundingClientRect(); return `translate(${c.x + c.width / 2 - r.width / 2}px,${c.y + c.height / 2 - r.height / 2}px) scale(${Math.min(.8, c.height / (r.height * .84))})`; };

  App.overlays.opened = {
    show() {
      if (shown) return;
      const calm = quick || App.reduced(); quick = false;
      shown = true; clearTimeout(closing); stop(); el.hidden = false; el.style.pointerEvents = ""; openLayout();
      root.classList.add("opening2"); $(".lcard", box).classList.add("cracked"); el.classList.remove("enter");
      if (!calm) {
        const d = stage() === "done" ? 650 : 1000, W = el.classList.contains("wide"), f = { delay: d, fill: "backwards" };
        root.style.setProperty("--od", d - 650 + "ms");
        anims = [$(".veil", el).animate([{ opacity: 0 }, {}], { ...f, duration: 500 }),
          spread.animate([{ transform: fromCard(), opacity: 0 }, { opacity: 1, offset: .3 }, { transform: "none", opacity: 1 }], { ...f, duration: 700, easing: "cubic-bezier(.3,.8,.3,1)" }),
          $(".sheet2.a", el).animate([{ transform: W ? "rotateY(94deg)" : "rotateX(-94deg)" }, { transform: "none" }], { delay: d + 180, duration: 950, fill: "backwards", easing: "cubic-bezier(.3,.6,.3,1)" }),
          $(".close", el).animate([{ opacity: 0 }, {}], { delay: d + 900, duration: 300, fill: "backwards" })];
        el.style.setProperty("--wd", d + 850 + "ms"); el.offsetWidth; el.classList.add("enter");
      } else if (App.reduced()) anims = [el.animate([{ opacity: 0 }, {}], 500)];
      $(".close", el).focus({ preventScroll: true });
    },
    hide() {
      if (!shown) return;
      shown = false; stop(); el.style.pointerEvents = "none"; el.classList.remove("enter");
      const done = () => { if (!shown) { el.hidden = true; stop(); } };
      if (App.reduced()) done();
      else { anims = [spread.animate([{ opacity: 1 }, { opacity: 1, offset: .5 }, { transform: fromCard(), opacity: 0 }], { duration: 380, easing: "ease-in", fill: "forwards" }), el.animate([{}, { opacity: 0 }], { delay: 150, duration: 260, fill: "forwards" })]; closing = setTimeout(done, 430); }
      root.classList.remove("opening2"); stage("done"); refresh(); save();
      if (App.state.s === "letter") goBtn.focus({ preventScroll: true });
    }
  };

  function build() {
    document.body.insertAdjacentHTML("beforeend", `<div id="opened" class="overlay" role="dialog" aria-modal="true" aria-label="The final letter" hidden><div class="veil"></div><div class="spread"><div class="openbox">
      <div class="sheet2 b"><svg class="grain" aria-hidden="true"></svg><div class="words"></div></div><div class="sheet2 a"><svg class="grain" aria-hidden="true"></svg><div class="lphoto"><div class="cornerslot"></div></div></div></div></div></div>`);
    el = $("#opened"); spread = $(".spread", el);
    const x = $("#viewer .close").cloneNode(true); x.setAttribute("aria-label", "Close the card"); x.onclick = App.back; el.append(x);
    $(".cornerslot", el).before(App.picture(C.photo, 4, ok => { if (!ok) { const n = document.createElement("span"); n.className = "name"; n.textContent = C.photo.file; $(".lphoto", el).append(n); openLayout(); } }));
    [["hello", C.greeting], ...C.message.map(m => ["", m]), ["sign", C.signature]].forEach(([c, t], n) => { const p = write(document.createElement("p"), t); p.className = c; p.style.setProperty("--n", n); $(".words", el).append(p); });
    addEventListener("keydown", e => { if (App.top !== "opened") return; if (e.key === "Escape") App.back(); else if (e.key === "Tab") App.tabInside(e, el); });
    new ResizeObserver(() => shown && openLayout()).observe(el);
  }

  App.handlers.letter = {
    init() {
      root.innerHTML = `<div class="lbox"><svg class="ldusk" aria-hidden="true"></svg><svg class="lnight" aria-hidden="true"></svg><svg class="lights" aria-hidden="true"></svg>
        ${Array.from({ length: 9 }, (_, i) => `<i class="drift" style="--n:${i};left:${(i * 37 + 8) % 100}%;--c:${["#ff9db0", "#ffd0cd", "#ffc97d"][i % 3]};--k:${.5 + i * 5 % 7 / 10}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#heart"/></svg></i>`).join("")}
        <svg class="ltable" aria-hidden="true"></svg><div class="candle">${A.candle}</div><div class="intro" aria-live="polite"><i class="spark"></i></div><div class="mems"></div><p class="count2" aria-live="polite"></p>
        <div class="lcard">${A.shadow}${A.block}<div class="flat lcover">${A.cover}<div class="lctitle"></div></div>${A.band}${A.seal}</div><p class="cue2" aria-hidden="true"></p><button class="ltap"></button></div>
        <button class="pill lnext"></button><button class="pill go"></button>`;
      box = $(".lbox", root); nextBtn = $(".lnext", root); goBtn = $(".go", root); tap = $(".ltap", root);
      lines = C.intro.map(text => {
        const p = document.createElement("p"); write(p, text);
        // wrap each word, keeping hearts and names whole
        const parts = [...p.childNodes].flatMap(n => n.nodeType === 3 ? n.data.split(/(\s+)/).filter(Boolean) : [n]); p.replaceChildren();
        const w = parts.flatMap(q => { if (typeof q === "string" && !q.trim()) { p.append(" "); return []; } const s = document.createElement("span"); s.className = "w"; s.append(q); p.append(s); return [s]; });
        $(".intro", box).append(p); return { p, w, text };
      });
      mems = C.memories.map((m, n) => {
        const b = document.createElement("div"); b.className = "mem"; b.style.setProperty("--r", [-2, 1.6, -1.2, 2, -1.8][n % 5] + "deg");
        b.innerHTML = `<div class="swing"><div class="polar"><button class="mshot"></button>${A.peg}<h3></h3><p></p></div></div>`;
        const s = $(".mshot", b); s.setAttribute("aria-label", "Make this photo glow"); s.append(App.picture(m.photo, n, ok => { if (!ok) { const q = document.createElement("span"); q.className = "name"; q.textContent = m.photo.file; s.append(q); } }));
        s.onclick = () => b.classList.toggle("lit"); write($("h3", b), m.title); write($("p", b), m.message); $(".mems", box).append(b); return b;
      });
      $(".lctitle", box).textContent = words(C.coverTitle); $(".cue2", box).textContent = C.sealText; nextBtn.textContent = C.nextText; write(goBtn, C.beginText);
      nextBtn.onclick = e => { e.stopPropagation(); go(at + 1); }; goBtn.onclick = e => { e.stopPropagation(); App.next(); }; tap.onclick = e => { e.stopPropagation(); if (!drag?.moved) App.open("opened", 0); };
      root.addEventListener("click", () => { if (stage() === "intro") skip(); });
      // Swipe between memories
      root.addEventListener("pointerdown", e => drag = e.isPrimary ? { x: e.clientX, y: e.clientY } : null);
      root.addEventListener("pointerup", e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return; drag.moved = true; swipe(dx < 0 ? 1 : -1); setTimeout(() => drag = null, 50); });
      const swipe = d => { if (stage() === "mem") go(at + d); else if (stage() !== "intro" && d < 0) go(mems.length - 1); };
      addEventListener("keydown", e => { if (App.state?.s !== "letter" || App.top) return; if (e.key === "ArrowRight" && stage() === "mem") swipe(1); else if (e.key === "ArrowLeft") swipe(-1); else if ((e.key === "Enter" || e.key === " ") && stage() === "intro" && !e.target.closest("button")) skip(); });
      build(); stage("intro");
      new ResizeObserver(layout).observe(root);
      document.fonts?.ready.then(() => { layout(); if (shown) openLayout(); });
    },
    enter(resumed) {
      const p = App.progress.letter || { s: "intro", i: 0 };
      quick = resumed; clock.clear(); writing = false; stage(["mem", "sealed", "done"].includes(p.s) ? p.s : "intro");
      at = stage() === "intro" ? 0 : Math.min(mems.length - 1, p.i | 0); line = stage() === "intro" ? Math.min(lines.length - 1, p.i | 0) : lines.length;
      lines.forEach((l, n) => l.w.forEach(w => w.classList.toggle("on", n < line)));
      root.classList.add("still2"); layout(); refresh(); root.offsetWidth; root.classList.remove("still2"); App.music.reveal();
      if (stage() === "intro") writeLine();
      if (resumed) setTimeout(() => quick = false);
    },
    leave() { clock.clear(); writing = false; },
    reset() { stage("intro"); at = 0; line = 0; }
  };
})();
