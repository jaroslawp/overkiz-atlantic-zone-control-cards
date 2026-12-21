/*
 * overkiz-atlantic-zone-control-settings-card ("Atlantic Zone Control Settings") - one card for an Atlantic Pass APC Zone Control (Overkiz, with the local patch:
 * time programmes, zone settings, override and holiday services).
 *
 *   type: custom:overkiz-atlantic-zone-control-settings-card
 *   entity: climate.zone_control            # the zone control (main component)
 *   zones:                                  # optional; default = every climate with active_heating_time_program
 *     - climate.zone_control_living
 *     - entity: climate.zone_control_child1
 *       name: Child 1
 *   title: Zone Control                     # optional
 *   show_icon: true                         # optional, thermostat icon before the title
 *   look: material                          # optional: filled controls without outlines or separator lines, 40 px high (Material themes)
 *   default_view: week                      # optional, programme editor: week (default) | list
 *   save_delay: 2                           # optional, seconds between cloud calls while saving
 *   time_programs_action: true              # optional; false = read the programmes from the time_programs attribute (local patch) even
 *                                           # when the integration has the overkiz.get_time_programs action
 *   system_mode_action: climate             # optional; overkiz = the local patch's overkiz.set_system_mode instead of climate.set_hvac_mode
 *   zone_entities: true                     # optional; false = never use the zones' number / select / switch entities (programme, comfort /
 *                                           # eco temperatures, heating / cooling on-off, override end), always the climate attributes and the
 *                                           # batched overkiz.set_zone_settings
 *   fill_strength: 100                      # optional, 0-100: % of the colour in fills, the rest is white (pastel); 100 = full colour
 *   fill_text: "rgba(0,0,0,.8)"             # optional, text colour on filled items
 *   colors:                                 # optional; HA colour names (primary, accent, red, deep-orange...) or CSS
 *     heating: ...  cooling: ...  drying: ...  pending: ...  sent: ...  error: ...  away: ...  now: ... (time line in the week chart)   (heating/cooling = current_heating/current_cooling)
 * All options can also be set in the dashboard's visual card editor.
 *
 * Every edit stays in this browser tab until Save; Save sends one service call per changed programme,
 * per changed zone and for the holiday, one after the other (the Atlantic cloud is rate limited), and
 * stops at the first error. Controls are plain HTML styled with the theme's CSS variables (no HA-internal
 * elements). Source: src/settings-card.js; distributed with the thermostat card in one file, overkiz-atlantic-overkiz-atlantic-zone-control-settings-cards.js (build.sh).
 */
const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const PROGRAMS = ["1", "2", "3", "4"];
// zone settings that the integration may expose as entities: [domain, Overkiz state name (end of the unique id)]
const ZONE_ENTITIES = {
  program: ["select", "core:ActiveHeatingTimeProgramState"],
  program_cooling: ["select", "core:ActiveCoolingTimeProgramState"],
  comfort_heating: ["number", "core:ComfortHeatingTargetTemperatureState"],
  eco_heating: ["number", "core:EcoHeatingTargetTemperatureState"],
  comfort_cooling: ["number", "core:ComfortCoolingTargetTemperatureState"],
  eco_cooling: ["number", "core:EcoCoolingTargetTemperatureState"],
  heating_on: ["switch", "core:HeatingOnOffState"],
  cooling_on: ["switch", "core:CoolingOnOffState"],
  derogation: ["switch", "core:DerogationOnOffState"],
};
const MAX_WINDOWS = 3;
const DAY_END = 1439; // 23:59: the controller accepts it (tested 2026-12-18 on P3); "24:00" is not a valid time
const STEP_MIN = 15;
const LONG_PRESS_MS = 450;
// Material Design Icons (Apache 2.0) used by HA's own alerts, inlined (no HA-internal elements)
const ALERT_ICONS = {
  info: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",
  warn: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16",
  err: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z",
};
const TARGET_KINDS = { comfort: "C", eco: "E", manual: "M", override: "T", holiday: "H", drying: "D", off: "O" };
// what a kind letter stands for (legend, tooltips)
const KIND_WORDS = { override: "override", drying: "dry" };
// mdi:thermostat (Material Design Icons, Apache 2.0), inlined so the card needs no HA-internal icon element
// mdi: thermostat-auto, fire, snowflake, power, close, check, calendar-week, format-list-bulleted (as in the thermostat card)
const BTN_ICONS = {
  show: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z", // eye-outline
  hide: "M2,5.27L3.28,4L20,20.72L18.73,22L15.65,18.92C14.5,19.3 13.28,19.5 12,19.5C7,19.5 2.73,16.39 1,12C1.69,10.24 2.79,8.69 4.19,7.46L2,5.27M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9M12,4.5C17,4.5 21.27,7.61 23,12C22.18,14.08 20.79,15.88 19,17.19L17.58,15.76C18.94,14.82 20.06,13.54 20.82,12C19.17,8.64 15.76,6.5 12,6.5C10.91,6.5 9.84,6.68 8.84,7L7.3,5.47C8.74,4.85 10.33,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C12.69,17.5 13.37,17.43 14,17.29L11.72,15C10.29,14.85 9.15,13.71 9,12.28L5.6,8.87C4.61,9.72 3.78,10.78 3.18,12Z", // eye-off-outline
  schedule: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", // clock-outline
  override: "M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z", // timer-sand
  manual: "M21 7C21 5.62 19.88 4.5 18.5 4.5C18.33 4.5 18.16 4.5 18 4.55V4C18 2.62 16.88 1.5 15.5 1.5C15.27 1.5 15.04 1.53 14.83 1.59C14.46 .66 13.56 0 12.5 0C11.27 0 10.25 .89 10.04 2.06C9.87 2 9.69 2 9.5 2C8.12 2 7 3.12 7 4.5V10.39C6.66 10.08 6.24 9.85 5.78 9.73L5 9.5C4.18 9.29 3.31 9.61 2.82 10.35C2.44 10.92 2.42 11.66 2.67 12.3L5.23 18.73C6.5 21.91 9.57 24 13 24C17.42 24 21 20.42 21 16V7M19 16C19 19.31 16.31 22 13 22C10.39 22 8.05 20.41 7.09 18L4.5 11.45L5 11.59C5.5 11.71 5.85 12.05 6 12.5L7 15H9V4.5C9 4.22 9.22 4 9.5 4S10 4.22 10 4.5V12H12V2.5C12 2.22 12.22 2 12.5 2S13 2.22 13 2.5V12H15V4C15 3.72 15.22 3.5 15.5 3.5S16 3.72 16 4V12H18V7C18 6.72 18.22 6.5 18.5 6.5S19 6.72 19 7V16Z", // hand-back-right-outline
  zoff: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4M9,9V15H15V9", // stop-circle-outline
  auto: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z",
  heating: "M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",
  cooling: "M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",
  drying: "M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z", // water-percent, the icon Home Assistant uses for the dry mode
  power: "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13",
  cancel: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  apply: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",
  week: "M6 1H8V3H16V1H18V3H19C20.11 3 21 3.9 21 5V19C21 20.11 20.11 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.89 3.89 3 5 3H6V1M5 8V19H19V8H5M7 10H17V12H7V10Z",
  list: "M7,5H21V7H7V5M7,13V11H21V13H7M4,4.5A1.5,1.5 0 0,1 5.5,6A1.5,1.5 0 0,1 4,7.5A1.5,1.5 0 0,1 2.5,6A1.5,1.5 0 0,1 4,4.5M4,10.5A1.5,1.5 0 0,1 5.5,12A1.5,1.5 0 0,1 4,13.5A1.5,1.5 0 0,1 2.5,12A1.5,1.5 0 0,1 4,10.5M7,19V17H21V19H7M4,16.5A1.5,1.5 0 0,1 5.5,18A1.5,1.5 0 0,1 4,19.5A1.5,1.5 0 0,1 2.5,18A1.5,1.5 0 0,1 4,16.5Z",
};
const bi = (k) => `<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="${BTN_ICONS[k]}"/></svg>`;
const ICON_THERMOSTAT = "M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";
const SENT_TIMEOUT_MS = 5 * 60 * 1000;
const TEMP_FIELDS = {
  heating: { comfort: "comfort_heating", eco: "eco_heating" },
  cooling: { comfort: "comfort_cooling", eco: "eco_cooling" },
};

// a theme can set these for the cards only: --overkiz-atlantic-zone-control-<name>-color (heating, cooling, drying, pending, sent, error, away, now)
const DEFAULT_COLORS = {
  current_heating: "var(--overkiz-atlantic-zone-control-heating-color, var(--state-climate-heat-color, #ff8100))",
  current_cooling: "var(--overkiz-atlantic-zone-control-cooling-color, var(--state-climate-cool-color, #2b9af9))",
  // not the theme's --state-climate-dry-color: that one is an orange close to heating
  drying: "var(--overkiz-atlantic-zone-control-drying-color, #009688)",
  pending: "var(--overkiz-atlantic-zone-control-pending-color, var(--warning-color, #ffa600))",
  sent: "var(--overkiz-atlantic-zone-control-sent-color, var(--info-color, #039be5))",
  error: "var(--overkiz-atlantic-zone-control-error-color, var(--error-color, #db4437))",
  away: "var(--overkiz-atlantic-zone-control-away-color, var(--state-unavailable-color, var(--disabled-text-color, #9e9e9e)))", // --disabled-color is black in some themes
  now: "var(--overkiz-atlantic-zone-control-now-color, var(--primary-color, #03a9f4))",
};

// Unsaved edits per zone control, kept for the life of the browser tab (survive view switches).
const STORE_KEY = "zone-control-card-edits";
const STORE = (window.__zoneControlEdits = window.__zoneControlEdits || (() => {
  try { return JSON.parse(sessionStorage.getItem(STORE_KEY) || "{}"); } catch (e) { return {}; }
})());
function persistStore() {
  try { sessionStorage.setItem(STORE_KEY, JSON.stringify(STORE)); } catch (e) { /* private mode: in memory only */ }
}

const fmt = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
const toMin = (t) => {
  const m = String(t).match(/^(\d{1,2}):(\d{2})/);
  return m ? +m[1] * 60 + +m[2] : NaN;
};
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const num = (v) => (v === null || v === undefined || v === "" || isNaN(+v) ? null : +v);
const t1 = (v) => oazcTemp(v); // one decimal, the profile's decimal separator
const half = (v) => Math.round(v * 2) / 2;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function color(value) {
  if (!value) return null;
  return /^[a-z][a-z-]*$/.test(value) && !["transparent", "currentcolor", "inherit"].includes(value)
    ? `var(--${value}-color, ${value})`
    : value;
}

