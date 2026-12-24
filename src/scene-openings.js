// ---------------------------------------------------------------------------
// The openings of the banner: closed, open or tilted, each in its place
// ---------------------------------------------------------------------------
import { decorSvg } from "./scene-furniture.js";
import { cloudSvg, dotSvg, fadeSvg, fadedIn, glowSvg, labelSvg, mixHex, muted, nextId, pairs, pathSvg, rectSvg, seq, shadowSvg, treeSvg, tuftSvg } from "./scene-kit.js";

export const whiteOf = (k) => k("#ffffff", "#9aa6b8");
export const edgeOf = (k) =>
  mixHex(whiteOf(k), "#5b6778", 0.4);
export const doorFrame = (x, w, k, top = 5) => {
  const f = k("#ffffff", "#8d99ad");
  const g = mixHex(f, "#5b6778", 0.3);
  const l = mixHex(f, "#5b6778", 0.14);
  return rectSvg(x - 9, top - 3, w + 18, 5, f, 1) + rectSvg(x - 9, top + 1.2, w + 18, 1.2, g) + rectSvg(x - 7, top + 2, w + 14, 78 - top, g) +
    rectSvg(x - 6.2, top + 2, w + 12.4, 78 - top, f) + rectSvg(x - 3.6, top + 2, 1, 78 - top, l) + rectSvg(x + w + 2.6, top + 2, 1, 78 - top, l) +
    rectSvg(x - 1, top + 3, w + 2, 77 - top, mixHex(f, "#39424e", 0.45)) + rectSvg(x - 8, 78.6, w + 16, 2.4, mixHex(f, "#5b6778", 0.42), 0.6);
};

// The garden seen through an opening, in its frame.
export const outdoorsView = (x, y, w, h, k) => {
  const i = nextId();
  const [sx, sy] = [x + w * 0.7, y + h * 0.25];
  const r = Math.max(3, Math.min(h * 0.1, 8));
  const g = y + h;
  let o = `<clipPath id="${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${i})">` +
    rectSvg(x, y, w, h, k("#9fd6fa", "#182c50")) + fadeSvg(`M${x} ${y}h${w}v${h}h${-w}Z`, !k.n ? "#ffffff" : "#3b5a94", 0, k(0.55, 0.5));
  if (k.n) {
    o += [[0.14, 0.12, 0.9], [0.34, 0.3, 0.7], [0.5, 0.1, 0.8], [0.9, 0.4, 0.7], [0.22, 0.42, 0.5]].map(([a, b_, c]) => dotSvg(x + w * a, y + h * b_, 0.7, "#fff", `opacity="${c}"`)).join("");
  }
  o += dotSvg(sx, sy, r * 2.1, k("#ffe58a", "#dfe8ff"), `opacity="${k(0.42, 0.14)}"`) + dotSvg(sx, sy, r, k("#ffb91f", "#f4eed3")) +
    (k.n ? dotSvg(sx - r * 0.3, sy - r * 0.2, r * 0.22, "#d9cfa4") + dotSvg(sx + r * 0.3, sy + r * 0.25, r * 0.3, "#d9cfa4") : "");
  const z = Math.min(w, h) / 60;
  o += cloudSvg(x + w * 0.3, y + h * 0.26, Math.max(0.24, 0.42 * z), k);
  o += pathSvg(`M${x} ${y + h * 0.62}q${w * 0.25} ${-h * 0.13} ${w * 0.52} ${-h * 0.03}t${w * 0.48} ${-h * 0.03}V${g}H${x}Z`, k("#a4d58e", "#234a45")) +
    pathSvg(`M${x} ${y + h * 0.72}q${w * 0.35} ${-h * 0.1} ${w * 0.6} ${-h * 0.02}t${w * 0.4} 0V${g}H${x}Z`, k("#74bd55", "#27573f"));
  o += treeSvg(x + w * 0.16, y + h * 0.76, Math.max(0.4, 0.8 * z), k) + treeSvg(x + w * 0.88, y + h * 0.74, Math.max(0.34, 0.62 * z), k, 1);
  o += pathSvg(`M${x + w * 0.3} ${g}l${w * 0.14} ${-h * 0.27}h${w * 0.1}l${w * 0.2} ${h * 0.27}Z`, k("#ecdfc4", "#8b8272")) +
    pathSvg(`M${x + w * 0.37} ${g - h * 0.08}h${w * 0.27}M${x + w * 0.41} ${g - h * 0.16}h${w * 0.17}`, "none", k("#d3c19c", "#6f685b"), 0.8);
  if (h > 40) {
    o += [[0.08, "#ff6f91"], [0.17, "#ffd166"], [0.83, "#ff8a5c"], [0.93, "#b48cff"]].map(([a, c]) => pathSvg(`M${x + w * a} ${g - h * 0.03}v-3`, "none", k("#3f8f36", "#3d7a55"), 0.8) + dotSvg((x + w * a), (g - h * 0.03 - 4), 1.5, c)).join("");
  }
  return `${o}</g>`;
};
export const moving = (kind, at, inner) =>
  `<g class="mv ${kind}" style="--at: ${at}px">${inner}</g>`;
