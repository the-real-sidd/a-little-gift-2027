/* Countdown, then the 2027 celebration. One scene, so midnight flows without a page change.
   data-mode on the section: count -> fly -> party -> end */
(() => {
  const { $, write } = App, { later, drop, clear } = App.clock(), C = CONTENT.midnight, N = Art.night, root = $("#midnight");
  const target = App.preview === "midnight" ? Date.now() + 12000 : App.preview === "end" ? 0 : Date.parse(C.newYear);
  let fw, active = false, tickId, line = -1, lineAt = 0, lineJob, spots = {}, nums, lock;
  const mode = m => m ? root.dataset.mode = m : root.dataset.mode;

  function layout() {
    const w = root.clientWidth, h = root.clientHeight;
    if (!w || !h) return;
    const tall = w / h < .9, set = (k, v) => root.style.setProperty(k, typeof v === "number" ? v.toFixed(2) + "px" : v);
    const t = (tall ? .827 : .778) * h, s = tall ? .8 * Math.min(w / 360, h / 600, 1.5) : 1.35 * Math.min(h / 720, w / 1156);
    root.classList.toggle("wide", !tall);
    for (const [sel, art] of [[".nsky", N.sky(w, h, t)], [".nland", N.land(w, h, t, s, !tall)]]) { const el = $(sel, root); el.setAttribute("viewBox", `0 0 ${w} ${h}`); el.innerHTML = art; }

    // Countdown
    const titleY = tall ? Math.max(.1 * h, 72) : .08 * h, titleF = tall ? Math.min(.1 * w, 48, .065 * h) : Math.min(64, .09 * h);
    set("--ty", titleY); set("--tf", titleF); set("--waity", tall ? .853 * h : .815 * h); set("--waitf", tall ? Math.min(20, .036 * h, .056 * w) : Math.min(28, .06 * h));
    set("--moon", tall ? Math.min(.14 * w, .08 * h) : .095 * h);
    set("--moonx", .77 * w); set("--moony", tall ? titleY + titleF * .1 : .075 * h);
    const lans = root.querySelectorAll(".lan");
    if (tall) {
      const top = titleY + titleF * 1.45, room = .853 * h - 8 - top, W = Math.min(.39 * w, room / 2.95), gap = Math.min(1.6 * W, Math.max(1.36 * W, room - 1.62 * W)), gx = Math.min(.236 * w, .75 * W);
      set("--lw", W);
      [[-1, 0, 0], [1, 0, .17], [-1, 1, 0], [1, 1, .17]].forEach(([x, y, o], i) => { lans[i].style.left = w / 2 + x * gx - W / 2 - (y ? 5 : 0) + "px"; lans[i].style.top = top + y * gap + o * W * .7 + "px"; });
    } else {
      const W = Math.min(.152 * w, .3 * h), gx = Math.min(.18 * w, 1.45 * W);
      set("--lw", W);
      [.03, 0, .02, .005].forEach((o, i) => { lans[i].style.left = w / 2 + (i - 1.5) * gx - W / 2 + "px"; lans[i].style.top = (.205 + o) * h + "px"; });
    }

    // Celebration
    const T = tall ? { w: Math.min(.281 * h, .62 * w), y: .584 * h } : { w: .347 * h, y: .472 * h };
    set("--dw", T.w); set("--dx", (w - T.w) / 2); set("--dy", T.y);
    set("--sayy", (tall ? .255 : .285) * h); set("--sayh", (tall ? .19 : .16) * h);
    set("--big", tall ? Math.min(46, .128 * w, .068 * h) : Math.min(66, .092 * h, .057 * w)); set("--mid", tall ? Math.min(34, .094 * w, .05 * h) : Math.min(48, .07 * h));
    // Last screen
    const P = tall ? { w: Math.min(.2135 * h, .44 * w), y: .3 * h } : { w: .25 * h, y: .25 * h }, D = tall ? P.w * .94 : .235 * h;
    const left = (w - P.w - D * .9) / 2;
    set("--pw", P.w); set("--px", left); set("--py", P.y);
    set("--ex", left + P.w - D * .1); set("--ey", tall ? P.y + P.w * .24 : P.y + .035 * h); set("--es", String(D / T.w));
    set("--endy", (tall ? .146 : .105) * h); set("--endf", tall ? Math.min(44, .122 * w, .0595 * h) : Math.min(66, .092 * h));
    set("--texty", (tall ? .605 : .6) * h); set("--textf", tall ? Math.min(19, .053 * w, .03 * h) : Math.max(14, Math.min(24, .036 * h))); set("--btny", (tall ? .853 : .81) * h);

    const u = tall ? Math.min(w, .55 * h) : h, S = a => a.map(([x, y, r]) => [x, y, r * u]);
    spots = tall ? {
      party: S([[.15, .13, .16], [.5, .1, .18], [.86, .13, .16], [.15, .5, .17], [.85, .49, .18], [.32, .09, .13], [.7, .09, .14]]),
      end: S([[.14, .075, .12], [.87, .07, .13], [.5, .055, .1], [.07, .56, .09], [.94, .29, .09]])
    } : {
      party: S([[.093, .236, .144], [.908, .236, .15], [.26, .544, .103], [.753, .544, .108], [.5, .136, .128], [.285, .108, .072], [.718, .111, .075], [.052, .57, .072], [.957, .57, .075]]),
      end: S([[.09, .23, .13], [.91, .23, .13], [.2, .5, .09], [.82, .5, .09], [.05, .55, .07], [.95, .55, .07]])
    };
    fw.size(w, h, t);
    const now = spots[mode() === "end" ? "end" : "party"];
    fw.move(now);
    if (App.reduced() && /party|end/.test(mode())) fw.still(now);
  }

  /* ---- Countdown ---- */
  function tick() {
    clearTimeout(tickId);
    if (!active || mode() !== "count") return;
    const left = target - Date.now();
    if (left <= 0) { if (!document.hidden) celebrate(true); return; }   // locked phone: wait until she looks
    const s = Math.ceil(left / 1000), v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    nums.forEach((n, i) => {
      const txt = String(v[i]).padStart(2, "0");
      if (n.textContent === txt) return;
      n.textContent = txt;
      if (!App.reduced()) n.animate([{ opacity: .25 }, { opacity: 1 }], 260);
    });
    $(".lanterns", root).setAttribute("aria-label", v.map((n, i) => n + " " + C.units[i]).join(", "));
    tickId = setTimeout(tick, left % 1000 || 1000);
  }

  /* ---- Celebration ---- */
  function celebrate(fromCount) {
    const calm = App.reduced(), a = fromCount && !calm ? 1500 : 200;
    line = -1;
    nums.forEach(n => n.textContent = "00");
    if (calm) { mode("party"); fw.still(spots.party); return later(500, () => say(0)); }
    mode("fly"); if (!fromCount) root.classList.add("late");
    fw.run();
    later(a, () => fw.ribbon(tallSpot()));
    later(a + 1250, () => { fw.volley(spots.party.filter(s => s !== tallSpot())); fw.show(spots.party, .3); });
    later(a + 1500, () => mode("party"));
    later(a + 2300, () => say(0));
  }
  const tallSpot = () => root.classList.contains("wide") ? spots.party[4] : spots.party[1];

  function say(i) {
    drop(lineJob);
    const zone = $(".say", root), old = zone.lastElementChild;
    if (old) { old.animate([{}, { opacity: 0, transform: "translateY(-12px)" }], { duration: 300, fill: "forwards" }); setTimeout(() => old.remove(), 300); }
    if (i >= C.lines.length) return later(old ? 300 : 0, end);
    line = i; lineAt = performance.now();
    const p = write(document.createElement("p"), C.lines[i]);
    if (!i) p.className = "big";
    zone.append(p);
    p.animate([{ opacity: 0, transform: App.reduced() ? "none" : i ? "translateY(16px)" : "scale(.7)" }, { opacity: 1, transform: "none" }], { duration: i ? 750 : 900, delay: old ? 220 : 0, easing: "cubic-bezier(.2,.9,.3,1)", fill: "backwards" });
    lineJob = later(i ? 3400 : 4600, () => say(i + 1));
  }
  const skip = () => { if (mode() === "party" && line >= 0 && line < C.lines.length && performance.now() - lineAt > 600) say(line + 1); };

  function end() {
    line = -1; $(".say", root).replaceChildren();
    mode("end"); App.save({ finaleDone: true });
    if (App.reduced()) { fw.still(spots.end); $(".fin", root).animate([{ opacity: 0 }, { opacity: 1 }], 600); }
    else { fw.show(spots.end, 1.3); fw.run(); }
  }

  /* Keep the screen on during the countdown and the show, where the phone allows it */
  const awake = async () => { try { if (active && !document.hidden) lock = await navigator.wakeLock?.request("screen"); if (!active) lock?.release(); } catch {} };

  document.addEventListener("visibilitychange", () => {
    if (!active) return;
    if (document.hidden) fw.pause();
    else { awake(); if (!App.reduced() && mode() !== "count") fw.run(); tick(); }
  });

  App.handlers.midnight = {
    init() {
      root.innerHTML = `<svg class="nsky" aria-hidden="true"></svg><div class="moon">${N.moon}</div><canvas aria-hidden="true"></canvas><svg class="nland" aria-hidden="true"></svg>
        <h2 class="ntitle"></h2><div class="lanterns" role="timer">${C.units.map((_, i) => `<div class="lan" style="--i:${i}"><div class="float">${N.lantern}</div></div>`).join("")}</div><p class="wait"></p>
        <div class="teddy">${N.teddy}</div><div class="say" aria-live="polite"></div>
        <div class="fin"><h2></h2><div class="fphoto"><span class="label"></span></div><p></p><button class="pill"></button></div>`;
      write($(".ntitle", root), C.title); write($(".wait", root), C.waitText);
      root.querySelectorAll(".unit").forEach((u, i) => u.textContent = C.units[i]);
      nums = [...root.querySelectorAll(".num")];
      write($(".fin h2", root), C.lastTitle); write($(".fin p", root), C.lastText);
      const label = $(".fphoto .label", root), b = $(".fin .pill", root);
      label.before(App.picture(C.lastPhoto, 3, ok => label.textContent = ok ? C.lastPhoto.label : C.lastPhoto.file));
      b.textContent = C.againText; b.onclick = App.relive;
      fw = Fireworks($("canvas", root));
      root.addEventListener("click", skip);
      addEventListener("keydown", e => { if (active && (e.key === "Enter" || e.key === " ") && !e.target.closest("button")) skip(); });
      new ResizeObserver(() => active && layout()).observe(root);
    },
    enter(resumed) {
      active = true; root.classList.remove("late"); mode("count"); layout(); awake(); App.music.reveal();
      if (App.preview === "end" || (resumed && App.progress.finaleDone && Date.now() >= target)) { root.classList.add("late"); end(); }
      else if (Date.now() >= target) { root.classList.add("late"); celebrate(false); }
      else tick();
    },
    leave() {
      active = false; clearTimeout(tickId); clear(); fw.stop();
      $(".say", root).replaceChildren(); line = -1; lock?.release?.().catch(() => {}); lock = null;
    }
  };
})();
