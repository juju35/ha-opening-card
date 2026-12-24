// ---------------------------------------------------------------------------
// The furniture of the rooms, kept quiet behind the subject
// ---------------------------------------------------------------------------
import { fadedIn, muted } from "./scene-kit.js";

// Its drawing: `{day|night}` where the two differ. In full colour here, muted towards the wall by decorSvg(). The same
// rooms are drawn by the other ha-* cards.
export const DECOR_PARTS = {
  entry: `<g transform="translate(-744 0)">
    <path d="M1060 0 V4" stroke="{#8b95a5|#7a849a}" stroke-width="1.2"/>
    <path d="M1051 11 Q1060 0 1069 11Z" fill="{#bfc5cf|#5d6479}"/>
    <path d="M968 30 H1032" stroke="{#a9875e|#5a4632}" stroke-width="3"/>
    <circle cx="976" cy="33" r="1.8" fill="{#8b93a1|#798295}"/>
    <circle cx="994" cy="33" r="1.8" fill="{#8b93a1|#798295}"/>
    <circle cx="1012" cy="33" r="1.8" fill="{#8b93a1|#798295}"/>
    <circle cx="1028" cy="33" r="1.8" fill="{#8b93a1|#798295}"/>
    <path d="M974 34 Q968 46 970 62 H980 Q980 46 976 34Z" fill="{#bf2b2b|#f06a6a}" opacity="0.7"/>
    <path d="M992 34 Q988 44 990 56 H998 Q998 44 994 34Z" fill="{#2459bd|#79a6f6}" opacity="0.75"/>
    <path d="M1010 34 Q1004 40 1006 50 H1018 Q1020 40 1012 34Z" fill="{#9a5a00|#f0a43a}" opacity="0.7"/>
    <rect x="966" y="64" width="70" height="5" rx="1" fill="{#a48764|#5e4c3b}"/>
    <rect x="970" y="69" width="62" height="7" fill="{#a48764|#5e4c3b}" opacity="0.5"/>
    <path d="M974 76 h10 v-3 q-6 0 -8 -3 h-2z M990 76 h10 v-3 q-6 0 -8 -3 h-2z" fill="{#464c5a|#1e2126}"/>
    <path d="M1012 76 h12 v-4 q-7 0 -9 -2 h-3z" fill="{#2459bd|#79a6f6}" opacity="0.8"/>
    <ellipse cx="1080" cy="38" rx="13" ry="18" fill="{#bfcad8|#50586a}" stroke="{#a9875e|#5a4632}" stroke-width="2.5"/>
    <path d="M1074 30 l8 -6 M1074 38 l12 -10" stroke="#fff" stroke-width="1.2" opacity="0.6"/>
    <rect x="1110" y="34" width="22" height="12" rx="2" fill="{#a48764|#5e4c3b}"/>
    <path d="M1115 46 v5 M1121 46 v6 M1127 46 v4" stroke="{#9a5a00|#f0a43a}" stroke-width="1.6"/>
    <rect x="1158" y="18" width="62" height="62" rx="2" fill="{#a48764|#5e4c3b}"/>
    <rect x="1162" y="22" width="54" height="58" fill="#03b19f"/>
    <rect x="1170" y="28" width="38" height="20" rx="2" fill="{#bcdcf5|#16223a}"/>
    <path d="M1189 28 V48" stroke="{#a7b1bf|#232838}" stroke-width="2"/>
    <rect x="1164" y="80" width="50" height="4" rx="1.5" fill="{#ec802b|#b56122}"/></g>`,
  bathroom: `<g transform="translate(-780 0)">
    <path d="M1140 0 V6" stroke="{#8b95a5|#7a849a}" stroke-width="1.2"/>
    <path d="M1131 13 Q1140 2 1149 13Z" fill="{#bfc5cf|#5d6479}"/>
    <circle cx="980" cy="22" r="9" fill="{#e6e5e1|#42495a}" stroke="{#8b95a5|#7a849a}"/>
    <g>
    <path d="M980 22 L980 15 A7 7 0 0 1 985 17Z M980 22 L987 22 A7 7 0 0 1 985 27Z M980 22 L980 29 A7 7 0 0 1 975 27Z M980 22 L973 22 A7 7 0 0 1 975 17Z" fill="{#8b93a1|#798295}"/></g>
    <g transform="translate(748 -10) scale(1.15)">
    <path d="M224 54h76v10q0 13 -12 13h-52q-12 0 -12 -13Z" fill="{#fff|#aeb8c6}" stroke="#c3ccd6"/>
    <rect x="220" y="51" width="84" height="5" fill="{#fff|#c4cdd8}" rx="2.5" stroke="#c3ccd6" stroke-width="0.8"/>
    <path d="M232 77v3M292 77v3" stroke="#8b98a8" stroke-width="3" stroke-linecap="round"/>
    <path d="M232 51V26q0 -5 6 -5h6" stroke="#8b98a8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M240 21h10l2 5h-14Z" fill="#8b98a8"/>
    <path d="M241 29v14M245 30v15M249 29v14" stroke="#7cc4ee" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2.5 3"/>
    <g fill="#fff" opacity="0.92" stroke="#cfe6f2" stroke-width="0.6">
    <circle cx="258" cy="49" r="6"/>
    <circle cx="268" cy="47" r="7"/>
    <circle cx="279" cy="49" r="6"/>
    <circle cx="288" cy="50" r="4"/></g></g>
    <ellipse cx="1180" cy="34" rx="16" ry="20" fill="{#bfcad8|#50586a}" stroke="{#8b95a5|#7a849a}" stroke-width="1.5"/>
    <path d="M1172 26 l8 -6 M1172 34 l12 -10" stroke="#fff" stroke-width="1.4" opacity="0.6"/>
    <rect x="1156" y="58" width="48" height="5" rx="2" fill="{#ededed|#bec4ce}" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1180 58 V53 H1186" fill="none" stroke="{#8b95a5|#7a849a}" stroke-width="2"/>
    <rect x="1160" y="63" width="40" height="15" rx="2" fill="{#a48764|#5e4c3b}"/>
    <path d="M1180 63 V78" stroke="{#e4e8ee|#1f232b}" stroke-width="1"/>
    <path d="M1226 40 H1256" stroke="{#8b95a5|#7a849a}" stroke-width="2"/>
    <rect x="1230" y="40" width="22" height="26" rx="2" fill="{#65b1bf|#376f79}"/>
    <path d="M1230 60 H1252" stroke="#fff" stroke-width="1.5" opacity="0.6"/></g>`,
  garage: `<g transform="translate(-852 0)">
    <path d="M1110 0 V4" stroke="{#8b95a5|#7a849a}" stroke-width="1.2"/>
    <path d="M1101 11 Q1110 0 1119 11Z" fill="{#bfc5cf|#5d6479}"/>
    <rect x="968" y="56" width="84" height="5" rx="1" fill="{#a48764|#5e4c3b}"/>
    <g transform="translate(1080 79) scale(2.1)">
    <path d="M0 -6 Q1 -11 8 -12 L14 -16 H26 L33 -12 Q40 -11 40 -6 V-2 H0Z" fill="{#9aa7ba|#5e6b80}"/>
    <path d="M15 -15 H25 L30 -12 H11Z" fill="{#c9d6e6|#4a5368}"/>
    <circle cx="9" cy="-2" r="3.4" fill="{#3a3f47|#0f1115}"/>
    <circle cx="31" cy="-2" r="3.4" fill="{#3a3f47|#0f1115}"/>
    <g fill="{#c9d6e6|#4a5368}">
    <circle cx="9" cy="-2" r="1.7"/>
    <circle cx="31" cy="-2" r="1.7"/></g>
    <path d="M20 -15V-3 M12 -4H28 M16 -10H18 M25 -10H27" stroke="{#3a3f47|#0f1115}" stroke-width=".65" opacity=".45"/>
    <path d="M1 -7H4" stroke="#fd897c" stroke-width="1.4"/>
    <path d="M36 -7H39" stroke="#fff4cc" stroke-width="1.4"/>
    <path d="M2 -9Q8 -11 14 -11H32L37 -9 M13 -5H27 M15 -14l-2 2 M16 -14l-2 2 M23 -14l-2 2" fill="none" stroke="#fff" stroke-width=".55" opacity=".62"/>
    <path d="M11 -11L13 -7V-4 M30 -11L28 -7V-4 M1 -4H5 M35 -4H39 M5 -2a4 4 0 0 1 8 0 M27 -2a4 4 0 0 1 8 0" fill="none" stroke="{#3a3f47|#0f1115}" stroke-width=".55" opacity=".62"/>
    <g stroke="{#3a3f47|#0f1115}" stroke-width=".4">
    <path d="M9 -3.7v3.4 M7.5 -2.9l3 1.8 M7.5 -1.1l3 -1.8 M31 -3.7v3.4 M29.5 -2.9l3 1.8 M29.5 -1.1l3 -1.8"/></g>
    <path d="M28 -11h2" stroke="{#3a3f47|#0f1115}" stroke-linecap="round"/></g>
    <rect x="1206" y="14" width="96" height="66" fill="{#464c5a|#1e2126}"/>
    <rect x="1212" y="18" width="84" height="62" fill="{#bcdcf5|#16223a}"/>
    <rect x="1212" y="66" width="84" height="14" fill="{#86a97b|#3d4a3f}"/>
    <rect x="1204" y="12" width="100" height="4" fill="{#8b93a1|#798295}"/>
    <circle cx="1310" cy="22" r="2.4" fill="{#2459bd|#79a6f6}"/></g>`,
};

// The furniture of a room, muted, fading in after the text. `right`: where it stops, so that nothing shows behind what stands there.
export const decorSvg = (k, name, right = 456) => {
  const parts = DECOR_PARTS[name].replace(/\{([^{}|]*)\|([^{}|]*)\}/g, k("$1", "$2"));
  return fadedIn(muted(k, `<svg x="150" y="-30" width="${right - 150}" height="130" viewBox="150 -30 ${right - 150} 130">${parts}</svg>`, k(0.34, 0.38)));
};
