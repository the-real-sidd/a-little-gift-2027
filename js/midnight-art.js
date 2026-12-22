/* Drawings for the countdown and the celebration */
(() => {
  document.getElementById("art-defs").insertAdjacentHTML("beforeend", `<svg width="0" height="0"><defs>
 <linearGradient id="n-ground" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6b1f4f"/><stop offset="1" stop-color="#33113f"/></linearGradient>
 <linearGradient id="n-lan" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe9b8"/><stop offset=".6" stop-color="#ffcf82"/><stop offset="1" stop-color="#ff9a5a"/></linearGradient>
 <radialGradient id="n-halo"><stop stop-color="#ffc56e" stop-opacity=".5"/><stop offset="1" stop-color="#ffc56e" stop-opacity="0"/></radialGradient>
 <linearGradient id="n-fur" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#efb878"/><stop offset="1" stop-color="#cf8746"/></linearGradient>
 <g id="n-taj"><path d="M8 108h184v12H8zM54 66h92v42H54zM78 66C62 46 92 34 100 14c8 20 38 32 22 52zM58 66c-6-10 5-14 8-22 3 8 14 12 8 22zM126 66c-6-10 5-14 8-22 3 8 14 12 8 22zM16 42h6v66h-6zM36 50h5v58h-5zM159 50h5v58h-5zM178 42h6v66h-6zM13 42q6-13 12 0zM33.500 50q5-11 10 0zM156.500 50q5-11 10 0zM175 42q6-13 12 0zM99 4h2v12h-2z" fill="#5b2f7a"/>
  <path d="M78 66C62 46 92 34 100 14c-3 20-20 30-14 52z" fill="#8a4c97"/><path d="M88 108V86q12-16 24 0v22zM62 106V92q6-8 12 0v14zM126 106V92q6-8 12 0v14z" fill="#ffc97d"/><path d="M62 86v-9q6-7 12 0v9zM126 86v-9q6-7 12 0v9z" fill="#e88f6d"/></g>
</defs></svg>`);

  // The same "random" stars and windows every time, so nothing jumps on resize
  const seeded = s => () => (s = s * 16807 % 2147483647) / 2147483647;
  const ribbon = d => `<g fill="none"><path d="${d}" transform="translate(0 6)" stroke="#250a30" stroke-width="16" opacity=".5"/><path d="${d}" stroke="#a01338" stroke-width="16"/><path d="${d}" transform="translate(0 -4)" stroke="#dc4a69" stroke-width="4"/></g>`;
  const hawa = (() => {
    const rnd = seeded(11); let s = "";
    [9, 9, 7, 5, 3].forEach((n, k) => { const y = 98 - k * 22;
      for (let i = 0; i < n; i++) { const x = 80 - n * 8 + i * 16;
        s += `<path d="M${x} ${y + 22}V${y + 6}q8-12 16 0v16z" fill="${(i + k) % 2 ? "#5b2f7a" : "#6d3a88"}"/><path d="M${x + 5} ${y + 18}v-8q3-5 6 0v8z" fill="${rnd() > .35 ? "#ffc97d" : "#b8597a"}"/>`; } });
    return s;
  })();

  Art.night = {
    sky(w, h, t) {
      const rnd = seeded(7); let s = "";
      for (let i = 0; i < (w > 600 ? 120 : 60); i++)
        s += `<circle cx="${(rnd() * w).toFixed()}" cy="${(rnd() * t * .8).toFixed()}" r="${(rnd() * 1.5 + .5).toFixed(1)}" fill="#fff" opacity="${(.4 + rnd() * .6).toFixed(2)}"${i % 9 ? "" : ` class="twinkle" style="animation-delay:-${i % 5}s"`}/>`;
      return s;
    },
    moon: `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M29.9 0.0A30 30 0 1 0 56.1 44.9 26 26 0 1 1 29.9 0.0z" fill="#ffe6c9"/></svg>`,
    land(w, h, t, s, wide) {
      const put = (x, k, a) => `<g transform="translate(${x} ${t - 120 * k + 8}) scale(${k})">${a}</g>`;
      const y = f => (f * h).toFixed(1), rib = wide
        ? `M-10 ${y(.917)}C${w * .17} ${y(.82)} ${w * .26} ${y(1)} ${w * .45} ${y(.917)}S${w * .78} ${y(.861)} ${w + 14} ${y(.944)}`
        : `M-10 ${y(.968)}C${w * .17} ${y(.922)} ${w * .3} ${y(.987)} ${w * .5} ${y(.968)}S${w * .83} ${y(.935)} ${w + 12} ${y(.968)}`;
      return `<path d="M0 ${t - 14}q${w * .12} -44 ${w * .26} -16t${w * .3} -8t${w * .44} 6V${h}H0z" fill="#7d3567"/>
        ${put(wide ? w * .1 : w * .01, s, '<use href="#n-taj"/>')}${put(w * (wide ? .9 : .985) - 152 * s, s * .95, hawa)}
        <path d="M0 ${t + 14}Q${w / 2} ${t - 26} ${w} ${t + 14}V${h}H0z" fill="url(#n-ground)"/><path d="M0 ${t + 14}Q${w / 2} ${t - 26} ${w} ${t + 14}" fill="none" stroke="#c2577f" stroke-width="3"/>${ribbon(rib)}`;
    },
    lantern: `<svg viewBox="0 0 120 175" aria-hidden="true"><circle cx="60" cy="76" r="105" fill="url(#n-halo)"/><path d="M54 128q-10 18 2 28t-2 20M66 128q10 14 0 26t4 16" stroke="#dc4a69" stroke-width="5" fill="none"/><path d="M20 22Q60 4 100 22L110 116Q60 134 10 116z" fill="url(#n-lan)"/><path d="M100 22L110 116Q96 123 80 125L78 14Q92 17 100 22z" fill="#e8743f" opacity=".28"/><path d="M20 22Q60 40 100 22M42 30 38 125" stroke="#e8743f" stroke-width="1.500" opacity=".45" fill="none"/><path d="M10 116Q60 134 110 116Q60 104 10 116z" fill="#fff3c4"/><text class="num" x="59" y="82" text-anchor="middle"></text><text class="unit" x="59" y="103" text-anchor="middle"></text></svg>`,
    teddy: `<svg viewBox="0 0 240 280" aria-hidden="true"><ellipse cx="120" cy="268" rx="92" ry="11" fill="#1d0a2b" opacity=".5"/><g class="bounce">
      <g class="wave"><path d="M182 150C214 142 226 112 222 84c-3-18-28-18-32-2-3 18-8 32-26 42z" fill="#d9924f"/><ellipse cx="206" cy="84" rx="10" ry="11" fill="#f9dcb4"/></g>
      <ellipse cx="76" cy="246" rx="34" ry="25" fill="#d9924f"/><ellipse cx="164" cy="246" rx="34" ry="25" fill="#c67d3e"/><ellipse cx="70" cy="248" rx="19" ry="16" fill="#f9dcb4"/><ellipse cx="170" cy="248" rx="19" ry="16" fill="#f3cd9f"/>
      <path d="M66 190c0-44 24-66 54-66s54 22 54 66-22 66-54 66-54-22-54-66z" fill="url(#n-fur)"/><ellipse cx="120" cy="200" rx="36" ry="42" fill="#f9dcb4"/>
      <circle cx="62" cy="36" r="25" fill="#e0a05c"/><circle cx="178" cy="36" r="25" fill="#cf8746"/><circle cx="63" cy="38" r="14" fill="#f9c9a8"/><circle cx="177" cy="38" r="14" fill="#efb491"/>
      <path d="M44 82c0-42 34-64 76-64s76 22 76 64-32 62-76 62-76-20-76-62z" fill="url(#n-fur)"/>
      <ellipse cx="120" cy="102" rx="32" ry="25" fill="#fbe5c6"/><path d="M108 90q12-7 24 0-3 12-12 13-9-1-12-13z" fill="#5a2436"/><path d="M120 103v7m-14 2q7 9 14 0 7 9 14 0" stroke="#5a2436" stroke-width="3.500" stroke-linecap="round" fill="none"/>
      <g class="eyes"><circle cx="88" cy="78" r="8" fill="#43192c"/><circle cx="152" cy="78" r="8" fill="#43192c"/><circle cx="91" cy="75" r="2.800" fill="#fff"/><circle cx="155" cy="75" r="2.800" fill="#fff"/></g><ellipse cx="70" cy="98" rx="11" ry="7" fill="#f58c86" opacity=".7"/><ellipse cx="170" cy="98" rx="11" ry="7" fill="#f58c86" opacity=".7"/>
      <path d="M120 146c-14-18-42-20-42-4s28 20 42 4zM120 146c14-18 42-20 42-4s-28 20-42 4z" fill="#b5173f"/><circle cx="120" cy="145" r="8" fill="#dc4a69"/>
      <g class="beat"><use href="#heart" transform="translate(66 156) scale(4.300)" fill="#d3234e"/><path d="M80 178q2-13 14-13" stroke="#ff8fa6" stroke-width="5" stroke-linecap="round" fill="none"/></g>
      <path d="M72 152c-24 12-30 42-12 52 14 7 30 2 34-8 3-9-6-14-14-15 2-10 4-18 4-24z" fill="#e6ab69"/></g></svg>`
  };
})();
