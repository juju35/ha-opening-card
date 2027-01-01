// ---------------------------------------------------------------------------
// opening-overview-card: every door and window
// ---------------------------------------------------------------------------
import { ALL_TYPES } from "./opening-types.js";
import { ICONS, svgIcon, typeIcon } from "./icons.js";
import { esc, t } from "./strings.js";
import { STRINGS } from "./i18n/strings.js";
import { OPTION_KEYS, SORTS, autoEntities, byStatus, isAjar, itemOf, sortItems, statusOf } from "./states.js";
import { dayOf, startOfDay } from "./durations.js";
import { fitScene, frontSvg, wallsSvg } from "./banner-scene.js";
import { SCENE_STYLE, openingSvg } from "./illustrations.js";
import { BANNER_STYLE, FILTER_STYLE } from "./styles.js";
import { ROOM_TYPES, fitRoom, roomBackdrop, roomTypeOf } from "./room-scene.js";
import { TICK_MS } from "./clicks-elsewhere.js";
import { OvCard, ovPatch } from "./overview-base.js";
import { ovEditor } from "./overview-editor.js";
import { VIEW_FIELDS } from "./visual-editors.js";

export const FILTERS = ["all", "open", "unlocked", "alert"];
export const FILTER_CLS = { all: "", open: "active", unlocked: "warn", alert: "crit" };
// default_tab and default_filter (#22): the view and the filter the overview opens on; the option's value of each.
export const TAB_VALUES = { openings: "list", log: "journal" };
export const FILTER_VALUES = { all: "all", open: "open", unlocked: "unlocked", alerts: "alert" };
// Fewer openings are all seen at once: no filter then, unless the card opens on one.
export const FILTERS_FROM = 7;
// So many openings at most take the whole row while they are open.
export const LARGE_MAX = 4;
// The overview's `columns` option: a whole number from 1 to 6, or null (two columns, the default).
export const gridColumns = (v) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 1 ? Math.min(n, 6) : null;
};
export const matches = (it, f) =>
  f === "all" || (f === "open" && isAjar(it.pos)) || (f === "unlocked" && it.lockState === "unlocked") || (f === "alert" && (it.st.alert || it.st.cls === "crit"));

const TONES = { crit: "var(--oc-crit)", active: "var(--oc-active)", warn: "var(--oc-warn)", ok: "var(--oc-ok)", idle: "var(--oc-idle)" };
const DAY_MS = 86400000;
const OWN_WORDS = { ov_title: "openings", ov_none: "none_found" };

export class OpeningOverviewCard extends OvCard {
  static tag = "opening-overview-card";
  static full = "opening-card";
  static defaults = { illustration: true, animations: true, illustration_theme: "auto", room_type: "default", columns: 2, open_alert: 10, include_covers: true, show_journal: true, show_history: true, confirm: true, default_tab: "openings", default_filter: "all" };
  static styles = `
    :host { --oc-ok: var(--success-color, #43a047); --oc-warn: var(--warning-color, #ffa600); --oc-crit: var(--error-color, #db4437);
            --oc-idle: var(--secondary-text-color, #9e9e9e); --oc-active: var(--info-color, #039be5); --oc-accent: #9a6a3a; }
    .active { --c: var(--oc-active); } .warn { --c: var(--oc-warn); } .crit { --c: var(--oc-crit); }
    .active, .warn, .crit { --ink: color-mix(in srgb, var(--c) 45%, var(--primary-text-color, #212121)); }
    ${SCENE_STYLE}${BANNER_STYLE}${FILTER_STYLE}
    .icon { width: 20px; height: 20px; fill: currentColor; }
    .banner { display: flex; background: none; } .banner > .ground { display: none; }
    .banner .sub { font-size: 12px; }
    .plain .badge { color: var(--c); background: color-mix(in srgb, var(--c) 16%, transparent); box-shadow: none; }
    .filter:not(.active, .warn, .crit) { --c: var(--oc-accent); }
    .bscene { position: absolute; right: 0; bottom: 0; }
    .banner:has(> .acts) .bpics { padding-right: 44px; }
    .pic { background: #e9dccb; padding: 3px 3px 0; align-items: end; }
    ha-card.night .pic { background: #3a3640; }
    .tools:empty { display: none; }
    .tools { margin-top: 12px; }
    .tools opening-journal-card { display: grid; margin: -14px -12px -16px; --ov-head: none; --ha-card-background: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0; }
    /* The day: open in blue (red now, past its limit), on a thin line. */
    .tile .bar { height: 6px; } .bar i { background: var(--oc-active); } .bar i.live { background: var(--t); }
    /* At most --cols per row, fewer when a tile would get narrower than 150px. */
    .ovgrid { grid-template-columns: repeat(auto-fill, minmax(max(150px, calc((100% - (var(--cols) - 1) * 8px) / var(--cols))), 1fr)); }
    @container ov (max-width: 460px) { .banner:has(> .acts) .bv:nth-of-type(n + 2) { display: none; } }
    @media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } }`;

