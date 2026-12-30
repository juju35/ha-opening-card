// The overview in a real page: which devices and in which order, its header, its buttons, the unfolded card, no redraw
// for nothing, a single device, and the editor. Needs Chromium (`npx playwright install chromium`).
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { source } from "./source.mjs";

let browser = null;
try {
  const { chromium } = await import("playwright");
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
} catch {}
after(() => browser?.close());

const TAG = "opening-overview-card";
const state = (id, value, name, attributes = {}, min = 60) => {
  const at = new Date(Date.now() - min * 60000).toISOString();
  return [id, { entity_id: id, state: value, attributes: { friendly_name: name, ...attributes }, last_changed: at, last_updated: at }];
};
const DOOR = { device_class: "door" };
const STATES = [
  state("binary_sensor.patio", "on", "Patio door", DOOR, 4),
  state("binary_sensor.front", "off", "Front door", DOOR),
  state("lock.front", "locked", "Front lock"),
  state("binary_sensor.garden", "off", "Garden wicket", DOOR),
  state("lock.garden", "unlocked", "Garden lock"),
];
const ENTITIES = { "binary_sensor.patio": ["living"], "binary_sensor.front": ["hall", "front"], "lock.front": ["hall", "front"], "binary_sensor.garden": ["hall", "garden"], "lock.garden": ["hall", "garden"] };
const home = () => ({
  states: Object.fromEntries(STATES),
  entities: Object.fromEntries(Object.entries(ENTITIES).map(([id, [area, device, key]]) => [id, { entity_id: id, area_id: area, device_id: device ?? id, platform: "test", translation_key: key ?? null }])),
  devices: {},
  areas: { living: { area_id: "living", name: "Living room" }, hall: { area_id: "hall", name: "Hall" } },
  language: "en",
  locale: { language: "en" },
  themes: { darkMode: false },
  config: { unit_system: { temperature: "°C" } },
});

const live = (name, tag, config, run) =>
  test(name, { skip: !browser && "no Chromium" }, async () => {
    const page = await browser.newPage({ viewport: { width: 1000, height: 1600 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setContent('<div id="root" style="width: 440px"></div>');
    await page.evaluate(() => customElements.define("ha-card", class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: block }</style><slot></slot>";
      }
    }));
    await page.addScriptTag({ content: source });
    await page.evaluate(([t, c, hass]) => {
      Object.assign(window, { calls: [], sent: [] });
      Object.assign(hass, { callService: async (...a) => void window.calls.push(a), callWS: async () => ({}), callApi: async () => [] });
      const el = document.createElement(t);
      window.el = el;
      el.addEventListener("config-changed", (ev) => window.sent.push(ev.detail.config));
      el.setConfig({ type: `custom:${t}`, ...c });
      document.querySelector("#root").append(el);
      el.hass = hass;
    }, [tag, config, home()]);
    try {
      await run(page);
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  });
const ids = (page) => page.evaluate(() => window.el._items.map((x) => x.id));
const calls = (page) => page.evaluate(() => window.calls.splice(0));

live("the devices found, what is active first, an illustrated header unless told otherwise", TAG, {}, async (page) => {
  assert.deepEqual(await ids(page), ["binary_sensor.patio", "binary_sensor.garden", "binary_sensor.front"]);
  assert.equal(await page.locator(".banner").count(), 1);
  assert.equal(await page.locator(".tile").count(), 3);
  assert.equal(await page.locator(".pill").first().innerText(), "1 open");
});

live("the order of the list, names of their own, hidden and unknown ones left out", TAG, { illustration: false, entities: [{ entity: "binary_sensor.front", name: "Mine <b>", opening_type: "interior" }, { entity: "binary_sensor.garden", hidden: true }, "binary_sensor.patio"], sort: "config" }, async (page) => {
  assert.deepEqual(await ids(page), ["binary_sensor.front", "binary_sensor.patio"]);
  assert.equal(await page.locator(".banner").count(), 0);
  assert.equal(await page.locator(".txt b").first().innerText(), "Mine <b>");
});

live("its buttons act without unfolding anything", TAG, { illustration: false }, async (page) => {
  const button = (id) => page.locator(`.tile[data-id="${id}"] .act`);
  await button("binary_sensor.garden").click();
  assert.deepEqual(await calls(page), [["lock", "lock", { entity_id: "lock.garden" }]]);
  // Unlocking takes two taps; nothing to lock on a door that stands open.
  await button("binary_sensor.front").dblclick();
  assert.deepEqual(await calls(page), []);
  // The second click of a double click is not a second tap.
  await page.waitForTimeout(450);
  await button("binary_sensor.front").click();
  assert.deepEqual(await calls(page), [["lock", "unlock", { entity_id: "lock.front" }]]);
  assert.equal(await button("binary_sensor.patio").count(), 0);
  // The journal, behind the clock, in place of the tiles; and back.
  const clock = page.locator('.plain [data-act="journal"]');
  await clock.click();
  assert.equal(await page.locator(".tools opening-journal-card").count(), 1);
  assert.equal(await page.locator(".tile .hit").count(), 0);
  assert.equal(await page.locator("opening-journal-card .rows .row").count(), 3);
  await clock.click();
  assert.equal(await page.locator(".tools opening-journal-card").count(), 0);
  assert.equal(await page.locator(".ovpanel").count(), 0);
});

live("a tap unfolds the full card, kept through the updates; the cross, Escape or a click elsewhere folds it back", TAG, {}, async (page) => {
  const hit = page.locator(".tile .hit").nth(1);
  await hit.click();
  const kept = await page.evaluate(() => {
    const card = window.el.shadowRoot.querySelector(".ovpanel > *");
    window.el.hass = { ...window.el.hass };
    return card === window.el.shadowRoot.querySelector(".ovpanel > *") && card.localName;
  });
  assert.equal(kept, "opening-card");
  const drawn = await page.locator(".ovpanel .lead svg.op").boundingBox();
  assert.ok(drawn.height >= 80, "the opening, large beside its tiles");
  await page.locator(".ovclose").click();
  assert.equal(await page.locator(".ovpanel").count(), 0);
  await hit.press("Enter");
  assert.equal(await page.locator(".ovpanel").count(), 1);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".ovpanel").count(), 0);
  await hit.click();
  await page.mouse.click(900, 1500);
  assert.equal(await page.locator(".ovpanel").count(), 0);
});

