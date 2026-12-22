/* Drawings for the vintage camera. The camera is drawn in a 320 x 370 box. */
(() => {
  const { cloud, petal } = Art.parts;
  document.getElementById("art-defs").insertAdjacentHTML("beforeend", `<svg width="0" height="0"><defs>
 <linearGradient id="v-plate" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#ecd3b6"/></linearGradient>
 <linearGradient id="v-hide" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7c2a52"/><stop offset="1" stop-color="#4b1737"/></linearGradient>
 <linearGradient id="v-brass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f7d48d"/><stop offset="1" stop-color="#b9782c"/></linearGradient>
 <linearGradient id="v-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a9d6de"/><stop offset="1" stop-color="#3f6d84"/></linearGradient>
 <pattern id="v-grain" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="2" cy="2" r="1" fill="#2f0c22" opacity=".45"/><circle cx="5.500" cy="5.500" r=".8" fill="#b4628a" opacity=".4"/></pattern>
</defs></svg>`);
  const box = (a, c = "") => `<svg class="part ${c}" viewBox="0 0 320 370" aria-hidden="true">${a}</svg>`;
  const bow = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k}) translate(-165 -106)"><path d="M160 106C140 118 122 128 96 168l13-2 6 12c14-32 32-50 52-66z" fill="#c92449"/><path d="M168 106c20 10 36 20 52 54l-12-1-8 11c-10-28-22-44-38-58z" fill="#a01338"/><path d="M165 106C146 46 74 24 62 62c-8 34 54 54 103 44zM165 106c17-62 92-84 106-46 8 34-56 56-106 46z" fill="#b5173f"/><path d="M160 102C138 66 92 48 84 68c-4 20 36 34 76 34zM170 102c20-36 68-54 78-34 4 20-38 34-78 34z" fill="#84102f"/><path d="M165 106C146 46 74 24 62 62c10-20 66-14 103 44zM165 106c17-62 92-84 106-46-14-18-72-10-106 46z" fill="#dc4a69"/><path d="M150 92q16-9 31 0 6 14-1 27-15 8-29 0-7-13-1-27z" fill="#c92449"/><path d="M152 93q14-7 27 0-14 2-27 0z" fill="#ee7d93"/></g>`;

  Art.camera = {
    sky: (w, h, t) => `<circle cx="${w * .24}" cy="${h * .45}" r="${Math.min(w, h) * .27}" fill="#fff3c8"/>
      ${cloud(-50, h * .15, 1.1, "#f8b99c")}${cloud(w - 150, h * .1, 1.2, "#f7b597")}${cloud(w * .6, t - 130, 1.5, "#ffd9ad")}${cloud(-80, t - 100, 1.6, "#ffe0b8")}`,
    table: (w, h, t) => `<path d="M0 ${t + 14}Q${w / 2} ${t - 26} ${w} ${t + 14}V${h}H0z" fill="url(#cloth)"/><path d="M0 ${t + 14}Q${w / 2} ${t - 26} ${w} ${t + 14}" fill="none" stroke="#f08a99" stroke-width="4"/>${petal(w * .05, h * .8, 20, "#ffc4bd")}${petal(w * .89, h * .78, -30, "#ffd8c6")}${petal(w * .07, h * .955, -10, "#f59aa7")}${petal(w * .88, h * .95, 40, "#ffc4bd")}`,
    back: box(`<path d="M14 350h300l44 14-300 6z" fill="#84102f" opacity=".45"/>${["#84102f 17", "#b5173f 13", "#ee7d93 1.5"].map((s, i) => `<path d="M8 78C-28 30-14-42 66-56S238-76 292-46 342 34 312 78" fill="none" stroke="${s.split(" ")[0]}" stroke-width="${s.split(" ")[1]}"${i === 2 ? ' stroke-dasharray="6 5"' : ""}/>`).join("")}`),
    shutter: box(`<rect x="246" y="16" width="28" height="22" rx="7" fill="#b5173f"/><path d="M250 21h16" stroke="#ff8fa6" stroke-width="3" stroke-linecap="round"/>`, "shutter"),
    body: box(`<path d="M2 100h14v204H2zM304 100h14v204h-14z" fill="#1f0813" opacity=".4"/>
      <rect x="34" y="26" width="46" height="26" rx="6" fill="url(#v-brass)"/><path d="M41 28v22M49 28v22M57 28v22M65 28v22M73 28v22" stroke="#8a5a1d" stroke-width="2"/><rect x="238" y="30" width="44" height="20" rx="6" fill="url(#v-brass)"/>
      <path d="M104 52l10-34q3-10 13-10h66q10 0 13 10l10 34z" fill="url(#v-plate)"/><path d="M193 8q10 0 13 10l10 34h-22L184 8z" fill="#d9b997" opacity=".7"/>
      <rect x="8" y="46" width="304" height="70" rx="18" fill="url(#v-plate)"/><rect x="8" y="92" width="304" height="254" rx="20" fill="url(#v-hide)"/><rect x="8" y="92" width="304" height="254" rx="20" fill="url(#v-grain)"/>
      <path d="M8 92h304v8H8z" fill="#c99f73"/><path d="M8 322h304v6q0 18-18 18H26q-18 0-18-18z" fill="url(#v-plate)"/><path d="M8 318h304v5H8z" fill="#c99f73"/>
      <rect x="128" y="18" width="64" height="30" rx="8" fill="#4b1737"/><rect x="133" y="23" width="54" height="20" rx="5" fill="url(#v-glass)"/><path d="M139 38l12-12h8l-12 12z" fill="#fff" opacity=".6"/>
      <rect x="228" y="56" width="70" height="30" rx="7" fill="#b9782c"/><rect x="232" y="60" width="62" height="22" rx="4" fill="#fff4d2"/><path d="M242 60v22M252 60v22M262 60v22M272 60v22M282 60v22" stroke="#e2c58c" stroke-width="1.500"/>
      <rect x="24" y="56" width="58" height="30" rx="7" fill="#b9782c"/><rect x="28" y="60" width="50" height="22" rx="4" fill="#4b1737"/><text class="counter" x="53" y="77" text-anchor="middle"></text><text class="plate" x="155" y="79" text-anchor="middle"></text>
      <rect x="60" y="102" width="200" height="200" rx="20" fill="url(#v-brass)"/><rect x="66" y="108" width="188" height="188" rx="15" fill="#2a0c1f"/>
      <circle cx="34" cy="206" r="13" fill="url(#v-brass)"/><circle cx="34" cy="206" r="8" fill="#4b1737"/><circle cx="31" cy="203" r="2.500" fill="#fff" opacity=".7"/><use href="#heart" transform="translate(276 196) scale(.9)" fill="#e9b35c"/>
      <circle cx="8" cy="78" r="8" fill="url(#v-brass)"/><circle cx="312" cy="78" r="8" fill="url(#v-brass)"/>${bow(66, -56, .36)}`),
    star: `<svg viewBox="0 0 270 270" aria-hidden="true"><path d="M135 0l9 118 110-50-98 66 114 40-120-22 30 112-47-104-60 90 38-106L-5 158l108-44L13 44l104 54z" fill="#fff" opacity=".6"/></svg>`
  };
})();
