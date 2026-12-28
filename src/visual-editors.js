// ---------------------------------------------------------------------------
// Visual editors (ha-form)
// ---------------------------------------------------------------------------
import { ALL_TYPES } from "./opening-types.js";
import { SORTS } from "./states.js";
import { lang, t } from "./strings.js";
import { STRINGS } from "./i18n/strings.js";
import { ROOM_TYPES } from "./room-scene.js";

export const LANGUAGES = [
  ["en", "English"],
  ["fr", "Français"],
  ["de", "Deutsch"],
  ["es", "Español"],
  ["sr", "Српски"],
  ["sr-Latn", "Srpski (latinica)"],
  ["it", "Italiano"],
  ["nl", "Nederlands"],
  ["pt", "Português (Portugal)"],
  ["pl", "Polski"],
  ["ro", "Română"],
  ["da", "Dansk"],
  ["sv", "Svenska"],
  ["bg", "Български"],
  ["ru", "Русский"],
  ["uk", "Українська"],
  ["hu", "Magyar"],
  ["sk", "Slovenčina"],
  ["cs", "Čeština"],
  ["sl", "Slovenščina"],
  ["lv", "Latviešu"],
  ["el", "Ελληνικά"],
];

export const entityField = (name, domain) => ({ name, selector: { entity: { domain } } });

// Options of each editor, by field: the single cards (with the mini card's detail button), the lists.
export const SINGLE_FIELDS = (tr, mini) => [
  entityField("entity", ["binary_sensor", "sensor", "cover"]),
  { name: "name", selector: { text: {} } },
  {
    name: "opening_type",
    selector: { select: { mode: "dropdown", options: [{ value: "auto", label: tr("type_auto") }, ...ALL_TYPES.map((v) => ({ value: v, label: tr(`y_${v}`) }))] } },
  },
  entityField("lock", "lock"),
  entityField("handle", "sensor"),
  entityField("doorbell", ["event", "binary_sensor"]),
  entityField("battery", "sensor"),
  entityField("climate", "climate"),
  entityField("power", "sensor"),
  entityField("pet", ["binary_sensor", "device_tracker"]),
  entityField("vibration", "binary_sensor"),
  { name: "open_alert", selector: { number: { min: 0, max: 1440, mode: "box", unit_of_measurement: "min" } } },
  {
    type: "grid",
    name: "",
    schema: [...(mini ? ["zoom"] : []), "show_history", "confirm"].map((name) => ({ name, selector: { boolean: {} } })),
  },
];
// The overview's default_tab and default_filter, labelled as its tabs and filters.
export const VIEW_FIELDS = (tr) => [
  {
    name: "default_tab",
    selector: { select: { mode: "dropdown", options: [["openings", "openings"], ["log", "journal"]].map(([value, key]) => ({ value, label: tr(key) })) } },
  },
  {
    name: "default_filter",
    selector: { select: { mode: "dropdown", options: [["all", "f_all"], ["open", "f_open"], ["unlocked", "f_unlocked"], ["alerts", "f_alert"]].map(([value, key]) => ({ value, label: tr(key) })) } },
  },
];
export const LIST_FIELDS = (overview, tr) => [
  { name: "title", selector: { text: {} } },
  { name: "entities", selector: { entity: { domain: ["binary_sensor", "sensor", "cover"], multiple: true } } },
  { name: "sort", selector: { select: { mode: "dropdown", options: SORTS.map((v) => ({ value: v, label: tr(`sort_${v}`) })) } } },
  { name: "open_alert", selector: { number: { min: 0, max: 1440, mode: "box", unit_of_measurement: "min" } } },
  ...(overview ? [{ name: "columns", selector: { number: { min: 1, max: 6, mode: "slider" } } }, ...VIEW_FIELDS(tr)] : []),
  { type: "grid", name: "", schema: [...(overview ? ["show_journal"] : []), "include_covers"].map((name) => ({ name, selector: { boolean: {} } })) },
];
export const COMMON_FIELDS = (tr) => [
  { name: "illustration", selector: { boolean: {} } },
  {
    name: "illustration_theme",
    selector: { select: { mode: "dropdown", options: ["auto", "day", "night"].map((v) => ({ value: v, label: tr(`theme_${v}`) })) } },
  },
  { name: "room_type", selector: { select: { mode: "dropdown", options: ["default", ...ROOM_TYPES].map((v) => ({ value: v, label: tr(`room_${v}`) })) } } },
  {
    name: "language",
    selector: { select: { mode: "dropdown", options: [{ value: "", label: tr("lang_auto") }, ...LANGUAGES.map(([value, label]) => ({ value, label }))] } },
  },
];
// Toggles and their defaults: a value at its default stays out of the YAML.
export const DEFAULTS = { illustration: true, zoom: true, show_history: true, confirm: true, show_journal: true, include_covers: true, open_alert: 10, default_tab: "openings", default_filter: "all", sort: "status" };