export const sheenSvg = (x, y, w, h, rx = 0, a = 0.3, b = 0.16) => {
  const i = nextId();
  return `<linearGradient id="${i}"><stop offset="0" stop-color="#fff" stop-opacity="${a}"/><stop offset=".22" stop-color="#fff" stop-opacity="${a * 0.35}"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${b}"/></linearGradient><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${i})"/>`;
};
export const woodenDoor = (x, y, w, h, k, c = "#8f5d33") => {
  let ww;
  c = k(c, mixHex(c, "#000000", 0.2));
  const d = mixHex(c, "#000000", 0.32);
  const l = mixHex(c, "#ffffff", 0.24);
  const p = mixHex(c, "#000000", 0.1);
  let o = rectSvg(x, y, w, h, c) + pathSvg([[0.07, 0.8], [0.5, -1], [0.93, 0.8]].map(([a, b_]) => `M${x + w * a} ${y}q${b_} ${h * 0.3} 0 ${h * 0.5}t0 ${h * 0.5}`).join(""), "none", mixHex(c, "#000000", 0.13), 0.7);
  const [gx, gw] = [x + w * 0.18, w * 0.64];
  o += rectSvg(gx - 1.4, y + 4.6, gw + 2.8, 14.8, d, 1) + rectSvg(gx, y + 6, gw, 12, k("#bfe2f7", "#ffd86b"), 0.6) +
    pathSvg(`M${gx + gw / 3} ${y + 6}v12M${gx + gw * 2 / 3} ${y + 6}v12`, "none", c, 1.6) + pathSvg(`M${gx + 2} ${y + 15}l5 -7`, "none", "#ffffff", 1.1, 'opacity=".7"');
  for (const [yy, hh] of [[y + 23, 17], [y + 45, 17]]) {
    for (const xx of [x + w * 0.13, x + w * 0.54]) {
      ww = w * 0.33;
      o += rectSvg(xx, yy, ww, hh, p, 0.8) + pathSvg(`M${xx} ${yy + hh}V${yy}h${ww}`, "none", d, 1) + pathSvg(`M${xx + ww} ${yy}v${hh}h${-ww}`, "none", l, 0.9) +
        rectSvg((xx + 2.6), yy + 2.6, (ww - 5.2), hh - 5.2, mixHex(c, "#ffffff", 0.07), 0.6);
    }
  }
  o += rectSvg(x + w * 0.36, y + 41.2, w * 0.28, 2.6, "#d9b45c", 0.6) + rectSvg(x + 1.5, y + h - 5, w - 3, 4, "#d9b45c", 0.6, 'opacity=".85"') +
    [8, h / 2 - 3, h - 15].map((q) => rectSvg(x - 1.4, y + q, 2.8, 6, "#aab4c1", 0.6)).join("");
  return o + sheenSvg(x, y, w, h, 0, 0.14, 0.12);
};
export const doormat = (x, w, k) => {
  const c = k("#9a7650", "#5e4a38");
  return pathSvg(`M${x} 81.5h${w}l4 5h${-w - 8}Z`, c) + pathSvg(`M${x + 1} 83h${w - 2}M${x - 1} 85h${w + 2}`, "none", mixHex(c, "#ffffff", 0.25), 0.8, 'stroke-dasharray="2 2"');
};
export const lanternSvg = (x, y, k, on = true) => {
  const m = k("#2f3a47", "#aab4c4");
  return (on ? glowSvg(x, y + 7, 20, "#ffd766", k(0.55, 0.8)) : "") + pathSvg(`M${x - 6} ${y - 4}h6v3`, "none", m, 1.6) +
    pathSvg(`M${x - 5} ${y + 1}l5 -4l5 4Z`, m) + pathSvg(`M${x - 4} ${y + 1}h8l-1.4 11h-5.2Z`, on ? "#ffe08a" : k("#e6eaef", "#5b6170"), m, 1.2) +
    rectSvg(x - 1.4, y + 4, 2.8, 5, on ? "#fff6d0" : "#b9b4aa", 1);
};

// The front door, closed or swung open on the garden.
export const frontDoor = (k, o_) => {
  let c, d, l, lf, xx, t;
  const [x, w, y] = [326, 50, 10];
  let o = decorSvg(k, "d_hall");
  if (o_) {
    o += glowSvg(x + w / 2, 46, 98, k("#fff2b8", "#9fb8ea"), k(0.95, 0.35)) + doorFrame(x, w, k) + outdoorsView(x, y, w, 70, k) +
      fadeSvg(`M${x} 80H${x + w}L${x + w - 34} 90H${x - 70}Z`, k("#fff3b5", "#a9c0f0"), k(1, 0.55), k(0.5, 0.15));
    c = k("#8f5d33", "#744a28");
    d = mixHex(c, "#000000", 0.34);
    l = mixHex(c, "#ffffff", 0.25);
    lf = pathSvg(`M${x} ${y}L${x - 31} ${y - 5}V88L${x} 80Z`, c) + pathSvg(`M${x - 5} ${y + 5}l-21 -3v14l21 1.6Z`, k("#bfe2f7", "#ffd86b"), d, 1.4) +
      pathSvg(`M${x - 15.5} ${y + 3.4}v14.2`, "none", c, 1.6);
    for (const [a, b_] of [[23, 17], [45, 17]]) {
      for (const q of [0, 1]) {
        xx = x - 5 - q * 11.5;
        t = (x - xx) / 31;
        lf += pathSvg(`M${xx} ${y + a - t * 1.2}l-9.4 -.4v${b_ + t * 1.6}l9.4 -.8Z`, mixHex(c, "#000000", 0.12), d, 1) +
          pathSvg(`M${xx - 9.4} ${y + a + b_ + t}l9.4 -.8v${-b_}`, "none", l, 0.7);
      }
    }
    lf += rectSvg(x - 31, 5, 2.4, 83, l) + rectSvg(x - 31, 40, 3, 11, "#d9dee5", 1) + dotSvg(x - 26, 49, 2.9, "#f0cf86") +
      pathSvg(`M${x - 27} 48.4a1.6 1.6 0 0 1 1.6 -1`, "none", "#fff", 0.8) + pathSvg(`M${x - 29} 82.4L${x - 2} 75.4V79L${x - 29} 86.6Z`, "#d9b45c", null, 1, 'opacity=".85"');
    o += moving("swing", x, lf);
  } else {
    o += shadowSvg(x + w / 2, 34, k) + doorFrame(x, w, k) + moving("shut", x, woodenDoor(x, y, w, 70, k) + rectSvg(x + w - 9, y + 30, 6, 17, "#d9dee5", 2, 'stroke="#8d98a6" stroke-width=".6"') + dotSvg(x + w - 6, y + 34.5, 1.9, "#2e9e44") + pathSvg(`M${x + w - 7} ${y + 41.5}h-8`, "none", "#f0cf86", 2.8) + dotSvg(x + w - 6, y + 41.5, 2.4, "#f0cf86")) +
      doormat(x + 4, w - 8, k);
    o += rectSvg(x + w + 13, 40, 11, 18, k("#ffffff", "#aab4c4"), 2.5, 'stroke="#8d98a6" stroke-width=".6"') + dotSvg(x + w + 18.5, 46, 2.7, "#2e9e44") +
      pathSvg(`M${x + w + 15.5} 52h6M${x + w + 15.5} 54.4h6`, "none", k("#b8c2ce", "#77849a"), 0.9);
  }
  return o + (o_ || k.n ? lanternSvg(x + w + 19, 14, k, true) : lanternSvg(x + w + 19, 14, k, false));
};
export const drawHall = (k) =>
  decorSvg(k, "d_hall");
