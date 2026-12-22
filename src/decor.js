// ---------------------------------------------------------------------------
// The banner's decor, behind the picture of the opening: 230 × 80 (x 200 to 430), drawn from the right edge and
// fading in after the text. A hall with its coats, a living room, a garden, or the front of the house. No ids, so
// that two cards on a page never share one.
// ---------------------------------------------------------------------------

// The decor each kind of opening stands in. A list of openings, of every kind, stands on the front of the house.
export const DECORS = {
  entry: "hall",
  interior: "hall",
  electrical_panel: "hall",
  french_single: "room",
  french: "room",
  sliding: "room",
  window: "room",
  window_double: "room",
  window_tilt: "room",
  window_sliding: "room",
  hopper: "room",
  gate: "garden",
  wicket: "garden",
  trapdoor: "garden",
  garage: "house",
  pet: "house",
};

const decorSky = (k, night) => `${night ? `<circle cx="290" cy="16" r="19.5" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k("0.26", "0.14")}"/><circle cx="290" cy="16" r="6.5" fill="#f1ecd2"/><g fill="#d6cfae" opacity=".8"><circle cx="288" cy="14.5" r="1.56"/><circle cx="292.2" cy="17.4" r="1.95"/><circle cx="289.4" cy="19.4" r="0.97"/></g>` : `<circle cx="290" cy="16" r="22.5" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k("0.26", "0.14")}"/><circle cx="290" cy="16" r="7.5" fill="#ffb400"/>`}
    <g transform="translate(238 18) scale(0.65)"><g fill="${k("#e7f0f9", "#485c7e")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="${k("1", "0.22")}"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${k("#b7cfe6", "#2c3c5b")}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g>`;
const decorHedge = (k) => `<path d="M0 58q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0V74H0Z" fill="${k("#4f9c45", "#26533d")}"/>
    <rect x="200" y="72" width="230" height="8" fill="${k("#8fd069", "#2f6a44")}"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${200 + i * 28} 72h14l-6 8h-14Z" fill="${k("#77c152", "#285c3b")}"/>`).join("")}`;
// The house's front, its boards and a bush at its corner; from `x` to the right edge.
const decorFront = (k, x) => `<rect x="${x}" y="0" width="${430 - x}" height="80" fill="${k("#f3e4cc", "#4b443b")}"/>
    <path d="${Array.from({ length: 9 }, (_, i) => `M${x} ${8 + i * 8}H430`).join("")}" stroke="${k("#dcc8a8", "#3c362f")}" stroke-width="1"/>
    <rect x="${x}" y="0" width="4" height="80" fill="${k("#fff", "#8b95a6")}"/>
    <g transform="translate(${x - 4} 80) scale(1.2)" fill="${k("#73b22f", "#2b5539")}"><circle cx="-6" cy="-3.5" r="4.5"/><circle cx="0" cy="-6" r="5.5"/><circle cx="6" cy="-3.5" r="4.5"/><rect x="-10" y="-4" width="20" height="4"/></g>`;