  // The drawings a device of `entities` can have, for a page that lets them be chosen (see the editor).
  static pictures(asked) {
    return OpeningOverviewCardEditor.pictures(asked);
  }

  // The labels of the editor are those of the other cards'.
  _t(key, vars) {
    const k = OWN_WORDS[key] || (STRINGS.en[`e_${key}`] ? `e_${key}` : key);
    return t(this._hass, this._config, k, vars);
  }

  setConfig(config) {
    this._resetView();
    super.setConfig({ ...config, columns: gridColumns(config.columns) ?? 2 });
  }

  // Back to default_tab and default_filter: on a new config, and when the card leaves the page.
  _resetView() {
    this._tab = null;
    this._filter = null;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._resetView();
    clearInterval(this._clock);
  }

  _cols() {
    return this._config.columns;
  }

  _found() {
    const { area, include_covers } = this._config;
    return autoEntities(this._hass, include_covers !== false).filter((id) => !area || this._areaOf(id)?.area_id === area);
  }

  // One given that Home Assistant does not know (any more) is shown unavailable, not left out.
  _entries() {
    const c = this._config;
    if (!c.entities?.length) return super._entries();
    return c.entities.map((e) => (typeof e === "string" ? { entity: e } : e)).filter((e) => e?.entity && !e.hidden);
  }

  _sort() {
    return SORTS.includes(this._config.sort) ? this._config.sort : "status";
  }

  _collect() {
    const listed = !!this._config.entities?.length;
    const items = super._collect();
    sortItems(items, this._sort(), listed);
    const open = items.filter((x) => x.on && x.loud);
    if (open.length <= LARGE_MAX) for (const x of open) x.whole = true;
    return items;
  }

  // The journal card, on the page only when the journal is open: it holds the day's history of the tiles too.
  _journalCard() {
    const { type, title, ...rest } = this._config;
    const config = { ...rest, entities: this._entries(), illustration: false };
    const key = JSON.stringify(config);
    this._feeding = true;
    if (this._book?._ovKey !== key) {
      const book = document.createElement("opening-journal-card");
      const draw = book._update.bind(book);
      book._update = () => {
        if (book.isConnected) draw();
        if (!this._feeding && this.isConnected && !this._busy) this._update();
      };
      book.setConfig(config);
      book._ovKey = key;
      this._book = book;
    }
    this._book.hass = this._hass;
    this._feeding = false;
    return this._book;
  }

  _item(conf) {
    const book = (this._words ||= document.createElement("opening-journal-card"));
    book._hass = this._hass;
    book._config = this._config;
    const it = itemOf(this._hass, conf, this._config);
    const st = statusOf(it);
    const ajar = isAjar(it.pos);
    const loud = ajar || st.cls === "crit" || st.vib;
    const label = this._t(st.key);
    const tripped = book._tripped(it) > 0;
    const lock = it.ls && !it.readOnly && it.lockState !== "unavailable" ? it.lockState : null;
    const actions = [];
    // No Lock button while the door stands open: the bolt would be thrown into the void.
    if (lock === "locked") actions.push({ k: "unlock", icon: svgIcon(ICONS.lock), label: this._t("unlock"), sure: !this._asks(it) && this._config.confirm !== false && conf.confirm !== false });
    else if (lock && !ajar) actions.push({ k: "lock", icon: svgIcon(ICONS.unlock), label: this._t("lock"), on: true });
    return {
      ...it,
      conf,
      st,
      loud,
      area: this._areaOf(it.id),
      fullName: it.name,
      state: book._since(st),
      label,
      sub: [book._since(st), it.readOnly ? this._t("read_only") : ""].filter(Boolean).join(" · "),
      tone: TONES[st.cls === "ok" ? "idle" : st.cls],
      on: loud || st.cls === "warn",
      na: it.pos === "missing" || it.pos === "unavailable",
      urgent: !!st.alert || st.cls === "crit",
      rank: loud ? 2 : st.cls === "warn" ? 1 : 0,
      kindName: this._t(`y_${it.type}`),
      pic: openingSvg(it.type, it.pos, { tripped, vibrating: it.vib, crop: true }),
      actions,
      bar: null,
    };
  }