export const swungLeaf = (x, y0, y1, d, c, st = null, w = 1.4, in_ = null) => {
  let a;
  let o = pathSvg(`M${x} ${y0}L${x + d} ${y0 - 5}V${y1 + 6}L${x} ${y1}Z`, c, st, w);
  if (in_) {
    a = 0.2;
    o += pathSvg(`M${x + d * a} ${y0 + 6 - 1}L${x + d * (1 - a)} ${y0 + 1.5}V${y1 - 1}L${x + d * a} ${y1 - 6}Z`, in_);
  }
  return o;
};
export const plantSvg = (k, x, m = 0.42, z = 1) =>
  muted(k, `<g transform="translate(${x} 80) scale(${z})"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="#4aa564"/><path d="M0 -10Q-5 -18 -9 -25M0 -10Q5 -17 10 -24M0 -10Q0 -22 1 -31" stroke="#2f8048" stroke-width=".8" fill="none"/><path d="M-7 -11H7L5 0H-5Z" fill="#d0744a"/><rect x="-8" y="-13" width="16" height="3.2" rx="1" fill="#e08a5e"/><path d="M-5.6 -6H5.6" stroke="#a8532f" stroke-width=".8"/></g>`, m);
export const daylight = (x, y, k, r = 100) =>
  glowSvg(x, y, r, k("#fff2b8", "#9fb8ea"), k(0.95, 0.33));
export const spilledLight = (x, w, k) =>
  fadeSvg(`M${x} 80H${x + w}L${x + w - 36} 90H${x - 60}Z`, k("#fff3b5", "#a9c0f0"), k(1, 0.55), k(0.5, 0.15));
export const glassOf = (k) => k("#d3ecfb", "#48658f");
export const glazedPane = (x, y, w, h, k) =>
  outdoorsView(x, y, w, h, k) + rectSvg(x, y, w, h, k("#ffffff", "#8fa9cc"), 0, `opacity="${k(0.3, 0.22)}"`) + pathSvg(`M${x + w * 0.15} ${y + h * 0.35}l${w * 0.25} ${-h * 0.22}M${x + w * 0.15} ${y + h * 0.5}l${w * 0.45} ${-h * 0.4}`, "none", "#ffffff", 1.6, 'opacity=".7"');
export const slidingDoor = (k) => {
  let o = glowSvg(345, 44, 120, k("#fff2b8", "#9fb8ea"), k(0.95, 0.3)) + rectSvg(284, 7, 124, 73, k("#48525f", "#8a97ab"), 1.5) + outdoorsView(288, 11, 116, 69, k);
  o += moving("slide", -56, rectSvg(344, 11, 60, 69, k("#ffffff", "#8fb0de"), 0, 'opacity=".32"') + rectSvg(344, 11, 4, 69, k("#48525f", "#8a97ab")) + rectSvg(350, 38, 2.6, 16, "#dfe5eb", 1));
  return o + fadeSvg("M288 80H344L310 90H224Z", k("#fff3b5", "#a9c0f0"), k(1, 0.55), k(0.5, 0.15));
};
export const houseFront = (k, win = true, x = 218) => {
  let g = "";
  if (win) {
    g += rectSvg(x + 10, 14, 30, 34, "#ffffff", 1, 'stroke="#b9a583" stroke-width="1"') + rectSvg(x + 13, 17, 11, 13, "#9fcdec") +
      rectSvg(x + 26, 17, 11, 13, "#9fcdec") + rectSvg(x + 13, 32, 11, 13, "#9fcdec") + rectSvg(x + 26, 32, 11, 13, "#9fcdec") +
      pathSvg(`M${x + 14} 28l7 -9M${x + 27} 28l7 -9`, "none", "#ffffff", 1.2);
    for (const q of [x - 2, x + 41]) {
      g += rectSvg(q, 13, 11, 36, "#3f8a6c", 0.8) + pathSvg(seq(8).map((i) => `M${q + 2} ${17 + i * 4}h7`).join(""), "none", "#2c6a51", 1);
    }
    g += rectSvg(x + 7, 49, 36, 3, "#c9b18c", 0.8) + rectSvg(x + 9, 52, 32, 6, "#b5663f", 1) + seq(6).map((i) => dotSvg(x + 12 + i * 5.2, 50.5 - i % 2 * 2, 2.5, ["#ff6f91", "#ffd166", "#ff8a5c"][i % 3])).join("") +
      pathSvg(seq(6).map((i) => `M${x + 11 + i * 5} 53q-1 -4 1 -6`).join(""), "none", "#4d9438", 1);
  }
  g += rectSvg(424, 0, 5, 80, "#d9c7a6") + pathSvg("M424 20h5M424 52h5", "none", "#a99470", 1) + pathSvg("M446 80q-5 -20 1 -34t-3 -30", "none", "#5d9a4c", 1.6) +
    [[-4, 70], [3, 62], [-5, 52], [4, 46], [-1, 36], [-6, 26], [2, 20]].map(([dx, y]) => pathSvg(`M${446 + dx} ${y}q-5 -4 0 -7q5 3 0 7Z`, "#6fae5d")).join("");
  return fadedIn(muted(k, g, k(0.48, 0.55)), 196, 240);
};
export const screwSvg = (x, y, r = 1.5) =>
  dotSvg(x, y, r, "#dfe5eb", 'stroke="#7a8594" stroke-width=".5"') + pathSvg(`M${x - r * 0.6} ${y - r * 0.6}l${r * 1.2} ${r * 1.2}`, "none", "#5b6778", 0.5);
