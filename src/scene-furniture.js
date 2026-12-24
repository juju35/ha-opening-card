// ---------------------------------------------------------------------------
// The furniture of the places an opening stands in, kept quiet behind it
// ---------------------------------------------------------------------------
import { fadedIn, muted, nextId } from "./scene-kit.js";

// The furniture of each place, 230 × 80 (x 200 to 430): `{day|night}` where the two differ. Drawn in full colour here,
// muted towards the wall by decorSvg().
export const DECOR_PARTS = {
  d_hall: `<rect x="200" y="50" width="270" height="30" fill="{#f7f5ef|#46544c}"/>
    <rect x="226" y="16" width="72" height="5" fill="{#a87447|#6b4d35}" rx="1"/>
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
    <rect x="228" y="66" width="68" height="4" fill="{#c99a68|#7a5a40}" rx="1"/>
    <path d="M233 70v10M291 70v10" stroke="{#a57a4e|#5b4130}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M240 80v-5h5l6 3q2 1 2 2Z" fill="#fff" stroke="#b9c5d1" stroke-width=".7"/>
    <path d="M258 80v-5h5l6 3q2 1 2 2Z" fill="#fff" stroke="#b9c5d1" stroke-width=".7"/>
    <path d="M276 80v-9h6v5l5 2q1 1 1 2Z" fill="#7a4e30"/>
    <path d="M408 60h14l-2 20h-10Z" fill="{#5a6f8c|#3d4d63}"/>
    <path d="M412 60L410 34q2 -4 4 0" stroke="#d9574a" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M418 60V36q2 -4 4 0" stroke="#24384f" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  d_room: `<rect x="230" y="14" width="34" height="26" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.8"/>
    <path d="M232 38l10.2 -12.48l6.8 5.72l6.12 -5.2l8.5 11.96Z" fill="#8fcb9f"/>
    <circle cx="254.48" cy="21.8" r="2.86" fill="#ffc933"/>
    <rect x="228" y="56" width="40" height="24" fill="{#b98250|#5b4130}" rx="1"/>
    <rect x="226" y="53" width="44" height="4" fill="{#c99a68|#7a5a40}" rx="1"/>
    <path d="M248 58v22M238 66h4M254 66h4" stroke="{#8a5a34|#3d2b1f}" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="233" y="44" width="5" height="9" fill="#4f86c6" rx="1"/>
    <path d="M252 53q-4 -7 0 -11h5q4 4 0 11Z" fill="#e8705a"/>
    <g transform="translate(290 80)"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="{#4aa564|#2f7a4e}"/>
    <path d="M0 -10Q-5 -18 -9 -25M0 -10Q5 -17 10 -24M0 -10Q0 -22 1 -31" stroke="{#2f8048|#235e3b}" stroke-width=".8" fill="none"/>
    <path d="M-7 -11H7L5 0H-5Z" fill="{#d0744a|#8a4a2c}"/>
    <rect x="-8" y="-13" width="16" height="3.2" rx="1" fill="{#e08a5e|#9b5635}"/>
    </g>`,
  kitchen: `<rect x="226" y="6" width="20" height="22" fill="{#a6cad4|#4b6a7d}" rx="1"/>
    <rect x="228" y="8" width="16" height="18" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <circle cx="242" cy="23" r=".9" fill="#fff"/>
    <rect x="248" y="6" width="20" height="22" fill="{#a6cad4|#4b6a7d}" rx="1"/>
    <rect x="250" y="8" width="16" height="18" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <circle cx="264" cy="23" r=".9" fill="#fff"/>
    <rect x="270" y="6" width="20" height="22" fill="{#a6cad4|#4b6a7d}" rx="1"/>
    <rect x="272" y="8" width="16" height="18" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <circle cx="286" cy="23" r=".9" fill="#fff"/>
    <rect x="222" y="55" width="104" height="25" fill="{#a6cad4|#4b6a7d}"/>
    <rect x="219" y="52" width="110" height="4" fill="{#c99a68|#7a5a40}" rx="1"/>
    <rect x="226" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M233 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="251" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M258 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="276" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M283 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="301" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M308 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="277" y="59" width="22" height="20" fill="#2c3642" rx="1.5"/>
    <rect x="280" y="65" width="16" height="10" fill="#ff9d4a" rx="1"/>
    <rect x="279" y="49.5" width="18" height="2.5" fill="#20262e" rx="1"/>
    <rect x="282" y="42" width="12" height="8" fill="#e2503c" rx="1.5"/>
    <rect x="281" y="40.5" width="14" height="2.2" fill="#c23d2b" rx="1"/>
    <path d="M286 38q-2 -3 0 -5M291 38q-2 -3 0 -5" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M236 52V44q0 -4 5 -4t5 4" stroke="#8b98a8" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  office: `<rect x="224" y="56" width="100" height="4" fill="{#c99a68|#7a5a40}" rx="1"/>
    <path d="M230 60v20M318 60v20" stroke="{#a57a4e|#5b4130}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="292" y="60" width="24" height="18" fill="{#f3f5f7|#59667a}" rx="1"/>
    <path d="M300 66h8M300 72h8" stroke="#8b98a8" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="246" y="28" width="46" height="25" fill="#1c2330" rx="2"/>
    <rect x="248" y="30" width="42" height="20.5" fill="#4365b4" rx="1"/>
    <path d="M252 36h14M252 40h24M252 44h10" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>
    <rect x="265" y="53" width="8" height="3" fill="#59636f"/>
    <rect x="224" y="12" width="42" height="3" fill="{#a87447|#6b4d35}" rx="1"/>
    <rect x="228" y="2" width="5" height="10" fill="#e2574c" rx="0.6"/>
    <rect x="234" y="4" width="5" height="8" fill="#4f86c6" rx="0.6"/>
    <rect x="240" y="1" width="5" height="11" fill="#f2b03d" rx="0.6"/>
    <rect x="246" y="3" width="5" height="9" fill="#6bb04f" rx="0.6"/>
    <path d="M232 48h9v5q0 3 -3 3h-3q-3 0 -3 -3Z" fill="#ef7a5a"/>
    <path d="M241 49.5q3.5 0 0 4" stroke="#ef7a5a" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="236" y="64" width="20" height="3" fill="#24303d" rx="1.5"/>
    <path d="M246 67v10M238 79h16" stroke="#24303d" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  bedroom: `<rect x="222" y="38" width="8" height="42" fill="{#a87447|#5b4130}" rx="2"/>
    <rect x="226" y="60" width="92" height="14" fill="{#8fa8e8|#4a5a94}" rx="3"/>
    <rect x="228" y="54" width="28" height="10" fill="#fff" rx="4"/>
    <path d="M254 56h60q5 0 5 6v8h-65Z" fill="{#5f7fd8|#38488a}"/>
    <path d="M254 63q30 5 65 0" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>
    <rect x="226" y="73" width="92" height="3" fill="{#a87447|#5b4130}" rx="1"/>
    <path d="M230 76v4M315 76v4" stroke="{#8a5a34|#3d2b1f}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="236" y="12" width="34" height="22" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <circle cx="253" cy="23" r="6" fill="#c9b8ff"/>`,
  bathroom: `<path d="M224 54h76v10q0 13 -12 13h-52q-12 0 -12 -13Z" fill="{#fff|#aeb8c6}" stroke="#c3ccd6"/>
    <rect x="220" y="51" width="84" height="5" fill="{#fff|#c4cdd8}" rx="2.5" stroke="#c3ccd6" stroke-width=".8"/>
    <path d="M232 77v3M292 77v3" stroke="#8b98a8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M232 51V26q0 -5 6 -5h6" stroke="#8b98a8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M240 21h10l2 5h-14Z" fill="#8b98a8"/>
    <path d="M241 29v14M245 30v15M249 29v14" stroke="#7cc4ee" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2.5 3"/>
    <circle cx="258" cy="49" r="6" fill="#fff" opacity=".92" stroke="#cfe6f2" stroke-width=".6"/>
    <circle cx="268" cy="47" r="7" fill="#fff" opacity=".92" stroke="#cfe6f2" stroke-width=".6"/>
    <circle cx="279" cy="49" r="6" fill="#fff" opacity=".92" stroke="#cfe6f2" stroke-width=".6"/>
    <circle cx="288" cy="50" r="4" fill="#fff" opacity=".92" stroke="#cfe6f2" stroke-width=".6"/>
    <rect x="268" y="12" width="28" height="22" fill="{#cfeafb|#3c5678}" rx="10" stroke="#fff" stroke-width="1.6"/>`,
  garage: `<rect x="222" y="14" width="78" height="3" fill="{#8b98a8|#59667a}" rx="1"/>
    <rect x="226" y="4" width="11" height="10" fill="#e2574c" rx="1"/>
    <rect x="240" y="4" width="11" height="10" fill="#f2b03d" rx="1"/>
    <rect x="254" y="4" width="11" height="10" fill="#4f86c6" rx="1"/>
    <path d="M272 14V6M280 14V4M288 14V7" stroke="#59636f" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="270" y="2" width="5" height="5" fill="#59636f" rx="1"/>
    <g transform="translate(218 80) scale(0.92)"><ellipse cx="52" cy="0" rx="54" ry="2.4" fill="#000" opacity=".28"/>
    <path d="{|M101 -17L142 -14V-1L103 -12Z" fill="#ffe9a8"/>
    <path d="}M14 -37.5H53" fill="none" stroke="{#5a6673|#8b98a8}" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M18 -37.5v2M49 -37.5v2" stroke="{#5a6673|#8b98a8}" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M2 -8Q0 -9 .6 -13L2 -21Q2.5 -24 5 -26L10.5 -33.5Q12 -35.8 15.5 -36H50Q55 -36 59 -33L72.5 -23.5Q90 -22 97.5 -18.5Q102.5 -16 103 -11.5L103.2 -8Q103.2 -5.5 100.5 -5.5H4.5Q2 -5.5 2 -8Z" fill="{#3079b7|#2b6299}"/>
    <path d="M8.5 -24L13.5 -31.8Q14.3 -33 16 -33H28.5V-23.5H9.5Q8 -23.5 8.5 -24ZM30.8 -33H46.5V-23.5H30.8ZM48.8 -33H50.5Q54 -33 56.5 -31.2L66.5 -24Q66.8 -23.5 66 -23.5H48.8Z" fill="{#bad8ee|#ecc985}"/>
    <path d="M15 -33h5l-4 9.5h-5.5ZM37 -33h4.5l-4 9.5H33ZM53 -32.7l3.5 1.6l-3 7.6h-4Z" fill="#fff" opacity=".35"/>
    <path d="M4 -20.5Q50 -22.5 97 -17" stroke="#fff" stroke-width="0.9" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/>
    <path d="M29.6 -23.5V-8M47.7 -23.5V-7.5M66 -23Q68 -16 66 -7.5" stroke="#08233f" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>
    <rect x="33" y="-19.3" width="5" height="1.5" fill="{#dfe9f2|#b9c7d6}" rx="0.7"/>
    <rect x="51" y="-19.3" width="5" height="1.5" fill="{#dfe9f2|#b9c7d6}" rx="0.7"/>
    <path d="M63 -25.5q4.5 -1.5 5 1.5q0 1.5 -1.5 1.5h-3.5Z" fill="{#164f86|#173e69}"/>
    <path d="M3 -10H101.5Q103.2 -9 103.2 -7.5Q103 -4.5 100 -4.5H5Q2 -4.5 2 -7.5Z" fill="#2a323c"/>
    <path d="M9 -5a11 11 0 0 1 22 0ZM73 -5a11 11 0 0 1 22 0Z" fill="#12171d"/>
    <path d="M94.5 -19.5q5.5 1.8 7.3 5.2l-7.8 -1.3q-2 -2.5 .5 -3.9Z" fill="{#fffbe6|#fff2b8}"/>
    <path d="M2 -21l4.5 .3q.8 2.7 -1.3 4l-4 .2Z" fill="#e5383b"/>
    <circle cx="20" cy="-8.5" r="8.5" fill="#1b2027"/>
    <circle cx="20" cy="-8.5" r="5.7" fill="{#d3dae1|#a3aebb}"/>
    <circle cx="20" cy="-8.5" r="4.6" fill="#4b5560"/>
    <rect x="19.1" y="-13.6" width="1.8" height="5" rx=".7" fill="{#e8edf1|#b9c3ce}" transform="rotate(0 20 -8.5)"/>
    <rect x="19.1" y="-13.6" width="1.8" height="5" rx=".7" fill="{#e8edf1|#b9c3ce}" transform="rotate(72 20 -8.5)"/>
    <rect x="19.1" y="-13.6" width="1.8" height="5" rx=".7" fill="{#e8edf1|#b9c3ce}" transform="rotate(144 20 -8.5)"/>
    <rect x="19.1" y="-13.6" width="1.8" height="5" rx=".7" fill="{#e8edf1|#b9c3ce}" transform="rotate(216 20 -8.5)"/>
    <rect x="19.1" y="-13.6" width="1.8" height="5" rx=".7" fill="{#e8edf1|#b9c3ce}" transform="rotate(288 20 -8.5)"/>
    <circle cx="20" cy="-8.5" r="1.5" fill="#59636f"/>
    <circle cx="84" cy="-8.5" r="8.5" fill="#1b2027"/>
    <circle cx="84" cy="-8.5" r="5.7" fill="{#d3dae1|#a3aebb}"/>
    <circle cx="84" cy="-8.5" r="4.6" fill="#4b5560"/>
    <rect x="83.1" y="-13.6" width="1.8" height="5" rx=".7" fill="{#e8edf1|#b9c3ce}" transform="rotate(0 84 -8.5)"/>
    <rect x="83.1" y="-13.6" width="1.8" height="5" rx=".7" fill="{#e8edf1|#b9c3ce}" transform="rotate(72 84 -8.5)"/>
    <rect x="83.1" y="-13.6" width="1.8" height="5" rx=".7" fill="{#e8edf1|#b9c3ce}" transform="rotate(144 84 -8.5)"/>
    <rect x="83.1" y="-13.6" width="1.8" height="5" rx=".7" fill="{#e8edf1|#b9c3ce}" transform="rotate(216 84 -8.5)"/>
    <rect x="83.1" y="-13.6" width="1.8" height="5" rx=".7" fill="{#e8edf1|#b9c3ce}" transform="rotate(288 84 -8.5)"/>
    <circle cx="84" cy="-8.5" r="1.5" fill="#59636f"/>
    </g><path d="M322 80V52M328 80V56" stroke="#8b98a8" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M316 52h12l-2 -8h-8Z" fill="#8b98a8"/>`,
};

// The furniture of a place, muted, fading in after the text (`fade`), with a clearing behind the subject (`clear`:
// x, y and the two radii).
export const decorSvg = (k, name, dx = 0, m = undefined, clear = [344, 36, 82, 38], fade = true) => {
  const parts = DECOR_PARTS[name].replace(/\{([^{}|]*)\|([^{}|]*)\}/g, k("$1", "$2"));
  let g = `<g transform="translate(${dx} 0)">${muted(k, parts, m ?? undefined)}</g>`;
  if (fade) g = fadedIn(g);
  if (!clear) return g;
  const id = nextId();
  const [x, y, rx, ry] = clear;
  return `${g}<radialGradient id="${id}"><stop offset="0" stop-color="${k.wall}" stop-opacity=".95"/><stop offset=".62" stop-color="${k.wall}" stop-opacity=".8"/><stop offset="1" stop-color="${k.wall}" stop-opacity="0"/></radialGradient><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
};
