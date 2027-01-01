# Changelog

## 1.12.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.11.0 - 2026-12-30

### Features
- **Overview in a room of House Card**: the model each device is drawn as can be chosen in the visual editor of House Card, among the pictures of this card.

## 1.10.1 - 2026-12-29

### Fixes
- **Overview in a room of House Card** (`fold`): a single device has the same header as several, with its state, its name and the fold button, instead of a header of its own beside the others. Nothing changes without `fold`.

## 1.10.0 - 2026-12-29

### Features
- **`fold`**: the overview folds on its header, with the button of the mini cards. `auto` unfolds it when a door or a window is open. House Card (1.12.0 or later) uses it for the open rooms; nothing changes without it.

### Fixes
- **Overview**: a tile unfolds with its door or window drawn large beside its tiles, open or closed as it is.

## 1.9.1 - 2026-12-29

### Fixes
- **Overview on a phone**: the only button of a tile is round, as on a wide screen, no longer stretched over its width.

## 1.9.0 - 2026-12-29

### Features
- **Opening Overview, redrawn** (`custom:opening-overview-card`): what is open or in alert takes the whole row, first; each opening has its day under it and the button of its lock (unlocked on a second tap), and a tap on a tile unfolds its full card under its row instead of opening Home Assistant's dialog (now on a long press).
- The **journal** moves behind the clock of the header, in place of the tabs, and the **filters** show from seven openings, or with `default_filter`. Every option of the former overview still works.
- New options: `area` (the openings of a room), `hidden` on an opening, `show_history: false` (no day under the tiles) and `confirm: false` (unlock on the first tap). With `illustration: false`, the overview fits into a page that builds it.
- A room with a **single opening** gets that opening's own header, with its day and its lock, rather than a list of one.
- Its visual editor lists the openings: drag them in the order you want, tap a picture to choose another one, hide one with its eye.
- The page never jumps: a card unfolds under the row of its tile, and the tiles keep their places for a minute after they moved or the card was touched (ten seconds for a new alert).

## 1.8.0 - 2026-12-28

### Features
- **`illustration: false`**: the classic header, with the icon, the title and the state, without the picture.
- **`room_type`**: choose the room behind the opening of the illustrated header: `none` for a plain wall, or one of 26 rooms (living room, bedroom, kitchen, bathroom…) with its walls, its floor and its furniture. Without it, nothing changes.
- Both are in the visual editor.


## 1.7.1 - 2026-12-27

### Fixes
- **Header**: in a garage, the car of the picture is a new, more detailed green one.

## 1.7.0 - 2026-12-26

### Features
- Overview and journal: **`sort`** sets the order of the openings: `status` (the default, as before: what is open or unlocked first, then by name), `config` (as listed in `entities`) or `name`. The alerts come first in every order (#30).

## 1.6.0 - 2026-12-24

### Features

- Interior doors, French and sliding doors and windows have a plain wall behind them in the illustrated header: they may be in any room. What belongs to a place keeps it, drawn as in the other ha-* cards: the front door in the entrance, the hopper window in the bathroom, the electrical panel in the garage. The openings outdoors do not change.

## 1.5.0 - 2026-12-24

### Features
- **The opening first** in the illustrated header: the door, the window or the gate is larger, more detailed and the only thing in full colour, its place (hall, living room, kitchen, bedroom, office, bathroom, garden, street) drawn quietly behind it on textured walls and floors.
- Its state shows at a glance: open, its leaf stands wide open on the garden and the daylight spills on the floor; a garage shows its car, a cat flap its cat; a tripped breaker lights the panel red, even behind its closed door.
- The leaf swings, slides, tilts or rolls up when the opening changes while the card is on screen. The draught, the vibration marks and the alerts are kept.
- Overview and Journal: larger pictures of the first two openings.

## 1.4.0 - 2026-12-22

### Features
- The illustrated header shows each opening where it stands, day and night: a hall with its coats for an entrance or an inner door and the electrical panel, a living room for the French and sliding doors and the windows, a garden for the gates and the trapdoor, the front of the house for the garage and the pet door, and for the overview.
- An open door or window of the house lets the garden show through it. The pictures keep their movements, their vibration marks and their tripped breaker.
- The picture fades in right of the text, whatever the length of the title and the width of the card.

## 1.3.0 - 2026-12-15

### Features
- Overview: `default_tab` (`openings` or `log`) and `default_filter` (`all`, `open`, `unlocked` or `alerts`) choose the tab and the filter it opens on, as in ha-zigbee-card; they can still be switched, and the card comes back to them once it leaves the page or gets a new config. Both are in the overview's visual editor (#22).

## 1.2.0 - 2026-12-10

### Features
- New `vibration` option (every card, also in the visual editor of the full and mini cards, and on each opening of the overview and journal lists): a vibration `binary_sensor` paired with the opening. While it reports a vibration, a closed opening turns amber with a *Vibration* pill and icon, its picture trembles in short bursts between amber marks, and a tile shows *Detected* or *Calm* with the time; an open one keeps its state. The overview puts it right after the alerts and counts the vibrations in its header pill; the day's vibrations are amber dots on the timeline and the Journal bars, and the Journal shows the last vibration of the day (#20).

### Fixes
- Buttons follow the ha-* charter (as ha-cover-card): no filled face, a 1 px outline, the main one (the popup's confirm button) outlined and written in the accent color; same size as before.
- Overview tabs as on the other ha-* cards with tabs: plain text over a divider, the open one underlined in the accent color.
- Overview tiles, Journal summaries and the alert line have the 10 px corner radius shared by the ha-* cards.
- The unlock / open confirmation popup is laid over the card itself, at its top (its style rule never matched, so it could be placed against the page).
- Translations: a card built before being attached to the page (a masonry or cached view, a cold start of the mobile app) is redrawn in its language once the language file has loaded, instead of staying in English; a language file that fails to load is fetched again (after 1, 2, 4, 8 and 16 s); the language picked in Home Assistant is fetched early, even before the page's language is set.
- Visual editor: the field names, helpers and option labels are translated again once the language file has loaded (they stayed in English after a first render).

## 1.1.0 - 2026-11-29

### Features
- Opening Overview Card: new `columns` option (1 to 6, also in the visual editor) for more openings per row on a wide card — a narrow card still shows fewer, each tile staying at least 160 px wide (#13).

## 1.0.5 - 2026-11-27

### Fixes
- Idle states use the theme's secondary text colour (`--secondary-text-color`), like every ha-* card.
- Tiles have the 10 px corner radius shared by the ha-* cards.

## 1.0.4 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/` (entry `src/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.0.3 - 2026-11-22

### Fixes
- Opening Card and Opening Mini Card: the `name` option is now used in the header title and the unlock/open confirmations (the entity's own name was always shown).

## 1.0.2 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.0.1 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.0.0 - 2026-11-22

### Features

- Opening Card (`custom:opening-card`): a door or window drawn and animated (14 kinds: front, interior, French, sliding patio door, wicket gate, pet flap, trapdoor, windows of every kind, electrical panel), its kind found from the device class and the name, with its lock (Lock, Unlock and Open buttons, unlocking asking first), window handle, doorbell, battery, heating, pet, breakers and power, an open-too-long alert and today's timeline
- Opening Mini Card (`custom:opening-mini-card`): the illustrated header, unfolding into the full card
- Opening Overview Card (`custom:opening-overview-card`): every door and window as tiles, alerts first, filters and a Journal tab; garage doors and gates read only
- Opening Journal Card (`custom:opening-journal-card`): today's 24-hour bar of every opening, longest and last opening
- Illustrated 90 px header, day and night, visual editors, 22 languages