export const tiltedWindow = (k) => {
  const f = k("#ffffff", "#9aa6b8");
  const g = mixHex(f, "#5b6778", 0.35);
  let o = glowSvg(345, 38, 100, k("#fff2b8", "#9fb8ea"), k(0.9, 0.3)) + rectSvg(306, 4, 80, 66, g, 2) + rectSvg(307, 5, 78, 64, f, 2) + outdoorsView(313, 11, 66, 52, k);
  o += moving("tip", 63, pathSvg("M313 63L303 6H389L379 63Z", k("#ffffff", "#a9c4ea"), null, 1, 'opacity=".38"') + pathSvg("M313 63L303 6H389L379 63Z", "none", f, 5) + pathSvg("M310 65L299.5 3.6H392.5L382 65", "none", g, 1) + rectSvg(343, 3, 6, 12, "#8d98a6", 2));
  return o + rectSvg(300, 69, 92, 5, f, 1) + rectSvg(300, 73, 92, 1.4, g) + pathSvg("M404 22q9 5 2 11t2 11M417 18q9 5 2 11t2 11", "none", k("#3aa0e6", "#8fc4f5"), 2.4);
};
export const breakers = (k, tripped) => {
  let tr, x;
  let o = rectSvg(292, 3, 106, 74, k("#ffffff", "#b9c1cc"), 4, 'stroke="#aab4c1" stroke-width="1.5"') + rectSvg(298, 9, 94, 62, "#36404d", 2);
  for (const r of seq(2)) {
    o += rectSvg(302, 13 + r * 29, 86, 25, "#dfe4ea", 1.5);
    for (const i of seq(6)) {
      tr = tripped && r === 1 && i === 3;
      x = 304.5 + i * 13.7;
      o += rectSvg(x, 15.5 + r * 29, 12, 20, tr ? "#e53935" : "#ffffff", 1.5, 'stroke="#98a2ae" stroke-width=".8"') +
        rectSvg(x + 3.4, (tr ? 26 : 18.5) + r * 29, 5.2, 8, tr ? "#ffffff" : "#2e9e44", 1);
    }
  }
  o += [[295.5, 6], [394.5, 74], [295.5, 74]].map(([x, y]) => screwSvg(x, y, 1.3)).join("") + rectSvg(330, 71.2, 30, 3.6, k("#ffffff", "#dfe5eb"), 0.6) +
    labelSvg(345, 74.2, "16A 20A 32A", 3.4, "#5b6778", undefined, 500);
  return o + moving("swing", 292, pathSvg("M292 5L262 0V83L292 75Z", k("#e6eaef", "#a4afbf"), "#aab4c1", 1.2) + rectSvg(264, 34, 3, 13, "#8d98a6", 1.4) + pathSvg("M287 10L268 7V76L287 70Z", "none", k("#cdd5de", "#8b97a9"), 1));
};
export const garageScene = (k, open_) => {
  let cx, b_, d, l, q, yy, xx;
  const w_ = k("#efe3d0", "#6b6256");
  const dcol = k("#d5dae1", "#8b95a4");
  const [x, w, y, h] = [268, 140, 16, 64];
  const e = mixHex(dcol, "#000000", 0.25);
  const rf = k("#8f4c3a", "#5e3a30");
  const j = mixHex(w_, "#000000", 0.13);
  const front = rectSvg(x - 20, 8, w + 40, 72, w_) + pathSvg(seq(8).map((i) => `M${x - 20} ${16 + i * 8}h${w + 40}`).join(""), "none", j, 0.9) +
    pathSvg(seq(8).map((i) => `M${x - 20 + (i % 2 ? 5 : 12)} ${16 + i * 8}v8M${x + w + (i % 2 ? 5 : 12)} ${16 + i * 8}v8`).join(""), "none", j, 0.9);
  let o = front + rectSvg(x - 6, y - 6, w + 12, h + 6, mixHex(w_, "#ffffff", 0.35)) + rectSvg(x - 3, y - 3, w + 6, h + 3, mixHex(w_, "#000000", 0.3)) +
    rectSvg(x, y, w, h, "#2b323c");
  if (open_) {
    o += pathSvg(seq(5).map((i) => `M${x} ${y + 18 + i * 10}h${w}`).join(""), "none", "#39424e", 0.8) + rectSvg(x + 6, y + 24, 30, 2.4, "#8a6a45") +
      pairs(["#e2574c", "#f2b03d", "#4f86c6", "#6bb04f"]).map(([i, c]) => rectSvg(x + 8 + i * 7, y + 17, 5, 7, c, 0.6)).join("") +
      pathSvg(`M${x + 112} ${y + 18}v12M${x + 119} ${y + 18}v16M${x + 126} ${y + 18}v10`, "none", "#aab4c1", 2) + rectSvg(x + 109, y + 16, 22, 2, "#8a6a45") +
      rectSvg(x + 110, y + 30, 5, 4, "#e2574c", 1);
    o += glowSvg(x + w / 2, y + 26, 82, "#ffd766", 0.72, 48) + rectSvg(x + w / 2 - 13, y + 8.6, 26, 3, "#fff6d0", 1.5);
    cx = x + w / 2;
    b_ = "#1e88e5";
    d = "#1565b8";
    l = "#6cb4f5";
    o += `<ellipse cx="${cx}" cy="80" rx="46" ry="2.6" fill="#000" opacity=".4"/>${rectSvg(cx - 38, 72, 13, 8, "#11161d", 2)}${rectSvg(cx + 25, 72, 13, 8, "#11161d", 2)}`;
    o += pathSvg(`M${cx - 41} 75v-11q1 -8 11 -10l10 -13q3 -3.6 7 -3.6h26q4 0 7 3.6l10 13q10 2 11 10v11q0 1.6 -2 1.6h-78q-2 0 -2 -1.6Z`, b_) +
      pathSvg(`M${cx - 19} 52.6l7.6 -10.4q1.4 -1.6 3.4 -1.6h16q2 0 3.4 1.6l7.6 10.4Z`, "#cfe9fb", d, 1) + pathSvg(`M${cx - 8} 50.6l6 -8M${cx - 3} 50.6l6 -8`, "none", "#ffffff", 1.6, 'opacity=".8"') +
      pathSvg(`M${cx - 30} 55.4h60`, "none", l, 1.3) + rectSvg(cx - 28, 49, 6, 4.4, d, 1.6) + rectSvg(cx + 22, 49, 6, 4.4, d, 1.6);
    for (const s_ of [-1, 1]) {
      q = cx + s_ * 30;
      o += rectSvg(q - 7.5, 58.6, 15, 6.6, "#fff6c4", 3.2, `stroke="${d}" stroke-width=".9"`) + dotSvg(q, 62, 2.2, "#ffffff") +
        glowSvg(q, 62, 16, "#fff0a8", 0.7) + rectSvg(q - 3, 68, 6, 2.4, "#ffb74d", 1);
    }
    o += rectSvg(cx - 19, 59, 38, 8.4, "#12305f", 2.4) + pathSvg(`M${cx - 17} 61.6h34M${cx - 17} 64.6h34`, "none", "#4a78b0", 0.9) +
      dotSvg(cx, 63, 2.5, "#dfe5eb") + rectSvg(cx - 11, 69.6, 22, 5.2, "#ffffff", 0.8, 'stroke="#8d98a6" stroke-width=".5"') +
      labelSvg(cx, 74, "AB-12", 4.4, "#24303d");
  }
  const eaves = rectSvg(x - 20, 4, w + 40, 5, mixHex(rf, "#000000", 0.2)) + pathSvg(`M${x - 26} 8L${x - 18} -4H${x + w + 18}L${x + w + 26} 8Z`, rf) +
    pathSvg(seq(21).map((i) => `M${x - 22 + i * 9} 7.4v-6`).join(""), "none", mixHex(rf, "#000000", 0.25), 1);
  const lamps = lanternSvg(x - 13, 24, k, open_ || k.n) + lanternSvg(x + w + 13, 24, k, open_ || k.n);
  let door = "";
  for (const i of seq(4)) {
    yy = y + h - (i + 1) * 16;
    door += rectSvg(x, yy, w, 16, dcol) + rectSvg(x, yy, w, 1, mixHex(dcol, "#ffffff", 0.6)) + rectSvg(x, yy + 14.9, w, 1.1, e);
    for (const q of seq(5)) {
      xx = x + 5 + q * 26.6;
      if (i === 3) {
        door += rectSvg(xx, yy + 3.6, 23, 8.6, k("#a9d3ee", open_ ? "#5f7da0" : "#ffd97a"), 1, `stroke="${e}" stroke-width=".8"`) +
          pathSvg(`M${xx + 4} ${yy + 10.6}l5 -5`, "none", "#ffffff", 1.1);
      } else {
        door += rectSvg(xx, yy + 3.6, 23, 8.6, mixHex(dcol, "#000000", 0.06), 1, `stroke="${e}" stroke-width=".8"`) +
          pathSvg(`M${xx + 1} ${yy + 11.4}h21v-7`, "none", mixHex(dcol, "#ffffff", 0.55), 0.8);
      }
    }
  }
  door += rectSvg(x + w / 2 - 7, y + h - 7, 14, 3, "#5b6778", 1.4);
  o += moving(open_ ? "roll" : "unroll", y, door);
  return o + rectSvg(x - 6, y - 6, w + 12, 6, mixHex(w_, "#ffffff", 0.35)) + rectSvg(x - 20, 8, w + 40, 3, w_) + lamps + eaves;
};

