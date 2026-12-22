/* Drawings for the map and its three pages. Sizes are in "design pixels"; js/map.js scales them to the screen. */
(() => {
  const { heart, cloud } = Art.parts;
  const bulbs = (n, y, r, x0, dx, odd) => Array.from({ length: n }, (_, i) => i % 2 === odd ? `<circle cx="${x0 + i * dx}" cy="${y}" r="${r}"/>` : "").join("");
  document.getElementById("art-defs").insertAdjacentHTML("beforeend", `<svg width="0" height="0"><defs>
 <linearGradient id="w-cloth" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d9566f"/><stop offset="1" stop-color="#a82a50"/></linearGradient>
 <linearGradient id="w-paper" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffc9a0"/><stop offset=".5" stop-color="#ffe3b8"/><stop offset="1" stop-color="#ffd0a8"/></linearGradient>
 <linearGradient id="w-dawn" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a98fd0"/><stop offset=".45" stop-color="#f3b6c6"/><stop offset=".8" stop-color="#ffe6bf"/></linearGradient>
 <linearGradient id="w-pink" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffb088"/><stop offset="1" stop-color="#ffe2b4"/></linearGradient>
 <linearGradient id="w-wall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ee8f7f"/><stop offset="1" stop-color="#d96a63"/></linearGradient>
 <linearGradient id="w-velvet" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#7d0f2e"/><stop offset=".5" stop-color="#c0244b"/><stop offset="1" stop-color="#7d0f2e"/></linearGradient>
 <linearGradient id="w-beam" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff1c9" stop-opacity=".34"/><stop offset="1" stop-color="#fff1c9" stop-opacity="0"/></linearGradient>
 <linearGradient id="w-water" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e9b9cf"/><stop offset="1" stop-color="#8f82c4"/></linearGradient>
 <g id="w-taj"><ellipse cx="100" cy="121" rx="112" ry="7" fill="#6b1735" opacity=".22"/><path d="M8 108h184v12H8zM54 66h92v42H54zM78 66C62 46 92 34 100 14c8 20 38 32 22 52zM58 66c-6-10 5-14 8-22 3 8 14 12 8 22zM126 66c-6-10 5-14 8-22 3 8 14 12 8 22zM16 42h6v66h-6zM36 50h5v58h-5zM159 50h5v58h-5zM178 42h6v66h-6zM13 42q6-13 12 0zM33.500 50q5-11 10 0zM156.500 50q5-11 10 0zM175 42q6-13 12 0zM99 4h2v12h-2z" fill="#fffaf4"/>
  <path d="M122 66c16-20-14-32-22-52 4 20 18 32 12 52zM128 66h18v42h-18zM19 42h3v66h-3zM38.500 50h2.500v58h-2.500zM161.500 50h2.500v58h-2.500zM181 42h3v66h-3zM8 115h184v5H8z" fill="#dcc3d6"/><path d="M88 108V86q12-16 24 0v22zM62 106V92q6-8 12 0v14zM126 106V92q6-8 12 0v14zM62 86v-9q6-7 12 0v9zM126 86v-9q6-7 12 0v9z" fill="#b58cb4"/></g>
 <g id="w-cinema"><ellipse cx="80" cy="122" rx="86" ry="7" fill="#6b1735" opacity=".22"/><path d="M14 40h132v82H14z" fill="#c92449"/><path d="M112 40h34v82h-34z" fill="#97143a"/><path d="M44 40V16q36-26 72 0v24z" fill="#ffd27a"/><path d="M96 5q12 3 20 11v24H96z" fill="#e5a33d"/><use href="#heart" transform="translate(67 10) scale(1.080)" fill="#b5173f"/><path d="M4 52h152v24H4z" fill="#fff6ec"/><path d="M4 76h152v5H4z" fill="#e2c3ac"/><text x="80" y="70" text-anchor="middle" font-family="Rozha One,Georgia,serif" font-size="17" fill="#84102f">CINEMA</text><path d="M56 88h22v34H56zM82 88h22v34H82z" fill="#4d1530"/><path d="M60 92h14v18H60zM86 92h14v18H86zM22 90h24v24H22zM114 90h24v24h-24z" fill="#ffd88f"/><g fill="#ffd27a">${bulbs(8, 47, 3, 10, 20, 0)}${bulbs(8, 47, 3, 10, 20, 1)}</g></g>
 <g id="w-hawa">${`<ellipse cx="80" cy="121" rx="92" ry="7" fill="#6b1735" opacity=".22"/>` + [9, 9, 7, 5, 3].map((n, k) => { const y = 98 - k * 22; return Array.from({ length: n }, (_, i) => { const x = 80 - n * 8 + i * 16; return `<path d="M${x} ${y + 22}V${y + 6}q8-12 16 0v16z" fill="${(i + k) % 2 ? "#ee8f7f" : "#e27a70"}"/><path d="M${x + 5} ${y + 18}v-8q3-5 6 0v8z" fill="#fff0dc"/>`; }).join(""); }).join("")}</g>
 <g id="w-tree"><path d="M-2 0h4v-10h-4z" fill="#8a5a3a"/><path d="M0-34c11 8 13 20 0 25-13-5-11-17 0-25z" fill="#8fae6a"/><path d="M0-34c11 8 13 20 0 25z" fill="#6f8f4c"/></g>
</defs></svg>`);

  const use = (id, x, y, s) => `<use href="#w-${id}" transform="translate(${x} ${y}) scale(${s})"/>`;
  const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
  /* Photo outlines, drawn from the photo's own top-left corner */
  const arch = (w, h, o = 0) => { const x = -o, y = -o, W = w + 2 * o, H = h + 2 * o; return `M${x} ${y + H}V${y + H * .34}C${x} ${y + H * .15} ${x + W * .36} ${y + H * .13} ${x + W / 2} ${y}C${x + W * .64} ${y + H * .13} ${x + W} ${y + H * .15} ${x + W} ${y + H * .34}V${y + H}z`; };
  const oct = (w, o = 0) => { const x = -o, W = w + 2 * o, c = W * .29, e = x + W; return `M${x + c} ${x}H${e - c}L${e} ${x + c}V${e - c}L${e - c} ${e}H${x + c}L${x} ${e - c}V${x + c}z`; };
  const cusp = (w, h, o = 0) => {
    const x = -o, y = -o, W = w + 2 * o, H = h + o, R = W / 2, cy = y + R * 1.05, N = 7, r = (R * Math.PI / N * .56).toFixed(1);
    const p = Array.from({ length: N + 1 }, (_, i) => { const a = Math.PI - Math.PI * i / N; return [(x + R + Math.cos(a) * (R - W * .045)).toFixed(1), (cy - Math.sin(a) * R).toFixed(1)]; });
    return `M${x} ${y + H}V${cy + 6}L${p[0]}${p.slice(1).map(q => `A${r} ${r} 0 0 1 ${q}`).join("")}L${x + W} ${cy + 6}V${y + H}z`;
  };

  const pin = s => `<g class="pin"><ellipse cx="0" cy="1" rx="11" ry="4" fill="#6b1735" opacity=".35"/><g class="hop"><path class="pa" d="M0 0C-8-16-22-26-22-42a22 22 0 0 1 44 0C22-26 8-16 0 0z"/><path class="pb" d="M0 0C8-16 22-26 22-42A22 22 0 0 0 6-63C18-44 10-24 0 0z"/><circle cx="0" cy="-42" r="13" fill="#fff6ec"/><use class="pa" href="#heart" transform="translate(-8.500 -50) scale(.71)"/></g></g>`;
  const label = (y, name) => { const w = Math.max(70, name.length * 9.4 + 30); return `<path d="M${-w / 2} ${y}h${w}l-7 13 7 13h${-w}l7-13z" fill="#fffaf4"/><path d="M${-w / 2 + 3.5} ${y + 22}h${w - 7}l3.500 4h${-w}z" fill="#e9c3ae"/><text class="pl" x="0" y="${y + 18.5}" text-anchor="middle"></text>`; };
  const route = d => `<path d="${d}" stroke="#8f1f42" stroke-width="11" opacity=".22" transform="translate(0 4)"/><path d="${d}" stroke="#b5173f" stroke-width="9" stroke-linecap="round"/><path d="${d}" stroke="#ee7d93" stroke-width="1.500" stroke-dasharray="6 5"/>`;

  Art.map = {
    /* Where everything sits on the map, for a w x h design area */
    plan(w, h, W) {
      const px = W ? Math.max(30, (w - 1100) / 2, w * .06) : 12, py = W ? 72 : 80, pw = w - px * 2, ph = h - py - (W ? 76 : 88), P = (a, b) => [px + pw * a, py + ph * b], k = W ? 1.32 : .72;
      return { px, py, pw, ph, P, k, spots: { movies: P(...(W ? [.17, .47] : [.27, .31])), agra: P(...(W ? [.62, .42] : [.7, .52])), jaipur: P(...(W ? [.38, .79] : [.28, .74])) }, next: P(...(W ? [.86, .75] : [.77, .89])) };
    },
    paper(w, h, W, p) {
      const { px, py, pw, ph, P, next: [nx, ny] } = p, [cx, cy] = p.spots.movies, [ax, ay] = p.spots.agra, [jx, jy] = p.spots.jaipur;
      const r = W ? `M${px - 10} ${py + ph * .2}C${cx - 120} ${cy - 90} ${cx - 90} ${cy + 34} ${cx + 20} ${cy + 44}S${jx - 190} ${jy + 30} ${jx} ${jy + 44}S${ax - 150} ${ay + 70} ${ax} ${ay + 48}`
        : `M${px + pw + 14} ${py + ph * .13}C${cx + 150} ${cy - 120} ${cx - 120} ${cy + 10} ${cx + 10} ${cy + 34}S${ax - 60} ${ay - 60} ${ax} ${ay + 34}S${jx - 140} ${jy - 50} ${jx} ${jy + 34}`;
      const r2 = W ? `M${ax} ${ay + 48}C${ax + 120} ${ay + 20} ${nx - 130} ${ny + 30} ${nx} ${ny}` : `M${jx} ${jy + 34}C${jx + 70} ${jy + 70} ${nx - 90} ${ny + 16} ${nx} ${ny}`;
      const river = o => `M${px} ${py + ph * .6 - o}C${px + pw * .2} ${py + ph * .5 - o} ${px + pw * .3} ${py + ph * .68 - o} ${px + pw * .5} ${py + ph * .62 - o}S${px + pw * .8} ${py + ph * (W ? .62 : .66) - o} ${px + pw} ${py + ph * (W ? .5 : .62) - o}`;
      const hill = (a, b, s, c, d) => { const [x, y] = P(a, b); return `<path d="M${x} ${y}q${34 * s} ${-64 * s} ${68 * s} 0z" fill="${c}"/><path d="M${x + 34 * s} ${y - 32 * s}q${18 * s} ${6 * s} ${34 * s} ${32 * s}h${-24 * s}q0 ${-20 * s} ${-10 * s} ${-32 * s}z" fill="${d}"/>`; };
      const A = ["#f5b184", "#e2905f"], B = ["#f8c093", "#eaa06e"];
      const trees = (W ? [[.05, .72], [.08, .76], [.33, .27], [.52, .74], [.55, .78], [.7, .17], [.95, .4], [.69, .92]] : [[.07, .46], [.13, .49], [.92, .36], [.57, .69], [.63, .72], [.08, .9], [.14, .93], [.5, .17]]).map(t => use("tree", ...P(...t), W ? 1.2 : .8)).join("");
      let folds = ""; for (const f of [1 / 3, 2 / 3]) folds += `<path d="M${px + pw * f} ${py}v${ph}" stroke="#c9804e" stroke-width="1.500" opacity=".35"/><path d="${box(px + pw * f, py, pw * .05, ph)}" fill="#a8562e" opacity=".07"/>`;
      return `<path d="${box(-9, -9, w + 18, h + 18)}" fill="url(#w-cloth)"/><path d="${box(px + 6, py + 12, pw, ph)}" fill="#5e0a2a" opacity=".35"/><clipPath id="w-edge"><path d="${box(px, py, pw, ph)}"/></clipPath><mask id="w-draw" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><path class="pen" d="${r2}" pathLength="1" fill="none" stroke="#fff" stroke-width="26"/></mask>
        <g clip-path="url(#w-edge)"><path d="${box(px, py, pw, ph)}" fill="url(#w-paper)"/><path d="${river(0)}" fill="none" stroke="#7fbcb8" stroke-width="${W ? 34 : 24}"/><path class="flow" d="${river(4)}" fill="none" stroke="#c4e4dc" stroke-width="2" stroke-dasharray="16 22" stroke-linecap="round"/>
        ${W ? hill(.4, .34, 1.5, ...A) + hill(.46, .36, 1.1, ...B) + hill(.02, .98, 1.6, ...A) + hill(.76, .99, 1.5, ...B) : hill(.62, .27, 1, ...A) + hill(.76, .29, .8, ...B) + hill(.4, .995, .9, ...B)}${trees}${folds}<path d="M${px} ${py + ph / 2}h${pw}" stroke="#c9804e" stroke-width="1.500" opacity=".35"/>
        <g fill="none">${route(r)}<path class="hintroad" d="${r2}" stroke="#b5173f" stroke-width="3" stroke-dasharray="1 10" stroke-linecap="round" opacity=".55"/><g class="lastroad" mask="url(#w-draw)">${route(r2)}</g></g>
        <g transform="translate(${P(...(W ? [.93, .17] : [.89, .8])).join(" ")}) scale(${W ? 1.2 : .62})"><circle r="26" fill="none" stroke="#a8562e" stroke-width="2"/><path d="M0-34 7 0 0 34-7 0z" fill="#b5173f"/><path d="M0 34 7 0H-7z" fill="#fff6ec"/><path d="M-34 0 0-5 34 0 0 5z" fill="#a8562e" opacity=".6"/></g></g>
        <path d="${box(px + 8, py + 8, pw - 16, ph - 16)}" fill="none" stroke="#c9804e" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>
        <g transform="translate(${w / 2} ${py + (W ? 20 : 16)})">${(([a, b]) => `<path d="M${-a} 0h${a * 2}v${b}h${-a * 2}z" fill="#b5173f"/><path d="M${-a} 0l-22 9v${b}l22-9zM${a} 0l22 9v${b}l-22-9z" fill="#84102f"/>`)(W ? [190, 60] : [128, 46])}</g>`;
    },
    /* One place on the map, drawn around its own centre */
    place(key, W, name, ls) {               // ls: how large the name label is
      const k = W ? 1.32 : .72, art = { movies: ["cinema", 80, 86], agra: ["taj", 100, 84], jaipur: ["hawa", 80, 86] }[key];
      const pinAt = { movies: [W ? 122 : 62], agra: [W ? -150 : -82], jaipur: [W ? 124 : 70] }[key][0];
      const [sx, sy, sr] = { movies: W ? [128, -84, -14] : [-52, -58, -14], agra: W ? [176, -52, 12] : [0, -90, 12], jaipur: W ? [-176, -4, -10] : [0, -90, -10] }[key];
      return `${use(art[0], -art[1] * k, -art[2] * k, k)}<g class="stampat" transform="translate(${sx} ${sy}) rotate(${sr}) scale(${W ? 1 : .82})"><g class="stamp"><circle r="34" class="ink0"/><circle r="33" stroke-width="3"/><circle r="27" stroke-width="1.500" stroke-dasharray="3 3"/>${W ? '<path d="M-60-8q6-6 12 0t12 0M-60 2q6-6 12 0t12 0M-60 12q6-6 12 0t12 0" stroke-width="2"/>' : ""}<text class="s1" y="-3" text-anchor="middle"></text><text class="s2" y="12" text-anchor="middle"></text></g></g>
        <g transform="translate(0 ${W ? 56 : 44}) scale(${ls})">${label(0, name)}</g><g transform="translate(${pinAt} ${W ? 44 : 30}) scale(${W ? 1.05 : .8})">${pin()}</g>`;
    },
    next: (name, ls) => `<ellipse cx="0" cy="3" rx="22" ry="6" fill="#6b1735" opacity=".35"/><g class="bigheart"><g transform="translate(-48 -88) scale(4)"><use href="#heart" fill="#84102f" transform="translate(.7 .5)"/><use href="#heart" fill="#dc2f55"/></g></g><g transform="translate(0 12) scale(${ls})">${label(0, name)}</g>`,

    /* The three pages: { back, front, photos, title, msg }.
       photo: x y w h, r tilt, clip outline, frame drawn behind it */
    pages: {
      movies(w, h, W) {
        const o = (w - (W ? 1000 : 360)) / 2, d = W ? 0 : (h - 740) * .4, side = W ? 46 : 20;
        let top = "", seats = ""; for (let x = -10; x < w; x += 26) top += `<path d="M${x} -9h26v${63 + Math.sin(x / w * 3.14) * 14}q-13 14-26 0z" fill="url(#w-velvet)"/>`;
        const sw = W ? 86 : 62, n = Math.ceil(w / sw) + 1, x0 = w / 2 - (n / 2) * sw, mid = Math.floor((n - 1) / 2);
        for (let i = 0; i < n; i++) { const x = x0 + i * sw, k = sw / 62, us = i === mid || i === mid + 1; seats += `<g transform="translate(${x} ${h}) scale(${k})"><path d="M0 9v-67q0-22 22-22h12q22 0 22 22v67z" fill="${us ? "#c92449" : "#6d1230"}"/><path d="M38-79q18 2 18 21v67H42z" fill="${us ? "#97143a" : "#4a0b22"}"/></g>`; }
        const mw = W ? 420 : 288, mx = w / 2 - mw / 2, my = W ? 84 : 80 + d * .5, mh = W ? 96 : 86, nb = W ? 19 : 13, bd = (mw - 28) / (nb - 1);
        const S = W ? { x: o + 14, y: 214, w: 470, h: 300 } : { x: o + 33, y: 189 + d, w: 294, h: 178 };
        const t = W ? 1.36 : 1, ticket = `<svg class="frame" viewBox="0 0 100 150" style="left:${-8 * t}px;top:${-12 * t}px;width:${100 * t}px"><path d="M0 8a8 8 0 0 0 8-8h84a8 8 0 0 0 8 8v134a8 8 0 0 0-8 8H8a8 8 0 0 0-8-8z" fill="#ffd27a"/><path d="M8 122h84" stroke="#b5173f" stroke-width="2" stroke-dasharray="4 5"/><path d="M42 128l3 6 6 .8-4.500 4.400 1 6.300-5.500-3-5.500 3 1-6.300-4.500-4.400 6-.8zM62 128l3 6 6 .8-4.500 4.400 1 6.300-5.500-3-5.500 3 1-6.300-4.500-4.400 6-.8z" transform="translate(-2 2) scale(.96)" fill="#b5173f"/></svg>`;
        const T = (W ? [[524, 236, -5], [682, 246, 1], [840, 230, 5]] : [[20, 402, -5], [130, 408, 1], [242, 396, 5]]).map(([x, y, r]) => ({ x: o + x + 8 * t, y: y + d + 12 * t, w: 84 * t, h: 102 * t, r, frame: ticket }));
        const ps = W ? 1.35 : 1, pcx = W ? w - side - 150 : o + 282;
        return {
          back: `<path d="${box(-9, -9, w + 18, h + 18)}" fill="#2b0c22"/><path d="M${w / 2} 60L${w / 2 - w * .68} ${h}H${w / 2 + w * .68}z" fill="url(#w-beam)"/><rect x="${S.x - 9}" y="${S.y - 9}" width="${S.w + 18}" height="${S.h + 18}" rx="6" fill="#120410" stroke="#ffd27a" stroke-width="3"/>
            <path d="M-9 0h${side + 9}v${h * .62}q${-side / 2} 14 ${-side - 9} 0zM${w + 9} 0h${-side - 9}v${h * .62}q${side / 2} 14 ${side + 9} 0z" fill="url(#w-velvet)"/>${top}
            <rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="12" fill="#b5173f"/><rect x="${mx + 10}" y="${my + 18}" width="${mw - 20}" height="${mh - 36}" rx="5" fill="#fff6ec"/><g fill="#ffe3a0"><g class="blinkA">${bulbs(nb, my + 9.5, 3.6, mx + 14, bd, 0)}${bulbs(nb, my + mh - 9.5, 3.6, mx + 14, bd, 1)}</g><g class="blinkB">${bulbs(nb, my + 9.5, 3.6, mx + 14, bd, 1)}${bulbs(nb, my + mh - 9.5, 3.6, mx + 14, bd, 0)}</g></g>${seats}`,
          front: `<g transform="translate(${pcx} ${h - 128 * ps + (W ? 20 : 0)}) scale(${ps})"><path d="M-4 16q-6-22 16-20 8-20 26-8 22-4 20 18 8 12-4 18H2z" fill="#fff3cf"/><path d="M8 12q6-10 14-2M30 4q10-4 14 8" stroke="#eac77f" stroke-width="3" fill="none"/><path d="M-4 22h64l-9 74H5z" fill="#fff6ec"/><path d="M8 22h12l2 74H12zM34 22h12l-4 74H33z" fill="#d3234e"/></g>${heart(x0 + (mid + 1) * sw + sw * .24, h - sw * 1.06, sw / 62, "#ffb3c1")}`,
          photos: [{ ...S, r: 0 }, ...T],
          title: { x: mx + 16, y: my + 18, w: mw - 32, h: mh - 36, f: W ? 42 : 31, color: "#84102f" },
          msg: W ? { x: o + 520, y: 476, w: 460, h: 84, f: 27, color: "#ffe9c6" } : { x: o + 40, y: 566 + d, w: 280 - 34, h: 62 + d * .4, f: 20, color: "#ffe9c6" }
        };
      },
      agra(w, h, W) {
        const o = (w - (W ? 1000 : 360)) / 2, d = W ? 0 : (h - 740) * .4, g = h - 110, ts = W ? 1.7 : 1.3, tx = W ? o + 770 : w / 2;
        const flower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 26Q-4 10 0 0" stroke="#6f8b4c" stroke-width="2.500" fill="none"/><path d="M-1 18q-12-2-12-12 10 0 12 12zM0 14q12-2 12-12-10 0-12 12z" fill="#7f9a5a"/><path d="M0 0c-10-4-9-16 0-18 9 2 10 14 0 18z" fill="#c92449"/><path d="M0 0c-12 2-16-8-12-14 8 0 12 6 12 14zM0 0c12 2 16-8 12-14-8 0-12 6-12 14z" fill="#ee7d93"/></g>`;
        const frame = f => `<svg class="frame"><path d="${f(11)}" fill="#fffaf4"/><path d="${f(6)}" fill="none" stroke="#d9b45c" stroke-width="2"/></svg>`;
        const A = W ? { x: o + 24, y: 158, w: 226, h: 318 } : { x: o + 29, y: 144 + d, w: 162, h: 214 }, os = W ? 176 : 110;
        const O = (W ? [[312, 164], [544, 176], [776, 164]] : [[223, 145], [219, 283], [39, 391]]).map(([x, y]) => ({ x: o + x, y: y + d, w: os, h: os, r: 0, clip: oct(os), frame: frame(q => oct(os, q)) }));
        const reed = (x, m) => `<path transform="translate(${x} ${g + 10}) scale(${m} 1)" d="M14 0q8-40 0-74 14 26 10 74zM30 0q4-30 14-52-2 30-6 52z" fill="#5f7a40"/>`;
        return {
          back: `<path d="${box(-9, -9, w + 18, h + 18)}" fill="url(#w-dawn)"/><circle cx="${W ? tx + 60 : w * .72}" cy="${W ? 440 : 500 + d}" r="${W ? 110 : 74}" fill="#fff4d6"/>${cloud(-60, 96, 1, "#d9b3d6")}${cloud(w - 130, 60, 1, "#cfaad8")}${cloud(w * .5, g - 160, 1.1, "#ffd9cf")}${W ? cloud(w * .3, 40, 1.2, "#cfaad8") : ""}
            <path d="${box(-9, g + 4, w + 18, 130)}" fill="url(#w-water)"/><path d="${box(-9, g - 8, w + 18, 16)}" fill="#7f9a5a"/><path d="${box(-9, g + 4, w + 18, 6)}" fill="#5f7a40"/>
            <g transform="translate(${tx} ${g}) scale(${ts}) translate(-100 -119)"><use href="#w-taj"/></g><g transform="translate(${tx} ${g + 16}) scale(${ts} ${-ts * .52}) translate(-100 -119)" opacity=".34"><use href="#w-taj"/></g>
            <g class="shimmer" stroke="#fff" stroke-width="2.500" opacity=".5" stroke-linecap="round"><path d="M${w * .1} ${g + 46}h60M${w * .64} ${g + 60}h70M${w * .33} ${g + 82}h90${W ? `M${w * .45} ${g + 38}h80M${w * .85} ${g + 88}h70` : ""}"/></g>${reed(0, 1)}${reed(w, -1)}${W ? reed(60, .8) + reed(w - 70, -.8) : ""}`,
          front: W ? flower(o + 292, 330, 1.2) + flower(o + 8, 470, 1.2) + flower(o + 516, 344, 1.1) : flower(o + 206, 262 + d, .9) + flower(o + 14, 392 + d, .9) + flower(o + 176, 384 + d, 1),
          photos: [{ ...A, r: 0, clip: arch(A.w, A.h), frame: frame(q => arch(A.w, A.h, q)) }, ...O],
          title: { x: W ? 80 : 16, y: W ? 36 : 66 + d * .5, w: w - (W ? 160 : 32), h: W ? 84 : 54, f: W ? 62 : 42, color: "#fffaf4" },
          msg: W ? { x: o + 286, y: 396, w: 290, h: 150, f: 28, color: "#4d1530", left: 1 } : { x: o + 172, y: 408 + d, w: 184, h: 92, f: 19, color: "#4d1530", left: 1 }
        };
      },
      jaipur(w, h, W) {
        const d = W ? 0 : (h - 740) * .4, ww = W ? 168 : 122, wh = W ? 250 : 156, o = (w - (W ? 774 : 360)) / 2, base = W ? 566 : 602 + d, y0 = W ? 232 : 182 + d;
        const pos = W ? [0, 1, 2, 3].map(i => [o + i * 202, y0]) : [[o + 44, y0], [o + 194, y0], [o + 44, y0 + 198], [o + 194, y0 + 198]];
        const x0 = W ? Math.max(24, (w - 964) / 2) : 18, W0 = w - x0 * 2, ty = W ? 176 : 140 + d, n = Math.round(W0 / (W ? 57 : 36)), tw = W0 / n, nd = Math.round(W0 / (W ? 21 : 13.5));
        const kite = (x, y, s, a, b, c) => `<g transform="translate(${x} ${y}) rotate(18) scale(${s})"><g class="kite ${c}"><path d="M0 28q-12 16 0 30t-4 28" stroke="#84102f" stroke-width="1.500" fill="none"/><path d="M0-24 18 0 0 28-18 0z" fill="${a}"/><path d="M0-24 18 0H-18z" fill="${b}"/></g></g>`;
        let top = "", dots = "";
        for (let i = 0; i < n; i++) top += `<path d="M${x0 + i * tw} ${ty + 14}q${tw / 2} ${-tw * .95} ${tw} 0z" fill="${i % 2 ? "#e27a70" : "#d96a63"}"/><path d="M${x0 + i * tw + tw / 2 - 1} ${ty - tw * .5}h2v8h-2z" fill="#ffe2b4"/>`;
        for (let i = 0; i <= nd; i++) dots += `<circle cx="${x0 + 10 + i * (W0 - 20) / nd}" cy="${ty + 30}" r="2.600"/><circle cx="${x0 + 10 + i * (W0 - 20) / nd}" cy="${base - 12}" r="2.600"/>`;
        const win = ([x, y]) => `<path d="M${x - 12} ${y + 4}q${ww / 2 + 12} ${-ww * .62} ${ww + 24} 0z" fill="#f6a78f"/><path d="M${x + ww / 2} ${y - ww * .3}q${ww * .3} ${ww * .05} ${ww / 2 + 12} ${ww * .3 + 4}h${-ww * .28}q0 ${-ww * .2} ${-ww * .34} ${-ww * .3 - 4}z" fill="#e98b78"/><path d="M${x + ww / 2 - 1.5} ${y - ww * .42}h3v14h-3z" fill="#ffe2b4"/><path d="${box(x - 10, y + 4, ww + 20, wh + 8)}" fill="#fff0dc"/><path d="${box(x - 10, y + 4, ww + 20, 6)}" fill="#e9c3a4"/><path d="${box(x - 16, y + wh + 6, ww + 32, 11)}" fill="#f6a78f"/><path d="${box(x - 16, y + wh + 14, ww + 32, 4)}" fill="#b84f4a"/>`;
        return {
          back: `<path d="${box(-9, -9, w + 18, h + 18)}" fill="url(#w-pink)"/><circle cx="${w * (W ? .84 : .2)}" cy="${W ? 150 : 134 + d}" r="${W ? 92 : 50}" fill="#fff0c4"/>${cloud(-40, W ? 90 : 70, 1.1, "#ffc9a2")}${cloud(w - 190, W ? 40 : 46, 1, "#ffc39c")}${W ? kite(w * .13, 92, 1.1, "#b5173f", "#dc4a69", "") + kite(w * .87, 120, .95, "#4f8f8b", "#7fbcb8", "b") : kite(w * .33, 40, .6, "#b5173f", "#dc4a69", "") + kite(w * .68, 38, .5, "#4f8f8b", "#7fbcb8", "b")}
            <path d="${box(x0, ty + 12, W0, base - ty - 12)}" fill="url(#w-wall)"/><path d="${box(x0 + W0 - (W ? 46 : 20), ty + 12, W ? 46 : 20, base - ty - 12)}" fill="#b84f4a" opacity=".35"/>${top}<g fill="#fff0dc">${dots}</g>${pos.map(win).join("")}
            <path d="${box(-9, base, w + 18, h - base + 9)}" fill="#e9b98a"/><path d="${box(-9, base, w + 18, 10)}" fill="#fff0dc"/><path d="${box(-9, base + 10, w + 18, 5)}" fill="#c98f5c"/>`,
          front: "",
          photos: pos.map(([x, y]) => ({ x, y: y + 18, w: ww, h: wh - 14, r: 0, clip: cusp(ww, wh - 14), frame: `<svg class="frame"><path d="${cusp(ww, wh - 14, 4)}" fill="#c4564f"/></svg>` })),
          title: { x: W ? 80 : 14, y: W ? 48 : 68 + d * .6, w: w - (W ? 160 : 28), h: W ? 80 : 54, f: W ? 62 : 42, color: "#a31d3f" },
          msg: { x: W ? w / 2 - 440 : w / 2 - 164, y: base + (W ? 26 : 24), w: W ? 880 : 328, h: Math.min(W ? 100 : 80, h - base - 34), f: W ? 28 : 20, color: "#4d1530" }
        };
      }
    }
  };
})();
