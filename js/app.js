/* Navigation and saved progress.
   Every section and every opened photo is a browser-history step, so the
   X button, the small back arrow and the phone's own Back all do the same thing. */
window.App = (() => {
  const KEY = "ny-gift-progress";
  const order = ["gift", "card", "camera", "map", "letter", "midnight"]; // add new sections here, in order
  const $ = (s, r = document) => r.querySelector(s);
  const reduced = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const handlers = {}, overlays = {};
  let current = null, leaving = false;

  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = patch => { Object.assign(progress, patch); if (!preview) try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch {} };

  // Add ?restart to the address to begin again from the closed box.
  const restart = new URLSearchParams(location.search).has("restart");
  if (restart) { try { localStorage.removeItem(KEY); } catch {} }
  // Private previews that never touch saved progress:
  //   ?preview=card        the greeting card
  //   ?preview=camera      the camera
  //   ?preview=map         the map
  //   ?preview=letter      the final letter
  //   ?preview=countdown   the real countdown
  //   ?preview=midnight    midnight arrives 12 seconds from now
  //   ?preview=end         the last screen
  const preview = new URLSearchParams(location.search).get("preview");
  const progress = preview ? {} : read();

  function apply(st, resumed = false) {
    const from = current;
    current = st;
    if (!from || from.s !== st.s) {
      if (from) handlers[from.s]?.leave?.();
      document.body.dataset.section = st.s;
      for (const id of order) {
        const el = document.getElementById(id);
        el.hidden = id !== st.s;
        el.classList.toggle("arrive", id === st.s && !!from);
      }
      $("#back").hidden = st.s === order[0];
      save({ section: st.s });
      handlers[st.s]?.enter?.(resumed);
    }
    // Layers on top of the section, lowest first: e.g. a map page, then one of its photos.
    // Only the top one can be used; that is set first, so focus can move into it.
    $("#app").inert = layers().length > 0;
    for (const name in overlays) { const el = document.getElementById(name); if (el) el.inert = layers().at(-1)?.name !== name; }
    for (const name in overlays) if (!layers().some(l => l.name === name)) overlays[name].hide();
    layers().forEach(l => overlays[l.name]?.show(l));
  }
  const layers = () => Array.isArray(current?.o) ? current.o : [];
  const push = st => { history.pushState(st, ""); apply(st); };

  function back() {                          // X, back arrow and Escape
    if (leaving) return;                     // a double tap must not go back twice
    leaving = true;
    setTimeout(() => leaving = false, 700);
    history.back();
  }
  addEventListener("popstate", e => { leaving = false; if (e.state?.s) apply(e.state); });

  return {
    $, reduced, progress, preview, save, back, overlays, handlers,
    get state() { return current; },
    words: t => t.replaceAll("{name}", CONTENT.herName),
    fit(node, size, min) {                   // make text a little smaller until it fits its box
      node.style.fontSize = size + "px";
      const over = () => node.scrollHeight > node.clientHeight + 1 || node.scrollWidth > node.clientWidth + 1;
      while (size > min && over()) node.style.fontSize = (size -= .5) + "px";
      return !over();
    },
    /* Text with {name} filled in and the heart emoji drawn in our own style */
    write(el, text) {
      el.replaceChildren();
      text.split(/(\u2764\uFE0F?|\{name\})/).forEach(bit => {
        if (/^\u2764/.test(bit)) el.insertAdjacentHTML("beforeend", '<svg class="h" viewBox="0 0 24 24" aria-hidden="true"><use href="#heart"/></svg>');
        else if (bit === "{name}") { const s = document.createElement("span"); s.className = "keep"; s.textContent = CONTENT.herName; el.append(s); }
        else if (bit) el.append(bit);
      });
      return el;
    },
    /* Timers that pause while the phone is locked, so she never misses a line */
    clock() {
      const jobs = new Set();
      const arm = j => { j.t = performance.now(); j.id = setTimeout(() => { jobs.delete(j); j.f(); }, j.left); };
      const drop = j => { if (j) { clearTimeout(j.id); jobs.delete(j); } };
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) for (const j of jobs) { clearTimeout(j.id); if (j.t) j.left = Math.max(0, j.left - (performance.now() - j.t)); j.t = 0; }
        else jobs.forEach(arm);
      });
      return { later(ms, f) { const j = { left: ms, f }; jobs.add(j); if (!document.hidden) arm(j); return j; }, drop, clear() { [...jobs].forEach(drop); } };
    },
    /* A design area with the screen's own shape: 360 wide on a phone, a fixed height on a laptop */
    area(node, minTall, tallWide = 720) {
      const w = node.clientWidth, h = node.clientHeight, wide = w / h >= .9;
      let vw, vh;
      if (wide) { vh = tallWide; vw = w / h * vh; if (vw < 1000 && tallWide === 720) { vw = 1000; vh = h / w * vw; } }
      else { vw = 360; vh = h / w * vw; if (vh < minTall) { vh = minTall; vw = w / h * vh; } }
      return { vw, vh, wide, s: w / vw };
    },
    size: (b, { vw, vh, s }) => Object.assign(b.style, { width: vw + "px", height: vh + "px", transform: `scale(${s})` }),
    put: (n, b) => Object.assign(n.style, { left: b.x + "px", top: b.y + "px", width: b.w + "px", height: b.h + "px" }),
    tabInside(e, el) {                       // keep keyboard focus inside an open photo or card
      const b = [...el.querySelectorAll("button")], n = b.indexOf(document.activeElement);
      e.preventDefault(); b[(n + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus();
    },
    next() { const n = order[order.indexOf(current.s) + 1]; if (n && !layers().length) push({ s: n }); },
    get top() { return layers().at(-1)?.name; },
    open(name, i, set) { if (!layers().some(l => l.name === name)) push({ s: current.s, o: [...layers(), { name, i, set }] }); },
    replaceOverlay(i) { current = { s: current.s, o: [...layers().slice(0, -1), { ...layers().at(-1), i }] }; history.replaceState(current, ""); },
    relive() {                               // from the last screen back to a freshly wrapped box
      if (current.s === order[0]) return;
      for (const k of ["opened", "seen", "giftNext", "cardRead", "photoAt", "photoMoves", "places", "letter", "finaleDone"]) delete progress[k];
      for (const h of Object.values(handlers)) h.reset?.();
      push({ s: order[0] });
    },
    start() {
      document.title = CONTENT.pageTitle;
      $("#back").onclick = back;
      for (const h of Object.values(handlers)) h.init?.();
      if (restart) history.replaceState(null, "", location.pathname);
      let st = history.state;
      if (!st?.s || !order.includes(st.s) || !progress.section) {
        // New visit: rebuild the steps up to where she stopped
        const upTo = preview ? order.indexOf(order.includes(preview) ? preview : "midnight") : Math.max(0, order.indexOf(progress.section));
        history.replaceState({ s: order[0] }, "");
        for (let i = 1; i <= upTo; i++) history.pushState({ s: order[i] }, "");
        st = { s: order[upTo] };
      }
      apply(st, true);
    }
  };
})();

