/* Fireworks on one canvas. Each burst is drawn with a handful of strokes, to stay light on phones. */
window.Fireworks = canvas => {
  const ctx = canvas.getContext("2d");
  const COLORS = ["#ffd27a", "#ff7a9c", "#8fe8d0", "#8dbaff", "#cfa6ff"];
  let w = 0, h = 0, bursts = [], rockets = [], motes = [], raf = 0, last = 0, spots = [], pace = 0, wait = 0, turn = 0, at = 0, ground = 0;

  const makeBurst = (x, y, r, c) => {
    const n = 22, rays = [];
    for (const [q, m] of [[1, n], [.6, 14]]) for (let i = 0; i < m; i++) {
      const a = i / m * Math.PI * 2 + q, k = q * (.88 + Math.random() * .2);
      rays.push([Math.cos(a) * k, Math.sin(a) * k, q === 1]);
    }
    return { x, y, r, c, rays, a: 0 };
  };
  const reach = a => 1 - Math.exp(-3.2 * a);
  function drawBurst(b) {
    const { x, y, r, a } = b, fade = a < 1.3 ? 1 : Math.max(0, 1 - (a - 1.3) / 1.3);
    const t0 = Math.max(0, (a - .75) * .8), t1 = (a + t0) / 2, at = t => [reach(t), r * .09 * t * t];
    const [e0, d0] = at(t0), [e1, d1] = at(t1), [e2, d2] = at(a);
    ctx.lineWidth = Math.max(1.2, r / 42);
    for (const outer of [true, false]) {
      ctx.strokeStyle = outer ? b.c : "#fff3d0";
      for (const [ea, da, eb, db, al] of [[e0, d0, e1, d1, .4], [e1, d1, e2, d2, .9]]) {
        ctx.globalAlpha = al * fade; ctx.beginPath();
        for (const [dx, dy, o] of b.rays) if (o === outer) { ctx.moveTo(x + dx * r * ea, y + dy * r * ea + da); ctx.lineTo(x + dx * r * eb, y + dy * r * eb + db); }
        ctx.stroke();
      }
    }
    ctx.globalAlpha = fade; ctx.fillStyle = "#fff"; ctx.beginPath();
    b.rays.forEach(([dx, dy], i) => {
      if (a > 1 && b.live && (i + Math.floor(a * 14)) % 3 === 0) return;   // tips glitter as they fade
      const px = x + dx * r * e2, py = y + dy * r * e2 + d2, s = Math.max(1, r / 34);
      ctx.moveTo(px + s, py); ctx.arc(px, py, s, 0, 7);
    });
    ctx.fill();
    if (a < .3) { ctx.globalAlpha = 1 - a / .3; ctx.beginPath(); ctx.arc(x, y, r * (.1 + a * .7), 0, 7); ctx.fill(); }
  }
  function drawRocket(k) {
    const at = t => { const e = 1 - (1 - t) ** 2; return [k.x0 + (k.x - k.x0) * e + Math.sin(t * 5) * k.sway, k.y0 + (k.y - k.y0) * e]; };
    const t = Math.min(1, k.a / k.d), from = Math.max(0, t - (k.ribbon ? .5 : .22));
    ctx.beginPath();
    for (let i = 0; i <= 14; i++) { const p = at(from + (t - from) * i / 14); i ? ctx.lineTo(...p) : ctx.moveTo(...p); }
    if (k.ribbon) { ctx.globalAlpha = 1; ctx.strokeStyle = "#b5173f"; ctx.lineWidth = 9; ctx.stroke(); ctx.strokeStyle = "#ff8fa6"; ctx.lineWidth = 3; ctx.stroke(); }
    else { ctx.globalAlpha = .55; ctx.strokeStyle = k.c; ctx.lineWidth = 2; ctx.stroke(); }
    const [x, y] = at(t); ctx.globalAlpha = 1; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y, k.ribbon ? 5 : 2.5, 0, 7); ctx.fill();
  }
  const clear = () => { ctx.globalAlpha = 1; ctx.clearRect(0, 0, w, h); ctx.lineCap = "round"; };

  function shoot(spot, ribbon) {
    const j = ribbon ? 0 : (Math.random() - .5) * .04, x = (spot[0] + j) * w, y = (spot[1] + j / 2) * h;
    rockets.push({ x, y, r: spot[2] * (.85 + Math.random() * .3), x0: x + (ribbon ? 0 : (w / 2 - x) * .25), y0: ground, a: 0, d: ribbon ? 1.15 : .75, sway: ribbon ? 12 : 3, ribbon, c: ribbon ? "#ff7a9c" : COLORS[turn++ % COLORS.length] });
  }
  function step(now) {
    raf = requestAnimationFrame(step);
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    clear();
    if (pace && (wait -= dt) <= 0 && spots.length) { at = (at + 1 + Math.floor(Math.random() * (spots.length - 1))) % spots.length; shoot(spots[at]); wait = pace * (.7 + Math.random() * .6); }
    for (const m of motes) {
      m.y -= m.v * dt; m.p += dt * 2; if (m.y < 0) m.y = ground;
      ctx.globalAlpha = .25 + .45 * Math.abs(Math.sin(m.p)); ctx.fillStyle = "#ffdf9e"; ctx.beginPath(); ctx.arc(m.x * w + Math.sin(m.p) * 8, m.y, m.r, 0, 7); ctx.fill();
    }
    rockets = rockets.filter(k => { k.a += dt; if (k.a < k.d) return drawRocket(k), true; const b = makeBurst(k.x, k.y, k.r, k.c); b.live = true; bursts.push(b); return false; });
    bursts = bursts.filter(b => (b.a += dt) < 2.6 && (drawBurst(b), true));
    ctx.globalAlpha = 1;
  }
  return {
    size(W, H, groundY) {
      w = W; h = H; ground = groundY;
      const d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (w * h)));
      canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); clear();
    },
    run() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } },
    pause() { cancelAnimationFrame(raf); raf = 0; },
    stop() { this.pause(); bursts = []; rockets = []; motes = []; pace = 0; clear(); },
    show(list, every) {                      // keep firing at these places
      spots = list; pace = every; wait = 0;
      if (!motes.length) motes = Array.from({ length: 22 }, () => ({ x: Math.random(), y: Math.random() * ground, v: 8 + Math.random() * 14, r: 1 + Math.random() * 1.4, p: Math.random() * 6 }));
    },
    volley(list) { list.forEach(s => shoot(s)); },
    move(list) { spots = list; },
    ribbon(spot) { shoot(spot, true); },
    still(list) { clear(); list.forEach((s, i) => { const b = makeBurst(s[0] * w, s[1] * h, s[2], COLORS[i % COLORS.length]); b.a = .95; drawBurst(b); }); ctx.globalAlpha = 1; },
    get busy() { return bursts.length + rockets.length; }
  };
};