export const toForm = (config) => {
  const data = { ...DEFAULTS, ...config };
  data.opening_type ??= "auto";
  data.illustration_theme ??= "auto";
  data.room_type ??= "default";
  data.entities = (Array.isArray(config.entities) ? config.entities : []).map((e) => (typeof e === "string" ? e : e?.entity)).filter(Boolean);
  return data;
};

export const fromForm = (value, previous) => {
  const config = { ...value };
  // An opening given as an object (its own lock, name…) keeps its options.
  const objects = new Map((Array.isArray(previous.entities) ? previous.entities : []).filter((e) => e && typeof e === "object").map((e) => [e.entity, e]));
  const ids = Array.isArray(config.entities) ? config.entities.filter(Boolean) : [];
  if (ids.length) config.entities = ids.map((id) => objects.get(id) || id);
  else delete config.entities;
  if (config.opening_type === "auto") delete config.opening_type;
  if (config.illustration_theme === "auto") delete config.illustration_theme;
  if (config.room_type === "default") delete config.room_type;
  for (const [k, v] of Object.entries(config)) {
    if (v === "" || v === undefined || v === null || (k in DEFAULTS && v === DEFAULTS[k])) delete config[k];
  }
  return config;
};

export class OpeningEditorBase extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _fields() {
    return [];
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        const config = fromForm(ev.detail.value, this._config);
        this._config = config;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    if (this._formConfig !== this._config) {
      this._formConfig = this._config;
      this._form.data = toForm(this._config);
    }
    // The schema carries translated option labels: it is set again when they change too, e.g. once the language's
    // translations have loaded after a first render in English, with new label and helper functions so that the
    // field names and helpers are translated again as well.
    const tr = (k) => t(this._hass, this._config, k);
    const schema = [...this._fields(tr), ...COMMON_FIELDS(tr)];
    const schemaKey = JSON.stringify([lang(this._hass, this._config), schema, tr("e_entity"), tr("h_open_alert")]);
    if (schemaKey !== this._schemaKey) {
      this._schemaKey = schemaKey;
      this._form.computeLabel = (s) => t(this._hass, this._config, `e_${s.name}`);
      this._form.computeHelper = (s) => (STRINGS.en[`h_${s.name}`] ? t(this._hass, this._config, `h_${s.name}`) : undefined);
      this._form.schema = schema;
    }
  }
}

export class OpeningCardEditor extends OpeningEditorBase {
  _fields(tr) {
    return SINGLE_FIELDS(tr, false);
  }
}
export class OpeningMiniCardEditor extends OpeningEditorBase {
  _fields(tr) {
    return SINGLE_FIELDS(tr, true);
  }
}
export class OpeningOverviewCardEditor extends OpeningEditorBase {
  _fields(tr) {
    return LIST_FIELDS(true, tr);
  }
}
export class OpeningJournalCardEditor extends OpeningEditorBase {
  _fields(tr) {
    return LIST_FIELDS(false, tr);
  }
}
