/* Drawings for the scrapbook card */
(() => {
  const { heart, cloud, petal, ribbon } = Art.parts;
  const HEART = "M12 21C4 15 1 11 1 7a5.6 5.6 0 0 1 11-2 5.6 5.6 0 0 1 11 2c0 4-3 8-11 14z";
  const petals = [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="0" cy="-15" rx="6.500" ry="11" transform="rotate(${a})"/>`).join("");
  document.getElementById("art-defs").insertAdjacentHTML("beforeend", `<svg width="0" height="0"><defs>
 <linearGradient id="c-fold" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#6b1735" stop-opacity=".28"/><stop offset="1" stop-color="#6b1735" stop-opacity="0"/></linearGradient>
 <pattern id="c-ging" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#fff6ec"/><path d="M0 0h12v24H0z" fill="#f08a99" opacity=".5"/><path d="M0 0h24v12H0z" fill="#f08a99" opacity=".5"/></pattern>
 <pattern id="c-dots" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#d3405f"/><circle cx="6" cy="6" r="2.600" fill="#ffd0cd"/><circle cx="17" cy="17" r="2.600" fill="#ffd0cd"/></pattern>
 <pattern id="c-stripe" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#ffd27a"/><path d="M0 0h6v12H0z" fill="#fff0c9"/></pattern>
 <pattern id="c-buta" width="30" height="32" patternUnits="userSpaceOnUse"><rect width="30" height="32" fill="#f6b9a8"/><path d="M13 5c7 6 9 12 6 16-4 4-12 3-13-2-1-5 5-6 6-11 0-1 0-2 1-3z" fill="#fff3e6"/></pattern>
 <clipPath id="c-hc"><path transform="translate(142 206) rotate(-5) translate(-72 -72) scale(6)" d="${HEART}"/></clipPath>
 <g id="c-daisy"><g fill="#fffaf4">${petals}</g><circle r="8" fill="#eda83a"/><path d="M-8 0a8 8 0 0 0 16 0c-3 4-13 4-16 0z" fill="#cf8425"/></g>
 <g id="c-rose"><circle r="22" fill="#c92449"/><path d="M-22 0a22 22 0 0 0 44 0c-6 12-38 12-44 0z" fill="#97143a"/><path d="M-13-6c4-10 22-10 25 1 2 10-10 15-17 10-5-4-3-11 3-11 4 0 6 4 3 7" stroke="#ff8fa6" stroke-width="3" stroke-linecap="round" fill="none"/></g>
 <g id="c-leaf"><path d="M0 0c12-18 34-18 44-4C34 10 14 14 0 0z" fill="#7f9a5a"/><path d="M0 0c12-6 28-8 44-4C34 10 14 14 0 0z" fill="#647f45"/></g>
 <g id="c-button"><circle r="12" fill="#eda83a"/><circle r="8.500" fill="none" stroke="#b9741f" stroke-width="1.500"/><path d="M-3-3 3 3M3-3-3 3" stroke="#84102f" stroke-width="2"/></g>
 <g id="c-stem"><path d="M0 0C-3-40 2-70 0-96" stroke="#6f8b4c" stroke-width="5" fill="none"/><path d="M0-14C-22-30-24-54-20-66-8-54-2-36 0-14z" fill="#7f9a5a"/><path d="M0-8C18-22 24-40 22-52 8-42 2-26 0-8z" fill="#647f45"/></g>
</defs></svg>`);

  const put = (id, x, y, s = 1, r = 0) => `<use href="#c-${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
  const pop = (n, a, up = "") => `<g class="pop ${up}" style="--n:${n}">${a}</g>`;
  const tulip = (x, y, s, c, d, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><use href="#c-stem"/><path d="M-18-118c2 26 6 32 18 32s16-6 18-32l-9 9-9-13-9 13z" fill="${c}"/><path d="M0-122c4 14 4 26 0 36 12 0 16-6 18-32l-9 9z" fill="${d}"/></g>`;
  const card = a => `<svg viewBox="0 0 300 400" aria-hidden="true">${a}</svg>`;
  const paper = (w, h, c, a) => ({ color: c, art: `${a}<rect width="${w * .09}" height="${h}" fill="url(#c-fold)"/>` });

  Art.card = {
    sky: (w, h, t) => `<circle cx="${w * .74}" cy="${h * .42}" r="${Math.min(w, h) * .24}" fill="#fff0cf"/>
      ${cloud(-60, h * .17, 1.1, "#f8b8a8")}${cloud(w - 140, h * .1, 1.2, "#f7b3a6")}${cloud(w * .6, t - 60, 1.5, "#ffd3b8")}${cloud(-70, t - 50, 1.6, "#ffdcc2")}`,
    table(w, h, t, wide) {
      const y = f => (f * h).toFixed(1), d = wide
        ? `M-10 ${y(.847)}C${w * .17} ${y(.75)} ${w * .26} ${y(.945)} ${w * .45} ${y(.85)}S${w * .78} ${y(.79)} ${w + 14} ${y(.885)}`
        : `M-10 ${y(.846)}C${w * .17} ${y(.797)} ${w * .33} ${y(.878)} ${w * .53} ${y(.84)}S${w * .89} ${y(.805)} ${w + 12} ${y(.835)}`;
      return `<path d="M0 ${t + 14}Q${w / 2} ${t - 26} ${w} ${t + 14}V${h}H0z" fill="url(#cloth)"/><path d="M0 ${t + 14}Q${w / 2} ${t - 26} ${w} ${t + 14}" fill="none" stroke="#f08a99" stroke-width="4"/>${ribbon(d, "")}
        ${petal(w * .08, t + 46, 20, "#ffc4bd")}${petal(w * .87, t + 40, -30, "#ffd8c6")}${petal(w * .05, h * .95, -10, "#f59aa7")}${petal(w * .9, h * .94, 40, "#ffc4bd")}`;
    },
    shadow: card(`<path d="M20 388 280 388 340 408 60 412z" fill="#84102f" opacity=".45"/>`),
    block: card(`<path d="M268 18l22 14v352l-22 6z" fill="#e2c3ac"/><path d="M268 18l12 8v360l-12 4z" fill="#fff6ec"/><rect x="14" y="12" width="256" height="376" rx="4" fill="#fff7ec"/><rect x="14" y="12" width="26" height="376" fill="url(#c-fold)"/><path d="M14 12h256v34H14z" fill="url(#c-ging)"/>`),
    cover: card(`<rect x="14" y="10" width="256" height="380" rx="5" fill="url(#c-buta)"/><rect x="14" y="10" width="26" height="380" fill="url(#c-fold)"/>
      <rect x="34" y="32" width="216" height="336" rx="4" fill="#fff6ec"/><rect x="42" y="40" width="200" height="320" rx="3" fill="none" stroke="#c92449" stroke-width="2.500" stroke-dasharray="9 7" stroke-linecap="round"/>
      <use href="#heart" transform="translate(145 211) rotate(-5) translate(-72 -72) scale(6)" fill="#84102f" opacity=".25"/>
      <g clip-path="url(#c-hc)"><g transform="rotate(-5 142 206)"><path d="M60 120h82v80H60z" fill="url(#c-dots)"/><path d="M142 120h90v80h-90z" fill="url(#c-ging)"/><path d="M60 200h82v90H60z" fill="url(#c-stripe)"/><path d="M142 200h90v90h-90z" fill="#dc4a69"/><path d="M142 120v170M60 200h170" stroke="#fffaf4" stroke-width="3" stroke-dasharray="7 5"/></g></g>
      ${put("leaf", 34, 40, .6, 70)}${put("daisy", 30, 28, .85)}${put("button", 240, 42, .6)}`),
    band: card(`<path d="M14 306h256v22H14z" fill="#b5173f"/><path d="M14 306h256v5H14z" fill="#dc4a69"/><path d="M270 306l20-4v22l-20 4z" fill="#84102f"/>
      <g transform="translate(142 316) scale(.62) translate(-165 -106)"><path d="M160 106C140 118 122 128 96 168l13-2 6 12c14-32 32-50 52-66z" fill="#c92449"/><path d="M168 106c20 10 36 20 52 54l-12-1-8 11c-10-28-22-44-38-58z" fill="#a01338"/>
      <g class="cl"><path d="M165 106C146 46 74 24 62 62c-8 34 54 54 103 44z" fill="#b5173f"/><path d="M160 102C138 66 92 48 84 68c-4 20 36 34 76 34z" fill="#84102f"/><path d="M165 106C146 46 74 24 62 62c10-20 66-14 103 44z" fill="#dc4a69"/></g>
      <g class="cr"><path d="M165 106c17-62 92-84 106-46 8 34-56 56-106 46z" fill="#b5173f"/><path d="M170 102c20-36 68-54 78-34 4 20-38 34-78 34z" fill="#84102f"/><path d="M165 106c17-62 92-84 106-46-14-18-72-10-106 46z" fill="#dc4a69"/></g>
      <path d="M150 92q16-9 31 0 6 14-1 27-15 8-29 0-7-13-1-27z" fill="#c92449"/><path d="M152 93q14-7 27 0-14 2-27 0z" fill="#ee7d93"/></g>`),
    posy: card(`${put("leaf", 224, 372, .8, -150)}${put("leaf", 232, 360, .7, -70)}${put("daisy", 238, 370, 1)}${put("rose", 262, 350, .62)}`),
    tape: (w, p) => `<svg class="tape" width="${w}" height="24" aria-hidden="true"><path d="M0 0l4 4-4 4 4 4-4 4 4 4-4 4h${w}l-4-4 4-4-4-4 4-4-4-4 4-4z" fill="url(#c-${p})" opacity=".92"/></svg>`,

    /* One entry per page style: paper colour, drawing, and where photo and words go */
    pages: [
      (w, h, W, k = 1) => {                  // k tightens the ruled lines for long messages
        const pw = W ? 290 : Math.min(178, 178 - (566 - h) * .6), hy = W ? 96 : 72 + pw + 42, my = hy + (W ? 60 : 48), lh = (W ? 42 : 32) * k, x = W ? w * .47 : 30, bh = W ? 52 : 44;
        let lines = ""; for (let y = my + lh - 3; y < h - 24; y += lh) lines += `<path d="M${x} ${y}H${w - 28}" stroke="#f3b9b4" stroke-width="1.500"/>`;
        const rows = Math.floor((h - (W ? 74 : 62) - my) / lh);
        return { ...paper(w, h, "#fff7ec", `<rect width="${w}" height="${bh}" fill="url(#c-ging)"/><path d="M0 ${bh}${"q10 12 20 0".repeat(Math.ceil(w / 20))}V${bh - 6}H0z" fill="#fff6ec"/>${lines}
          ${pop(3, put("leaf", w - 40, h - 34, 1.1, -160) + put("leaf", w - 34, h - 40, 1, -80))}${pop(4, put("rose", w - 24, h - 66, .9))}${pop(5, put("daisy", w - 34, h - 26, 1.25))}${pop(6, put("daisy", w - 82, h - 16, .85))}${pop(7, put("leaf", 34, h - 14, .6, -10) + put("daisy", 26, h - 20, .9))}`),
          photo: { x: W ? 70 : (w - pw) / 2, y: W ? 110 : 72, w: pw, r: -4 }, tape: [W ? 120 : 92, -5, "dots"],
          head: { x, y: hy, w: w - x - 28, f: W ? 52 : 30 }, msg: { x, y: my, w: w - x - 28, h: rows * lh, f: (W ? 30 : 20) * k, lh: lh + "px" }, ruled: true };
      },
      (w, h, W) => {
        const pw = W ? 262 : Math.min(168, 168 - (566 - h) * .6), hy = W ? 112 : 78 + pw + 38, my = hy + (W ? 70 : 48);
        const T = [["#e0526e", "#b5173f"], ["#f28a6a", "#d96848"], ["#fff6ec", "#f3d2c0"], ["#c86b98", "#a04a7a"]], k = W ? 15 : 8;
        let g = ""; for (let i = 0; i < k; i++) g += pop(i * (W ? .5 : 1) + 2, tulip(w * (i + .5) / k, h + 22, (W ? .92 : .82) * (i % 2 ? 1 : .8), ...T[i % 4], i * 37 % 15 - 7), "grow");
        return { ...paper(w, h, "#ffe2ae", `<circle cx="${w}" cy="0" r="${W ? 150 : 92}" fill="#ffc35c"/><circle cx="${w}" cy="0" r="${W ? 116 : 70}" fill="#ffd486"/>${g}
          <path d="${W ? `M${w * .18} 78q60-50 120 -8t120-16` : "M26 60q34-40 60-6t66-20"}" stroke="#b5173f" stroke-width="2.500" stroke-dasharray="3 9" stroke-linecap="round" fill="none"/>${pop(9, W ? heart(w * .18 + 238, 38, 1.3, "#b5173f") : heart(148, 18, 1.1, "#b5173f"))}`),
          photo: { x: W ? w - 372 : 38, y: W ? 96 : 78, w: pw, r: W ? 5 : 4 }, tape: [W ? 110 : 84, -9, "ging"],
          head: { x: W ? 64 : 30, y: hy, w: W ? w * .46 : w - 56, f: W ? 56 : 30 }, msg: { x: W ? 64 : 30, y: my, w: W ? w * .46 : w - 56, h: h - (W ? 112 : 98) - my, f: W ? 30 : 20, lh: W ? 1.46 : 1.6 } };
      },
      (w, h, W) => {
        const pw = W ? 270 : Math.min(162, 162 - (566 - h) * .55), hy = W ? 22 : 40 + pw + 44, s = W ? 21 : Math.min(14.4, (h - hy - 18) / 21), cx = W ? w * .7 : w / 2;
        let st = ""; for (let i = 0; i < 16; i++) st += heart(i * 83 % w, i * 131 % h, .55 + i % 3 * .2, "#d3405f");
        const ty = hy + s * 5.1, hf = W ? 46 : s * 1.94, my = ty + hf * 1.3;
        return { ...paper(w, h, "#b5173f", `${st}<rect x="12" y="12" width="${w - 24}" height="${h - 24}" rx="6" fill="none" stroke="#ff9db0" stroke-width="2.500" stroke-dasharray="9 7" stroke-linecap="round"/>${heart(cx - 12 * s + 4, hy + 8, s, "#6d0c28")}${heart(cx - 12 * s, hy, s, "#fff6ec")}${pop(4, put("button", 36, 36))}${pop(5, put("button", w - 36, h - 36))}`),
          photo: { x: W ? 84 : (w - pw) / 2, y: W ? 96 : 40, w: pw, r: -5 }, tape: [W ? 112 : 88, 2, "stripe"], center: true,
          head: { x: cx - s * 8.5, y: ty, w: s * 17, f: hf }, msg: { x: cx - s * 7.1, y: my, w: s * 14.2, h: hy + s * 15.3 - my, f: W ? 25 : s * 1.25, lh: 1.45 } };
      }
    ]
  };
})();
