// ---------------------------------------------------------------------------
// The banner of an opening: its wall, its floor and its picture
// ---------------------------------------------------------------------------
import { WALLS, countIds, floorSvg, scenePalette, wallSvg } from "./scene-kit.js";
import { houseFront, openingScene } from "./scene-openings.js";
import { ROOM_STYLE, roomTypeOf } from "./room-scene.js";

// Where each kind of opening stands. A list of openings, of every kind, stands on the front of the house.
export const PLACES = {
  entry: "entry",
  interior: "warm",
  electrical_panel: "garage",
  french_single: "warm",
  french: "warm",
  sliding: "warm",
  window: "warm",
  window_double: "warm",
  window_tilt: "warm",
  window_sliding: "warm",
  hopper: "bathroom",
  gate: "sky",
  wicket: "sky",
  trapdoor: "sky",
  garage: "road",
  pet: "front",
};

// The room asked for (`room_type`) behind an opening of this kind: what is seen from outdoors stays there, but on a plain wall.
export const roomBehind = (config, type) => {
  const room = roomTypeOf(config);
  return room === "none" || !["sky", "road", "front"].includes(PLACES[type]) ? room : null;
};

// The outline of each opening (left, right, top, bottom), where the vibration marks stand on either side.
export const EDGES = {
  entry: [317, 385, 8, 80],
  interior: [317, 385, 8, 80],
  electrical_panel: [292, 398, 3, 77],
  french_single: [317, 385, 8, 80],
  french: [293, 401, 8, 80],
  sliding: [284, 408, 7, 80],
  window: [305, 385, 5, 74],
  window_double: [289, 401, 5, 74],
  window_tilt: [299, 391, 5, 74],
  window_sliding: [277, 413, 5, 70],
  hopper: [293, 397, 3, 52],
  gate: [273, 395, 14, 80],
  wicket: [299, 369, 14, 80],
  trapdoor: [256, 412, 56, 82],
  garage: [250, 426, 20, 80],
  pet: [314, 376, 24, 78],
};
const shakeMarks = (type) => {
  const [l, r, top, bottom] = EDGES[type];
  const y = (top + bottom) / 2;
  const arc = (x, dir, h) => `<path d="M${x} ${y - h}q${dir * h * 0.55} ${h} 0 ${h * 2}"/>`;
  return `<g class="vibm">${arc(l - 5, -1, 6)}${arc(l - 11, -1, 10)}${arc(r + 5, 1, 6)}${arc(r + 11, 1, 10)}</g>`;
};

// A scene is drawn once for each state it is shown in: the cards are redrawn at every state change of the house.
const drawn = new Map();
const once = (layer, key, draw) => {
  if (!drawn.has(key)) {
    countIds(layer);
    // Half a hundredth of a pixel is enough.
    drawn.set(key, draw().replace(/-?\d*\.\d{3,}/g, (v) => String(Number(Number(v).toFixed(2)))));
  }
  return drawn.get(key);
};

// The wall and the floor, over the whole width of the card.
export const wallsSvg = (place, night) =>
  once("w", `${place} ${night}`, () => {
    const k = scenePalette(WALLS[place], night);
    return `<svg class="walls" width="100%" height="90" aria-hidden="true" focusable="false"><svg x="100%" overflow="visible"><g transform="translate(-456 0)">${wallSvg(k, place)}${floorSvg(k, place)}</g></svg></svg>`;
  });

// The picture over them. `moved`: the opening has just changed under the user's eyes, its leaf travels to its new place.
// `bare`: without its furniture, another room being drawn behind.
export const sceneSvg = (type, pos, night, { tripped = false, vibrating = false, moved = false, bare = false } = {}) => {
  const kind = type in PLACES ? type : "entry";
  const art = once("s", `${kind} ${pos} ${night} ${tripped} ${bare}`, () => openingScene(scenePalette(WALLS[PLACES[kind]], night), kind, pos, tripped, bare));
  const cls = `scene sc-${kind} ${pos}${["open", "tilt"].includes(pos) ? " ajar" : ""}${tripped ? " tripped" : ""}${vibrating ? " vib" : ""}${moved ? " moved" : ""}`;
  return `<svg class="${cls}" viewBox="200 -30 256 120" aria-hidden="true" focusable="false">${art}${vibrating ? shakeMarks(kind) : ""}</svg>`;
};

