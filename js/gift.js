/* Section 1: the gift box */
(() => {
  const { $ } = App, C = CONTENT.gift, root = $("#gift");
  // Photo centres as a share of the screen: [x, y, tilt, size]
  const TALL = [[.235, .2, -6, 1], [.7, .22, 5, 1], [.5, .455, -2, 1], [.168, .604, 5, .87], [.832, .6, -5, .87]];
  const WIDE = [[.137, .54, -8, 1], [.303, .28, -4, 1], [.5, .222, 2, 1], [.697, .28, 5, 1], [.863, .54, 9, 1]];
  const HEARTS = [[.12, .09, 1.1, "#c92449"], [.27, .045, .8, "#fff3e6"], [.74, .055, .9, "#dc4a69"], [.9, .12, 1.2, "#fff3e6"]];
  let photos = [], foot, settling, seen;

  function layout() {
    const w = root.clientWidth, h = root.clientHeight;
    if (!w || !h) return;
    const tall = w / h < .9, set = (k, v) => root.style.setProperty(k, v);
    root.classList.toggle("wide", !tall);
    const W = tall ? Math.min(.92 * w, .45 * h) : Math.min(.6 * w, .56 * h);
    const cx = w / 2 - W / 2, cy = (tall ? .305 : .15) * h, t = (tall ? .635 : .57) * h;
    const O = tall ? Math.min(.265 * h, .6 * w) : .46 * h;
    const ox = (tall ? .47 : .5) * w - O / 2, oy = (tall ? .607 : .44) * h, t2 = (tall ? .73 : .694) * h, dt = t2 - t;
    set("--W", W + "px"); set("--cx", cx + "px"); set("--cy", cy + "px");
    set("--ox", ox + "px"); set("--oy", oy + "px"); set("--os", O / W); set("--dt", dt + "px");
    set("--mx", ox + O * .5 + "px"); set("--my", oy + O * .46 + "px");
    set("--cue", (tall ? .912 : .92) * 100 + "%"); set("--cuesize", Math.min(tall ? 42 : 52, h * .1) + "px");

    const X = f => (cx + f * W).toFixed(1), Y = f => (cy + f * W).toFixed(1), y = f => (f * h - dt).toFixed(1);
    const a = `M${X(.295)} ${Y(.825)}C${X(.247)} ${Y(1.006)} ${X(-.012)} ${Y(1.175)} ${X(.32)} ${Y(1.157)}S${w * .83} ${Y(1.096)} ${w + 12} ${Y(1.193)}`;
    const b = tall ? `M-10 ${y(.884)}C${w * .17} ${y(.832)} ${w * .3} ${y(.889)} ${w * .5} ${y(.873)}S${w * .83} ${y(.846)} ${w + 12} ${y(.876)}`
                   : `M-10 ${y(.889)}C${w * .17} ${y(.778)} ${w * .26} ${y(.972)} ${w * .45} ${y(.889)}S${w * .78} ${y(.833)} ${w + 14} ${y(.917)}`;
    for (const [sel, art] of [[".sky", Art.sky(w, h, t)], [".table", Art.table(w, h, t, a, b)]]) {
      const s = $(sel, root); s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.innerHTML = art;
    }
    root.querySelectorAll(".thread").forEach((el, n) => {
      const [x, len, s, c] = HEARTS[n];
      el.style.left = x * w - 12 * s + "px"; el.innerHTML = Art.thread(len * h, s, c);
    });
    const pw = tall ? Math.min(.345 * w, .17 * h) : Math.min(.152 * w, .245 * h);
    photos.forEach((p, n) => {
      const [x, yy, r, s] = (tall ? TALL : WIDE)[n % 5], v = (k, q) => p.style.setProperty(k, q);
      v("--x", x * w + "px"); v("--y", yy * h + "px"); v("--r", r + "deg"); v("--w", pw * s + "px");
    });
  }

  function paintFoot() {
    if (!App.progress.opened) return foot.replaceChildren();
    if (App.progress.giftNext) {
      if ($(".pill", foot)) return;
      const b = document.createElement("button");
      b.className = "pill"; b.textContent = C.nextText; b.onclick = () => App.next();
      foot.replaceChildren(b);
    } else {
      const s = document.createElement("span");
      s.className = "hint"; s.textContent = C.hintText; foot.replaceChildren(s);
    }
  }
  const settle = () => { root.style.setProperty("--k", 0); root.classList.add("settled"); paintFoot(); };
  const openNow = () => { root.style.setProperty("--k", 0); root.classList.add("open"); settle(); };

  function open() {
    if (root.classList.contains("open")) return;
    App.save({ opened: true });
    App.music.reveal();
    const sway = root.querySelectorAll(".sway");
    if (App.reduced()) {                     // calm version: a simple fade
      openNow();
      root.animate([{ opacity: 0 }, { opacity: 1 }], 600);
    } else {
      sway.forEach(s => {                    // ease out of the sway, so nothing jumps
        const r = getComputedStyle(s).rotate;
        s.classList.remove("idle");
        s.animate([{ rotate: r }, { rotate: "0deg" }], { duration: 220, easing: "ease-out" });
      });
      root.classList.add("open");
      settling = setTimeout(settle, 2500);
    }
    photos[0].focus({ preventScroll: true });
  }

  App.handlers.gift = {
    init() {
      root.innerHTML = `<svg class="sky" aria-hidden="true"></svg>${HEARTS.map((_, n) => `<div class="thread" style="animation-delay:${-n * 1.3}s"></div>`).join("")}
        <svg class="table" aria-hidden="true"></svg>
        <div class="bx shade">${Art.shadow}</div><div class="bx inside">${Art.inside}</div><div class="bx light">${Art.light}</div>
        <div class="bx front"><div class="sway idle">${Art.front}</div></div>
        <div class="bx lidw"><div class="sway idle"><div class="lid">${Art.lid}</div></div></div>
        <div class="cue" aria-hidden="true"><span></span></div><button class="tapbox"></button><div class="foot"></div>`;
      $(".cue span", root).textContent = C.tapText;
      const tap = $(".tapbox", root); tap.setAttribute("aria-label", C.tapText); tap.onclick = open;
      foot = $(".foot", root);

      const name = $(".tag text", root); name.textContent = CONTENT.herName;
      const fit = () => { if (root.hidden) return; name.setAttribute("font-size", 16); const l = name.getComputedTextLength(); if (l > 88) name.setAttribute("font-size", 16 * 88 / l); };
      document.fonts?.ready.then(fit); this.fit = fit;

      seen = new Set(App.progress.seen || []);
      photos = C.photos.map((p, n) => {
        const b = document.createElement("button"), print = document.createElement("span"), label = document.createElement("span");
        b.className = "photo" + (seen.has(n) ? " done" : ""); b.style.setProperty("--i", n);
        b.setAttribute("aria-label", `Open photo ${n + 1} of ${C.photos.length}`);
        print.className = "print"; label.className = "label";
        print.append(App.picture(p, n, ok => label.textContent = ok ? p.label : p.file), label);
        print.insertAdjacentHTML("beforeend", Art.seen);
        b.append(print); b.onclick = () => App.open("viewer", n, "gift");
        return b;
      });
      foot.before(...photos);

      App.Viewer.register("gift", {
        photos: C.photos,
        thumb: n => photos[n],
        onSeen(n) { seen.add(n); App.save({ seen: [...seen] }); photos[n].classList.add("done"); },
        onClose(n) { App.save({ giftNext: true }); paintFoot(); App.$("#app").inert = false; photos[n].focus({ preventScroll: true }); }
      });
      new ResizeObserver(layout).observe(root);
    },
    reset() {                                // wrap the box again
      clearTimeout(settling); seen.clear();
      root.classList.remove("open", "settled"); root.style.setProperty("--k", 1);
      root.querySelectorAll(".sway").forEach(s => s.classList.add("idle"));
      photos.forEach(p => p.classList.remove("done"));
      paintFoot();
    },
    enter() { layout(); this.fit(); App.music.reveal(); if (App.progress.opened) openNow(); }
  };
})();