live("nothing is drawn again when nothing shown has changed", TAG, {}, async (page) => {
  const drawn = await page.evaluate(() => {
    let n = 0;
    const draw = window.el._draw;
    window.el._draw = (...a) => {
      n++;
      return draw.apply(window.el, a);
    };
    for (let i = 0; i < 5; i++) window.el.hass = { ...window.el.hass };
    return n;
  });
  assert.equal(drawn, 0);
});

live("a single device is the card itself, unfolded under its own header", TAG, { entities: ["binary_sensor.front"] }, async (page) => {
  assert.equal(await page.locator(".tile").count(), 0);
  assert.equal(await page.locator(".title").first().innerText(), "Front door");
  await page.locator(".hit").click({ position: { x: 20, y: 20 } });
  assert.equal(await page.locator(".ovpanel").count(), 1);
});

live("none: says so", TAG, { area: "nowhere" }, async (page) => {
  assert.equal(await page.locator(".none").innerText(), "No door or window found.");
});

live("the editor: another picture, the order, hidden, then automatic again", `${TAG}-editor`, {}, async (page) => {
  const last = () => page.evaluate(() => window.sent.at(-1).entities);
  assert.equal(await page.locator(".txt b").first().innerText(), STATES.find(([id]) => id === ["binary_sensor.patio", "binary_sensor.garden", "binary_sensor.front"][0])[1].attributes.friendly_name);
  await page.locator('[data-act="pick"]').first().click();
  await page.locator('[data-value="gate"]').first().click();
  assert.deepEqual((await last())[0], { entity: ["binary_sensor.patio", "binary_sensor.garden", "binary_sensor.front"][0], opening_type: "gate" });
  await page.locator(".grip").first().press("ArrowDown");
  assert.equal((await last())[1].entity, ["binary_sensor.patio", "binary_sensor.garden", "binary_sensor.front"][0]);
  await page.locator('[data-act="eye"]').first().click();
  assert.equal((await last())[0].hidden, true);
  await page.locator(".reset").click();
  assert.equal(await last(), undefined);
});

