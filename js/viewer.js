/* Full-screen photo viewer: arrows, swipe, keyboard, X */
(() => {
  const { $ } = App, el = $("#viewer"), track = $(".track", el), veil = $(".veil", el);
  const prev = $(".prev", el), next = $(".next", el), count = $(".count", el);
  let list = [], i = 0, shown = false, anim = [], closing;

  const place = (dx = 0) => track.style.transform = `translateX(calc(${-100 * i}% + ${dx}px))`;
  function paint() {
    place();
    count.textContent = `${i + 1} of ${list.length}`;
    prev.setAttribute("aria-disabled", i === 0);
    next.setAttribute("aria-disabled", i === list.length - 1);
    [...track.children].forEach((s, n) => s.inert = n !== i);
    set.onSeen?.(i);
  }
  function go(n) {
    if (!shown || n < 0 || n >= list.length) return place();
    i = n; App.replaceOverlay(i); paint();
  }
  const from = () => {                       // grow out of, and shrink into, the small photo
    const a = set.thumb?.(i)?.getBoundingClientRect(), fig = track.children[i].firstChild;
    if (!a) return null;
    const w = fig.offsetWidth, r = el.getBoundingClientRect();
    return { fig, t: `translate(${a.x + a.width / 2 - r.width / 2}px,${a.y + a.height / 2 - (fig.offsetTop + fig.offsetHeight / 2)}px) scale(${a.width / w})` };
  };
  const stop = () => { anim.forEach(a => a.cancel()); anim = []; };

  /* Each part of the site registers its own photos:
     { photos, thumb(n): the small photo, onSeen(n), onClose(n) } */
  const sets = {};
  let set = {};
  App.Viewer = {
    register(key, s) {
      s.slides = s.photos.map((p, n) => {
        const d = document.createElement("div"), f = document.createElement("figure"), c = document.createElement("figcaption");
        d.className = "slide"; c.textContent = App.words(p.caption);
        f.append(App.picture(p, n, (ok, img) => ok && f.style.setProperty("--ratio", Math.min(1.8, Math.max(.56, img.naturalWidth / img.naturalHeight)))), c);
        d.append(f); return d;
      });
      sets[key] = s;
    }
  };
  App.overlays.viewer = {
    show(o) {
      if (!shown) { set = sets[o.set] || sets.gift; list = set.photos; track.replaceChildren(...set.slides); }
      i = Math.min(list.length - 1, Math.max(0, o.i | 0));
      if (shown) return paint();
      shown = true; clearTimeout(closing); stop(); el.hidden = false; el.style.pointerEvents = "";
      track.classList.add("drag"); paint(); track.offsetWidth; track.classList.remove("drag");
      const f = !App.reduced() && from();
      if (f) anim = [f.fig.animate([{ transform: f.t }, {}], { duration: 380, easing: "cubic-bezier(.2,.9,.3,1)" }), veil.animate([{ opacity: 0 }, {}], 300)];
      $(".close", el).focus({ preventScroll: true });
    },
    hide() {
      if (!shown) return;
      shown = false; stop(); el.style.pointerEvents = "none";
      const last = i, end = () => { if (!shown) { el.hidden = true; stop(); } };
      const f = !App.reduced() && from();
      if (f) {
        const o = { duration: 280, easing: "ease-in", fill: "forwards" };
        anim = [f.fig.animate([{}, { transform: f.t }], o), veil.animate([{}, { opacity: 0 }], o)];
        closing = setTimeout(end, 280);
      } else end();
      set.onClose?.(last);
    }
  };

  $(".close", el).onclick = App.back;
  prev.onclick = () => go(i - 1);
  next.onclick = () => go(i + 1);
  addEventListener("keydown", e => {
    if (!shown) return;
    if (e.key === "Escape") App.back();
    else if (e.key === "ArrowLeft") go(i - 1);
    else if (e.key === "ArrowRight") go(i + 1);
    else if (e.key === "Tab") App.tabInside(e, el);
  });

  let d = null;
  track.addEventListener("pointerdown", e => { if (e.isPrimary && e.button === 0) d = { id: e.pointerId, x: e.clientX, t: e.timeStamp, on: false }; else d = null; });
  track.addEventListener("pointermove", e => {
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    if (!d.on && Math.abs(dx) > 8) { d.on = true; track.setPointerCapture(d.id); track.classList.add("drag"); }
    if (d.on) place((i === 0 && dx > 0) || (i === list.length - 1 && dx < 0) ? dx * .25 : dx);
  });
  const drop = e => {
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x, fast = Math.abs(dx) / Math.max(1, e.timeStamp - d.t) > .4, on = d.on;
    d = null; track.classList.remove("drag");
    if (!on) return;
    if (e.type === "pointerup" && (Math.abs(dx) > innerWidth * .2 || (fast && Math.abs(dx) > 24))) go(i + (dx < 0 ? 1 : -1)); else place();
  };
  track.addEventListener("pointerup", drop);
  track.addEventListener("pointercancel", drop);
})();