  // The openings of the day, once their history is in.
  _days(items) {
    if (this._config.show_history === false) return;
    const book = this._journalCard();
    const hist = book._history(book._historyIds(book._items()));
    if (!hist) return;
    const now = Date.now();
    const start = startOfDay(now);
    const pct = (ms) => Number(((100 * ms) / DAY_MS).toFixed(1));
    for (const x of items) {
      const { spans } = dayOf(hist, x, start, now);
      x.bar = { spans: spans.map(([a, b]) => [pct(a - start), Math.max(0.6, pct(b - a)), b >= now && x.loud]) };
    }
  }

  _update() {
    if (!this._config || !this._hass) return;
    this._view = [this._activeTab(), this._filter];
    super._update();
  }

  _activeTab() {
    if (this._config.show_journal === false) return "list";
    return this._tab || TAB_VALUES[this._config.default_tab] || "list";
  }

  // Unlocked is only offered with a lock: without one, a default_filter of unlocked shows them all.
  _activeFilter(items) {
    const f = this._filter || FILTER_VALUES[this._config.default_filter] || "all";
    return f === "unlocked" && !items.some((x) => x.ls) ? "all" : f;
  }

  _summary(items) {
    this._days(items);
    const alerts = items.filter((x) => matches(x, "alert")).length;
    const vib = items.filter((x) => x.vib).length;
    const open = items.filter((x) => isAjar(x.pos)).length;
    const cls = alerts ? "crit" : vib ? "warn" : open ? "active" : "ok";
    const one = items.length === 1;
    const journal = this._activeTab() === "journal";
    return {
      icon: svgIcon(one ? (items[0].vib ? ICONS.vibrate : typeIcon(items[0].type, isAjar(items[0].pos))) : vib && !alerts ? ICONS.vibrate : cls === "ok" ? ICONS.home_lock : ICONS.door_open),
      status: alerts ? (alerts === 1 ? this._t("one_alert") : this._t("n_alerts", { n: alerts })) : vib ? this._words._vibCount(vib) : open ? this._t("n_open", { n: open }) : this._t("all_closed"),
      tone: TONES[cls],
      sub: this._config.show_subtitle === false ? "" : this._t("n_tracked", { n: items.length }),
      all: this._config.show_journal === false ? [] : [{ k: "journal", bare: true, icon: svgIcon(ICONS.history), label: this._t("journal"), on: journal }],
    };
  }

  _title(items) {
    return this._config.show_title === false ? "" : super._title(items);
  }

  // On the front of the house, or in the room asked for: two openings, alerts and open ones first, whatever the order of the list.
  _scene(items) {
    const night = this._night();
    const room = roomTypeOf(this._config);
    const pictures = [...items]
      .sort(byStatus)
      .slice(0, 2)
      .map((x) => `<div class="bv">${x.pic}</div>`)
      .join("");
    return `${room ? roomBackdrop(room, night, [345, 42, 74, 48]) : wallsSvg("front", night) + frontSvg(night)}<div class="bscene bpics">${pictures}</div>`;
  }

  _shown(items) {
    if (this._activeTab() === "journal") return [];
    const f = this._activeFilter(items);
    return items.filter((x) => matches(x, f));
  }

