/* All drawings, as SVG. No image files needed. */
window.Art = (() => {
  const HEART = "M12 21C4 15 1 11 1 7a5.6 5.6 0 0 1 11-2 5.6 5.6 0 0 1 11 2c0 4-3 8-11 14z";
  document.getElementById("art-defs").innerHTML = `<svg width="0" height="0"><defs>
 <linearGradient id="cloth" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d9566f"/><stop offset="1" stop-color="#b83055"/></linearGradient>
 <linearGradient id="glow" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient>
 <g id="buta"><path d="M11 3c6 5 8 10 5 14-3 4-10 3-11-2-1-4 4-5 5-9 0-1 0-2 1-3z" fill="#c93a5a"/><circle cx="11" cy="14" r="2.2" fill="#fff3e6"/><circle cx="24" cy="23" r="1.8" fill="#d99a3d"/><circle cx="2" cy="25" r="1.4" fill="#d99a3d"/></g>
 <pattern id="pf" width="27" height="28" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .124 0 1 6 0)"><rect width="27" height="28" fill="#fff3e6"/><use href="#buta"/></pattern>
 <pattern id="ps" width="27" height="28" patternUnits="userSpaceOnUse" patternTransform="matrix(.78 -.26 0 1 0 0)"><rect width="27" height="28" fill="#f3cdbb"/><use href="#buta" opacity=".8"/></pattern>
 <path id="heart" d="${HEART}"/></defs></svg>`;

  const svg = (inner, a = "") => `<svg viewBox="0 0 320 320" aria-hidden="true" ${a}>${inner}</svg>`;
  const heart = (x, y, s, c) => `<use href="#heart" transform="translate(${x} ${y}) scale(${s})" fill="${c}"/>`;
  const cloud = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M0 60a30 30 0 0 1 34-34 44 44 0 0 1 82-6 34 34 0 0 1 52 18 24 24 0 0 1 30 22z"/>`;
  const petal = (x, y, r, c) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0c8-10 20-8 22 0-4 9-16 9-22 0z" fill="${c}"/>`;
  const ribbon = (d, cls) => `<g class="rib ${cls}" fill="none"><path d="${d}" transform="translate(0 6)" stroke="#8f1f42" stroke-width="16" opacity=".55"/><path d="${d}" stroke="#a01338" stroke-width="16"/><path d="${d}" transform="translate(0 -4)" stroke="#dc4a69" stroke-width="4"/></g>`;

  return {
    parts: { heart, cloud, petal, ribbon },
    shadow: svg(`<path d="M40 268 205 302 340 268 300 248 60 250z" fill="#84102f" opacity=".45"/>`),
    inside: svg(`<polygon points="44,138 125,114 284,132 205,158" fill="#7a1a3c"/><polygon points="125,114 284,132 205,158 128,140" fill="#9a2a4b"/>
      <path d="M46 139 66 110 88 119 108 97 134 111 160 98 184 115 212 104 232 121 262 113 282 133 205 158z" fill="#ffd0cd"/>`),
    light: svg(`<polygon points="56,138 272,134 350,-70 -30,-70" fill="url(#glow)"/>`),
    front: svg(`<path d="M50 140 88 128 116 146 160 124 176 152 232 132 278 134 205 160z" fill="#ffe7df"/>
      <polygon points="44,138 205,158 205,300 52,272" fill="url(#pf)"/><polygon points="205,158 284,132 277,262 205,300" fill="url(#ps)"/>
      <polygon points="108,146 138,150 138,288 110,283" fill="#b5173f"/><polygon points="108,146 113,147 115,284 110,283" fill="#dc4a69"/>
      <polygon points="240,146 258,141 256,272 240,281" fill="#84102f"/><path d="M44 138 205 158 284 132" fill="none" stroke="#fff" stroke-width="3"/>
      <polygon class="lidshadow" points="44,142 205,164 205,176 45,153" fill="#84102f" opacity=".22"/>`),
    lid: svg(`<polygon points="30,108 122,84 296,102 207,130" fill="#fff9f0"/>
      <polygon points="30,108 207,130 207,166 33,142" fill="#ffe3d2"/><polygon points="207,130 296,102 293,134 207,166" fill="#e9b3a4"/>
      <path d="M30 108 207 130 296 102" fill="none" stroke="#fff" stroke-width="2"/>
      <polygon points="105,117 137,121 226,95 195,92" fill="#c92449"/><polygon points="245,118 264,112 89,92.6 70,97.7" fill="#c92449"/>
      <polygon points="105,117 137,121 137,156 106,152" fill="#b5173f"/><polygon points="245,118 264,112 262,145 245,152" fill="#84102f"/>
      <path d="M160 106C140 118 122 128 96 168l13-2 6 12c14-32 32-50 52-66z" fill="#c92449"/><path d="M168 106c20 10 36 20 52 54l-12-1-8 11c-10-28-22-44-38-58z" fill="#a01338"/>
      <g class="loopL"><path d="M165 106C146 46 74 24 62 62c-8 34 54 54 103 44z" fill="#b5173f"/><path d="M160 102C138 66 92 48 84 68c-4 20 36 34 76 34z" fill="#84102f"/><path d="M165 106C146 46 74 24 62 62c10-20 66-14 103 44z" fill="#dc4a69"/></g>
      <g class="loopR"><path d="M165 106c17-62 92-84 106-46 8 34-56 56-106 46z" fill="#b5173f"/><path d="M170 102c20-36 68-54 78-34 4 20-38 34-78 34z" fill="#84102f"/><path d="M165 106c17-62 92-84 106-46-14-18-72-10-106 46z" fill="#dc4a69"/></g>
      <path d="M150 92q16-9 31 0 6 14-1 27-15 8-29 0-7-13-1-27z" fill="#c92449"/><path d="M152 93q14-7 27 0-14 2-27 0z" fill="#ee7d93"/>
      <g class="tag"><path d="M176 112Q214 150 222 176" fill="none" stroke="#d99a3d" stroke-width="2.5"/><g transform="translate(176 172) rotate(9)"><path d="M12 0H92l10 10v38H0V12z" fill="#fffaf4"/><path d="M0 48h102v4H0z" fill="#e9b3a4"/><circle cx="49" cy="8" r="3.4" fill="#b5173f"/><text x="51" y="33" text-anchor="middle" font-family="Kalam,cursive" font-weight="700" font-size="16" fill="#4d1530"></text></g></g>`),
    seen: `<svg class="seen" viewBox="0 0 24 24" aria-hidden="true"><use href="#heart"/></svg>`,
    thread: (len, s, c) => `<svg width="${24 * s}" height="${len + 24 * s}" aria-hidden="true"><path d="M${12 * s} 0V${len + 4 * s}" stroke="#fff3e6" stroke-width="1.5"/>${heart(0, len, s, c)}</svg>`,
    sky: (w, h, t) => `<circle cx="${w * .7}" cy="${h * .36}" r="${Math.min(w, h) * .24}" fill="#ffe6c9"/>
      ${cloud(-60, h * .2, 1.1, "#f8b7b8")}${cloud(w - 150, h * .13, 1.2, "#f7b1b5")}${cloud(w * .55, t - 60, 1.5, "#ffc9bd")}${cloud(-70, t - 50, 1.7, "#ffd3c4")}${w > 600 ? cloud(w * .3, t - 40, 1.4, "#ffdccd") : ""}`,
    table: (w, h, t, a, b) => `<path d="M0 ${t + 14}Q${w * .5} ${t - 26} ${w} ${t + 14}V${h * 1.2}H0z" fill="url(#cloth)"/><path d="M0 ${t + 14}Q${w * .5} ${t - 26} ${w} ${t + 14}" fill="none" stroke="#f08a99" stroke-width="4"/>
      ${ribbon(a, "a")}${ribbon(b, "b")}${petal(w * .1, t + 60, 20, "#ffc4bd")}${petal(w * .86, t + 44, -30, "#ffd8c6")}${petal(w * .05, t + (h - t) * .62, -10, "#f59aa7")}${petal(w * .9, t + (h - t) * .6, 40, "#ffc4bd")}`,
    placeholder: n => { const c = ["#f4a9a8", "#f7c59f", "#d98ba5", "#f2b8c6", "#e9a17f"][n % 5];
      return `<svg viewBox="0 0 120 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="120" height="150" fill="${c}"/><path d="M0 150V112q32-26 62-6t58-12v56z" fill="#fff3e6" opacity=".45"/><circle cx="88" cy="38" r="13" fill="#fff3e6" opacity=".7"/>${heart(42, 56, 1.5, "#fff6ec")}</svg>`; }
  };
})();