const tiles = (page) => page.locator(".tile").evaluateAll((all) => all.map((x) => x.dataset.id));
const pressed = (page) => page.locator('[data-filter][aria-pressed="true"]').getAttribute("data-filter");
const again = (page) => page.evaluate(() => {
  const { parentNode } = window.el;
  window.el.remove();
  parentNode.append(window.el);
});

live("default_filter and default_tab: what the card opens on, and comes back to once it has left the page (#22)", TAG, { default_filter: "unlocked", default_tab: "log" }, async (page) => {
  assert.equal(await page.locator(".tools opening-journal-card").count(), 1);
  await page.locator('[data-act="journal"]').click();
  assert.equal(await pressed(page), "unlocked");
  assert.deepEqual(await tiles(page), ["binary_sensor.garden"]);
  // Every button has a name.
  assert.deepEqual(await page.locator("button").evaluateAll((all) => all.filter((b) => !b.getAttribute("aria-label") && !b.innerText.trim()).length), 0);
  await page.locator('[data-filter="alert"]').click();
  assert.deepEqual(await tiles(page), []);
  assert.equal(await page.locator(".none").innerText(), "Nothing to report");
  await page.locator('[data-filter="all"]').click();
  assert.equal((await tiles(page)).length, 3);
  await again(page);
  assert.equal(await page.locator(".tools opening-journal-card").count(), 1);
  // Without the journal, the openings; an unknown filter shows them all, without the filters of a long list.
  await page.evaluate(() => window.el.setConfig({ default_tab: "log", show_journal: false, default_filter: "nonsense" }));
  assert.equal(await page.locator('[data-act="journal"]').count(), 0);
  assert.equal(await page.locator("[data-filter]").count(), 0);
  assert.equal((await tiles(page)).length, 3);
});

live("sort: as listed or by name, alerts first in every order (#30)", TAG, {}, async (page) => {
  const listed = ["binary_sensor.garden", "binary_sensor.patio", "binary_sensor.front"];
  const order = async (config) => {
    await page.evaluate((c) => window.el.setConfig(c), { entities: listed, open_alert: 0, ...config });
    return ids(page);
  };
  assert.deepEqual(await order({}), ["binary_sensor.patio", "binary_sensor.garden", "binary_sensor.front"]);
  assert.deepEqual(await order({ sort: "config" }), listed);
  assert.deepEqual(await order({ sort: "name" }), ["binary_sensor.front", "binary_sensor.garden", "binary_sensor.patio"]);
  assert.deepEqual(await order({ sort: "config", open_alert: 1 }), ["binary_sensor.patio", "binary_sensor.garden", "binary_sensor.front"]);
  // One that Home Assistant does not know is shown, as unavailable.
  assert.equal((await order({ entities: ["binary_sensor.nowhere", ...listed] }))[0], "binary_sensor.nowhere");
});

live("a vibration: counted in the header, right after the alerts", TAG, {}, async (page) => {
  await page.evaluate(() => {
    const shaken = { entity_id: "binary_sensor.shaken", state: "on", attributes: { friendly_name: "Shaken" }, last_changed: new Date().toISOString() };
    window.el.setConfig({ entities: ["binary_sensor.patio", { entity: "binary_sensor.front", vibration: "binary_sensor.shaken" }] });
    window.el.hass = { ...window.el.hass, states: { ...window.el.hass.states, "binary_sensor.shaken": shaken } };
  });
  assert.equal(await page.locator(".pill").first().innerText(), "1 vibration");
  assert.deepEqual(await ids(page), ["binary_sensor.front", "binary_sensor.patio"]);
});