// The opening on its wall, in its place. What moves is a `.mv` group (its hinge or its travel in --at).
export const openingScene = (k, t, pos, tripped = false) => {
  let x, w, c, d, lw, lx, ir, po, h, n, wd, wk, w_, y, fr, dk, alarm;
  const o_ = ["open", "tilt"].includes(pos);
  const tl = pos === "tilt" && ["window", "window_tilt"].includes(t);
  const f = whiteOf(k);
  const g = edgeOf(k);
  let o = "";
  if (t === "entry") {
    return frontDoor(k, o_);
  }
  if (t === "interior") {
    o = drawHall(k);
    [x, w] = [326, 50];
    c = k("#f4f1ea", "#b8b2a8");
    d = mixHex(c, "#6d685f", 0.4);
    if (o_) {
      return o + glowSvg(351, 46, 100, k("#ffe39a", "#ffc95a"), k(0.95, 0.4)) + doorFrame(x, w, k) + rectSvg(x, 10, w, 70, "#ffd97a") +
        fadeSvg(`M${x} 10h${w}v70h-${w}Z`, "#fff", 0.6, 0) + fadeSvg(`M${x} 80H${x + w}L${x + w - 34} 90H${x - 70}Z`, "#ffe08a", 1, 0.4) +
        moving("swing", x, swungLeaf(x, 10, 80, -31, c, d, 1.3) + rectSvg(x - 29, 46, 9, 3, "#8d98a6", 1));
    }
    return o + shadowSvg(351, 34, k) + doorFrame(x, w, k) + rectSvg(x, 10, w, 70, mixHex(c, "#39424e", 0.5)) + moving("shut", x, rectSvg(x, 10, w, 70, c) + rectSvg(x + 7, 17, w - 14, 25, "none", 1, `stroke="${d}" stroke-width="1.4"`) + rectSvg(x + 7, 48, w - 14, 26, "none", 1, `stroke="${d}" stroke-width="1.4"`) + rectSvg(x + w - 14, 45, 11, 3, "#8d98a6", 1.5));
  }
  if (["french_single", "french"].includes(t)) {
    [x, w] = t === "french_single" ? [326, 50] : [302, 90];
    o = decorSvg(k, "d_room") + (t === "french_single" ? plantSvg(k, 428) : "");
    if (o_) {
      o += daylight(x + w / 2, 46, k) + doorFrame(x, w, k) + outdoorsView(x, 10, w, 70, k) + spilledLight(x, w, k) +
        moving("swing", x, swungLeaf(x, 10, 80, -28, f, g, 1.3, glassOf(k)));
      if (t === "french") {
        o += moving("swing", x + w, swungLeaf(x + w, 10, 80, 24, f, g, 1.3, glassOf(k)));
      }
      return o;
    }
    o += shadowSvg(x + w / 2, w * 0.7, k) + doorFrame(x, w, k);
    for (const i of seq(t === "french_single" ? 1 : 2)) {
      lw = t === "french_single" ? w : w / 2;
      lx = x + i * lw;
      o += moving("shut", i ? x + w : x, rectSvg(lx, 10, lw, 70, f, 0, `stroke="${g}" stroke-width="1"`) + glazedPane(lx + 6, 16, lw - 12, 26, k) + glazedPane(lx + 6, 47, lw - 12, 27, k));
    }
    return o + rectSvg(x + (t === "french_single" ? w - 5 : w / 2 + 2), 42, 3, 11, "#8d98a6", 1.5);
  }
  if (t === "sliding") {
    if (o_) {
      return decorSvg(k, "d_room", -6) + slidingDoor(k) + plantSvg(k, 436);
    }
    return decorSvg(k, "d_room", -6) + plantSvg(k, 436) + rectSvg(284, 7, 124, 73, k("#48525f", "#8a97ab"), 1.5) +
      glazedPane(348, 11, 56, 69, k) + moving("slide", -56, glazedPane(288, 11, 56, 69, k) + rectSvg(344, 11, 4, 69, k("#48525f", "#8a97ab")) + rectSvg(338, 38, 2.6, 16, "#dfe5eb", 1));
  }
  if (["wicket", "gate"].includes(t)) {
    ir = k("#39424e", "#aab4c4");
    po = k("#c9ae8c", "#7d6b56");
    h = k("#a8cf9c", "#28503f");
    o = fadedIn([...t === "gate" ? [206, 376] : [226, 372]].map((x) => muted(k, pathSvg(`M${x} 80V52q8 -9 16 0t16 0t16 0V80Z`, "#5f9e58") + [[8, 56], [20, 60], [33, 55], [43, 61], [12, 69], [26, 72], [40, 71]].map(([a_, b_]) => dotSvg(x + a_, b_, 3.4, "#79b86c") + dotSvg(x + a_ + 3, b_ + 3, 2.4, "#4c8a48")).join("") + [[14, 64, "#ff9fb5"], [30, 66, "#ffffff"], [38, 58, "#ff9fb5"]].map(([a_, b_, q]) => dotSvg(x + a_, b_, 1.5, q)).join(""), k(0.25, 0.35))).join(""), 196, 232);
    w = t === "gate" ? 100 : 48;
    x = 334 - w / 2;
    n = t === "gate" ? 5 : 6;
    const leafg = (lx, lw, sk = 0) => {
      const q = seq(n + 1).map((j) => pathSvg(`M${lx + j * lw / n} ${26 + sk * j / n * 6}V${78 + sk * j / n * 5}`, "none", ir, 2.6) + pathSvg(`M${lx + j * lw / n - 2.4} ${26 + sk * j / n * 6}l2.4 -6l2.4 6Z`, ir) + dotSvg((lx + j * lw / n), (50 + sk * j / n * 6), 2.1, ir)).join("");
      return q + pathSvg(`M${lx} 32L${lx + lw} ${32 + sk * 6}M${lx} 70L${lx + lw} ${70 + sk * 6}`, "none", ir, 3);
    };
    if (o_) {
      o += daylight(334, 50, k, 90) + pathSvg(`M${x} 80H${x + w}L${x + w - 20} 60h-${t === "gate" ? w - 40 : 14}Z`, k("#ecdfc4", "#8b8272"));
      o += moving("swing", x, leafg(x - (t === "gate" ? 28 : 26), t === "gate" ? 28 : 26, -1));
      if (t === "gate") {
        o += moving("swing", x + w, leafg(x + w, 28, 1));
      }
    } else {
      o += moving("shut", x, leafg(x, t === "wicket" ? w : w / 2)) + (t === "gate" ? moving("shut", x + w, leafg(x + w / 2, w / 2)) : "");
    }
    for (const p of [x - 6, x + w]) {
      o += rectSvg(p - 3, 18, 12, 62, po, 1) + pathSvg(seq(7).map((j) => `M${p - 3} ${24 + j * 8}h12M${p + (j % 2 ? 3 : 6)} ${24 + j * 8}v8`).join(""), "none", mixHex(po, "#000000", 0.2), 0.8) +
        sheenSvg(p - 3, 18, 12, 62, 1, 0.25, 0.18) + rectSvg(p - 5, 14, 16, 6, mixHex(po, "#ffffff", 0.25), 1.5) + dotSvg(p + 3, 10.6, 4.2, k.n ? "#ffe08a" : mixHex(po, "#ffffff", 0.4)) +
        (k.n ? glowSvg(p + 3, 10, 15, "#ffd766", 0.8) : "");
    }
    return o;
  }
  if (t === "pet") {
    wd = k("#8f5d33", "#744a28");
    wk = mixHex(wd, "#000000", 0.3);
    o = houseFront(k) + rectSvg(290, -40, 110, 120, wd) + pathSvg([298, 312, 330, 350, 368, 384, 394].map((x_) => `M${x_} 0q2 20 0 40t0 40`).join(""), "none", mixHex(wd, "#000000", 0.13), 0.8) +
      rectSvg(306, -8, 78, 24, mixHex(wd, "#000000", 0.1), 2, `stroke="${wk}" stroke-width="1.4"`) + rectSvg(311, -6, 68, 17, mixHex(wd, "#ffffff", 0.07), 1) +
      rectSvg(288.6, 8, 3, 9, "#aab4c1", 0.6) + rectSvg(288.6, 60, 3, 9, "#aab4c1", 0.6) + rectSvg(286, -40, 5, 120, f) +
      rectSvg(399, -40, 5, 120, f);
    o += (o_ ? glowSvg(345, 52, 60, k("#fff2b8", "#9fb8ea"), k(0.8, 0.4)) : "") + rectSvg(314, 24, 62, 54, f, 8, `stroke="${g}" stroke-width="1.4"`) +
      [[319, 29], [371, 29], [319, 73], [371, 73]].map(([x_, y_]) => screwSvg(x_, y_, 1.4)).join("");
    if (o_) {
      o += outdoorsView(322, 32, 46, 40, k) + `<g transform="translate(334 38)">` + pathSvg("M-4 34q-2 -20 10 -20q14 0 14 20Z", "#5a4636") +
        dotSvg(10, 10, 9.5, "#5a4636") + pathSvg("M2 6l-1 -10l7 5ZM18 6l1 -10l-7 5Z", "#5a4636") + pathSvg("M3 3l-.6 -6l4 3ZM17 3l.6 -6l-4 3Z", "#e8a7a0") +
        dotSvg(6.6, 9, 2, "#ffe27a") + dotSvg(13.4, 9, 2, "#ffe27a") + pathSvg("M6.6 7.4v3.2M13.4 7.4v3.2", "none", "#1d1510", 1.1) +
        pathSvg("M5 14l-9 -1.4M5 15.4l-8.6 1M15 14l9 -1.4M15 15.4l8.6 1", "none", "#e8ddd0", 0.6) + rectSvg(4, 19, 12, 2.6, "#1e88e5", 1) +
        dotSvg(10, 22.4, 1.7, "#ffd257") + pathSvg("M8.6 13h2.8l-1.4 1.6Z", "#f09a9a") + "</g>" + moving("flap", 32, pathSvg("M322 32H368L374 22H316Z", k("#dff1fc", "#6483ab"), g, 1.3));
    } else {
      o += moving("drop", 32, rectSvg(322, 32, 46, 40, glassOf(k), 3, `stroke="${g}" stroke-width="1.4"`) + pathSvg("M330 60l20 -22M338 64l22 -24", "none", "#ffffff", 2, 'opacity=".7"') + rectSvg(338, 67, 14, 3, "#8d98a6", 1.5));
    }
    return o;
  }
  if (t === "trapdoor") {
    w_ = k("#b07a45", "#7d5630");
    d = mixHex(w_, "#000000", 0.3);
    o = pathSvg("M206 80q50 -16 110 -8t110 -6V80Z", k.t);
    if (o_) {
      return o + glowSvg(334, 58, 90, "#ffd766", k(0.75, 0.5), 50) + pathSvg("M276 66H392L410 82H258Z", "#3a2c1f") +
        pathSvg("M286 68H382L394 80H274Z", "#ffcf5a") + seq(3).map((i) => pathSvg(`M${318 - i * 3} ${69 + i * 4}h${32 + i * 6}`, "none", "#8a5a2a", 2.4)).join("") +
        moving("raise", 66, pathSvg("M276 66L286 10H382L392 66Z", w_, d, 1.6) + seq(1, 5).map((j) => pathSvg(`M${276 + j * 23} 66L${286 + j * 19} 10`, "none", d, 1.2)).join("") + pathSvg("M281 54h106M284 24h100", "none", mixHex(w_, "#000000", 0.22), 6) + [24, 54].flatMap((y_) => [292, 312, 356, 376].map((x_) => screwSvg(x_, y_, 1.4))).join("") + rectSvg(326, 16, 16, 4, "#dfe5eb", 2)) +
        [250, 262, 406, 416].map((x_) => tuftSvg(x_, 81, k("#4d9438", "#4f9a6c"))).join("");
    }
    return o + pathSvg("M276 58H392L412 82H256Z", k("#c9bfae", "#5a544b")) + moving("drop", 61, pathSvg("M284 61H384L401 79H267Z", w_, d, 1.6) + seq(1, 5).map((j) => pathSvg(`M${284 + j * 20} 61L${267 + j * 26.8} 79`, "none", d, 1.2)).join("") + pathSvg("M326 72q8 -7 16 0", "none", "#dfe5eb", 3) + [[290, 64], [378, 64], [278, 75], [390, 75]].map(([x_, y_]) => screwSvg(x_, y_, 1.3)).join("") + pathSvg("M286 62.6h96", "none", "#ffffff", 1, 'opacity=".3"')) +
      [246, 254, 412, 420].map((x_) => tuftSvg(x_, 81, k("#4d9438", "#4f9a6c"))).join("");
  }
  if (["window", "window_double", "window_tilt", "window_sliding", "hopper"].includes(t)) {
    if (tl) {
      return decorSvg(k, t === "window" ? "kitchen" : "bedroom") + tiltedWindow(k);
    }
    [x, w, h] = { window: [318, 54, 50], window_double: [302, 86, 50], window_tilt: [312, 66, 50], window_sliding: [290, 110, 46], hopper: [306, 78, 30] }[t];
    y = t !== "hopper" ? 12 : 10;
    o = decorSvg(k, ({ window: "kitchen", window_sliding: "office", window_tilt: "bedroom", hopper: "bathroom" }[t] ?? "d_room")) +
      (["window_double", "window_tilt"].includes(t) ? plantSvg(k, 432, undefined, 0.9) : "");
    fr = rectSvg(x - 7, y - 7, w + 14, h + 14, g, 2) + rectSvg(x - 6, y - 6, w + 12, h + 12, f, 2);
    if (!o_) {
      o += fr;
      n = ["window_double", "window_sliding"].includes(t) ? 2 : 1;
      for (const i of seq(n)) {
        o += moving(t === "hopper" ? "drop" : t === "window_sliding" && i === 0 ? "slide" : t !== "window_sliding" ? "shut" : "", t === "window_sliding" ? -w / 2 : t === "hopper" ? y + h : i ? x + w : x, glazedPane(x + i * w / n + (i ? 2 : 0), y, w / n - (n > 1 ? 2 : 0), h, k));
      }
      o += (n > 1 ? rectSvg(x + w / 2 - 2, y, 4, h, f) : "") + rectSvg(n === 1 ? x + w - 3 : x + w / 2 + 3, y + h / 2 - 6, 3, 12, "#8d98a6", 1.5);
    } else {
      o += daylight(x + w / 2, y + h / 2, k, 95) + fr + outdoorsView(x, y, w, h, k);
      if (t === "window" || t === "window_tilt") {
        o += moving("swing", x, swungLeaf(x, y - 2, y + h + 2, -30, f, g, 1.3, glassOf(k)));
      }
      if (t === "window_double") {
        o += moving("swing", x, swungLeaf(x, y - 2, y + h + 2, -27, f, g, 1.3, glassOf(k))) + moving("swing", x + w, swungLeaf(x + w, y - 2, y + h + 2, 22, f, g, 1.3, glassOf(k)));
      }
      if (t === "window_sliding") {
        o += moving("slide", -w / 2, rectSvg(x + w / 2, y, w / 2, h, k("#ffffff", "#8fb0de"), 0, 'opacity=".4"') + rectSvg(x + w / 2, y, w / 2, h, "none", 0, `stroke="${f}" stroke-width="5"`) + rectSvg(x + w / 2 + 5, y + h / 2 - 6, 3, 12, "#8d98a6", 1.5));
      }
      if (t === "hopper") {
        o += moving("tip", y + h, pathSvg(`M${x} ${y + h}L${x - 9} ${y + 12}H${x + w + 9}L${x + w} ${y + h}Z`, k("#e2f3fd", "#6c8bb5"), f, 4.5, 'opacity=".92"') + rectSvg(x + w / 2 - 7, y + 9, 14, 4, "#8d98a6", 2));
      }
    }
    return o + rectSvg(x - 13, y + h + 7, w + 26, 5, f, 1) + rectSvg(x - 13, y + h + 11, w + 26, 1.4, g) + (t !== "hopper" && y > 13 ? rectSvg(x - 9, y - 12, w + 18, 3, "#b98250", 1.5) + dotSvg(x - 10, y - 10.5, 2.4, "#8a5a34") + dotSvg(x + w + 10, y - 10.5, 2.4, "#8a5a34") : "");
  }
  if (t === "electrical_panel") {
    dk = decorSvg(k, "garage", 4, k(0.62, 0.66), [345, 38, 84, 44]);
    alarm = tripped ? dotSvg(396, 12, 10, "#e53935", 'stroke="#fff" stroke-width="2"') + rectSvg(394.8, 6.5, 2.4, 7, "#fff", 1) + dotSvg(396, 16.2, 1.4, "#fff") : "";
    if (tripped) {
      dk += glowSvg(345, 42, 95, "#e53935", 0.42);
    }
    if (o_) {
      return dk + breakers(k, tripped) + alarm;
    }
    return dk + rectSvg(292, 3, 106, 74, k("#ffffff", "#b9c1cc"), 4, 'stroke="#aab4c1" stroke-width="1.5"') + moving("shut", 300, rectSvg(300, 11, 90, 58, k("#e6eaef", "#a4afbf"), 3, 'stroke="#aab4c1" stroke-width="1"') + pathSvg("M348 18l-14 24h9l-4 20l16 -26h-10l5 -18Z", "#ef8a1a") + rectSvg(383, 34, 4, 14, "#8d98a6", 2) + sheenSvg(300, 11, 90, 58, 3, 0.28, 0.12) + seq(4).map((j) => rectSvg(306, 18 + j * 4, 14, 1.6, "#8d98a6", 0.8)).join("") + dotSvg(385, 56, 2.4, "#5b6778") + pathSvg("M385 55v2.6", "none", "#dfe5eb", 0.9)) +
      [[296, 7], [394, 7], [296, 73], [394, 73]].map(([x_, y_]) => screwSvg(x_, y_, 1.4)).join("") + alarm;
  }
  if (t === "garage") {
    return garageScene(k, o_);
  }
};