const DECOR_ART = {
  hall: (k) => `<rect x="200" y="50" width="230" height="30" fill="${k("#f7f5ef", "#46544c")}"/>
    <rect x="226" y="16" width="72" height="5" fill="${k("#a87447", "#6b4d35")}" rx="1"/>
    <path d="M233 21v4q0 2 2 2" stroke="#59636f" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M247.5 21v4q0 2 2 2" stroke="#59636f" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M262 21v4q0 2 2 2" stroke="#59636f" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M276.5 21v4q0 2 2 2" stroke="#59636f" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M291 21v4q0 2 2 2" stroke="#59636f" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M228 26q6 -4 12 0l4 28h-20Z" fill="#d9574a"/>
    <path d="M234 25v28" stroke="#a93d32" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M243 27q5 -3 10 0l3 22h-16Z" fill="#3f7fd0"/>
    <path d="M264 26l8 0l-1 10h-6Z" fill="#f2b03d"/>
    <path d="M268 27V22" stroke="#59636f" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M284 24q8 10 2 26q-6 -14 -2 -26" stroke="#8f6bd0" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="228" y="66" width="68" height="4" fill="${k("#c99a68", "#7a5a40")}" rx="1"/>
    <path d="M233 70v10M291 70v10" stroke="${k("#a57a4e", "#5b4130")}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M240 80v-5h5l6 3q2 1 2 2Z" fill="#fff" stroke="#b9c5d1" stroke-width=".7"/>
    <path d="M258 80v-5h5l6 3q2 1 2 2Z" fill="#fff" stroke="#b9c5d1" stroke-width=".7"/>
    <path d="M276 80v-9h6v5l5 2q1 1 1 2Z" fill="#7a4e30"/>
    <path d="M408 60h14l-2 20h-10Z" fill="${k("#5a6f8c", "#3d4d63")}"/>
    <path d="M412 60L410 34q2 -4 4 0" stroke="#d9574a" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M418 60V36q2 -4 4 0" stroke="#24384f" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  room: (k) => `<rect x="230" y="14" width="34" height="26" fill="${k("#fff", "#8b95a6")}" rx="1" stroke="#c99a68" stroke-width="1.8"/>
    <path d="M232 38l10.2 -12.48l6.8 5.72l6.12 -5.2l8.5 11.96Z" fill="#8fcb9f"/>
    <circle cx="254.48" cy="21.8" r="2.86" fill="#ffc933"/>
    <rect x="228" y="56" width="40" height="24" fill="${k("#b98250", "#5b4130")}" rx="1"/>
    <rect x="226" y="53" width="44" height="4" fill="${k("#c99a68", "#7a5a40")}" rx="1"/>
    <path d="M248 58v22M238 66h4M254 66h4" stroke="${k("#8a5a34", "#3d2b1f")}" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="233" y="44" width="5" height="9" fill="#4f86c6" rx="1"/>
    <path d="M252 53q-4 -7 0 -11h5q4 4 0 11Z" fill="#e8705a"/>
    <g transform="translate(290 80)"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="${k("#4aa564", "#2f7a4e")}"/><path d="M0 -10Q-5 -18 -9 -25M0 -10Q5 -17 10 -24M0 -10Q0 -22 1 -31" stroke="${k("#2f8048", "#235e3b")}" stroke-width=".8" fill="none"/><path d="M-7 -11H7L5 0H-5Z" fill="${k("#d0744a", "#8a4a2c")}"/><rect x="-8" y="-13" width="16" height="3.2" rx="1" fill="${k("#e08a5e", "#9b5635")}"/></g>`,
  garden: (k, night) => `${decorSky(k, night)}
    ${decorHedge(k)}
    <path d="M222 80v-4" stroke="${k("#4d9438", "#3d7a55")}" stroke-width=".8"/>
    <circle cx="222" cy="75.4" r="1.5" fill="#ff6f91" opacity="${k("1", "0.6")}"/>
    <circle cx="222" cy="75.4" r=".55" fill="#fff3b0"/>
    <path d="M228 81v-4" stroke="${k("#4d9438", "#3d7a55")}" stroke-width=".8"/>
    <circle cx="228" cy="76.4" r="1.5" fill="#ffd166" opacity="${k("1", "0.6")}"/>
    <circle cx="228" cy="76.4" r=".55" fill="#fff3b0"/>
    <path d="M234 80v-4" stroke="${k("#4d9438", "#3d7a55")}" stroke-width=".8"/>
    <circle cx="234" cy="75.4" r="1.5" fill="#b48cff" opacity="${k("1", "0.6")}"/>
    <circle cx="234" cy="75.4" r=".55" fill="#fff3b0"/>`,
  house: (k, night) => `${decorSky(k, night)}
    ${decorHedge(k)}
    ${decorFront(k, 300)}`,
  street: (k, night) => `${decorSky(k, night)}
    ${decorHedge(k)}
    ${decorFront(k, 226)}`,
};
export const decorSvg = (decor, night) =>
  `<svg class="decor" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">${DECOR_ART[decor]((day, dark) => (night ? dark : day), night)}</svg>`;

// What is seen through an opening of the house from inside, in its frame at (x, y): the sky, the sun or the moon, the
// lawn and a path.
export const outdoorsSvg = (x, y, w, h, night) => {
  const k = (day, dark) => (night ? dark : day);
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 40 60" preserveAspectRatio="xMidYMax slice">
    <rect x="-60" y="-20" width="160" height="80" fill="${k("#bae0f8", "#243a5e")}"/>
    <circle cx="28" cy="20" r="9" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k(".3", ".14")}"/><circle cx="28" cy="20" r="4" fill="${k("#ffb91f", "#f1ecd2")}"/>
    <g fill="${k("#fff", "#485c7e")}"><circle cx="9" cy="25" r="3"/><circle cx="13" cy="23" r="4"/><circle cx="17" cy="25.5" r="2.8"/><rect x="6" y="25" width="14" height="3.3" rx="1.6"/></g>
    <path d="M-60 44q50 -8 100 -3t60 -2V60H-60Z" fill="${k("#8ccb6d", "#23503f")}"/><path d="M12 60l6 -18h5l9 18Z" fill="${k("#e5d8bf", "#8b8272")}"/>
  </svg>`;
};

// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".decor")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};