live("a tile near the end of the page unfolds under its row: the page never goes up, nor when it is folded back", TAG, {}, async (page) => {
  await page.setViewportSize({ width: 1000, height: 420 });
  await page.evaluate(() => {
    // As in Safari, nothing keeps in place what is on screen.
    document.documentElement.style.overflowAnchor = "none";
    for (const where of ["afterbegin", "beforeend"]) document.body.insertAdjacentHTML(where, '<div style="height: 900px"></div>');
  });
  const id = await page.locator(".tile").last().getAttribute("data-id");
  const tile = page.locator(`.tile[data-id="${id}"]`);
  const at = () => page.evaluate((id) => {
    const root = window.el.shadowRoot;
    const of = (n) => n?.getBoundingClientRect();
    return { y: Math.round(window.scrollY), tile: of(root.querySelector(`.tile[data-id="${id}"]`)).bottom, panel: of(root.querySelector(".ovpanel"))?.top };
  }, id);
  await page.evaluate((id) => {
    const box = window.el.shadowRoot.querySelector(`.tile[data-id="${id}"]`).getBoundingClientRect();
    window.scrollTo(0, window.scrollY + box.bottom - 300);
  }, id);
  const before = await at();
  await tile.locator(".hit").click({ position: { x: 90, y: 6 } });
  await page.waitForTimeout(700);
  const open = await at();
  assert.ok(open.y >= before.y, `${before.y} -> ${open.y}`);
  assert.ok(open.panel >= open.tile && open.panel - open.tile < 40, JSON.stringify(open));
  await tile.locator(".hit").click({ position: { x: 90, y: 6 } });
  await page.waitForTimeout(100);
  const folded = await at();
  assert.equal(folded.panel, undefined);
  assert.equal(folded.y, open.y);
  assert.ok(Math.abs(folded.tile - open.tile) < 1);
});

live("a device that changes keeps its place under the finger, then takes its own", TAG, {}, async (page) => {
  const places = await page.evaluate(() => {
    const order = () => window.el._items.map((x) => x.id).join();
    const change = (patch) => {
      const { hass } = window.el;
      window.el.hass = { ...hass, states: { ...hass.states, "binary_sensor.front": { ...hass.states["binary_sensor.front"], ...patch } } };
    };
    const before = order();
    window.el.shadowRoot.querySelector("ha-card").dispatchEvent(new Event("pointermove", { bubbles: true, composed: true }));
    change({ state: "on" });
    const held = order();
    window.el._settled = 0;
    window.el.hass = { ...window.el.hass };
    return { before, held, after: order() };
  });
  assert.equal(places.held, places.before);
  assert.notEqual(places.after, places.before);
});

live("the editor configures the card it draws with once, not at each update", `${TAG}-editor`, {}, async (page) => {
  const times = await page.evaluate(() => {
    let n = 0;
    const probe = window.el._card;
    const set = probe.setConfig;
    probe.setConfig = (...a) => {
      n++;
      return set.apply(probe, a);
    };
    for (let i = 0; i < 5; i++) window.el.hass = { ...window.el._hass };
    return n;
  });
  assert.equal(times, 0);
});

live("a lock that wants a code is unlocked in its dialog", TAG, {}, async (page) => {
  const asked = await page.evaluate(() => {
    const { hass } = window.el;
    let id = null;
    window.el.addEventListener("hass-more-info", (ev) => (id = ev.detail.entityId));
    window.el.hass = { ...hass, states: { ...hass.states, "lock.front": { ...hass.states["lock.front"], attributes: { code_format: "^\\d+$" } } } };
    window.el.shadowRoot.querySelector('[data-id="binary_sensor.front"] .act').click();
    return id;
  });
  assert.equal(asked, "lock.front");
  assert.deepEqual(await calls(page), []);
});

live("a new alert takes its place ten seconds after the card was touched, by itself", TAG, {}, async (page) => {
  const places = await page.evaluate(async () => {
    const { el } = window;
    const at = () => el._items.findIndex((x) => x.id === "binary_sensor.front");
    const before = at();
    el.shadowRoot.querySelector("ha-card").dispatchEvent(new Event("pointermove", { bubbles: true, composed: true }));
    el._settled = Date.now() - 9700;
    const { hass } = el;
    el.hass = { ...hass, states: { ...hass.states, "binary_sensor.front": { ...hass.states["binary_sensor.front"], ...{ state: "on", last_changed: new Date(Date.now() - 3600000).toISOString() } } } };
    const held = at();
    await new Promise((r) => setTimeout(r, 600));
    return { before, held, after: at() };
  });
  assert.ok(places.before > 0);
  assert.equal(places.held, places.before);
  assert.equal(places.after, 0);
});