/* A photo, or a drawn placeholder with the filename while the photo is missing */
App.picture = (photo, n, done) => {
  const box = document.createElement("span"), img = new Image();
  box.className = "pic";
  img.alt = photo.caption; img.draggable = false; img.decoding = "async";
  img.style.objectPosition = photo.focus || "center";
  img.onload = () => done?.(true, img);
  img.onerror = () => { box.innerHTML = Art.placeholder(n); box.setAttribute("role", "img"); box.setAttribute("aria-label", "Placeholder for " + photo.file); done?.(false); };
  img.src = CONTENT.imageFolder + encodeURIComponent(photo.file);
  box.append(img);
  return box;
};

/* Music: starts with her first tap, because phones block sound before that */
App.music = (() => {
  const btn = App.$("#music"), audio = new Audio();
  let broken = !CONTENT.song, wanted = false;
  audio.loop = true; audio.preload = "metadata";
  const paint = () => { const on = !audio.paused; btn.setAttribute("aria-pressed", on); btn.setAttribute("aria-label", on ? "Mute music" : "Play music"); };
  const reveal = () => { btn.hidden = broken || !(App.progress.opened || App.state?.s !== "gift"); };
  audio.onerror = () => { broken = true; reveal(); };
  audio.onplay = audio.onpause = paint;
  if (!broken) audio.src = CONTENT.song;
  const play = () => { if (broken) return; wanted = true; audio.play().then(reveal, () => {}); };
  btn.onclick = () => { if (audio.paused) { App.save({ muted: false }); play(); } else { wanted = false; App.save({ muted: true }); audio.pause(); } };
  // After a refresh, pick the song up again on her next tap
  addEventListener("click", e => { if (App.progress.opened && !App.progress.muted && audio.paused && !btn.contains(e.target)) play(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) audio.pause(); else if (wanted && !App.progress.muted) play(); });
  return { reveal };
})();