  _filters(items) {
    const f = this._activeFilter(items);
    if (items.length < FILTERS_FROM && f === "all" && !this._filter) return "";
    const hasLocks = items.some((x) => x.ls);
    const chips = FILTERS.filter((id) => id !== "unlocked" || hasLocks)
      .map((id) => `<button class="filter ${FILTER_CLS[id]}" data-filter="${id}" aria-pressed="${f === id}">${esc(this._t(`f_${id}`))} · ${items.filter((x) => matches(x, id)).length}</button>`)
      .join("");
    return `<div class="filters">${chips}</div>${items.some((x) => matches(x, f)) ? "" : `<div class="none">${esc(this._t("nothing"))}</div>`}`;
  }

  _build() {
    super._build();
    this._tools = document.createElement("div");
    this._tools.className = "tools";
    this._card.insertBefore(this._tools, this._grid);
    this._tools.addEventListener("click", (ev) => {
      const chip = ev.target.closest("[data-filter]");
      if (!chip) return;
      ev.stopPropagation();
      this._filter = chip.dataset.filter;
      this._update();
    });
  }

  _draw(items, sum) {
    // Folded back behind the journal, or by a filter that leaves it out.
    super._draw(items, sum);
    this._card.classList.toggle("night", this._night());
    const journal = items.length > 1 && this._activeTab() === "journal";
    if (journal) {
      const book = this._journalCard();
      if (this._tools.firstChild !== book) this._tools.replaceChildren(book);
      book._update();
    } else {
      if (this._book?.isConnected) this._book.remove();
      ovPatch(this._tools, items.length > 1 ? this._filters(items) : "");
    }
    fitRoom(this.shadowRoot);
    fitScene(this.shadowRoot, ".banner :is(.title, .sub, .pill)", 0.4);
    // « Open for 14 min », its alert and the day's « now » go on between two updates.
    clearInterval(this._clock);
    this._clock = this.isConnected ? setInterval(() => !this._busy && !document.hidden && this._update(), TICK_MS) : null;
  }

  _unfold(id) {
    if (id && this._activeTab() === "journal") this._tab = "list";
    super._unfold(id);
  }

  // A lock that wants a code: its dialog asks for it.
  _asks(x) {
    return !!this._hass.states[x.lock]?.attributes?.code_format;
  }

  _act(x, k) {
    if (this._asks(x)) this._moreInfo(x.lock);
    else this._call("lock", k, { entity_id: x.lock });
  }

  _all() {
    this._tab = this._activeTab() === "journal" ? "list" : "journal";
    this._opened = null;
  }

  // Its own options, then the card's.
  _full({ conf }) {
    const card = Object.fromEntries([...OPTION_KEYS, "confirm", "show_history"].filter((k) => this._config[k] !== undefined).map((k) => [k, this._config[k]]));
    return { picture: true, ...card, ...conf };
  }
}

const choice = (values, label) => ({ select: { mode: "dropdown", options: values.map((value) => ({ value, label: label(value) })) } });

export const OpeningOverviewCardEditor = ovEditor({
  card: OpeningOverviewCard,
  domains: ["binary_sensor", "sensor", "cover"],
  options: ["opening_type"],
  // An order made by hand is kept with `sort: config`: by default, what is open comes first.
  byHand: { sort: "config" },
  styles: `${SCENE_STYLE} .art .op { width: 46px; height: 40px; } .pick .op { width: 58px; height: 46px; }`,
  choices: (_card, x, tr) => ALL_TYPES.map((value) => ({ option: "opening_type", value, label: tr(`y_${value}`), art: openingSvg(value, isAjar(x.pos) ? "open" : "closed", { crop: true }) })),
  fields: (tr) => [
    { name: "title", selector: { text: {} } },
    { name: "area", selector: { area: {} } },
    { name: "sort", selector: choice(SORTS, (v) => tr(`sort_${v}`)) },
    { name: "columns", selector: { number: { min: 1, max: 6, mode: "slider" } } },
    { name: "open_alert", selector: { number: { min: 0, max: 1440, mode: "box", unit_of_measurement: "min" } } },
    ...VIEW_FIELDS(tr),
    { type: "grid", name: "", schema: ["illustration", "animations", "show_history", "show_journal", "include_covers", "confirm"].map((name) => ({ name, selector: { boolean: {} } })) },
    { name: "illustration_theme", selector: choice(["auto", "day", "night"], (v) => tr(`theme_${v}`)) },
    { name: "room_type", selector: choice(["default", ...ROOM_TYPES], (v) => tr(`room_${v}`)) },
  ],
});