live("the button of a tile is round and its icon in its middle, on a phone too", TAG, {}, async (page) => {
  const seen = await page.evaluate(async () => {
    const out = [];
    for (const width of [800, 440, 360]) {
      document.querySelector("#root").style.width = document.body.style.width = `${width}px`;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      for (const b of window.el.shadowRoot.querySelectorAll(".tile .act")) {
        const [box, icon] = [b, b.querySelector("svg, ha-icon")].map((n) => n.getBoundingClientRect());
        out.push([box.width, box.height, Math.abs(icon.x + icon.width / 2 - box.x - box.width / 2) < 1, Math.abs(icon.y + icon.height / 2 - box.y - box.height / 2) < 1].join());
      }
    }
    return out;
  });
  assert.ok(seen.length >= 3);
  assert.deepEqual([...new Set(seen)], ["40,40,true,true"]);
});

live("the card folds on its header, by itself when nothing is on in it", TAG, { illustration: false, fold: "auto" }, async (page) => {
  const now = () => page.evaluate(() => [window.el.hasAttribute("folded"), window.el.shadowRoot.querySelector(".ovfold")?.getAttribute("aria-expanded"), !!window.el.shadowRoot.querySelector(".tile")?.getBoundingClientRect().height]);
  // Something is on, open or running there
  assert.deepEqual(await now(), [false, "true", true]);
  // A press anywhere on the header, which nothing else takes
  await page.locator(".ovfold").click({ position: { x: 4, y: 4 } });
  assert.deepEqual(await now(), [true, "false", false]);
  await page.evaluate(() => {
    window.el.hass = { ...window.el.hass ?? window.el._hass, themes: { darkMode: true } };
  });
  assert.deepEqual(await now(), [true, "false", false], "as it was left");
  assert.equal(await page.evaluate(() => window.el._awake([{}, {}])), false);
  const set = (fold) => page.evaluate((f) => window.el.setConfig({ ...window.el._config, fold: f }), fold);
  await set(true);
  assert.deepEqual(await now(), [true, "false", false]);
  await set(false);
  assert.deepEqual(await now(), [false, "true", true]);
  await set(undefined);
  assert.deepEqual(await now(), [false, undefined, true], "nothing to fold unless asked");
});

live("a list of one keeps the header of the lists with `fold`, and its own without", TAG, { illustration: false }, async (page) => {
  const read = (fold) => page.evaluate(([tag, more]) => {
    const { hass, _items } = window.el;
    const one = document.createElement(tag);
    one.setConfig({ type: `custom:${tag}`, title: "The list", illustration: false, entities: [_items[0].id], ...more });
    document.body.append(one);
    one.hass = hass;
    const $ = (s) => one.shadowRoot.querySelector(s);
    const seen = [!!$(".lone"), !!$(".ovfold"), $(".head .title")?.textContent ?? null, one.shadowRoot.querySelectorAll(".tile.wide").length, $(".head .sub")?.textContent === one._items[0].name];
    one.remove();
    return seen;
  }, [TAG, fold == null ? {} : { fold }]);
  assert.deepEqual(await read(false), [false, true, "The list", 1, true]);
  assert.deepEqual((await read()).slice(0, 2), [true, false]);
});

live("the drawings of a device, for a page that lets them be chosen: those of the editor, whatever is set", TAG, {}, async (page) => {
  const r = await page.evaluate((entity) => {
    const el = document.querySelector("#root").firstElementChild;
    const read = (more) => el.constructor.pictures({ hass: el._hass, entry: { entity, name: "Here", ...more }, language: "en" });
    const { options, auto, list } = read();
    return { options, auto, list, same: read({ opening_type: list.at(-1).value }).auto };
  }, "binary_sensor.front");
  assert.deepEqual(r.options, ["opening_type"]);
  assert.ok(r.auto);
  assert.equal(r.same, r.auto, "the one it has by itself, whatever is set");
  assert.ok(r.list.length > 5 && r.list.every((x) => r.options.includes(x.option) && x.value && x.label && /<(svg|img)/.test(x.art)));
});