// The front of the house, behind the pictures of a list.
export const frontSvg = (night) =>
  `<svg class="scene" viewBox="200 -30 256 120" aria-hidden="true" focusable="false">${once("h", `house ${night}`, () => houseFront(scenePalette(WALLS.front, night), false))}</svg>`;

// The scene fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the scene. `limit`: the share of the scene the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const to = Math.round(Math.min(Math.max(end - box.left + 14, 34), box.width * limit));
  banner.style.setProperty("--sf0", `${Math.max(0, to - 34)}px`);
  banner.style.setProperty("--sf1", `${to}px`);
};

export const BANNER_SCENE_STYLE = `${ROOM_STYLE}
  .walls { position: absolute; inset: 0; pointer-events: none; }
  /* The scene fades in after the text; --k is its scale on a narrow card. It stands on the floor's edge. */
  .scene { position: absolute; right: 0; bottom: calc(var(--g) * (1 - var(--k, 1))); width: calc(256px * var(--k, 1)); height: calc(120px * var(--k, 1)); overflow: hidden; pointer-events: none;
           -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); }
  /* Leaves swing on their hinge (scaleX), flaps and sashes lift (scaleY), panels slide: the movement is played when the
     opening changes, then an open leaf stirs in the draught. A garage door stays still. */
  .mv { transform-box: view-box; transform-origin: var(--at) 50%; }
  .mv.tip, .mv.flap, .mv.raise, .mv.drop, .mv.roll, .mv.unroll { transform-origin: 50% var(--at); }
  .mv.roll { transform: scaleY(0); }
  .ajar .swing { animation: sc-sway 3.2s ease-in-out infinite alternate; }
  .ajar .tip { animation: sc-tip 3.2s ease-in-out infinite alternate; }
  .ajar .flap { animation: sc-flap 1.6s ease-in-out infinite alternate; }
  .moved .shut { animation: sc-shut .7s cubic-bezier(.4, 0, .2, 1); }
  .moved .drop { animation: sc-drop .7s cubic-bezier(.4, 0, .2, 1); }
  .moved .slide { animation: sc-slide .7s cubic-bezier(.4, 0, .2, 1); }
  .moved .raise { animation: sc-raise .7s cubic-bezier(.4, 0, .2, 1); }
  .moved .roll { animation: sc-roll 1.6s ease-in-out; }
  .moved .unroll { animation: sc-unroll 1.6s ease-in-out; }
  .moved.ajar .swing { animation: sc-swing .7s cubic-bezier(.4, 0, .2, 1), sc-sway 3.2s ease-in-out .7s infinite alternate; }
  .moved.ajar .tip { animation: sc-tipped .7s cubic-bezier(.4, 0, .2, 1), sc-tip 3.2s ease-in-out .7s infinite alternate; }
  .moved.ajar .flap { animation: sc-lift .7s cubic-bezier(.4, 0, .2, 1), sc-flap 1.6s ease-in-out .7s infinite alternate; }
  @keyframes sc-sway { to { transform: scaleX(.9); } }
  @keyframes sc-tip { to { transform: scaleY(.97); } }
  @keyframes sc-flap { to { transform: scaleY(.3); } }
  @keyframes sc-swing { from { transform: scaleX(-1.5); } }
  @keyframes sc-shut { from { transform: scaleX(-.5); } }
  @keyframes sc-drop { from { transform: scaleY(-.3); } }
  @keyframes sc-lift { from { transform: scaleY(-3); } }
  @keyframes sc-raise { from { transform: scaleY(-.3); } }
  @keyframes sc-tipped { from { transform: scale(.94, .9); } }
  @keyframes sc-slide { from { transform: translateX(calc(var(--at) * var(--way, -1))); } }
  .ajar .slide { --way: 1; }
  @keyframes sc-roll { from { transform: scaleY(1); } }
  @keyframes sc-unroll { from { transform: scaleY(0); } }
  /* A vibration: a closed leaf trembles in short bursts (an open one already stirs), the marks pulse with them;
     one cycle every 2 s, the length of the GIF, so that it loops without a jump. */
  .scene .vibm { fill: none; stroke: var(--oc-warn, #ffa600); stroke-width: 2.4; stroke-linecap: round; animation: op-vibm 2s ease-out infinite; }
  .scene.vib:not(.ajar) .mv { animation: op-shake 2s linear infinite; }
`;