function parseText(text) {
  const out = [];
  let ok = true;
  for (const part of String(text || "").split(",")) {
    if (!part.trim()) continue;
    const m = part.trim().match(/^(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/);
    if (!m) { ok = false; continue; }
    const s = +m[1] * 60 + +m[2];
    const e = +m[3] * 60 + +m[4];
    if (e > s && e <= 1439) out.push({ s, e }); else ok = false;
  }
  out.sort((a, b) => a.s - b.s);
  for (let i = 1; i < out.length; i++) if (out[i].s < out[i - 1].e) ok = false;
  if (out.length > MAX_WINDOWS) ok = false;
  return { list: out, ok };
}
const toText = (list) => list.map((w) => `${fmt(w.s)}-${fmt(w.e)}`).join(", ");
const sameList = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// local "YYYY-MM-DDTHH:MM" for <input type=datetime-local>
function localInput(date) {
  if (!date) return "";
  const d = new Date(date);
  if (isNaN(d)) return "";
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

class ZoneControlCard extends HTMLElement {
  static getConfigElement() { return document.createElement("overkiz-atlantic-zone-control-settings-card-editor"); }

  static getStubConfig(hass) {
    const main = Object.keys(hass.states).find((e) => e.startsWith("climate.") && hass.states[e].attributes.time_programs);
    return { entity: main || "climate.zone_control" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("overkiz-atlantic-zone-control-settings-card: 'entity' (the zone control climate) is required");
    this._cfg = { save_delay: 2, ...config }; // no title = the default one, in the user's language
    if (config.look === "material") this.setAttribute("look", "material"); else this.removeAttribute("look");
    const c = { ...DEFAULT_COLORS };
    const user = config.colors || {};
    if (user.current) c.current_heating = c.current_cooling = color(user.current);
    if (user.heating) c.current_heating = color(user.heating);
    if (user.cooling) c.current_cooling = color(user.cooling);
    for (const k of Object.keys(DEFAULT_COLORS)) if (user[k]) c[k] = color(user[k]);
    this._colors = c;
    const fs = Number(config.fill_strength);
    this._fill = Number.isFinite(fs) ? Math.max(0, Math.min(100, fs)) : 100;
    this._fillText = config.fill_text || "rgba(0, 0, 0, 0.8)";
    this._program = this._program || "1";
    // undefined = automatic (List on narrow cards); set once the user picks Week or List
    if (this._cfg.default_view === "list") this._textMode = this._textMode ?? true;
    else if (this._cfg.default_view === "week") this._textMode = this._textMode ?? false;
    this._sent = this._sent || {};
    this._status = this._status || null;
    this._renderKey = null;
    if (this.shadowRoot) this._render(true);
  }

  getCardSize() { return 14; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }

  get _edits() {
    const k = this._cfg.entity;
    return (STORE[k] = STORE[k] || { programs: {}, zones: {}, absence: null });
  }

  set hass(hass) {
    this._hass = hass;
    oazcSetLanguage(hass);
    if (!this.shadowRoot) this._build();
    if (this._drag) return;
    this._render(false);
  }

  connectedCallback() {
    this._unload = (ev) => { if (this._pendingCount() > 0) { ev.preventDefault(); ev.returnValue = ""; } };
    window.addEventListener("beforeunload", this._unload);
    // a tap anywhere outside the card closes the override popup
    this._outside = (ev) => { if ((this._ovrOpen || this._tpOpen) && !ev.composedPath().includes(this)) { this._ovrOpen = null; this._tpOpen = null; this._render(true); } };
    document.addEventListener("pointerdown", this._outside, true);
    // Escape closes the popup wherever the focus is (a re-render moves focus out of the card)
    this._esc = (ev) => {
      if (ev.key !== "Escape" || !(this._ovrOpen || this._tpOpen)) return;
      const sel = this._ovrOpen ? `.ovr-wide .ovr-btn[data-z="${CSS.escape(this._ovrOpen)}"]`
        : `.tchip[data-tp="${CSS.escape(this._tpOpen)}"]`;
      this._ovrOpen = null;
      this._tpOpen = null;
      this._render(true);
      const btn = this.shadowRoot.querySelector(sel);
      if (btn) btn.focus();
    };
    document.addEventListener("keydown", this._esc, true);
  }
  disconnectedCallback() {
    window.removeEventListener("beforeunload", this._unload);
    document.removeEventListener("pointerdown", this._outside, true);
    document.removeEventListener("keydown", this._esc, true);
  }

  // ------------------------------------------------------------------ data

  get _main() { return this._hass && this._hass.states[this._cfg.entity]; }

  _zones() {
    const hass = this._hass;
    let list = this._cfg.zones;
    if (!list) {
      list = Object.keys(hass.states)
        .filter((e) => e.startsWith("climate.") && e !== this._cfg.entity && hass.states[e].attributes.active_heating_time_program !== undefined)
        .sort((a, b) => String(hass.states[a].attributes.friendly_name).localeCompare(String(hass.states[b].attributes.friendly_name)));
    }
    return list
      .map((z) => (typeof z === "string" ? { entity: z } : z))
      .filter((z) => hass.states[z.entity])
      .map((z) => {
        const st = hass.states[z.entity];
        return { ...z, st, a: st.attributes, name: z.name || st.attributes.friendly_name || z.entity };
      });
  }

  _mode() {
    const op = this._main && this._main.attributes.operating_mode;
    return op === "cooling" ? "cooling" : op === "heating" ? "heating" : op || null;
  }

  _tempView() { return this._view || (this._mode() === "cooling" ? "cooling" : "heating"); }

  // The time programmes: from the integration's get_time_programs action when it exists (read again when the zone
  // control changes, after a save and once a minute), else from the time_programs attribute of the local patch.
  _progs() {
    const attr = this._main && this._main.attributes.time_programs;
    const svc = this._hass.services && this._hass.services.overkiz;
    if (this._cfg.time_programs_action === false || !svc || !svc.get_time_programs) return attr || null;
    const stamp = `${this._main ? this._main.last_updated : ""}|${Math.floor(Date.now() / 60000)}|${this._tpForce || 0}`;
    if (stamp !== this._tpStamp && !this._tpLoading && this._main) {
      this._tpStamp = stamp;
      this._tpLoading = true;
      this._hass.callWS({ type: "call_service", domain: "overkiz", service: "get_time_programs", target: { entity_id: this._cfg.entity }, return_response: true })
        .then((r) => {
          const res = r && r.response && r.response[this._cfg.entity];
          if (res && res.time_programs) { this._tp = res.time_programs; this._tpFailed = false; } else this._tpFailed = true;
        })
        .catch(() => { this._tpFailed = true; })
        .finally(() => { this._tpLoading = false; this._render(false); });
    }
    return this._tp || (this._tpFailed ? attr : null) || null;
  }

  _devWindows(p, day) {
    const progs = this._progs() || {};
    return ((progs[p] || {})[day] || [])
      .map((w) => ({ s: toMin(w.start), e: toMin(w.end) }))
      .filter((w) => !isNaN(w.s) && !isNaN(w.e) && w.e > w.s)
      .sort((a, b) => a.s - b.s);
  }

  _windows(p, day) {
    const e = this._edits.programs[p];
    return e && e[day] ? e[day].map((w) => ({ ...w })) : this._devWindows(p, day);
  }

  _setWindows(p, day, list) {
    const progs = this._edits.programs;
    progs[p] = progs[p] || {};
    const clean = [...list].sort((a, b) => a.s - b.s);
    if (sameList(clean, this._devWindows(p, day))) delete progs[p][day];
    else progs[p][day] = clean;
    if (!Object.keys(progs[p]).length) delete progs[p];
  }

  // The zone's own number / select entity for a setting, when the integration provides one; null = use the
  // climate attribute and the batched Overkiz action. Matched through the entity registry: the zone climate's
  // unique id is the device URL and its setting entities are "<device URL>-<state name>" (all zones can share
  // one HA device, so the device alone does not tell them apart).
  _loadZoneEnts() {
    if (this._zoneEnts || this._zoneEntsLoading || this._cfg.zone_entities === false) return;
    this._zoneEntsLoading = true;
    this._hass.callWS({ type: "config/entity_registry/list" }).then((list) => {
      const byId = {};
      for (const e of list) if (e.platform === "overkiz") byId[e.entity_id] = e.unique_id;
      const map = {};
      for (const [climate, uid] of Object.entries(byId)) {
        if (!climate.startsWith("climate.")) continue;
        for (const [id, u] of Object.entries(byId)) {
          if (!u.startsWith(uid + "-")) continue;
          for (const [field, def] of Object.entries(ZONE_ENTITIES))
            if (id.startsWith(def[0] + ".") && u === `${uid}-${def[1]}`) map[`${climate}|${field}`] = id;
        }
      }
      this._zoneEnts = map;
      this._render(true);
    }).catch(() => { this._zoneEnts = {}; }).finally(() => { this._zoneEntsLoading = false; });
  }

  _zoneEnt(z, field) {
    if (this._cfg.zone_entities === false) return null;
    if (!this._zoneEnts) { this._loadZoneEnts(); return null; }
    const id = this._zoneEnts[`${z.entity}|${field}`];
    const st = id && this._hass.states[id];
    return st && st.state !== "unavailable" && st.state !== "unknown" ? id : null;
  }

  _zoneDev(z, field) {
    const a = z.a;
    const ent = this._zoneEnt(z, field);
    if (ent) {
      const v = this._hass.states[ent].state;
      if (field === "heating_on" || field === "cooling_on" || field === "derogation") return v === "on";
      return field === "program" ? String(v) : num(v);
    }
    switch (field) {
      case "program": return a.active_heating_time_program !== undefined ? String(a.active_heating_time_program) : null;
      case "heating_on": return a.heating_on === undefined ? null : a.heating_on;
      case "cooling_on": return a.cooling_on === undefined ? null : a.cooling_on;
      case "comfort_heating": return num(a.comfort_heating_temperature);
      case "eco_heating": return num(a.eco_heating_temperature);
      case "comfort_cooling": return num(a.comfort_cooling_temperature);
      case "eco_cooling": return num(a.eco_cooling_temperature);
      default: return null;
    }
  }

  _zoneEdit(z) { return this._edits.zones[z.entity] || {}; }

  _setZoneEdit(z, field, value) {
    const zs = this._edits.zones;
    const e = (zs[z.entity] = zs[z.entity] || {});
    if (value === undefined || (field !== "derogation_temperature" && field !== "derogation" && value === this._zoneDev(z, field))) delete e[field];
    else e[field] = value;
    if (!Object.keys(e).length) delete zs[z.entity];
  }

  _limits(z, mode) {
    const a = z.a;
    return mode === "cooling"
      ? [num(a.minimum_cooling_temperature) ?? 18, num(a.maximum_cooling_temperature) ?? 27]
      : [num(a.minimum_heating_temperature) ?? 16, num(a.maximum_heating_temperature) ?? 24];
  }

  _absenceDev() {
    const a = (this._main && this._main.attributes) || {};
    return {
      start: a.absence_start || null,
      end: a.absence_end || null,
      temp: num(a.absence_heating_temperature),
      active: !!a.absence_active,
      planned: !!a.absence_planned,
    };
  }

  // the system's mode as the switch shows it: auto (heating/cooling switch on), heating, cooling, drying, off
  _systemDev() {
    const a = (this._main && this._main.attributes) || {};
    if (a.auto_switch === "on") return "auto";
    return { heating: "heating", cooling: "cooling", drying: "drying", stop: "off" }[a.operating_mode] || null;
  }

  _zoneOff(z, mode) {
    const e = this._zoneEdit(z);
    const f = mode === "cooling" ? "cooling_on" : "heating_on";
    const v = e[f] !== undefined ? e[f] : this._zoneDev(z, f);
    return v === false;
  }

  // the zone's next programme change ("13:30 E", "Mon 04:30 C"), from the programme on the heating
  _nextChange(z) {
    if (z.a.derogation === true || this._absenceDev().active || z.a.heating_mode !== "internalScheduling") return "";
    const prog = this._zoneDev(z, "program");
    if (!prog) return "";
    const now = new Date();
    const today = (now.getDay() + 6) % 7;
    const m = now.getHours() * 60 + now.getMinutes();
    for (let k = 0; k < 8; k++) {
      const d = (today + k) % 7;
      for (const w of this._devWindows(prog, DAYS[d])) {
        const day = k === 0 ? "" : `${tr(DAY_LABELS[d])} `;
        if (k === 0 && w.s <= m && m < w.e) return `${day}${fmt(w.e)} ${TARGET_KINDS.eco}`;
        if (k > 0 || w.s > m) return `${day}${fmt(w.s)} ${TARGET_KINDS.comfort}`;
      }
    }
    return "";
  }

  // what the programme says now (comfort/eco) and since when (minutes today), for zones on their programme
  _programmeNow(z) {
    if (z.a.derogation === true || this._absenceDev().active || z.a.heating_mode !== "internalScheduling") return null;
    const prog = this._zoneDev(z, "program");
    if (!prog) return null;
    const now = new Date();
    const m = now.getHours() * 60 + now.getMinutes();
    const list = this._devWindows(prog, DAYS[(now.getDay() + 6) % 7]);
    const inW = list.find((w) => w.s <= m && m < w.e);
    if (inW) return { kind: "comfort", since: inW.s };
    const before = list.filter((w) => w.e <= m).pop();
    return { kind: "eco", since: before ? before.e : 0 };
  }

  _staleTip(z, mode) {
    const p = this._programmeNow(z);
    const kind = this._targetKind(z, mode);
    if (!p || (kind !== "comfort" && kind !== "eco") || p.kind === kind) return "";
    const now = new Date();
    if (now.getHours() * 60 + now.getMinutes() - p.since < 2) return ""; // normal delay right after a change
    return tr("Schedule: {0} since {1}; the heating still reports {2}. The Atlantic cloud may not have reported the switch yet.", [p.kind, fmt(p.since), kind]);
  }

  _pendingCount() {
    const e = this._edits;
    let n = 0;
    for (const p of Object.values(e.programs)) n += Object.keys(p).length;
    for (const z of Object.values(e.zones)) n += Object.keys(z).length;
    if (e.absence) n += 1;
    if (e.system) n += 1;
    return n;
  }

  _absenceError() {
    const ab = this._edits.absence;
    if (!ab || ab.cancel) return null;
    if (!ab.end) return tr("Choose when the holiday ends.");
    const s = ab.start ? new Date(ab.start) : new Date();
    const en = new Date(ab.end);
    if (isNaN(en) || isNaN(s)) return tr("Invalid date.");
    if (en <= s) return tr("The holiday must end after it starts.");
    if (en <= new Date()) return tr("The holiday end is in the past.");
    return null;
  }

  // "sent" markers: what was saved, shown in the sent colour until the device reports it
  _sentState(key, devValue) {
    const s = this._sent[key];
    if (!s) return null;
    if (JSON.stringify(s.value) === JSON.stringify(devValue)) { delete this._sent[key]; return null; }
    if (Date.now() - s.at > SENT_TIMEOUT_MS) { delete this._sent[key]; return "error"; }
    return "sent";
  }

  // ------------------------------------------------------------------ DOM

  _build() {
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${this._css()}</style><ha-card><div class="card"></div></ha-card>`;
    this._el = root.querySelector(".card");
    root.addEventListener("click", (ev) => this._onClick(ev));
    root.addEventListener("change", (ev) => this._onChange(ev));
    root.addEventListener("pointerdown", (ev) => this._onPointerDown(ev));
    root.addEventListener("dblclick", (ev) => this._onDblClick(ev));
    // while a bar is dragged by touch the page must not scroll
    root.addEventListener("touchmove", (ev) => { if (this._drag) ev.preventDefault(); }, { passive: false });
    root.addEventListener("focusout", () => setTimeout(() => { if (this._deferred) this._render(false); }, 0));
  }

  _css() {
    return `
      :host { display: block; }
      ha-card { padding: var(--ha-space-4, 16px); box-sizing: border-box; height: 100%; }
      .card { container-type: inline-size; color: var(--primary-text-color, var(--ha-color-text-primary)); font-size: var(--ha-font-size-m, 14px); }
      .zc { font-family: var(--mdc-typography-font-family, var(--ha-font-family-body, inherit)); --zc-now: ${this._colors.now};
            --zc-bg: var(--card-background-color, var(--ha-card-background, #fff));
            --zc-cur-fill: color-mix(in srgb, var(--zc-cur) ${this._fill}%, #fff);
            --zc-pend-fill: color-mix(in srgb, var(--zc-pend) ${this._fill}%, #fff);
            --zc-fill-text: ${this._fillText};
            --zc-pend: ${this._colors.pending}; --zc-sent: ${this._colors.sent}; --zc-err: ${this._colors.error}; --zc-away: ${this._colors.away}; --zc-dry: ${this._colors.drying}; }
      .zc.heating { --zc-cur: ${this._colors.current_heating}; }
      .zc.cooling { --zc-cur: ${this._colors.current_cooling}; }
      .head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px var(--ha-space-6, 24px); margin-bottom: var(--ha-space-3, 12px);
        padding-bottom: var(--ha-space-3, 12px); border-bottom: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); }
      .head + .banners { border-top: 0; margin-top: calc(-1 * var(--ha-space-3, 12px)); }
      .head .tl { display: flex; align-items: center; gap: var(--ha-space-3, 12px); min-width: 0; }
      .sysw { margin-left: auto; display: inline-flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: var(--ha-space-1, 4px) var(--ha-space-2, 8px); font-weight: normal; }
      /* phones: the five system modes would be too wide for one line: own full-width line, 3 + 2 buttons in two rows */
      @container (max-width: 520px) {
        .sysw { margin-left: 0; width: 100%; justify-content: flex-start; }
        .seg.sys { display: grid; grid-template-columns: repeat(6, 1fr); width: 100%; border-radius: var(--ha-border-radius-xl, 16px) !important; }
        .seg.sys button { grid-column: span 2; }
        .seg.sys button:nth-child(n+4) { grid-column: span 3; border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
        .seg.sys button:nth-child(4) { border-left: 0; }
        /* the four zone modes: two rows of two */
        .seg.zmodes { display: grid; grid-template-columns: repeat(2, 1fr); width: 100%; border-radius: var(--ha-border-radius-xl, 16px) !important; }
        .seg.zmodes button:nth-child(n+3) { border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
        .seg.zmodes button:nth-child(3) { border-left: 0; }
      }
      .sysnow { display: inline-flex; align-items: center; gap: 2px; font-size: var(--ha-font-size-s, 12px); font-weight: 500; }
      .sysnow .bi { width: 16px; height: 16px; }
      .notused { font-size: var(--ha-font-size-s, 12px); color: var(--zc-pend); }
      .head .rt { justify-self: end; }
      .title { font-size: var(--ha-font-size-xl, 20px); font-weight: 500; }
      .logo { width: 28px; height: 28px; fill: var(--primary-text-color, var(--ha-color-text-primary)); flex: none; margin-right: -4px; }
      .chip { border-radius: var(--ha-border-radius-lg, 12px); padding: 3px 10px; font-size: var(--ha-font-size-s, 12px); border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); white-space: nowrap; }
      .chip.cur { background: color-mix(in srgb, var(--zc-cur) 18%, transparent); border-color: var(--zc-cur); }
      .chip.away { background: color-mix(in srgb, var(--zc-away) 30%, transparent); border-color: var(--zc-away); }
      .cols { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 340px); gap: var(--ha-space-4, 16px) 32px; }
      @container (max-width: 1000px) { .cols { grid-template-columns: minmax(0, 1fr); } }
      .zwrap { container-type: inline-size; min-width: 0; }
      .dot { color: var(--zc-cur); font-size: var(--ha-font-size-xs, 10px); vertical-align: middle; }
      .seg button.sel .dot { color: inherit; }
      h3 { font-size: var(--ha-font-size-l, 16px); font-weight: 500; margin: var(--ha-space-1, 4px) 0 var(--ha-space-2, 8px); display: flex; align-items: center; gap: var(--ha-space-2, 8px); flex-wrap: wrap; }
      h3 .grow { flex: 1; }
      .muted { color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-size: var(--ha-font-size-s, 12px); }
      section { margin-bottom: var(--ha-space-4, 16px); }
      .zc > .zwrap + section, .zc > section + section { border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); padding-top: var(--ha-space-3, 12px); }
      button { border-radius: var(--ha-border-radius-pill, 9999px) !important; }
      button { font: inherit; color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--oazc-tonal, var(--secondary-background-color, rgba(127,127,127,.12)));
               border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-md, 8px); padding: var(--ha-space-1, 4px) 10px; cursor: pointer; min-height: 32px; }
      button:hover:not(:disabled) { border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--ha-color-focus, var(--primary-color)); outline-offset: 2px; }
      button:disabled { opacity: .45; cursor: default; }
      button.icon { min-width: 30px; padding: 0 6px; font-weight: 600; }
      input { font: inherit; color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--card-background-color, transparent);
              border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-md, 8px); padding: var(--ha-space-1, 4px) var(--ha-space-2, 8px); min-height: 32px; box-sizing: border-box; }
      input.bad { border-color: var(--zc-err); }
      .seg { border-radius: var(--ha-border-radius-pill, 9999px) !important; display: inline-flex; border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); overflow: hidden; }
      .seg button { border: 0; border-radius: 0 !important; background: transparent; min-width: 36px; font-size: var(--ha-font-size-m, 14px); font-weight: normal; min-height: 32px; }
      h3 button { font-size: var(--ha-font-size-m, 14px); font-weight: normal; }
      h3 .rt, .foot .rt { margin-left: auto; } /* right-hand switches stay right, also on their own line */
      .seg button:has(.bi) { display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
      .bi { width: 18px; height: 18px; fill: currentColor; flex: none; }
      .seg button + button { border-left: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
      .seg button.on { background: var(--zc-cur-fill); color: var(--zc-fill-text); }
      .seg button.sel { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, var(--ha-color-on-primary-loud, #fff)); }
      /* pending = dashed outline + stripes (distinguishable from "current" even when the colours are close) */
      .pend { outline: 2px dashed var(--zc-pend); outline-offset: -2px;
              background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--zc-pend) 35%, transparent) 0 5px, transparent 5px 10px) !important; }
      .bar.pend { background: repeating-linear-gradient(135deg, var(--zc-pend-fill) 0 6px, color-mix(in srgb, var(--zc-pend-fill) 55%, #fff) 6px 12px) !important; }
      .bar.pend .t { font-weight: 600; }
      .seg button.sel.pend { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)) !important; outline-width: 3px; }
      .sent { outline: 2px dotted var(--zc-sent); outline-offset: -2px; }
      .err { outline: 2px solid var(--zc-err); outline-offset: -2px; }
      .zones { display: grid; grid-template-columns: minmax(64px, auto) auto auto auto auto auto auto; gap: 6px var(--ha-space-3, 12px); align-items: center; }
      .zones .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
      .zones .kind { font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-weight: 600; margin-left: 2px; }
      .zones .kind.dry { color: var(--zc-dry); }
      .act .ar { display: flex; gap: var(--ha-space-2, 8px); font-size: var(--ha-font-size-m, 14px); padding: 2px 0; align-items: baseline; flex-wrap: wrap; }
      .act .ar .at { color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-variant-numeric: tabular-nums; min-width: 3.2em; }
      .act .ar.bad { color: var(--zc-err); }
      .act .alist { max-height: 360px; overflow-y: auto; }
      .zrow { display: contents; }
      .zrow.zoff > .znow, .zrow.zoff > .target { opacity: .45; } /* schedule, comfort and eco stay editable while off */
      .ovr-btn.zon { display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
      .zmw { position: relative; display: inline-block; }
      .stale { text-decoration: underline dotted var(--zc-pend) 2px; text-underline-offset: 3px; cursor: help; }
      .next { font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-weight: normal; }
      /* same look as HA's own alerts: 12 % tint, 4 px corners, coloured icon, normal text */
      .banner { display: flex; align-items: center; gap: var(--ha-space-2, 8px); padding: var(--ha-space-2, 8px); border-radius: var(--ha-border-radius-sm, 4px); margin: 0 0 var(--ha-space-2, 8px); font-size: var(--ha-font-size-m, 14px);
                color: var(--primary-text-color, var(--ha-color-text-primary)); background: color-mix(in srgb, var(--b) 12%, transparent); }
      .banners { border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); border-bottom: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary)));
                 padding: var(--ha-space-3, 12px) 0 var(--ha-space-1, 4px); margin-bottom: var(--ha-space-3, 12px); }
      .banner svg { width: 24px; height: 24px; flex: none; fill: var(--b); }
      .banner.err { --b: var(--error-color, #db4437); } .banner.warn { --b: var(--warning-color, #ffa600); } .banner.info { --b: var(--info-color, #039be5); }
      @media (pointer: coarse) {
        .stepper button, .seg button, .ovr-btn, .tchip, .foot .seg button { min-height: 40px; min-width: 40px; }
        .stepper button { width: 40px; }
      }
      /* 6. an unavailable zone is greyed out like everywhere in Home Assistant */
      .zrow.zna > * { opacity: .45; }
      .klegend { display: flex; gap: var(--ha-space-3, 12px); flex-wrap: wrap; font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); margin-top: 6px; }
      .klegend b { font-weight: 600; }
      .klegend { align-items: baseline; }
      .dashtop { border-top: 1px dashed var(--primary-text-color, var(--ha-color-text-primary)); padding-top: var(--ha-space-2, 8px); margin-top: var(--ha-space-2, 8px); }
      /* an Activity entry: the time stays left, the text wraps beside it */
      .act .ar { flex-wrap: nowrap !important; }
      .act .ar > .tx { flex: 1; min-width: 0; overflow-wrap: anywhere; }
      .act .ar > .muted, .act .ar > .at { flex: none; }
      .klegend { border-top: 1px dashed var(--primary-text-color, var(--ha-color-text-primary)); padding-top: var(--ha-space-2, 8px); margin-top: var(--ha-space-2, 8px); }
      .zones .h { font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      .zname { font-weight: 500; }
      .tgt-narrow { display: none; }
      .znow { font-size: var(--ha-font-size-m, 14px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); white-space: nowrap; }
      .stepper { display: inline-flex; align-items: center; gap: 2px; }
      .stepper .v { min-width: 38px; text-align: center; padding: var(--ha-space-1, 4px) 2px; border-radius: var(--ha-border-radius-md, 8px); font-variant-numeric: tabular-nums; }
      .stepper button { min-width: 26px; min-height: 26px; padding: 0; }
      .ovr { display: flex; align-items: center; gap: var(--ha-space-1, 4px); flex-wrap: wrap; }
      .v.on-v { background: var(--zc-cur-fill); color: var(--zc-fill-text); }
      .ovr-cell { position: relative; }
      .zlabel { font-weight: 500; }
      .offt { color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      .ovr-btn.mode { width: auto; min-width: 104px; display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding: var(--ha-space-1, 4px) var(--ha-space-3, 12px); }
      .mdp { min-width: 280px; display: flex; flex-direction: column; gap: var(--ha-space-2, 8px); }
      .mdp .md-t { display: flex; align-items: center; justify-content: space-between; gap: var(--ha-space-2, 8px); }
      .mdp .md-t.dis { opacity: .45; }
      .pop-a .ok { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, var(--ha-color-on-primary-loud, #fff)); border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      .ovr-narrow { display: none; }
      .ovr-btn { width: 64px; padding: var(--ha-space-1, 4px) var(--ha-space-1, 4px); font-variant-numeric: tabular-nums; }
      .ovr-btn.on { background: var(--zc-cur-fill); color: var(--zc-fill-text); }
      /* raised surface: the card colour moved 10 % toward the text colour (lighter on dark themes), a primary-colour frame and a two-layer shadow */
      .pop { position: absolute; z-index: 5; right: 0; top: calc(100% + 4px); min-width: 200px; padding: 10px var(--ha-space-3, 12px); border-radius: var(--ha-border-radius-lg, 12px);
             background: color-mix(in srgb, var(--primary-text-color, #000) 10%, var(--card-background-color, var(--ha-card-background, #fff)));
             border: 2px solid var(--primary-color, var(--ha-color-fill-primary-loud-resting));
             box-shadow: 0 2px 6px rgba(0,0,0,.4), 0 10px 28px rgba(0,0,0,.5); display: flex; flex-direction: column; gap: var(--ha-space-2, 8px); }
      .pop.up { top: auto; bottom: calc(100% + 4px); }
      .tpw { position: relative; display: inline-block; }
      .tchip { font-variant-numeric: tabular-nums; min-width: 62px; }
      .tchip[aria-expanded="true"] { border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      .pop.tp { left: 0; right: auto; min-width: 0; width: 252px; }
      .tp-h { display: grid; grid-template-columns: repeat(6, 1fr); gap: var(--ha-space-1, 4px); }
      .tp-m { display: grid; grid-template-columns: repeat(auto-fit, minmax(40px, 1fr)); gap: var(--ha-space-1, 4px); }
      .tp-h button, .tp-m button { padding: var(--ha-space-1, 4px) 0; min-height: 32px; font-variant-numeric: tabular-nums; }
      .tp-h button.cur, .tp-m button.cur { background: var(--zc-cur-fill); color: var(--zc-fill-text); }
      .pop.cal { width: 280px; }
      .cal-h { display: flex; align-items: center; justify-content: space-between; gap: var(--ha-space-2, 8px); }
      .cal-g { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
      .cal-g .wd { text-align: center; color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-size: var(--ha-font-size-s, 12px); padding: 2px 0; }
      .cal-g button { padding: 0; min-height: 32px; font-variant-numeric: tabular-nums; }
      .cal-g button.o { opacity: .5; }
      .cal-g button.td { border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      .cal-g button.cur { background: var(--zc-cur-fill); color: var(--zc-fill-text); opacity: 1; }
      .tp-w { color: var(--zc-err); font-size: var(--ha-font-size-m, 14px); font-weight: 500; white-space: nowrap; }
      .tp-a .grow { flex: 1; }
      .tp-a { border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); padding-top: var(--ha-space-2, 8px); display: flex; align-items: center; gap: var(--ha-space-2, 8px); }
      .tp-a .tp-ok { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, var(--ha-color-on-primary-loud, #fff)); border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      .pop-t { font-weight: 500; font-size: var(--ha-font-size-m, 14px); }
      .pop-a { display: flex; gap: var(--ha-space-2, 8px); justify-content: flex-end; flex-wrap: wrap; }
      .ovr .tag { font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      @container (max-width: 700px) {
        .zones { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: var(--ha-space-1, 4px) var(--ha-space-3, 12px); }
        .zones .num.target { display: none; }
        /* room · target · next change: right aligned, wraps between the parts when the line is too short */
        .zones .znow { white-space: normal; text-align: right; line-height: 1.35; }
        .znow .room, .tgt-narrow .nw, .tgt-narrow .next { display: inline-block; white-space: nowrap; }
        .tgt-narrow .next { margin-left: 4px; font-size: inherit; opacity: .65; } /* same size as the line, greyer */
        .ovr-wide { display: none; }
        .ovr-narrow { display: flex; flex: 1; flex-wrap: wrap; align-items: center; justify-content: center; gap: var(--ha-space-2, 8px); }
        .ovr-cell { flex: 1; }
        .zones .cell.wide .ovr-narrow .seg { flex: 1 0 100%; } /* the manual temperature goes on its own line */
        .ovr-narrow button { min-width: 40px; min-height: 40px; }
        .ovr-narrow .stepper button { min-width: 40px; min-height: 40px; }
        .tgt-narrow { display: inline; margin-left: 4px; }
        .zones .h { display: none; }
        .zones .zname { grid-column: 1; }
        /* a thin dashed line in the text colour above every zone */
        .zrow::before { content: ""; grid-column: 1 / -1; border-top: 1px dashed var(--oazc-dash, var(--primary-text-color, var(--ha-color-text-primary))); margin: var(--ha-space-2, 8px) 0 var(--ha-space-1, 4px); }
        /* room, target and next change on the zone name's line: right-aligned, may reach into the name's column */
        /* at most 2/3 of the width; wraps between its parts (room, target, next change), right aligned */
        .zones .znow { grid-column: 2; display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: baseline; column-gap: 4px; white-space: normal; min-width: 0; }
        .zones .znow .tgt-narrow { display: contents; }
        .zones .zname { overflow-wrap: anywhere; }
        .zones .zname { align-self: baseline; }
        .zones .cell.wide { grid-column: 1 / -1; display: flex; align-items: center; gap: var(--ha-space-2, 8px); }
        .zones .cell[data-lbl]::before { content: attr(data-lbl); font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); min-width: 64px; }
        /* Schedule, Comfort and Eco: one line each, label left, control right */
        .zones .stepper.cell { grid-column: 1 / -1; display: flex; align-items: center; justify-content: flex-end; }
        .zones .stepper.cell::before { margin-right: auto; }
        .zones .cell.wide .seg { flex: 1; } .zones .cell.wide .seg button { flex: 1; }
        .zones .cell.wide[data-lbl] .seg { flex: 0 0 auto; margin-left: auto; }
        .zones .cell.wide[data-lbl] .seg button { flex: 0 0 auto; min-width: 44px; }
      }
      .hol { display: flex; flex-wrap: wrap; gap: var(--ha-space-2, 8px) 22px; align-items: center; }
      .hol .hf { display: inline-flex; align-items: center; gap: var(--ha-space-2, 8px); }
      .hol .lbl { min-width: 2.6em; } /* From and To equally wide, so they line up when the row wraps */
      .hol .dt { display: inline-flex; gap: var(--ha-space-1, 4px); padding: 2px; border-radius: var(--ha-border-radius-lg, 12px); }
      .hol .dt.bad { outline: 2px solid var(--zc-err); }
      .hol .dt { position: relative; }
      .dchip { min-width: 104px; }
      .dhid { position: absolute; left: 0; bottom: 0; width: 1px; height: 1px; min-height: 0; padding: 0; border: 0; opacity: 0; pointer-events: none; }
      .hol select { font: inherit; color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--card-background-color, transparent);
        border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-md, 8px); padding: var(--ha-space-1, 4px) 6px; min-height: 32px; font-variant-numeric: tabular-nums; }
      .hol .row { display: flex; gap: var(--ha-space-2, 8px); align-items: center; flex-wrap: wrap; }
      .msg { font-size: var(--ha-font-size-m, 14px); margin-top: 6px; }
      .msg.err { outline: none; color: var(--zc-err); }
      .wk { display: flex; gap: 3px; }
      .axis { position: relative; width: 22px; color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-size: var(--ha-font-size-xs, 10px); }
      .axis span { position: absolute; transform: translateY(-50%); }
      .day { flex: 1; text-align: center; font-size: var(--ha-font-size-s, 12px); min-width: 0; }
      .col { position: relative; margin-top: 2px; background: color-mix(in srgb, var(--primary-text-color, var(--ha-color-text-primary)) 7%, transparent); border-radius: var(--ha-border-radius-sm, 4px);
             overflow: hidden; cursor: crosshair; user-select: none; -webkit-user-select: none; touch-action: pan-y; -webkit-touch-callout: none; }
      .col:has(.bar.sel) { overflow: visible; }
      .bar.sel { overflow: visible; touch-action: none; z-index: 4; outline: 2px solid var(--primary-color, var(--ha-color-fill-primary-loud-resting)); outline-offset: 1px; }
      .grip { position: absolute; left: 50%; width: 40px; height: 24px; margin-left: -20px; border-radius: var(--ha-border-radius-lg, 12px); z-index: 5; touch-action: none;
              background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); box-shadow: 0 1px 4px rgba(0,0,0,.4); }
      .grip::after { content: ""; position: absolute; left: 12px; right: 12px; top: 11px; height: 2px; background: var(--text-primary-color, var(--ha-color-on-primary-loud, #fff)); }
      .grip.top { top: -26px; } .grip.bot { bottom: -26px; } /* fully outside: the whole bar stays free for moving */
      /* touch screens: no × on unselected bars (a touch on a short bar hit it by accident); the selected bar
         gets a large × outside, on its right at mid-height, clear of the body and the grips */
      @media (pointer: coarse) {
        .bar:not(.sel) .x { display: none; }
        .bar.sel .x { top: 50%; right: -16px; width: 28px; height: 28px; margin-top: -14px; padding: 0; line-height: 1; font-size: var(--ha-font-size-xl, 20px);
                      display: flex; align-items: center; justify-content: center; border-radius: 50%; z-index: 6;
                      /* same look as the grips */
                      background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, var(--ha-color-on-primary-loud, #fff)); box-shadow: 0 1px 4px rgba(0,0,0,.4); }
      }
      .col.arming { outline: 2px solid var(--primary-color, var(--ha-color-fill-primary-loud-resting)); outline-offset: -2px; transition: outline-color .45s; }
      .now { position: absolute; left: 0; right: 0; height: 0; border-top: 2px dashed var(--zc-now); z-index: 2; pointer-events: none; }
      .day.today > div:first-child { font-weight: 600; }
      .grid { position: absolute; left: 0; right: 0; height: 1px; background: var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); pointer-events: none; }
      .bar { position: absolute; left: 2px; right: 2px; background: var(--zc-cur-fill); border-radius: var(--ha-border-radius-sm, 4px); cursor: grab; box-sizing: border-box;
             overflow: hidden; color: var(--zc-fill-text); }
      .bar.drag { opacity: .85; cursor: grabbing; }
      .bar .t { position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); font-size: var(--ha-font-size-s, 12px); line-height: 1.15; pointer-events: none; }
      @container (max-width: 700px) { .bar .t { font-size: var(--ha-font-size-xs, 10px); line-height: 1.1; } }
      .bar .x { position: absolute; top: 1px; right: 1px; width: 16px; height: 16px; line-height: 15px; font-size: var(--ha-font-size-m, 14px); font-weight: 600;
                cursor: pointer; z-index: 3; border-radius: var(--ha-border-radius-md, 8px); }
      .bar .x:hover { background: rgba(0,0,0,.2); }
      .bar .hd { position: absolute; left: 0; right: 0; height: 8px; cursor: ns-resize; }
      .bar .hd.top { top: 0; } .bar .hd.bot { bottom: 0; }
      .tg { display: grid; grid-template-columns: 40px repeat(3, auto); gap: 6px 14px; align-items: center; justify-content: start; }
      .tfoot { display: flex; gap: var(--ha-space-2, 8px); align-items: center; flex-wrap: wrap; margin-top: var(--ha-space-2, 8px); }
      .tfoot .grow { flex: 1; }
      .tfoot button { white-space: nowrap; padding: var(--ha-space-1, 4px) var(--ha-space-2, 8px); }
      .tfoot .copy { display: inline-flex; gap: 6px; align-items: center; flex-wrap: nowrap; margin-left: auto; }
      .tg .win { display: inline-flex; align-items: center; gap: var(--ha-space-1, 4px); padding: 2px var(--ha-space-1, 4px); border-radius: var(--ha-border-radius-md, 8px); }
      .tg select { font: inherit; color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--card-background-color, transparent);
        border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-md, 8px); padding: var(--ha-space-1, 4px) 6px; min-height: 32px; font-variant-numeric: tabular-nums; }
      .tg select.bad { border-color: var(--zc-err); }
      .tg .add { min-width: 34px; justify-self: start; }
      @container (max-width: 760px) { .tg { grid-template-columns: 40px minmax(0, 1fr); } .tg .win, .tg .add { grid-column: 2; justify-self: start; } .tg > span:empty { display: none; } }
      .foot { display: flex; gap: 10px; align-items: center; justify-content: flex-end; flex-wrap: wrap; border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary)));
              padding-top: var(--ha-space-3, 12px); margin-top: var(--ha-space-1, 4px); }
      .foot .grow { flex: 1; font-size: var(--ha-font-size-m, 14px); }
      @container (max-width: 560px) { .foot .grow { flex-basis: 100%; } } /* phones: legend + message on their own line, buttons below */
      .foot .seg button { min-width: 80px; }
      .legend { display: flex; gap: var(--ha-space-3, 12px); flex-wrap: wrap; font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); margin-bottom: var(--ha-space-1, 4px); }
      .legend i { display: inline-block; width: 18px; height: 10px; border-radius: var(--ha-border-radius-sm, 4px); vertical-align: middle; margin-right: 4px; }
      .loading { padding: var(--ha-space-6, 24px); text-align: center; color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
    
      /* look: material = filled shapes without outlines or separator lines, 40 px controls (for Material themes) */
      :host([look="material"]) { --oazc-line: transparent;
        --oazc-tonal: color-mix(in srgb, var(--primary-text-color, #888) 9%, transparent); }
      :host([look="material"]) .seg { background: var(--oazc-tonal); border-color: transparent; }
      :host([look="material"]) .seg button { border-radius: var(--ha-border-radius-pill, 9999px) !important; }
      :host([look="material"]) .seg button:not(.on):not(.sel):not(.pend):not(.sent) { background: transparent; }
      :host([look="material"]) button:hover:not(:disabled) { border-color: transparent; filter: brightness(1.12); }
      :host([look="material"]) button { transition: transform 80ms ease-out, filter 120ms ease-out; }
      :host([look="material"]) button:active:not(:disabled) { transform: scale(.96); filter: brightness(1.3); }
      @media (prefers-reduced-motion: reduce) { :host([look="material"]) button { transition: none; } :host([look="material"]) button:active:not(:disabled) { transform: none; } }
      :host([look="material"]) input, :host([look="material"]) select { background: var(--oazc-tonal); border-color: transparent; border-radius: var(--ha-border-radius-lg, 12px); }
      :host([look="material"]) .stepper button, :host([look="material"]) .seg button, :host([look="material"]) .ovr-btn,
      :host([look="material"]) .tchip, :host([look="material"]) .foot .seg button { min-height: 40px; min-width: 40px; }
      :host([look="material"]) .stepper button { width: 40px; }
      :host([look="material"]) .pop { border-radius: min(var(--ha-card-border-radius, 16px), 28px); padding: var(--ha-space-4, 16px); }
      :host([look="material"]) .zc > .zwrap + section, :host([look="material"]) .zc > section + section { margin-top: var(--ha-space-2, 8px); }
    `;
  }

  _render(force) {
    if (!this._hass || !this._el) return;
    const zones = this._zones();
    const key = JSON.stringify([
      this._main && this._main.attributes, this._main && this._main.state, this._tp,
      zones.map((z) => [z.st.state, z.a, ...Object.keys(ZONE_ENTITIES).map((f) => { const id = this._zoneEnts && this._zoneEnts[`${z.entity}|${f}`]; return id && this._hass.states[id] ? this._hass.states[id].state : null; })]), this._edits, this._program, this._isList(), this._view,
      this._status, Object.keys(this._sent), this._saving, Math.floor(Date.now() / 60000), this._ovrStart, this._sel, this._act && [this._act.at, this._act.open, this._act.days, this._act.busy, this._act.items && this._act.items.length], this._hass.language, this._ovrOpen, this._tpOpen, this._tpWarn,
    ]);
    persistStore(); // every edit ends in a render
    if (!force && key === this._renderKey) return;
    // do not rebuild while someone types in a field of this card
    const active = this.shadowRoot.activeElement;
    if (!force && active && ((active.tagName === "INPUT" && active.type !== "button") || active.tagName === "SELECT")) { this._deferred = true; return; }
    this._renderKey = key;
    this._deferred = false;

    if (!this._main || !this._progs() || !zones.length) {
      this._el.innerHTML = `<div class="loading">${this._main ? tr("Loading data from the heating…") : tr("Entity {0} not found", [esc(this._cfg.entity)])}</div>`;
      return;
    }
    const mode = this._mode();
    const view = this._tempView();
    const ab = this._absenceDev();
    const chips = this._systemSwitch();
    this._el.innerHTML = `
      <div class="zc ${view}">
        <div class="head"><div class="tl">${this._cfg.show_icon === false ? "" : `<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON_THERMOSTAT}"/></svg>`}<div class="title">${esc(this._cfg.title ?? tr("Atlantic Zone Control Settings"))}</div></div>${chips}
        </div>
        ${this._bannersHtml(zones, ab)}
        <div class="zwrap">${this._zonesHtml(zones, view, mode)}</div>
        ${this._editorHtml(zones)}
        ${this._holidayHtml(ab)}
        ${this._activityHtml()}
        ${this._footHtml()}
      </div>`;
    if (!this._isList()) this._renderWeek();
    for (const pop of this.shadowRoot.querySelectorAll(".pop")) {
      if (!pop.offsetParent) continue; // hidden layout variant
      const r = pop.getBoundingClientRect();
      if (r.bottom > window.innerHeight - 8 && r.top - r.height > 60) pop.classList.add("up");
      const card = this._el.getBoundingClientRect();
      if (r.right > card.right) pop.style.transform = `translateX(${card.right - r.right}px)`;
      else if (r.left < card.left) pop.style.transform = `translateX(${card.left - r.left}px)`;
    }
  }

  // Week chart or List of times: the user's choice, else default_view (Week by default, also on phones:
  // touch editing works by long press + grips)
  _isList() {
    return this._textMode === true;
  }

  _systemSwitch() {
    const dev = this._systemDev();
    const pend = this._edits.system;
    const cur = pend || dev;
    const names = { auto: tr("Auto"), heating: tr("Heat"), cooling: tr("Cool"), drying: tr("Dry"), off: tr("Off") };
    const tips = { auto: tr("Switches between heating and cooling by itself"), heating: tr("Heating only"), cooling: tr("Cooling only"), drying: tr("Drying only"), off: tr("No heating or cooling") };
    // what the switch is for, and in Auto what the system does right now
    const op = this._mode();
    const nowHtml = dev === "auto" && (op === "heating" || op === "cooling")
      ? `<span class="sysnow" style="color: ${this._colors[op === "cooling" ? "current_cooling" : "current_heating"]}" title="${tra("In Auto the system is {0} now", [tr(op)])}">${bi(op)}${tr(op)}</span>` : "";
    return `<span class="sysw"><span class="muted">${tr("System mode")}</span>${nowHtml}<span class="seg sys" role="radiogroup" aria-label="${tra("System mode")}">${Object.keys(names).map((k) =>
      `<button data-act="sys" data-v="${k}" class="${cur === k ? (pend ? "sel pend" : "sel") : ""}" aria-pressed="${cur === k}" title="${tra("System: {0}", [tips[k]])}">${bi(k === "off" ? "power" : k)}${names[k]}</button>`).join("")}</span></span>`;
  }

  // one line per situation that needs attention; nothing when all is normal
  _bannersHtml(zones, ab) {
    const out = [];
    const a = (this._main && this._main.attributes) || {};
    const gone = zones.filter((z) => z.st.state === "unavailable").length;
    if (this._main.state === "unavailable" || gone)
      out.push(["err", tr("The Atlantic cloud is not responding: {0} unavailable, values may be old. Changes can't be saved until it is back.", [this._main.state === "unavailable" ? "the controller" : `${gone} zone${gone > 1 ? "s" : ""}`])]);
    if (num(a.error_code)) out.push(["err", tr("The controller reports error {0}. Check the Cozytouch app or the controller for details.", [a.error_code])]);
    if (this._systemDev() === "off") out.push(["warn", tr("The system is off: no heating or cooling. Choose Auto or Heat above and press Apply to turn it on.")]);
    if (ab.active) out.push(["info", tr("Holiday until {0}: all zones at {1}°.", [this._fmtDate(ab.end), t1(ab.temp)])]);
    else if (ab.planned) out.push(["info", tr("Holiday planned from {0} to {1}.", [this._fmtDate(ab.start), this._fmtDate(ab.end)])]);
    if (!out.length) return "";
    return `<div class="banners">${out.map(([k, t]) => `<div class="banner ${k}" role="alert">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ALERT_ICONS[k]}"/></svg><span>${esc(t)}</span></div>`).join("")}</div>`;
  }

  _modeTitle(m) {
    const running = this._mode() === m;
    const auto = this._main.state === "auto";
    return tr("Show and edit the {0} temperatures.", [tr(m)]) + (running ? tr(" The system is {0} now{1}.", [tr(m), auto ? tr(" (it switches between heating and cooling by itself)") : ""]) : "");
  }

  _modeLabel() {
    const m = this._main;
    const op = m.attributes.operating_mode;
    const names = { heating: tr("Heating"), cooling: tr("Cooling"), drying: tr("Drying"), stop: tr("Off") };
    const label = names[op] || (m.state === "off" ? tr("Off") : m.state);
    return m.state === "auto" ? tr("{0} (auto switch)", [label]) : label;
  }

  _fmtDate(iso) {
    if (!iso) return "–";
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleString(this._hass.language || undefined, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  }

  _stepper(act, z, field, value, cls, label, extra = "", cell = true) {
    return `<span class="stepper${cell ? " cell" : ""}" ${cell ? `data-lbl="${esc(label)}"` : ""}>
      <button class="icon" data-act="${act}" data-z="${esc(z.entity)}" data-f="${field}" data-d="-0.5" aria-label="${tra("{0} down", [esc(label)])}" ${extra}>−</button>
      <span class="v ${cls}">${t1(value)}°</span>
      <button class="icon" data-act="${act}" data-z="${esc(z.entity)}" data-f="${field}" data-d="0.5" aria-label="${tra("{0} up", [esc(label)])}" ${extra}>+</button></span>`;
  }

  _zonesHtml(zones, view, mode) {
    const f = TEMP_FIELDS[view];
    const rows = zones.map((z) => {
      const e = this._zoneEdit(z);
      const devProg = this._zoneDev(z, "program");
      const sentTarget = this._sent[`${z.entity}|program`];
      const sentProg = this._sentState(`${z.entity}|program`, devProg);
      const progBtns = PROGRAMS.map((p) => {
        let cls;
        if (e.program !== undefined) cls = e.program === p ? "pend" : "";
        else if (sentProg === "sent") cls = sentTarget.value === p ? "sent" : "";
        else cls = devProg === p ? (sentProg === "error" ? "on err" : "on") : "";
        return `<button data-act="prog" data-z="${esc(z.entity)}" data-v="${p}" class="${cls}" aria-pressed="${(e.program ?? devProg) === p}">P${p}</button>`;
      }).join("");
      const temp = (kind) => {
        const field = f[kind];
        const dev = this._zoneDev(z, field);
        const val = e[field] !== undefined ? e[field] : dev;
        const st = e[field] !== undefined ? "pend" : this._sentState(`${z.entity}|${field}`, dev) || "";
        // the label is only shown on phones, where "Comfort" does not fit
        return this._stepper("temp", z, field, val, st === "error" ? "err" : st, kind === "comfort" ? tr("Comfort") : tr("Eco"));
      };
      const off = this._zoneOff(z, mode);
      const onPend = e.heating_on !== undefined || e.cooling_on !== undefined;
      // while the system dries the zones run at their cooling targets, outside the schedule
      const drying = this._mode() === "drying";
      const next = drying || off || this._zoneMode(z, {}) === "off" ? "" : this._nextChange(z);
      const stale = drying || off || this._zoneMode(z, {}) === "off" ? "" : this._staleTip(z, mode);
      // in manual mode the zone aims for the manual temperature; the heating does not put it in the current target
      const tgtKind = drying ? "drying" : this._targetKind(z, mode);
      const tgtVal = `${t1(tgtKind === "override" ? this._overrideBase(z) : z.a.current_target_temperature ?? z.a.target_temp_low)}° ${this._kindBadge(tgtKind)}`;
      // being switched on: the heating has no target for the zone yet (it reports 8)
      const comingOn = !off && this._zoneMode(z, {}) === "off";
      const tgt = off ? this._kindBadge("off") : comingOn ? `<span class="offt">–</span>` : stale ? `<span class="stale" title="${esc(stale)}">${tgtVal}</span>` : tgtVal;
      return `<div class="zrow ${off ? "zoff" : ""} ${z.st.state === "unavailable" ? "zna" : ""}">
        <div class="zname"><span class="zlabel">${esc(z.name)}</span></div>
        <div class="num znow" title="${tra("Room temperature now")}"><span class="room">${t1(z.a.current_temperature)}°</span><span class="tgt-narrow"><span class="nw">${tr("· target")} ${tgt}</span>${next ? ` <span class="next">${next}</span>` : ""}</span></div>
        <div class="num target" title="${tra("What the zone aims for right now")}">${tgt}${next ? `<div class="next" title="${tra("Next schedule change")}">${next}</div>` : ""}</div>
        <div class="cell wide" data-lbl="${tra("Schedule")}"><span class="seg" role="radiogroup" aria-label="${tra("{0} schedule", [esc(z.name)])}">${progBtns}</span></div>
        ${temp("comfort")}
        ${temp("eco")}
        <div class="cell wide nolbl">${this._modeHtml(z, e, mode)}</div></div>`;
    }).join("");
    return `<section>
      <h3>${tr("Zones")} <span class="grow"></span>
          <span class="sysw">${(mode === "heating" || mode === "cooling") && mode !== view ? `<span class="notused" title="${tra("The system is {0} now: the {1} temperatures take effect when it is {2}", [tr(mode), tr(view), tr(view)])}">${tr("not in use now")}</span>` : ""}
          <span class="muted">${tr("Comfort / Eco for")}</span>
          <span class="seg" role="radiogroup" aria-label="${tra("Comfort and eco temperatures shown")}">
            ${["heating", "cooling"].map((m) => `<button data-act="view" data-v="${m}" class="${view === m ? "sel" : ""}" aria-pressed="${view === m}"
              title="${esc(this._modeTitle(m))}">${bi(m)}${m === "heating" ? tr("Heating") : tr("Cooling")}</button>`).join("")}
          </span></span></h3>
      <div class="zones">
        <div class="h">${tr("Zone")}</div><div class="h" title="${tra("Room temperature now")}">${tr("Now")}</div><div class="h" title="${tra("What the zone aims for right now")}">${tr("Target")}</div><div class="h">${tr("Schedule")}</div><div class="h">${tr("Comfort")}</div><div class="h">${tr("Eco")}</div><div class="h">${tr("Mode")}</div>
        ${rows}
      </div>
      <div class="klegend"><span>${tr("Target:")}</span>${Object.entries(TARGET_KINDS).map(([k, l]) => `<span><b>${l}</b> ${tr(KIND_WORDS[k] || k)}</span>`).join("")}<span>${tr("temperatures in °C")}</span></div>
    </section>`;
  }

  // why the zone aims for its target: override, holiday, else comfort/eco by comparing temperatures
  // (the controller's profile is not reliable: a zone can say "stop" while aiming for its eco value)
  _targetKind(z, view) { // view = the system's operating mode (the target belongs to it, not to the shown temperatures)
    if (z.a.derogation === true) return "override";
    if (this._absenceDev().active || z.a.heating_profile === "absence") return "holiday";
    if (this._devManual(z)) return "manual";
    const t = num(z.a.current_target_temperature);
    const f = TEMP_FIELDS[view === "cooling" ? "cooling" : "heating"];
    const c = this._zoneDev(z, f.comfort);
    const e = this._zoneDev(z, f.eco);
    if (t !== null && c !== e) {
      if (t === c) return "comfort";
      if (t === e) return "eco";
    }
    const p = view === "cooling" ? z.a.cooling_profile : z.a.heating_profile;
    return p === "comfort" || p === "eco" ? p : "";
  }

  // when the zone's override began: seen switching on while the card is open, else from HA's history
  // (local, no cloud call; retried a few times because the recorder writes with a delay)
  _overrideStart(z) {
    this._ovrStart = this._ovrStart || {};
    this._ovrSeen = this._ovrSeen || {};
    const on = z.a.derogation === true;
    const wasOff = this._ovrSeen[z.entity] === false;
    this._ovrSeen[z.entity] = on;
    if (!on) { delete this._ovrStart[z.entity]; return null; }
    if (wasOff) this._ovrStart = { ...this._ovrStart, [z.entity]: { t: Date.now() } }; // watched it start
    const known = this._ovrStart[z.entity];
    if (known && known.t) return new Date(known.t);
    if (known && (known.busy || known.tries >= 3)) return null;
    const tries = (known && known.tries) || 0;
    this._ovrStart = { ...this._ovrStart, [z.entity]: { busy: true, tries } };
    const since = new Date(Date.now() - 24 * 3600e3).toISOString();
    this._hass.callWS({ type: "history/history_during_period", start_time: since, entity_ids: [z.entity],
      minimal_response: false, no_attributes: false, significant_changes_only: false })
      .then((res) => {
        let start = null;
        for (const r of (res && res[z.entity]) || []) {
          const d = r.a && r.a.derogation;
          if (d === true && start === null) start = (r.lu || r.lc) * 1000;
          if (d === false) start = null;
        }
        const cur = this._ovrStart[z.entity];
        if (cur && cur.t) return; // seen live meanwhile
        this._ovrStart = { ...this._ovrStart, [z.entity]: start ? { t: start } : { tries: tries + 1 } };
        if (!start && tries + 1 < 3) setTimeout(() => this._render(true), 20000);
        this._render(false);
      })
      .catch(() => { this._ovrStart = { ...this._ovrStart, [z.entity]: { tries: tries + 1 } }; });
    return null;
  }

  _kindBadge(kind) {
    return kind ? `<span class="kind${kind === "drying" ? " dry" : ""}" title="${esc(tr(KIND_WORDS[kind] || kind))}">${TARGET_KINDS[kind] || ""}</span>` : "";
  }

  _overrideBase(z) {
    const mode = this._mode();
    if (z.a.derogation === true) return num(mode === "cooling" ? z.a.cooling_target_temperature : z.a.heating_target_temperature);
    return num(z.a.current_target_temperature) ?? num(mode === "cooling" ? z.a.target_temp_high : z.a.target_temp_low) ?? 20;
  }

  // the zone's own mode on the heating: manual ("manu": one temperature, no schedule) or its schedule
  _devManual(z) { return z.a.heating_mode === "manu" || z.a.cooling_mode === "manu"; }

  // what a zone does, pending changes included: off | override | manual | schedule
  // (override = the controller's temporary derogation over the schedule; manual = its manual mode, held until changed)
  _zoneMode(z, e) {
    const val = (f) => (e[f] !== undefined ? e[f] : this._zoneDev(z, f));
    const h = val("heating_on");
    const c = val("cooling_on");
    if ((h !== null || c !== null) && h !== true && c !== true) return "off";
    if (e.derogation_temperature !== undefined) return "override";
    if (e.zmode) return e.zmode;
    if (e.derogation === false) return this._devManual(z) ? "manual" : "schedule";
    if (z.a.derogation === true) return "override";
    return this._devManual(z) ? "manual" : "schedule";
  }

  _hasOnOff(z) { return this._zoneDev(z, "heating_on") !== null || this._zoneDev(z, "cooling_on") !== null; }

  // the temperature manual mode or an override starts with: the running or pending one, else the target, else (zone off:
  // no target) the last manual / override temperature, else comfort
  _manualTemp(z, e) {
    const mode = this._mode() === "cooling" ? "cooling" : "heating";
    const [lo, hi] = this._limits(z, mode);
    const ok = (v) => (v !== null && v !== undefined && v >= lo && v <= hi ? v : null);
    const last = num(mode === "cooling" ? z.a.cooling_target_temperature : z.a.heating_target_temperature);
    const v = e.manual_temperature ?? e.derogation_temperature ?? (z.a.derogation === true || this._devManual(z) ? ok(last) : null)
      ?? (this._zoneMode(z, {}) === "off" ? null : ok(num(z.a.current_target_temperature)))
      ?? ok(last) ?? ok(this._zoneDev(z, TEMP_FIELDS[mode].comfort)) ?? lo;
    return Math.min(hi, Math.max(lo, half(v)));
  }

  // set a zone's mode as pending changes (sent with Apply); choosing what the heating already does leaves nothing pending
  _setZoneMode(z, m, temp) {
    for (const f of ["heating_on", "cooling_on"]) if (this._zoneDev(z, f) !== null) this._setZoneEdit(z, f, m !== "off");
    const set = (f, v) => this._setZoneEdit(z, f, v);
    if (m === "off") { for (const f of ["derogation", "derogation_temperature", "zmode", "manual_temperature"]) set(f, undefined); return; }
    const ovr = z.a.derogation === true;
    const man = this._devManual(z);
    const dev = num(this._mode() === "cooling" ? z.a.cooling_target_temperature : z.a.heating_target_temperature);
    // an override runs over the schedule: from manual mode it goes back to the schedule first (one request)
    set("derogation", m !== "override" && ovr ? false : undefined);
    set("derogation_temperature", m === "override" && !(ovr && !man && temp === dev) ? temp : undefined);
    set("zmode", m === "override" ? (man ? "schedule" : undefined) : (m === "manual") !== man ? m : undefined);
    set("manual_temperature", m === "manual" && !(man && !ovr && temp === dev) ? temp : undefined);
  }

  _modePending(e) { return ["heating_on", "cooling_on", "derogation", "derogation_temperature", "zmode", "manual_temperature"].some((f) => e[f] !== undefined); }

  _modeHtml(z, e, mode) {
    if (mode !== "heating" && mode !== "cooling") return `<span class="muted">–</span>`;
    return `<div class="ovr-cell"><span class="ovr-wide">${this._modeButton(z, e)}</span>
      <span class="ovr-narrow">${this._modeInline(z, e)}</span></div>`;
  }

  // wide cards: one button showing the mode; its popup changes it
  _modeButton(z, e) {
    const m = this._zoneMode(z, e);
    const id = esc(z.entity);
    const pend = this._modePending(e);
    const sent = this._modeSent(z);
    const label = { schedule: `${bi("schedule")}${tr("Schedule")}`, manual: `${bi("manual")}${t1(this._manualTemp(z, e))}°`, override: `${bi("override")}${t1(this._manualTemp(z, e))}°`, off: `${bi("zoff")}${tr("Off")}` }[m];
    const tip = { schedule: tr("Follows its schedule"), manual: tr("Manual: holds this temperature, without the schedule, until the mode is changed"), override: tr("Override: this temperature over the schedule until it is ended"), off: tr("This zone is off") }[m]
      + (pend ? tr(" (changed, not applied yet)") : "") + tr(". Click to change.");
    const open = this._ovrOpen === z.entity;
    return `<button class="ovr-btn mode ${pend ? "pend" : sent ? "sent" : m === "manual" || m === "override" ? "on" : ""}" data-act="ovr-open" data-z="${id}" aria-haspopup="dialog" aria-expanded="${open}" title="${esc(tip)}">${label}</button>
      ${open ? this._modePopup(z) : ""}`;
  }

  // applied, the heating has not reported it yet
  _modeSent(z) {
    const dev = num(this._mode() === "cooling" ? z.a.cooling_target_temperature : z.a.heating_target_temperature);
    return [["derogation", z.a.derogation === true], ["heating_on", this._zoneDev(z, "heating_on")], ["cooling_on", this._zoneDev(z, "cooling_on")],
      ["zmode", this._devManual(z) ? "manual" : "schedule"], ["manual_temperature", dev]]
      .map(([f, dev]) => this._sentState(`${z.entity}|${f}`, dev)).includes("sent");
  }

  _modeSeg(z, cur, act, pend, sent) {
    const id = esc(z.entity);
    const btn = (v, label, tip) => `<button data-act="${act}" data-z="${id}" data-v="${v}" class="${cur === v ? (pend ? "sel pend" : sent ? "sel sent" : "sel") : ""}" aria-pressed="${cur === v}" title="${tip}">${bi(v === "off" ? "zoff" : v)}${label}</button>`;
    return `<span class="seg zmodes" role="radiogroup" aria-label="${tra("{0} mode", [esc(z.name)])}">
      ${btn("schedule", tr("Schedule"), tr("Follow the schedule (comfort and eco periods)"))}
      ${btn("manual", tr("Manual"), tr("Hold one temperature, without the schedule, until you change the mode"))}
      ${btn("override", tr("Override"), tr("A temporary temperature over the schedule, until it is ended"))}
      ${this._hasOnOff(z) ? btn("off", tr("Off"), tr("Switch this zone off")) : ""}</span>`;
  }

  // the popup works on a draft: OK makes it a pending change, Cancel (Escape, a click outside) drops it
  _modePopup(z) {
    const d = this._md || {};
    const man = d.mode === "manual" || d.mode === "override";
    const st = d.mode === "override" && z.a.derogation === true ? this._overrideStart(z) : null;
    return `<div class="pop mdp" role="dialog" aria-label="${tra("Mode {0}", [esc(z.name)])}">
      <div class="pop-t">${tr("Mode ·")} ${esc(z.name)}</div>
      ${this._modeSeg(z, d.mode, "md-mode", false)}
      <div class="md-t ${man ? "" : "dis"}"><span class="muted">${tr("Temperature °C")}</span>${this._stepper("md-temp", z, "derogation_temperature", d.temp, "", d.mode === "override" ? tr("Override") : tr("Manual"), man ? "" : "disabled", false)}</div>
      ${st ? `<div class="muted" title="${tra("The heating reports no end time: an override lasts until it is ended")}">${tr("Override since")} ${fmt(st.getHours() * 60 + st.getMinutes())}</div>` : ""}
      <div class="pop-a"><button data-act="ovr-close">${tr("Cancel")}</button><button data-act="md-ok" data-z="${esc(z.entity)}" class="ok">${tr("OK")}</button></div>
    </div>`;
  }

  // narrow cards (phones): the switch in the row, the temperature next to it while Manual is chosen; a tap is a pending change
  _modeInline(z, e) {
    const m = this._zoneMode(z, e);
    const pend = this._modePending(e);
    const sent = !pend && this._modeSent(z);
    return `${this._modeSeg(z, m, "zmode", pend, sent)}
      ${m === "manual" || m === "override" ? this._stepper("ovr", z, m === "manual" ? "manual_temperature" : "derogation_temperature", this._manualTemp(z, e), e.derogation_temperature !== undefined || e.manual_temperature !== undefined ? "pend" : sent ? "sent" : "on-v", m === "manual" ? tr("Manual") : tr("Override"), "", false) : ""}`;
  }

  _holidayHtml(ab) {
    const e = this._edits.absence;
    const cancelPending = e && e.cancel;
    const start = e && !e.cancel ? e.start : ab.start;
    const end = e && !e.cancel ? e.end : ab.end;
    const temp = e && !e.cancel && e.temp !== undefined ? e.temp : ab.temp ?? 8;
    // switched on without a start: the holiday starts when Apply is pressed; the fields show the current date and time
    const fromNow = !!e && !e.cancel && !e.start;
    const pendStart = e && !e.cancel && (fromNow || e.start !== ab.start) ? "pend" : "";
    const pendEnd = e && !e.cancel && e.end !== ab.end ? "pend" : "";
    const pendTemp = e && !e.cancel && e.temp !== undefined && e.temp !== ab.temp ? "pend" : "";
    const err = this._absenceError();
    let status;
    if (cancelPending) status = `<span class="pend" style="padding:2px 6px;border-radius: var(--ha-border-radius-md, 8px)">${tr("The holiday will be cancelled on Apply.")}</span>`;
    else if (ab.active) status = tr("On holiday since {0}, until {1}, at {2}°.", [esc(this._fmtDate(ab.start)), esc(this._fmtDate(ab.end)), t1(ab.temp)]);
    else if (ab.planned) status = tr("Holiday planned from {0} to {1}, at {2}°.", [esc(this._fmtDate(ab.start)), esc(this._fmtDate(ab.end)), t1(ab.temp)]);
    else status = tr("No holiday planned.");
    let sent = null;
    const sa = this._sent.absence;
    if (sa) {
      if (sa.value !== JSON.stringify([ab.start, ab.end, ab.temp])) delete this._sent.absence;
      else sent = Date.now() - sa.at > SENT_TIMEOUT_MS ? "err" : "sent";
    }
    return `<section>
      <h3>${tr("Holiday")} <span class="muted">${tr("all zones at the holiday temperature")}</span><span class="grow"></span>
        ${this._holidaySwitch(ab, e).replace('class="seg"', 'class="seg rt"')}</h3>
      <div class="msg ${sent || ""}" style="margin:0 0 8px;padding:2px 4px;border-radius: var(--ha-border-radius-md, 8px)">${status}${sent === "sent" ? ` <span class="muted">${tr("(applied, waiting for the heating)")}</span>` : sent === "err" ? ` <span class="muted">${tr("(saved, but the heating has not confirmed it)")}</span>` : ""}</div>
      <div class="hol">
        <span class="hf"><span class="muted lbl">${tr("From")}</span>${this._dateTime("abs-start", fromNow ? new Date().toISOString() : start, pendStart, cancelPending, tr("Holiday start"), fromNow ? tr("From now: the holiday starts when you press Apply. Pick a date and time to start later.") : tr("Leave the date empty to start when you press Apply"))}</span>
        <span class="hf"><span class="muted lbl">${tr("To")}</span>${this._dateTime("abs-end", end, `${pendEnd} ${err ? "bad" : ""}`, cancelPending, tr("Holiday end"), "")}</span>
        <span class="hf"><span class="muted">${tr("Temperature °C")}</span><span class="stepper">
          <button class="icon" data-act="abs-temp" data-d="-0.5" aria-label="${tra("Holiday temperature down")}" ${cancelPending ? "disabled" : ""}>−</button>
          <span class="v ${pendTemp}">${t1(temp)}°</span>
          <button class="icon" data-act="abs-temp" data-d="0.5" aria-label="${tra("Holiday temperature up")}" ${cancelPending ? "disabled" : ""}>+</button></span></span>
        <span class="hf"><span class="muted">${tr("Length")}</span><input type="number" min="1" max="365" step="1" data-in="abs-days" value="${this._holLength(start, end)}" style="width:70px" aria-label="${tra("Days")}" ${cancelPending ? "disabled" : ""}
          title="${tra("Days from the start (or from now) to the end. Changing it sets the end; with no holiday it starts one from now")}"> ${tr("days")}</span>
      </div>
      ${err ? `<div class="msg err">${esc(err)}</div>` : ""}
    </section>`;
  }

  // date field + the same 24 h / 15 min time drop-down as the programme editor
  _dateTime(key, iso, cls, disabled, label, tip) {
    const v = localInput(iso); // "YYYY-MM-DDTHH:MM" or ""
    const [date, time] = v ? v.split("T") : ["", ""];
    const dis = disabled ? "disabled" : "";
    // the date is shown in Home Assistant's date format; the browser's own date field (its format cannot be set) only opens the calendar
    const id = `date|${key}`;
    const open = this._tpOpen === id;
    return `<span class="dt ${cls}"><span class="tpw"><button type="button" class="tchip dchip" data-act="tp-open" data-tp="${id}" ${dis} aria-haspopup="dialog" aria-expanded="${open}" aria-label="${tra("{0} date", [esc(label)])}" title="${esc(tip)}">${date ? esc(oazcDate(date)) : "– – –"}</button>${open ? this._datePopup(date) : ""}</span><input type="date" class="dhid" data-in="${key}" data-part="d" value="${esc(date)}" ${dis} tabindex="-1" aria-hidden="true">
      ${this._timeChip(key, time, `data-in="${key}"`, "", `${label} time`, disabled, this._absDevTime(key))}</span>`;
  }

  // calendar popup (own, same look as the time picker): month grid, Monday first; a day shows at once, OK closes, Cancel restores
  _datePopup(date) {
    const lang = oazcLang || undefined;
    const [y, mo] = (this._calMonth || (date || localInput(new Date()).split("T")[0]).slice(0, 7)).split("-").map(Number);
    const first = new Date(y, mo - 1, 1);
    const start = new Date(y, mo - 1, 1 - ((first.getDay() + 6) % 7));
    const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const today = ymd(new Date());
    const wd = Array.from({ length: 7 }, (_, k) => `<span class="wd" aria-hidden="true">${esc(new Date(2024, 0, 1 + k).toLocaleDateString(lang, { weekday: "narrow" }))}</span>`).join("");
    const days = Array.from({ length: 42 }, (_, k) => {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + k);
      const v = ymd(d);
      const cls = [d.getMonth() !== mo - 1 ? "o" : "", v === today ? "td" : "", v === date ? "cur" : ""].join(" ");
      return `<button data-act="cal-day" data-d="${v}" class="${cls}" aria-pressed="${v === date}" aria-label="${esc(oazcDate(v))}">${d.getDate()}</button>`;
    }).join("");
    return `<div class="pop tp cal" role="dialog" aria-label="${tra("Pick a date")}">
      <div class="cal-h"><button class="icon" data-act="cal-nav" data-d="-1" aria-label="${tra("Previous month")}">‹</button>
        <span class="pop-t">${esc(first.toLocaleDateString(lang, { month: "long", year: "numeric" }))}</span>
        <button class="icon" data-act="cal-nav" data-d="1" aria-label="${tra("Next month")}">›</button></div>
      <div class="cal-g">${wd}${days}</div>
      <div class="tp-a"><span class="grow"></span><button data-act="tp-cancel">${tr("Cancel")}</button><button data-act="tp-save" class="tp-ok">${tr("OK")}</button></div></div>`;
  }

  // time "chip": shows HH:MM, opens a small picker (hour grid + 00/15/30/45) like the date field's calendar
  _absDevTime(key) {
    const ab = this._absenceDev();
    const v = localInput(key === "abs-start" ? ab.start : ab.end);
    return v ? v.split("T")[1] : "";
  }

  _timeChip(id, value, attrs, cls, label, disabled, dev) {
    const open = this._tpOpen === id;
    return `<span class="tpw"><button class="tchip ${cls}" data-act="tp-open" data-tp="${esc(id)}" data-part="t" data-v="${esc(value || "")}" ${attrs}
      aria-haspopup="dialog" aria-expanded="${open}" aria-label="${esc(label)}" ${disabled ? "disabled" : ""}>${esc(value || "--:--")}</button>${open ? this._timePopup(value, dev, /^win\|.*\|e$/.test(id)) : ""}</span>`;
  }

  // the heating's value = current colour, a different pick = pending colour (as everywhere in the card)
  _timePopup(value, dev, isEnd) {
    const part = (v) => (v ? { h: +v.slice(0, 2), m: +v.slice(3, 5) } : { h: null, m: null });
    const cur = part(value);
    const d = part(dev);
    const cls = (k, x) => (cur[k] === x && d[k] !== x ? "pend" : d[k] === x ? "cur" : "");
    const hours = Array.from({ length: 24 }, (_, h) =>
      `<button data-act="tp-h" data-h="${h}" class="${cls("h", h)}" aria-pressed="${cur.h === h}">${String(h).padStart(2, "0")}</button>`).join("");
    const mins = [0, 15, 30, 45, ...(isEnd && cur.h === 23 ? [59] : [])].map((m) =>
      `<button data-act="tp-m" data-m="${m}" class="${cls("m", m)}" aria-pressed="${cur.m === m}">:${String(m).padStart(2, "0")}</button>`).join("");
    return `<div class="pop tp" role="dialog" aria-label="${tra("Pick a time")}">
      <div class="pop-t">${tr("Hour")}</div><div class="tp-h">${hours}</div>
      <div class="pop-t">${tr("Minutes")}</div><div class="tp-m">${mins}</div>
      <div class="tp-a">${this._tpWarn ? `<span class="tp-w" role="alert"><span aria-hidden="true">⚠\uFE0E</span> ${esc(this._tpWarn)}</span>` : ""}
        <span class="grow"></span><button data-act="tp-cancel">${tr("Cancel")}</button><button data-act="tp-save" class="tp-ok">${tr("OK")}</button></div></div>`;
  }

  // apply a picked time to a comfort period or to the holiday start/end
  _applyTime(id, value) {
    if (id.startsWith("win|")) {
      const [, d, k, f] = id.split("|");
      const list = this._windows(this._program, d);
      const w = list[+k];
      if (!w) return;
      const len = w.e - w.s;
      w[f] = toMin(value);
      if (f === "s" && w.s >= w.e) w.e = Math.min(w.s + len, DAY_END);
      if (f === "e" && w.e <= w.s) w.s = Math.max(w.e - len, 0);
      const sorted = [...list].sort((a, b) => a.s - b.s);
      const ok = sorted.every((x, i) => x.e > x.s && x.e <= DAY_END && (i === 0 || x.s >= sorted[i - 1].e));
      if (!ok) {
        const late = sorted.some((x) => x.e > DAY_END);
        this._tpWarn = late ? tr("Latest end 23:59") : tr("No overlap");
        this._status = { error: true, text: tr("{0} does not fit: comfort periods must not overlap and the last end is 23:59.", [value]) };
        return false;
      }
      this._tpWarn = null;
      this._status = null;
      this._setWindows(this._program, d, sorted);
      return;
    }
    const ab = this._absenceDev();
    const e = this._absenceEditBase(ab);
    const dateEl = this.shadowRoot.querySelector(`[data-in="${id}"][data-part="d"]`);
    const date = (dateEl && dateEl.value) || localInput(new Date()).split("T")[0];
    const v = new Date(`${date}T${value}`).toISOString();
    if (id === "abs-start") e.start = v; else e.end = v;
    this._edits.absence = e;
    this._dropAbsenceIfSame(ab);
  }

  _holidaySwitch(ab, e) {
    const devOn = ab.active || ab.planned;
    const pendOn = !!(e && !e.cancel);
    const pendOff = !!(e && e.cancel);
    const on = pendOn || (devOn && !pendOff);
    const cls = (sel) => (sel ? (pendOn || pendOff ? "sel pend" : "sel") : "");
    return `<span class="seg" role="radiogroup" aria-label="${tra("Holiday")}">
      <button data-act="abs-on" class="${cls(on)}" aria-pressed="${on}" title="${tra("Holiday on: from now for the chosen number of days, or between the dates above")}">${bi("power")}${tr("On")}</button>
      <button data-act="abs-off" class="${cls(!on)}" aria-pressed="${!on}" title="${tra("No holiday (cancels a running or planned one on Apply)")}">${bi("zoff")}${tr("Off")}</button></span>`;
  }

  _editorHtml(zones) {
    const p = this._program;
    const users = (q) => zones.filter((z) => (this._zoneEdit(z).program ?? this._zoneDev(z, "program")) === q).map((z) => z.name);
    const tabs = PROGRAMS.map((q) => {
      const edited = !!this._edits.programs[q];
      return `<button data-act="ptab" data-v="${q}" class="${q === p ? "sel" : ""} ${edited ? "pend" : ""}" aria-pressed="${q === p}" title="${esc(users(q).join(", ") || tr("no zone"))}">P${q}</button>`;
    }).join("");
    const u = users(p);
    let body;
    if (this._isList()) {
      body = `<div class="tg">${DAYS.map((d, i) => {
        const list = this._windows(p, d);
        const pend = this._edits.programs[p] && this._edits.programs[p][d] ? "pend" : "";
        const cells = [0, 1, 2].map((k) => {
          const w = list[k];
          if (w) {
            // own 24 h time picker (the browser's time input follows the locale: 12 h AM/PM)
            const dw = this._devWindows(p, d)[k];
            const t = (f, v, lbl) => this._timeChip(`win|${d}|${k}|${f}`, fmt(v), "", "", tr("{0} comfort period {1} {2}", [tr(DAY_LABELS[i]), k + 1, lbl]), false, dw ? fmt(dw[f]) : "");
            return `<span class="win ${pend}">${t("s", w.s, "start")}<span class="muted">–</span>${t("e", w.e, "end")}
              <button class="icon" data-act="win-del" data-day="${d}" data-k="${k}" aria-label="${tra("Delete {0} comfort period {1}", [tr(DAY_LABELS[i]), k + 1])}" title="${tra("Delete this comfort period")}">×</button></span>`;
          }
          return k === list.length ? `<button class="add" data-act="win-add" data-day="${d}" title="${tra("Add a comfort period")}">+</button>` : "<span></span>";
        }).join("");
        return `<span class="dl">${tr(DAY_LABELS[i])}</span>${cells}`;
      }).join("")}</div>
      <div class="tfoot"><span class="muted">${tr("Up to {0} comfort periods a day, 15-minute steps; eco outside them.", [MAX_WINDOWS])}</span>
        <span class="grow"></span>
        <span class="copy"><span class="muted">${tr("Copy:")}</span>
          <button data-act="copy" data-from="monday" data-to="tuesday,wednesday,thursday,friday" title="${tra("Copy Monday to Tuesday–Friday")}">${tr("Mon › Tue–Fri")}</button>
          <button data-act="copy" data-from="saturday" data-to="sunday" title="${tra("Copy Saturday to Sunday")}">${tr("Sat › Sun")}</button></span></div>`;
    } else {
      body = `<div class="wk" data-week></div>
      <div class="muted dashtop">${tr("Each bar is a comfort period, up to {0} a day (eco outside them):", [MAX_WINDOWS])} ${matchMedia("(pointer: coarse)").matches
        ? tr("touch and hold a bar to select it (or an empty spot to add one), then drag it or its round handles; tap elsewhere to finish, × to delete.")
        : tr("drag it to move, drag its edges to resize, click an empty spot to add one, × to delete.")}</div>`;
    }
    return `<section>
      <h3>${tr("Schedules")} <span class="seg" role="radiogroup" aria-label="${tra("Schedule")}">${tabs}</span>
        <span class="muted">${tr("used by")} ${esc(u.join(", ") || tr("no zone"))}</span><span class="grow"></span>
        <span class="seg rt" role="radiogroup" aria-label="${tra("Schedule view")}">
          <button data-act="pview" data-v="week" class="${this._isList() ? "" : "sel"}" aria-pressed="${!this._isList()}" title="${tra("Week chart: drag the comfort periods")}">${bi("week")}${tr("Week")}</button>
          <button data-act="pview" data-v="list" class="${this._isList() ? "sel" : ""}" aria-pressed="${this._isList()}" title="${tra("List: pick the times")}">${bi("list")}${tr("List")}</button></span></h3>
      ${body}
    </section>`;
  }

  _footHtml() {
    const n = this._pendingCount();
    const err = this._absenceError();
    const busy = !!this._saving;
    let msg = "";
    if (this._status) msg = `<span class="${this._status.error ? "msg err" : ""}">${esc(this._status.text)}</span>`;
    else if (n) msg = tr("{0} pending change{1} (kept in this browser tab, also through a reload)", [n, n > 1 ? "s" : ""]);
    else msg = `<span class="muted">${tr("No pending changes")}</span>`;
    // the status colours apply to all panels: legend here, above the save message
    return `<div class="foot"><div class="grow">
      <div class="legend"><span>${tr("Status:")}</span>
        <span title="${tra("What the heating has now")}"><i style="background:var(--zc-cur-fill)"></i>${tr("current")}</span>
        <span title="${tra("Changed here, not applied yet")}"><i class="pend"></i>${tr("pending")}</span>
        <span title="${tra("Sent, waiting for the heating to confirm")}"><i class="sent"></i>${tr("applied")}</span></div>
      <div>${msg}</div></div>
      <span class="seg rt"><button data-act="cancel" ${!n || busy ? "disabled" : ""}>${bi("cancel")}${tr("Cancel")}</button>
      <button data-act="save" class="save ${!n || busy || err ? "" : "sel"}" ${!n || busy || err ? "disabled" : ""}>${bi("apply")}${busy ? tr("Applying…") : tr("Apply")}</button></span></div>`;
  }

  // ------------------------------------------------------------------ week editor

  _renderWeek() {
    const wk = this.shadowRoot.querySelector("[data-week]");
    if (!wk) return;
    const H = this._cfg.week_height || 420;
    const p = this._program;
    if (!wk.firstChild) {
      wk.innerHTML = `<div class="axis" style="height:${H}px;margin-top:18px">${[0, 6, 12, 18, 24].map((h) => `<span style="top:${(h / 24) * 100}%">${h}</span>`).join("")}</div>` +
        DAYS.map((d, i) => `<div class="day"><div>${tr(DAY_LABELS[i])}</div><div class="col" data-col="${d}" style="height:${H}px">${[6, 12, 18].map((h) => `<div class="grid" style="top:${(h / 24) * 100}%"></div>`).join("")}</div></div>`).join("");
    }
    for (const d of DAYS) {
      const col = wk.querySelector(`[data-col="${d}"]`);
      col.querySelectorAll(".bar").forEach((b) => b.remove());
      const dev = new Set(this._devWindows(p, d).map((w) => `${w.s}-${w.e}`));
      const sent = this._sent[`prog|${p}`];
      const sentCls = sent && Date.now() - sent.at > SENT_TIMEOUT_MS ? " err" : " sent";
      const edited = !!(this._edits.programs[p] && this._edits.programs[p][d]);
      this._windows(p, d).forEach((w, i) => {
        const bar = document.createElement("div");
        const changed = !dev.has(`${w.s}-${w.e}`);
        const sel = this._sel && this._sel.p === p && this._sel.day === d && this._sel.i === i;
        bar.className = "bar" + (changed ? (edited || !sent ? " pend" : sentCls) : "") +
          (this._drag && this._drag.day === d && this._drag.i === i ? " drag" : "") + (sel ? " sel" : "");
        bar.dataset.day = d;
        bar.dataset.i = i;
        bar.style.top = (w.s / 1440) * 100 + "%";
        bar.style.height = ((w.e - w.s) / 1440) * 100 + "%";
        bar.innerHTML = `<div class="hd top" data-h="top"></div><div class="hd bot" data-h="bot"></div><div class="x" data-x="1" title="${tra("Delete this comfort period")}">×</div><div class="t">${fmt(w.s)}<br>${fmt(w.e)}</div>` +
          (sel ? `<div class="grip top" data-h="top" aria-label="${tra("Start")}"></div><div class="grip bot" data-h="bot" aria-label="${tra("End")}"></div>` : "");
        col.appendChild(bar);
      });
    }
    // current time on today's column
    wk.querySelectorAll(".now").forEach((n) => n.remove());
    const now = new Date();
    const today = DAYS[(now.getDay() + 6) % 7];
    const line = document.createElement("div");
    line.className = "now";
    line.title = `${tr("Now")} ${fmt(now.getHours() * 60 + now.getMinutes())}`;
    line.style.top = ((now.getHours() * 60 + now.getMinutes()) / 1440) * 100 + "%";
    wk.querySelector(`[data-col="${today}"]`).appendChild(line);
    wk.querySelectorAll(".day").forEach((el, i) => el.classList.toggle("today", DAYS[i] === today));
  }

  _snap(m) { return Math.round(m / STEP_MIN) * STEP_MIN; }

  _onPointerDown(ev) {
    this._lastPointer = ev.pointerType;
    const col = ev.composedPath().find((n) => n.dataset && n.dataset.col);
    if (!col || (ev.button !== undefined && ev.button !== 0)) return;
    // touch, step 1: a long press selects a bar (or adds a period and selects it); swipes scroll the page.
    // Step 2: the selected bar and its grips have touch-action none, so a new touch on them drags at once.
    const onSelected = this._sel && ev.target.closest && ev.target.closest(".bar.sel");
    if (ev.pointerType === "touch" && !(ev.target.dataset && ev.target.dataset.x) && !ev._long && !onSelected) {
      const x0 = ev.clientX, y0 = ev.clientY, target = ev.target;
      let held = false;
      const stop = () => {
        clearTimeout(timer);
        col.classList.remove("arming");
        window.removeEventListener("pointermove", mv);
        window.removeEventListener("pointerup", stop);
        window.removeEventListener("pointercancel", stop);
      };
      const mv = (e) => { if (Math.hypot(e.clientX - x0, e.clientY - y0) > 8) stop(); };
      const timer = setTimeout(() => {
        held = true;
        stop();
        if (navigator.vibrate) navigator.vibrate(15);
        this._touchSelect(col, target, y0);
      }, LONG_PRESS_MS);
      // a quick tap elsewhere ends the selection
      const tap = (e) => {
        window.removeEventListener("pointerup", tap);
        if (!held && this._sel && Math.hypot(e.clientX - x0, e.clientY - y0) <= 8) { this._sel = null; this._render(true); }
      };
      col.classList.add("arming");
      window.addEventListener("pointermove", mv);
      window.addEventListener("pointerup", stop);
      window.addEventListener("pointerup", tap);
      window.addEventListener("pointercancel", stop);
      return;
    }
    const day = col.dataset.col;
    const p = this._program;
    const barEl = ev.target.closest && ev.target.closest(".bar");
    if (barEl && ev.target.dataset.x) {
      ev.preventDefault();
      this._sel = null;
      const list = this._windows(p, day);
      list.splice(+barEl.dataset.i, 1);
      this._setWindows(p, day, list);
      this._render(true);
      return;
    }
    const rect = col.getBoundingClientRect();
    if (!barEl) {
      const t = { y: ev.clientY, x: ev.clientX, m: ((ev.clientY - rect.top) / rect.height) * 1440 };
      if (ev._long) { this._addWindow(day, t.m); return; } // long press on an empty spot adds a period
      const up = (e) => {
        window.removeEventListener("pointerup", up);
        if (Math.abs(e.clientY - t.y) > 6 || Math.abs(e.clientX - t.x) > 6) return;
        this._addWindow(day, t.m);
      };
      window.addEventListener("pointerup", up);
      return;
    }
    ev.preventDefault();
    const i = +barEl.dataset.i;
    const list = this._windows(p, day);
    const h = ev.target.dataset.h;
    this._drag = { day, i, list, mode: h === "top" ? "rt" : h === "bot" ? "rb" : "mv", y0: ev.clientY, orig: { ...list[i] }, rect, moved: false };
    const move = (e) => this._dragMove(e);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      const d = this._drag;
      this._drag = null;
      if (d && d.moved) {
        const w = d.list[d.i];
        this._setWindows(p, day, d.list);
        if (this._sel) {
          const k = this._windows(p, day).findIndex((x) => x.s === w.s && x.e === w.e);
          this._sel = k >= 0 ? { p, day, i: k } : null;
        }
      }
      this._render(true);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  _dragMove(e) {
    const d = this._drag;
    if (!d) return;
    const dy = e.clientY - d.y0;
    if (Math.abs(dy) > 2) d.moved = true;
    const dm = (dy / d.rect.height) * 1440;
    const list = d.list;
    const lower = d.i > 0 ? list[d.i - 1].e : 0;
    const last = d.i === list.length - 1;
    const upper = last ? 1440 : list[d.i + 1].s; // the grid runs to 24:00, stored as 23:59
    const w = list[d.i];
    const len = d.orig.e - d.orig.s;
    if (d.mode === "mv") {
      w.s = Math.min(Math.max(this._snap(d.orig.s + dm), lower), upper - Math.max(len, STEP_MIN));
      w.e = Math.min(w.s + len, DAY_END);
    } else if (d.mode === "rt") {
      w.s = Math.min(Math.max(this._snap(d.orig.s + dm), lower), d.orig.e - STEP_MIN);
    } else {
      w.e = Math.min(Math.max(Math.min(this._snap(d.orig.e + dm), upper), d.orig.s + STEP_MIN), DAY_END);
    }
    // draw the dragged list without storing it yet
    const p = this._program;
    const saved = this._edits.programs[p] && this._edits.programs[p][d.day];
    this._edits.programs[p] = this._edits.programs[p] || {};
    this._edits.programs[p][d.day] = list;
    this._renderWeek();
    if (saved) this._edits.programs[p][d.day] = saved; else { delete this._edits.programs[p][d.day]; if (!Object.keys(this._edits.programs[p]).length) delete this._edits.programs[p]; }
  }

  _touchSelect(col, target, y) {
    const day = col.dataset.col;
    const p = this._program;
    const bar = target.closest && target.closest(".bar");
    if (bar) {
      this._sel = { p, day, i: +bar.dataset.i };
    } else {
      const r = col.getBoundingClientRect();
      const s = this._addWindow(day, ((y - r.top) / r.height) * 1440);
      const k = s === undefined ? -1 : this._windows(p, day).findIndex((w) => w.s === s);
      this._sel = k >= 0 ? { p, day, i: k } : null;
    }
    this._render(true);
  }

  _addWindow(day, m) {
    const p = this._program;
    const list = this._windows(p, day);
    if (list.length >= MAX_WINDOWS) return;
    let s = this._snap(m);
    const prev = [...list].reverse().find((w) => w.e <= s);
    const next = list.find((w) => w.s >= s);
    if (list.some((w) => w.s < s && w.e > s)) return;
    s = Math.max(s, prev ? prev.e : 0);
    const e = Math.min(s + 60, next ? next.s : DAY_END);
    if (e - s < STEP_MIN) return;
    list.push({ s, e });
    this._setWindows(p, day, list);
    this._render(true);
    return s;
  }

  _onDblClick(ev) {
    if (this._lastPointer === "touch") return; // a double tap must not delete by accident
    const barEl = ev.target.closest && ev.target.closest(".bar");
    if (!barEl) return;
    const p = this._program;
    const list = this._windows(p, barEl.dataset.day);
    list.splice(+barEl.dataset.i, 1);
    this._setWindows(p, barEl.dataset.day, list);
    this._render(true);
  }

  // ------------------------------------------------------------------ events

  _zoneByEntity(id) { return this._zones().find((z) => z.entity === id); }

  _onClick(ev) {
    const b = ev.target.closest && ev.target.closest("button[data-act]");
    // a tap outside an open popup (override, time picker) closes it
    if ((this._ovrOpen || this._tpOpen) && !(ev.target.closest && (ev.target.closest(".pop") || ev.target.closest(".ovr-btn") || ev.target.closest(".tchip")))) {
      this._ovrOpen = null;
      this._tpOpen = null;
      this._render(true);
      if (!b) return;
    }
    if (!b || b.disabled) return;
    const act = b.dataset.act;
    const z = b.dataset.z ? this._zoneByEntity(b.dataset.z) : null;
    if (this._status && !this._saving && act !== "view" && act !== "ptab" && act !== "pview") this._status = null;
    switch (act) {
      case "view": this._view = b.dataset.v; break;
      case "ptab": this._program = b.dataset.v; this._sel = null; break;
      case "pview": this._textMode = b.dataset.v === "list"; this._sel = null; break;
      case "prog": {
        const cur = this._zoneEdit(z).program;
        this._setZoneEdit(z, "program", cur === b.dataset.v ? undefined : b.dataset.v);
        break;
      }
      case "temp": {
        const f = b.dataset.f;
        const mode = f.endsWith("cooling") ? "cooling" : "heating";
        const [lo, hi] = this._limits(z, mode);
        const cur = this._zoneEdit(z)[f] ?? this._zoneDev(z, f) ?? lo;
        this._setZoneEdit(z, f, Math.min(hi, Math.max(lo, half(cur + +b.dataset.d))));
        break;
      }
      case "ovr": {
        const mode = this._mode();
        const [lo, hi] = this._limits(z, mode);
        const dev = num(mode === "cooling" ? z.a.cooling_target_temperature : z.a.heating_target_temperature);
        const e = this._zoneEdit(z);
        const cur = this._manualTemp(z, e);
        const v = Math.min(hi, Math.max(lo, half(cur + +b.dataset.d)));
        // back at the running value = no change (the controller rejects a no-op)
        if (this._zoneMode(z, e) === "manual") {
          this._setZoneEdit(z, "manual_temperature", this._devManual(z) && z.a.derogation !== true && !e.zmode && v === dev ? undefined : v);
          break;
        }
        this._setZoneEdit(z, "derogation", undefined);
        this._setZoneEdit(z, "derogation_temperature", z.a.derogation === true && !e.zmode && v === dev ? undefined : v);
        break;
      }
      case "tp-open": {
        const id = b.dataset.tp;
        this._ovrOpen = null;
        if (this._tpOpen === id) { this._tpOpen = null; break; }
        this._tpOpen = id;
        this._tpWarn = null;
        if (id.startsWith("date|")) {
          const inp = this.shadowRoot.querySelector(`input[data-in="${id.slice(5)}"][data-part="d"]`);
          this._calMonth = ((inp && inp.value) || localInput(new Date()).split("T")[0]).slice(0, 7);
        }
        // what Cancel puts back
        this._tpUndo = { programs: JSON.parse(JSON.stringify(this._edits.programs)), absence: JSON.parse(JSON.stringify(this._edits.absence)) };
        break;
      }
      case "tp-h":
      case "tp-m": {
        const id = this._tpOpen;
        const chip = id && this.shadowRoot.querySelector(`.tchip[data-tp="${CSS.escape(id)}"]`);
        if (!chip) break;
        const v = chip.dataset.v;
        const h = act === "tp-h" ? +b.dataset.h : v ? +v.slice(0, 2) : 0;
        const m = act === "tp-m" ? +b.dataset.m : v ? +v.slice(3, 5) : 0;
        this._applyTime(id, fmt(h * 60 + m)); // shown at once; Save closes, Cancel restores
        break;
      }
      case "cal-nav": {
        const [y, m] = this._calMonth.split("-").map(Number);
        const d = new Date(y, m - 1 + +b.dataset.d, 1);
        this._calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        break;
      }
      case "cal-day": {
        const inp = this._tpOpen && this.shadowRoot.querySelector(`input[data-in="${this._tpOpen.slice(5)}"][data-part="d"]`);
        if (!inp) break;
        inp.value = b.dataset.d;
        inp.dispatchEvent(new Event("change", { bubbles: true, composed: true })); // the same path as the browser's own date field
        return;
      }
      case "tp-save":
        this._tpOpen = null;
        this._tpWarn = null;
        this._tpUndo = null;
        break;
      case "tp-cancel":
        this._tpWarn = null;
        if (this._tpUndo) {
          this._edits.programs = this._tpUndo.programs;
          this._edits.absence = this._tpUndo.absence;
        }
        this._tpOpen = null;
        this._status = null;
        break;
      case "sys": {
        const v = b.dataset.v;
        if (v === this._systemDev()) delete this._edits.system; else this._edits.system = v;
        break;
      }
      case "zmode": {
        const e = this._zoneEdit(z);
        this._setZoneMode(z, b.dataset.v, b.dataset.v === "manual" || b.dataset.v === "override" ? this._manualTemp(z, e) : undefined);
        break;
      }
      case "md-mode":
        if (this._md) this._md.mode = b.dataset.v;
        break;
      case "md-temp": {
        if (!this._md) break;
        const [lo, hi] = this._limits(z, this._mode());
        this._md.temp = Math.min(hi, Math.max(lo, half(this._md.temp + +b.dataset.d)));
        break;
      }
      case "md-ok":
        if (this._md) this._setZoneMode(z, this._md.mode, this._md.mode === "manual" || this._md.mode === "override" ? this._md.temp : undefined);
        this._ovrOpen = null;
        break;
      case "ovr-open":
        this._tpOpen = null;
        this._ovrOpen = this._ovrOpen === z.entity ? null : z.entity;
        if (this._ovrOpen) { const e = this._zoneEdit(z); this._md = { mode: this._zoneMode(z, e), temp: this._manualTemp(z, e) }; }
        this._render(true);
        this.shadowRoot.querySelector(`.ovr-wide .ovr-btn[data-z="${CSS.escape(z.entity)}"]`)?.focus();
        return;
      case "ovr-close":
        this._ovrOpen = null;
        break;
      case "abs-temp": {
        const ab = this._absenceDev();
        const e = this._absenceEditBase(ab);
        e.temp = Math.min(16, Math.max(5, half((e.temp ?? ab.temp ?? 8) + +b.dataset.d)));
        this._edits.absence = e;
        this._dropAbsenceIfSame(ab);
        break;
      }
      case "abs-on": {
        const ab = this._absenceDev();
        const e = this._edits.absence;
        if (e && e.cancel) { this._edits.absence = null; break; } // undo a pending "off"
        if (e || ab.active || ab.planned) break; // already on
        this._edits.absence = { start: null, end: this._daysEnd(), temp: ab.temp ?? 8 }; // start = when the save runs
        break;
      }
      case "abs-off": {
        const ab = this._absenceDev();
        this._edits.absence = ab.active || ab.planned ? { cancel: true } : null;
        break;
      }
      case "win-del": {
        const list = this._windows(this._program, b.dataset.day);
        list.splice(+b.dataset.k, 1);
        this._setWindows(this._program, b.dataset.day, list);
        break;
      }
      case "win-add": {
        const list = this._windows(this._program, b.dataset.day);
        this._addWindow(b.dataset.day, list.length ? list[list.length - 1].e + 60 : 360);
        return;
      }
      case "copy": {
        const p = this._program;
        const src = this._windows(p, b.dataset.from);
        for (const d of b.dataset.to.split(",")) this._setWindows(p, d, src.map((w) => ({ ...w })));
        break;
      }
      case "act-show":
        this._act.open = b.dataset.v === "1";
        break;
      case "act-days":
        this._act.days = +b.dataset.v;
        this._act.open = true;
        this._loadActivity(true);
        break;
      case "cancel":
        STORE[this._cfg.entity] = { programs: {}, zones: {}, absence: null };
        this._status = null;
        break;
      case "save":
        this._save();
        return;
      default:
        return;
    }
    this._render(true);
  }

  // Length field: days from the start (or from now) to the end; without an end, the length "On" uses
  _holLength(start, end) {
    if (!end) return this._days || 7;
    const d = (Date.parse(end) - (start ? Date.parse(start) : Date.now())) / 86400000;
    return d > 0 ? Math.max(1, Math.round(d)) : 0; // whole days
  }

  // end = start + length; without a start (holiday from now): now + length, rounded up to the next quarter hour
  _daysEnd(startIso) {
    if (startIso) return new Date(Date.parse(startIso) + (this._days || 7) * 86400000).toISOString();
    const end = new Date(Date.now() + (this._days || 7) * 86400000);
    end.setMinutes(Math.ceil(end.getMinutes() / 15) * 15, 0, 0);
    return end.toISOString();
  }

  _absenceEditBase(ab) {
    const e = this._edits.absence;
    if (e && !e.cancel) return { ...e };
    return { start: ab.start, end: ab.end, temp: ab.temp ?? 8 };
  }

  _dropAbsenceIfSame(ab) {
    const e = this._edits.absence;
    if (e && !e.cancel && e.start === ab.start && e.end === ab.end && e.temp === ab.temp) this._edits.absence = null;
  }

  _onChange(ev) {
    const t = ev.target;
    if (!t.dataset || !t.dataset.in) return;
    this._status = this._saving ? this._status : null;
    const ab = this._absenceDev();
    switch (t.dataset.in) {
      case "win": {
        const d = t.dataset.day;
        const list = this._windows(this._program, d);
        const w = list[+t.dataset.k];
        const m = toMin(t.value);
        if (!w || isNaN(m)) { t.classList.add("bad"); return; }
        w[t.dataset.f] = this._snap(m);
        const sorted = [...list].sort((a, b) => a.s - b.s);
        const ok = sorted.every((x, i) => x.e > x.s && x.e <= DAY_END && (i === 0 || x.s >= sorted[i - 1].e));
        if (!ok) { t.classList.add("bad"); t.title = tr("Start before end, no overlap, last end 23:59"); return; }
        t.classList.remove("bad");
        this._setWindows(this._program, d, sorted);
        this._render(false); // waits until the focus leaves the time fields
        return;
      }
      case "day": {
        const r = parseText(t.value);
        if (!r.ok) { t.classList.add("bad"); return; }
        t.classList.remove("bad");
        this._setWindows(this._program, t.dataset.day, r.list);
        break;
      }
      case "abs-start":
      case "abs-end": {
        const e = this._absenceEditBase(ab);
        const q = (part) => this.shadowRoot.querySelector(`[data-in="${t.dataset.in}"][data-part="${part}"]`);
        const date = q("d").value;
        let time = q("t").dataset.v;
        if (date && !time) { time = t.dataset.in === "abs-start" ? fmt(Math.ceil((new Date().getHours() * 60 + new Date().getMinutes()) / 15) * 15 % 1440) : "12:00"; }
        const v = date ? new Date(`${date}T${time}`).toISOString() : null;
        if (t.dataset.in === "abs-start") e.start = v; else e.end = v;
        this._edits.absence = e;
        this._dropAbsenceIfSame(ab);
        break;
      }
      case "abs-days": {
        // the length always sets the end: from the start, or from now when there is none (no holiday yet: starts one from now)
        const v = Math.round(+t.value); // whole days
        if (!(v >= 1)) { t.classList.add("bad"); return; }
        if (this._edits.absence && this._edits.absence.cancel) return;
        this._days = Math.min(365, v);
        const e = this._absenceEditBase(ab);
        e.end = this._daysEnd(e.start);
        this._edits.absence = e;
        this._dropAbsenceIfSame(ab);
        break;
      }
      default:
        return;
    }
    t.blur();
    this._render(true);
  }

  // ------------------------------------------------------------------ save

  _plan() {
    const calls = [];
    const main = this._cfg.entity;
    const e = this._edits;
    if (e.system) {
      const mode = e.system;
      const desc = `System: ${{ auto: "auto (heating/cooling switch)", heating: "heating", cooling: "cooling", drying: "drying", off: "off" }[mode]}`;
      const expect = (c) => c.includes("setHeatingCoolingAutoSwitch") || c.includes("setPassAPCOperatingMode");
      const hvac = { auto: "auto", heating: "heat", cooling: "cool", drying: "dry", off: "off" };
      if (this._cfg.system_mode_action === "overkiz") {
        calls.push({ label: "system", service: "set_system_mode", data: { entity_id: main, mode }, ent: main, desc, expect, done: () => { delete this._edits.system; } });
      } else {
        // the standard climate action; auto only turns the heating/cooling switch on, so from "off" or drying start heating first
        if (mode === "auto" && (this._main.state === "off" || this._main.state === "dry"))
          calls.push({ label: "system", domain: "climate", service: "set_hvac_mode", data: { entity_id: main, hvac_mode: "heat" }, ent: main, desc: "System: heating (before auto)", expect, done: () => {} });
        calls.push({ label: "system", domain: "climate", service: "set_hvac_mode", data: { entity_id: main, hvac_mode: hvac[mode] }, ent: main, desc, expect, done: () => { delete this._edits.system; } });
      }
    }
    for (const p of PROGRAMS) {
      if (!e.programs[p]) continue;
      const schedule = {};
      for (const d of DAYS) schedule[d] = this._windows(p, d).map((w) => ({ start: fmt(w.s), end: fmt(w.e) }));
      const days = DAYS.filter((d) => e.programs[p][d]).map((d) => DAY_LABELS[DAYS.indexOf(d)]);
      calls.push({
        label: tr("schedule P{0}", [p]), service: "set_time_program", data: { entity_id: main, program: +p, schedule },
        ent: main, desc: `Schedule P${p}: ${days.join(", ")} changed`, expect: (c) => c.includes("setTimeProgramById"),
        done: () => { delete this._edits.programs[p]; this._sent[`prog|${p}`] = { value: null, at: Date.now() }; },
      });
    }
    for (const z of this._zones()) {
      const ze = e.zones[z.entity];
      if (!ze) continue;
      const data = { entity_id: z.entity };
      // settings with an own entity go through number.set_value / select.select_option, one request each
      const viaEntity = [];
      const sentField = (f, v) => () => {
        this._sent[`${z.entity}|${f}`] = { value: v, at: Date.now() };
        const cur = this._edits.zones[z.entity];
        if (cur) { delete cur[f]; if (!Object.keys(cur).length) delete this._edits.zones[z.entity]; }
      };
      if (ze.program !== undefined) {
        const sel = this._zoneEnt(z, "program");
        if (sel) {
          viaEntity.push("program");
          calls.push({ label: `${z.name} schedule`, domain: "select", service: "select_option", data: { entity_id: sel, option: String(ze.program) },
            ent: z.entity, desc: `${z.name}: schedule P${ze.program}`, expect: (c) => c.includes("setActiveHeatingTimeProgram"), done: sentField("program", ze.program) });
          const selCool = this._zoneEnt(z, "program_cooling");
          // only when it differs: the controller rejects a request that changes nothing
          if (selCool && this._hass.states[selCool].state !== String(ze.program))
            calls.push({ label: tr("{0} cooling schedule", [z.name]), domain: "select", service: "select_option", data: { entity_id: selCool, option: String(ze.program) },
              ent: z.entity, desc: `${z.name}: cooling schedule P${ze.program}`, expect: (c) => c.includes("setActiveCoolingTimeProgram"), done: () => {} });
        } else data.program = +ze.program;
      }
      for (const [f, l] of [["comfort_heating", "comfort"], ["eco_heating", "eco"], ["comfort_cooling", "cooling comfort"], ["eco_cooling", "cooling eco"]]) {
        if (ze[f] === undefined) continue;
        const numEnt = this._zoneEnt(z, f);
        if (!numEnt) { data[f] = ze[f]; continue; }
        viaEntity.push(f);
        calls.push({ label: `${z.name} ${l}`, domain: "number", service: "set_value", data: { entity_id: numEnt, value: ze[f] },
          ent: z.entity, desc: `${z.name}: ${l} ${t1(ze[f])}°`, expect: (c) => c.some((x) => /^set(Comfort|Eco)(Heating|Cooling)TargetTemperature/.test(x)), done: sentField(f, ze[f]) });
      }
      if (ze.zmode !== undefined) data.mode = ze.zmode;
      if (ze.manual_temperature !== undefined) data.manual_temperature = ze.manual_temperature;
      if (ze.derogation_temperature !== undefined) data.derogation_temperature = ze.derogation_temperature;
      if (ze.derogation === false) {
        const ovrEnt = this._zoneEnt(z, "derogation");
        if (ovrEnt) {
          viaEntity.push("derogation");
          calls.push({ label: `${z.name} override`, domain: "switch", service: "turn_off", data: { entity_id: ovrEnt },
            ent: z.entity, desc: `${z.name}: override ended`, expect: (c) => c.includes("setDerogationOnOffState"), done: sentField("derogation", false) });
        } else data.derogation = false;
      }
      for (const [f, l, cmd] of [["heating_on", "heating", "setHeatingOnOffState"], ["cooling_on", "cooling", "setCoolingOnOffState"]]) {
        if (ze[f] === undefined) continue;
        const swEnt = this._zoneEnt(z, f);
        if (!swEnt) { data[f] = ze[f]; continue; }
        viaEntity.push(f);
        calls.push({ label: `${z.name} ${l}`, domain: "switch", service: ze[f] ? "turn_on" : "turn_off", data: { entity_id: swEnt },
          ent: z.entity, desc: `${z.name}: ${l} ${ze[f] ? "on" : "off"}`, expect: (c) => c.includes(cmd), done: sentField(f, ze[f]),
          until: ((want) => () => (this._hass.states[swEnt] || {}).state === want)(ze[f] ? "on" : "off") });
      }
      const parts = [];
      if (ze.program !== undefined && !viaEntity.includes("program")) parts.push(tr("schedule P{0}", [ze.program]));
      for (const [f, l] of [["comfort_heating", "comfort"], ["eco_heating", "eco"], ["comfort_cooling", "cooling comfort"], ["eco_cooling", "cooling eco"]])
        if (ze[f] !== undefined && !viaEntity.includes(f)) parts.push(`${l} ${t1(ze[f])}°`);
      if (ze.zmode !== undefined) parts.push(ze.zmode === "manual" ? "manual mode" : "back to the schedule");
      if (ze.manual_temperature !== undefined) parts.push(tr("manual {0}°", [t1(ze.manual_temperature)]));
      if (ze.derogation_temperature !== undefined) parts.push(tr("override {0}°", [t1(ze.derogation_temperature)]));
      if (ze.derogation === false && !viaEntity.includes("derogation")) parts.push("override ended");
      if (ze.heating_on !== undefined && !viaEntity.includes("heating_on")) parts.push(`heating ${ze.heating_on ? "on" : "off"}`);
      if (ze.cooling_on !== undefined && !viaEntity.includes("cooling_on")) parts.push(`cooling ${ze.cooling_on ? "on" : "off"}`);
      if (Object.keys(data).length > 1) calls.push({
        label: z.name, service: "set_zone_settings", data,
        ent: z.entity, desc: `${z.name}: ${parts.join(", ")}`,
        expect: (c) => c.some((x) => /^set(Active|Comfort|Eco|Heating|Cooling|Derogation|PassAPC)/.test(x)),
        done: () => {
          const now = Date.now();
          const cur = this._edits.zones[z.entity] || {};
          for (const [f, v] of Object.entries(ze)) {
            if (viaEntity.includes(f)) continue;
            if (f === "derogation_temperature") this._sent[`${z.entity}|derogation`] = { value: true, at: now };
            else if (f === "derogation") this._sent[`${z.entity}|derogation`] = { value: false, at: now };
            else this._sent[`${z.entity}|${f}`] = { value: v, at: now };
            delete cur[f];
          }
          if (!Object.keys(cur).length) delete this._edits.zones[z.entity];
        },
      });
    }
    if (e.absence) {
      const a = e.absence;
      const ab = this._absenceDev();
      if (a.cancel) {
        calls.push({ label: "holiday", service: "cancel_absence", data: { entity_id: main },
          ent: main, desc: "Holiday cancelled", expect: (c) => c.includes("cancelAbsence"),
          done: () => { this._edits.absence = null; this._sent.absence = { value: JSON.stringify([ab.start, ab.end, ab.temp]), at: Date.now() }; } });
      } else {
        const local = (iso) => {
          const d = new Date(iso);
          const p2 = (n) => String(n).padStart(2, "0");
          return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}:00`;
        };
        const data = { entity_id: main, end: local(a.end) };
        if (a.start) data.start = local(a.start);
        if (a.temp !== undefined) data.heating_temperature = a.temp;
        calls.push({ label: "holiday", service: "set_absence", data,
          ent: main, desc: `Holiday ${a.start ? "from " + this._fmtDate(a.start) : "from now"} to ${this._fmtDate(a.end)}${a.temp !== undefined ? ` at ${t1(a.temp)}°` : ""}`,
          expect: (c) => c.some((x) => x.startsWith("setAbsence")),
          done: () => { this._edits.absence = null; this._sent.absence = { value: JSON.stringify([ab.start, ab.end, ab.temp]), at: Date.now() }; } });
      }
    }
    return calls;
  }

  async _save() {
    if (this._saving) return;
    const calls = this._plan();
    if (!calls.length) return;
    this._saving = true;
    const delay = Math.max(0, +this._cfg.save_delay || 0) * 1000;
    const t0 = Date.now();
    const sent = [];
    try {
      for (let i = 0; i < calls.length; i++) {
        const c = calls[i];
        this._status = { text: tr("Applying {0} ({1}/{2})…", [c.label, i + 1, calls.length]) };
        this._render(true);
        try {
          await this._hass.callService(c.domain || "overkiz", c.service, c.data);
        } catch (err) {
          const msg = (err && (err.message || err.code)) || err;
          this._status = { error: true, text: tr("Applying {0} failed: {1}. Nothing after it was sent; the pending changes are kept.", [c.label, msg]) };
          this._log(c.ent, `${c.desc} · failed in Home Assistant: ${msg}`);
          return;
        }
        c.done();
        sent.push(c);
        if (i < calls.length - 1) {
          // zone on / off: the next request only after the heating reports this one (a request sent while the previous
          // one was still running failed with a transport error, Child1 2026-12-19 10:24)
          if (c.until) {
            const w0 = Date.now();
            while (!c.until() && Date.now() - w0 < 20000) await sleep(500);
            if (!c.until()) {
              this._status = { error: true, text: tr("The heating did not confirm {0} within 20 s. Nothing after it was sent; the other pending changes are kept.", [c.label]) };
              this._log(c.ent, `${c.desc} · not confirmed, the following requests were not sent`);
              return;
            }
          }
          if (delay) await sleep(delay);
        }
      }
      this._status = { text: tr("Applied ({0} call{1}). Checking with the heating…", [calls.length, calls.length > 1 ? "s" : ""]) };
    } finally {
      this._saving = false;
      this._render(true);
      if (sent.length) this._verify(sent, t0);
    }
  }

  // ---------------------------------------------------------------- activity log

  // write an entry to HA's logbook (shared by all devices, also on HA's Activity page)
  _log(entity, message) {
    return this._hass.callService("logbook", "log", { name: "Zone Control", message, entity_id: entity }).catch(() => {});
  }

  // after a Save: one read of the controller's execution history (Overkiz diagnostics, admin only)
  // tells whether the heating accepted or rejected each request; the result goes to the logbook
  async _verify(sent, t0) {
    let execs = null;
    if (this._hass.user && this._hass.user.is_admin) {
      await sleep(10000);
      try {
        const entries = await this._hass.callWS({ type: "config_entries/get", domain: "overkiz" });
        for (const en of entries) {
          const r = await fetch(`/api/diagnostics/config_entry/${en.entry_id}`, { headers: { Authorization: `Bearer ${this._hass.auth.data.access_token}` } });
          if (!r.ok) continue;
          const d = await r.json();
          const hist = (d.data && d.data.execution_history) || [];
          if (!hist.length) continue;
          const pick = (x, re) => (x.match(re) || [])[1] || "";
          execs = hist.map(String).map((x) => ({
            t: +pick(x, /event_time=(\d+)/), state: pick(x, /state=<ExecutionState\.(\w+)/), fail: pick(x, /failure_type='(\w+)'/),
            label: pick(x, /label='([^']*)'/), cmds: [...x.matchAll(/command='(\w+)'/g)].map((m) => m[1]),
          })).filter((x) => x.label === "Home Assistant" && x.t >= t0 - 3000).sort((a, b) => a.t - b.t);
          break;
        }
      } catch (e) { execs = null; }
    }
    const used = new Set();
    const rejected = [];
    for (const c of sent) {
      let outcome = "sent";
      if (execs) {
        const k = execs.findIndex((x, i) => !used.has(i) && c.expect(x.cmds));
        if (k >= 0) {
          used.add(k);
          const x = execs[k];
          if (x.state === "COMPLETED") outcome = "accepted";
          else if (x.state === "FAILED") { outcome = `rejected by the heating (${x.fail.toLowerCase().replace(/_/g, " ")})`; rejected.push(c.desc); }
          else outcome = "sent, still running";
        } else outcome = "sent (nothing to change, or not confirmed)";
      }
      await this._log(c.ent, `${c.desc} · ${outcome}`);
    }
    if (rejected.length) this._status = { error: true, text: tr("Rejected by the heating: {0}.", [rejected.join("; ")]) };
    else if (execs) this._status = { text: sent.length > 1 ? tr("Applied: confirmed by the heating ({0} requests).", [sent.length]) : tr("Applied: confirmed by the heating.") };
    else this._status = { text: tr("Applied. The heating confirms within a minute or two.") };
    await sleep(1500); // the logbook needs a moment
    this._tpForce = Date.now(); // read the programmes again
    this._loadActivity(true);
    setTimeout(() => { this._tpForce = Date.now(); this._loadActivity(true); this._render(false); }, 6000); // and once more, in case it was slower
  }

  // entries: the card's logbook entries + changes seen in HA's history that the card did not make
  async _loadActivity(force) {
    const a = (this._act = this._act || { items: null, at: 0, open: false, busy: false });
    if (a.busy) { if (force) a.again = true; return; } // a forced refresh during a load runs after it
    if (!force && Date.now() - a.at < 5 * 60 * 1000) return;
    a.busy = true;
    try {
      const zones = this._zones();
      const main = this._cfg.entity;
      const ids = [main, ...zones.map((z) => z.entity)];
      const name = (id) => (id === main ? "" : ((zones.find((z) => z.entity === id) || {}).name || id) + ": ");
      const days = a.days || 1;
      const start = new Date(Date.now() - days * 24 * 3600e3).toISOString();
      const [lb, hist] = await Promise.all([
        this._hass.callWS({ type: "logbook/get_events", start_time: start, entity_ids: ids }),
        this._hass.callWS({ type: "history/history_during_period", start_time: start, entity_ids: ids,
          minimal_response: false, no_attributes: false, significant_changes_only: false }),
      ]);
      const items = (lb || []).filter((x) => x.name === "Zone Control" && x.message)
        .map((x) => ({ t: x.when * 1000, ent: x.entity_id, text: x.message, card: true }));
      // only the card's own entries hide a history change (the card already logged it)
      const cardNear = (ent, t) => items.some((x) => x.card && x.ent === ent && Math.abs(x.t - t) < 4 * 60 * 1000);
      const lastOut = {};
      for (const [ent, rows] of Object.entries(hist || {})) {
        let prev = null;
        for (const r of rows) {
          const at = r.a;
          if (!at) continue;
          const t = (r.lu || r.lc) * 1000;
          if (prev) {
            const out = [];
            if (ent === main) {
              if ("absence_start" in prev && (!!prev.absence_start !== !!at.absence_start || prev.absence_end !== at.absence_end))
                out.push(at.absence_start ? `Holiday planned ${this._fmtDate(at.absence_start)} to ${this._fmtDate(at.absence_end)}` : "Holiday cancelled");
              for (const q of PROGRAMS)
                if (prev.time_programs && at.time_programs && JSON.stringify(prev.time_programs[q]) !== JSON.stringify(at.time_programs[q]))
                  out.push(`Schedule P${q} changed`);
              if ("auto_switch" in prev && (prev.auto_switch !== at.auto_switch || prev.operating_mode !== at.operating_mode))
                out.push(`System: ${at.auto_switch === "on" ? "auto" : at.operating_mode === "stop" ? "off" : at.operating_mode}`);
            } else {
              if (prev.derogation === false && at.derogation === true) out.push(`override ${t1(at.heating_target_temperature)}° started`);
              if (prev.derogation === true && at.derogation === false) out.push("override ended");
              if (prev.heating_mode && at.heating_mode && prev.heating_mode !== at.heating_mode)
                out.push(at.heating_mode === "manu" ? `manual mode ${t1(at.heating_target_temperature)}°` : "back to the schedule");
              else if (at.heating_mode === "manu" && prev.heating_target_temperature !== undefined && prev.heating_target_temperature !== at.heating_target_temperature && !at.derogation)
                out.push(`manual ${t1(prev.heating_target_temperature)}° → ${t1(at.heating_target_temperature)}°`);
              if ("heating_on" in prev && prev.heating_on !== at.heating_on) out.push(`heating ${at.heating_on ? "on" : "off"}`);
              if ("cooling_on" in prev && prev.cooling_on !== at.cooling_on) out.push(`cooling ${at.cooling_on ? "on" : "off"}`);
              if (prev.active_heating_time_program !== undefined && prev.active_heating_time_program !== at.active_heating_time_program)
                out.push(`schedule P${prev.active_heating_time_program} → P${at.active_heating_time_program}`);
              for (const [f, l] of [["comfort_heating_temperature", "comfort"], ["eco_heating_temperature", "eco"]])
                if (prev[f] !== undefined && prev[f] !== at[f]) out.push(`${l} ${t1(prev[f])}° → ${t1(at[f])}°`);
            }
            if (out.length && !cardNear(ent, t)) {
              // the controller reports one change in several updates seconds apart: merge them
              const l = lastOut[ent];
              if (l && t - l.t0 < 10 * 1000) { // split updates of one change arrive within seconds
                const holiday = out.find((o) => o.startsWith("Holiday"));
                const rest = out.filter((o) => !o.startsWith("Holiday") && !l.parts.includes(o));
                l.parts = l.parts.filter((o) => !(holiday && o.startsWith("Holiday"))).concat(holiday ? [holiday] : [], rest);
                l.text = name(ent) + l.parts.join(", ");
              } else {
                const it = { t, t0: t, ent, parts: out, text: name(ent) + out.join(", "), card: false };
                items.push(it);
                lastOut[ent] = it;
              }
            }
          }
          prev = at;
        }
      }
      items.sort((x, y) => y.t - x.t);
      a.items = items.slice(0, days > 1 ? 50 : 15);
      a.loadedDays = days;
      a.at = Date.now();
    } catch (e) {
      a.items = a.items || [];
      a.at = Date.now(); // no retry storm: next try in 5 minutes (or after a Save)
    } finally {
      a.busy = false;
      this._render(true);
      if (a.again) { a.again = false; this._loadActivity(true); }
    }
  }

  _activityHtml() {
    const a = this._act || {};
    if (!a.items) { this._loadActivity(false); return `<section class="act"><h3>${tr("Activity")} <span class="muted">${tr("loading…")}</span></h3></section>`; }
    this._loadActivity(false); // refreshes at most every 5 minutes
    const when = (t) => {
      const d = new Date(t);
      const hm = fmt(d.getHours() * 60 + d.getMinutes());
      return d.toDateString() === new Date().toDateString() ? hm : `${d.toLocaleDateString(this._hass.language || undefined, { weekday: "short" })} ${hm}`;
    };
    const row = (x) => `<div class="ar ${/rejected|failed/.test(x.text) ? "bad" : ""}"><span class="at">${when(x.t)}</span>
      <span class="tx">${esc(x.text)}${x.card ? "" : `<span class="muted" title="${tra("Not changed with this card (room control, app or automation)")}"> ${tr("· outside the card")}</span>`}</span></div>`;
    const last = a.items.slice(0, 3); // collapsed: the last three
    return `<section class="act">
      <h3>${tr("Activity")} <span class="seg" role="radiogroup" aria-label="${tra("Period")}">
          <button data-act="act-days" data-v="1" class="${(a.days || 1) === 1 ? "sel" : ""}" aria-pressed="${(a.days || 1) === 1}">${bi("schedule")}24 h</button>
          <button data-act="act-days" data-v="7" class="${a.days === 7 ? "sel" : ""}" aria-pressed="${a.days === 7}">${bi("week")}${tr("7 days")}</button></span>
        ${a.busy && a.loadedDays !== (a.days || 1) ? `<span class="muted">${tr("loading…")}</span>` : ""}<span class="grow"></span>
        <span class="seg rt" role="radiogroup" aria-label="${tra("Activity list")}">
          <button data-act="act-show" data-v="1" class="${a.open ? "sel" : ""}" aria-pressed="${!!a.open}">${bi("show")}${tr("Show")}</button>
          <button data-act="act-show" data-v="0" class="${a.open ? "" : "sel"}" aria-pressed="${!a.open}">${bi("hide")}${tr("Hide")}</button></span></h3>
      ${a.open ? (a.items.length ? `<div class="alist">${a.items.map(row).join("")}</div>` : `<div class="muted">${tr("Nothing in this period.")}</div>`)
        : last.length ? `<div class="alist last">${last.map(row).join("")}</div>` : `<div class="muted">${tr("Nothing in this period.")}</div>`}
    </section>`;
  }
}

if (!customElements.get("overkiz-atlantic-zone-control-settings-card")) customElements.define("overkiz-atlantic-zone-control-settings-card", ZoneControlCard);

/*
 * Visual editor (dashboard "Edit card"): plain HTML inputs; talks to HA only through the documented
 * custom-card editor API (setConfig, hass, "config-changed" event). Entity fields suggest matching
 * entities while typing (any part of the id or the name).
 */
const EDITOR_COLOR_DEFAULTS = { heating: "#ff8100", cooling: "#2b9af9", drying: "#009688", pending: "#ffa600", sent: "#039be5", now: "#03a9f4" };

class ZoneControlCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._fill();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) this._build();
    this._fill();
  }

  _build() {
    this._built = true;
    const root = this.attachShadow({ mode: "open" });
    const colorRow = (k, label) => `
      <label>${label}</label>
      <div class="c"><input type="color" data-color="${k}" aria-label="${tra("{0} picker", [label])}">
        <input type="text" data-key="colors.${k}" placeholder="${tra("theme default")}" aria-label="${label}"></div>`;
    root.innerHTML = `
      <style>
        :host { display: block; }
        .f { display: grid; grid-template-columns: 130px minmax(0, 1fr); gap: 10px 12px; align-items: center; padding: 4px 0; }
        label { color: var(--secondary-text-color); font-size: var(--ha-font-size-m, 14px); }
        input, select, button { font: inherit; color: var(--primary-text-color); background: var(--card-background-color, transparent);
          border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-md, 8px); padding: 6px 8px; box-sizing: border-box; }
        input, select { width: 100%; }
        button { cursor: pointer; padding: 2px 8px; min-height: 28px; background: var(--secondary-background-color, rgba(127,127,127,.12)); }
        input[type=checkbox] { width: auto; } input[type=color] { width: 44px; height: 34px; padding: 2px; flex: none; }
        input[type=range] { padding: 0; }
        .c, .r { display: flex; gap: 8px; align-items: center; }
        .hint { grid-column: 2; color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); margin-top: -6px; }
        h4 { grid-column: 1 / -1; margin: 10px 0 0; font-weight: 500; }
        .ac { position: relative; }
        .sug { position: absolute; z-index: 10; left: 0; right: 0; top: calc(100% + 2px); max-height: 240px; overflow: auto; padding: 4px 0;
          background: var(--card-background-color, #fff); border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-md, 8px); box-shadow: 0 4px 14px rgba(0,0,0,.3); }
        .sug[hidden] { display: none; }
        .sug div { padding: 6px 10px; cursor: pointer; display: flex; gap: 8px; align-items: baseline; }
        .sug div.act, .sug div:hover { background: color-mix(in srgb, var(--primary-color) 18%, transparent); }
        .sug .id { color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); }
        .sug .none { color: var(--secondary-text-color); cursor: default; }
        mark { background: none; color: var(--primary-color); font-weight: 600; }
        .zl { display: flex; flex-direction: column; gap: 4px; }
        .zl .z { display: flex; gap: 6px; align-items: center; }
        .zl .z .n { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .zl .z .id { color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); }
        .zl.auto .z { opacity: .65; }
        .zl .head { display: flex; gap: 8px; align-items: center; color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); }
      </style>
      <div class="f">
        <label>${tr("Zone control")}</label>
        <div class="ac"><input type="text" data-key="entity" data-ac="main" autocomplete="off" placeholder="${tra("climate.zone_control")}"><div class="sug" hidden></div></div>
        <label>${tr("Title")}</label><input type="text" data-key="title" placeholder="${tra("Atlantic Zone Control Settings")}">
        <label>${tr("Thermostat icon")}</label><div class="r"><input type="checkbox" data-key="show_icon"></div>
        <label>${tr("Schedule view")}</label><select data-key="default_view">
          <option value="">${tr("Week (default)")}</option><option value="list">${tr("List")}</option></select>
        <label>${tr("Look")}</label><select data-key="look">
          <option value="">${tr("Standard")}</option><option value="material">${tr("Material (filled, no outlines)")}</option></select>
        <label style="align-self:start;margin-top:6px">${tr("Zones")}</label>
        <div><div class="zl"></div>
          <div class="ac" style="margin-top:6px"><input type="text" data-ac="zone" autocomplete="off" placeholder="${tra("Add a zone…")}"><div class="sug" hidden></div></div></div>
        <div class="hint">${tr("Shown in this order. Without a list the card shows every zone of the controller.")}</div>
        <h4>${tr("Colours")}</h4>
        ${colorRow("heating", tr("Heating"))}
        ${colorRow("cooling", tr("Cooling"))}
        ${colorRow("drying", tr("Drying"))}
        ${colorRow("pending", tr("Pending"))}
        ${colorRow("sent", tr("Applied"))}
        ${colorRow("now", tr("Now line"))}
        <div class="hint">${tr("Picker, a colour name (red, deep-orange, primary…) or any CSS colour; empty = theme.")}</div>
        <label>${tr("Fill strength")}</label><div class="r"><input type="range" min="0" max="100" step="5" data-key="fill_strength"><span class="fsv"></span></div>
        <div class="hint">${tr("How much colour in the fills; the rest is white (pastel). 100 = full colour.")}</div>
        <h4>${tr("Advanced")}</h4>
        <label>${tr("Apply delay (s)")}</label><input type="number" min="0" max="30" step="1" data-key="save_delay" placeholder="2">
        <div class="hint">${tr("Pause between the requests of one Apply (one per changed schedule, zone and the holiday). The Atlantic cloud is rate limited and refuses bursts; 2 s is proven to work. Lower values are untested.")}</div>
      </div>`;
    root.addEventListener("input", (ev) => { if (ev.target.dataset.ac) this._suggest(ev.target); else this._changed(ev, false); });
    root.addEventListener("change", (ev) => { if (!ev.target.dataset.ac || ev.target.dataset.key) this._changed(ev, true); });
    root.addEventListener("focusin", (ev) => { if (ev.target.dataset.ac) this._suggest(ev.target); });
    root.addEventListener("focusout", (ev) => { if (ev.target.dataset.ac) setTimeout(() => this._hideSug(ev.target), 150); });
    root.addEventListener("keydown", (ev) => this._key(ev));
    // mousedown (not click) so the pick happens before the field loses focus
    root.addEventListener("mousedown", (ev) => {
      const item = ev.target.closest && ev.target.closest(".sug div[data-id]");
      if (!item) return;
      ev.preventDefault();
      this._pick(item.closest(".ac").querySelector("input"), item.dataset.id);
    });
    root.addEventListener("click", (ev) => this._zoneClick(ev));
  }

  // ---- entity suggestions

  _candidates(kind) {
    const st = this._hass ? this._hass.states : {};
    const climates = Object.keys(st).filter((e) => e.startsWith("climate."));
    const preferred = kind === "main"
      ? (e) => !!st[e].attributes.time_programs
      : (e) => st[e].attributes.active_heating_time_program !== undefined;
    const taken = new Set([this._config.entity, ...this._zoneIds(false)]); // already listed (also the automatic list)
    return climates
      .filter((e) => kind === "main" || !taken.has(e))
      .map((e) => ({ id: e, name: st[e].attributes.friendly_name || "", pref: preferred(e) }))
      .sort((a, b) => (b.pref - a.pref) || a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
  }

  _suggest(input) {
    const box = input.parentElement.querySelector(".sug");
    const q = input.value.trim().toLowerCase();
    const all = this._candidates(input.dataset.ac);
    // a field that holds exactly an entity id shows everything (so it can be changed)
    const exact = all.some((c) => c.id === input.value.trim());
    const list = (q && !exact ? all.filter((c) => c.id.includes(q) || c.name.toLowerCase().includes(q)) : all).slice(0, 30);
    const hl = (t) => {
      if (!q || exact) return esc(t);
      const i = t.toLowerCase().indexOf(q);
      return i < 0 ? esc(t) : esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length));
    };
    input._sug = list;
    input._act = list.length ? 0 : -1;
    box.innerHTML = list.length
      ? list.map((c, i) => `<div data-id="${esc(c.id)}" class="${i === 0 ? "act" : ""}"><span>${hl(c.name || c.id)}</span><span class="id">${hl(c.id)}</span></div>`).join("")
      : `<div class="none">${tr("No matching climate entity")}</div>`;
    box.hidden = false;
  }

  _hideSug(input) {
    const box = input.parentElement.querySelector(".sug");
    if (box) box.hidden = true;
  }

  _key(ev) {
    const input = ev.target;
    if (!input.dataset || !input.dataset.ac) return;
    const box = input.parentElement.querySelector(".sug");
    const list = input._sug || [];
    if (ev.key === "Escape") { box.hidden = true; return; }
    if (box.hidden || !list.length) return;
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      input._act = (input._act + (ev.key === "ArrowDown" ? 1 : -1) + list.length) % list.length;
      box.querySelectorAll("div[data-id]").forEach((d, i) => d.classList.toggle("act", i === input._act));
      box.querySelector("div.act")?.scrollIntoView({ block: "nearest" });
    } else if (ev.key === "Enter") {
      ev.preventDefault();
      if (input._act >= 0) this._pick(input, list[input._act].id);
    }
  }

  _pick(input, id) {
    this._hideSug(input);
    if (input.dataset.ac === "main") {
      input.value = id;
      this._commit({ ...this._config, entity: id });
    } else {
      input.value = "";
      this._setZones([...this._zoneIds(false), id]);
    }
  }

  // ---- zones list

  _autoZones() {
    const st = this._hass ? this._hass.states : {};
    return Object.keys(st)
      .filter((e) => e.startsWith("climate.") && e !== this._config.entity && st[e].attributes.active_heating_time_program !== undefined)
      .sort((a, b) => String(st[a].attributes.friendly_name).localeCompare(String(st[b].attributes.friendly_name)));
  }

  // explicit list, or the automatic one (when there is none) if withAuto
  _zoneIds(onlyExplicit) {
    const z = (this._config.zones || []).map((x) => (typeof x === "string" ? x : x.entity));
    return z.length || onlyExplicit === true ? z : this._autoZones();
  }

  _setZones(ids) {
    const old = Object.fromEntries((this._config.zones || []).filter((z) => typeof z === "object").map((z) => [z.entity, z]));
    const cfg = { ...this._config };
    if (ids === null) delete cfg.zones; else cfg.zones = ids.map((e) => old[e] || e); // keep names given in YAML
    this._commit(cfg);
  }

  _zoneClick(ev) {
    const b = ev.target.closest && ev.target.closest("button[data-z]");
    if (!b) return;
    if (b.dataset.z === "auto") { this._setZones(null); return; }
    const ids = this._zoneIds(false);
    const i = +b.dataset.i;
    if (b.dataset.z === "del") ids.splice(i, 1);
    if (b.dataset.z === "up" && i > 0) [ids[i - 1], ids[i]] = [ids[i], ids[i - 1]];
    if (b.dataset.z === "down" && i < ids.length - 1) [ids[i + 1], ids[i]] = [ids[i], ids[i + 1]];
    this._setZones(ids);
  }

  _renderZones() {
    const box = this.shadowRoot.querySelector(".zl");
    const st = this._hass ? this._hass.states : {};
    const explicit = (this._config.zones || []).length > 0;
    const ids = this._zoneIds(false);
    box.classList.toggle("auto", !explicit);
    box.innerHTML = (explicit
      ? `<div class="head">${tr("Fixed list")} <button data-z="auto" title="${tra("Show every zone of the controller again")}">${tr("Use automatic")}</button></div>`
      : `<div class="head">${tr("Automatic (every zone of the controller); change it to fix the list")}</div>`) +
      ids.map((e, i) => `<div class="z"><span class="n">${esc((st[e] && st[e].attributes.friendly_name) || e)} <span class="id">${esc(e)}</span></span>
        <button data-z="up" data-i="${i}" ${i === 0 ? "disabled" : ""} aria-label="${tra("Move up")}">↑</button>
        <button data-z="down" data-i="${i}" ${i === ids.length - 1 ? "disabled" : ""} aria-label="${tra("Move down")}">↓</button>
        <button data-z="del" data-i="${i}" aria-label="${tra("Remove")}">×</button></div>`).join("");
  }

  // ---- other fields

  _fill() {
    if (!this._built || !this._config) return;
    const root = this.shadowRoot;
    const c = this._config;
    for (const el of root.querySelectorAll("[data-key]")) {
      if (el === root.activeElement) continue;
      const key = el.dataset.key;
      const v = key.startsWith("colors.") ? (c.colors || {})[key.slice(7)] : c[key];
      if (el.type === "checkbox") el.checked = v !== false;
      else if (key === "fill_strength") el.value = v ?? 100;
      else el.value = v ?? "";
    }
    root.querySelector(".fsv").textContent = `${c.fill_strength ?? 100} %`;
    for (const el of root.querySelectorAll("[data-color]")) {
      const v = (c.colors || {})[el.dataset.color];
      el.value = /^#[0-9a-f]{6}$/i.test(v || "") ? v : EDITOR_COLOR_DEFAULTS[el.dataset.color];
    }
    this._renderZones();
  }

  _commit(cfg) {
    this._config = cfg;
    this._fill();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
  }

  _changed(ev, commit) {
    const el = ev.target;
    const cfg = { ...this._config, colors: { ...(this._config.colors || {}) } };
    if (el.dataset.color) {
      cfg.colors[el.dataset.color] = el.value;
    } else if (el.dataset.key) {
      const key = el.dataset.key;
      let v = el.type === "checkbox" ? el.checked : el.value;
      if (key === "entity" && !commit) return; // typed entity: taken when picked or when the field is left
      if (["fill_strength", "save_delay"].includes(key)) {
        v = v === "" ? undefined : Number(v);
      } else if (key === "show_icon") {
        v = v ? undefined : false;
      } else if (v === "") {
        v = undefined;
      }
      if (key.startsWith("colors.")) {
        if (v === undefined) delete cfg.colors[key.slice(7)]; else cfg.colors[key.slice(7)] = v;
      } else if (v === undefined) delete cfg[key];
      else cfg[key] = v;
    } else return;
    if (!Object.keys(cfg.colors).length) delete cfg.colors;
    this._config = cfg;
    this.shadowRoot.querySelector(".fsv").textContent = `${cfg.fill_strength ?? 100} %`;
    if (el.dataset.color) { const t = this.shadowRoot.querySelector(`[data-key="colors.${el.dataset.color}"]`); if (t) t.value = el.value; }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
  }
}
if (!customElements.get("overkiz-atlantic-zone-control-settings-card-editor")) customElements.define("overkiz-atlantic-zone-control-settings-card-editor", ZoneControlCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "overkiz-atlantic-zone-control-settings-card"))
  window.customCards.push({
    type: "overkiz-atlantic-zone-control-settings-card",
    name: "Atlantic Zone Control Settings",
    description: "Atlantic Pass APC Zone Control (Overkiz integration): all zones with their schedule, comfort / eco temperatures and mode, the weekly schedules, holiday and system mode.",
    preview: true,
    // offered in the card picker for the zone control itself (the climate entity that holds the schedules)
    getEntitySuggestion: (hass, entityId) => {
      const st = entityId && entityId.startsWith("climate.") && hass && hass.states[entityId];
      if (!st || !st.attributes || st.attributes.zones_number === undefined || st.attributes.active_heating_time_program !== undefined) return null;
      return { config: { type: "custom:overkiz-atlantic-zone-control-settings-card", entity: entityId } };
    },
  });
