/*
 * Zone Thermostat card: a thermostat dial for ONE zone of an Atlantic Zone Control (Pass APC, Overkiz).
 *
 * It looks like Home Assistant's thermostat card, but follows what the zone really does:
 *  - the dial shows the temperature the zone is driven to now (comfort / eco by its schedule, manual, holiday), not the
 *    last temperature that the climate entity reports as its target ("override" = the controller's temporary derogation
 *    over the schedule; "manual" = its manual mode: one temperature, no schedule, until the mode is changed);
 *  - a change (mode, dial) is only marked; the Apply button sends it and shows a spinner until the heating reports it;
 *  - below the dial: the programme the zone follows and its next change, comfort / eco temperatures, heating / cooling
 *    on-off
 *    (one switch for heating and cooling together, as in the Cozytouch app). These are pending until Save, then sent one request each, `save_delay` seconds apart.
 *
 * Plain HTML/SVG and theme CSS variables only (no HA-internal elements), same conventions as settings-card.js.
 *
 * Config:
 *   type: custom:overkiz-atlantic-zone-control-thermostat-card
 *   entity: climate.zone_control_guest        # the zone (required); with the zone control itself (climate.zone_control)
 *                                             # the card shows the system: mode Auto | Heat | Cool | Off and its zones
 *   zone_control: climate.zone_control        # optional, found automatically
 *   name: Guest                               # optional
 *   zone_control_path: /lovelace/heating-programs   # optional: the cog opens this view instead of the overlay
 *   show_icons: true                          # top right: History (the card's own 24 h chart)
 *   show_settings: true                       # top right: the icon that opens the Atlantic Zone Control Settings card: over the page,
 *                                             # or the view in zone_control_path when that is set
 *   window_pause: input_text.my_window_pause  # optional, a zone's card: an entity that is not empty / off while your own automation keeps
 *                                             # the zone off because a window is open: the history shows these pauses and lists their times
 *   look: material                            # filled controls without outlines or separator lines, 40 px high (Material themes)
 *   show_name: true                           # false inside a popup that has its own title
 *   save_delay: 2                             # seconds between requests
 *   colors: { heating, cooling, drying, error, away }   # as in the Zone Control card: HA colour names or CSS
 *                                             # colours; defaults are the theme's (away = off / unavailable)
 *   fill_strength: 100                        # 0-100: the dial's colour mixed with white (pastel), as in the Zone Control card
 *
 * As a popup from a button (needs browser_mod):
 *   tap_action:
 *     action: fire-dom-event
 *     browser_mod:
 *       service: browser_mod.popup
 *       data: { title: Guest, content: { type: custom:overkiz-atlantic-zone-control-thermostat-card, entity: climate.zone_control_guest, show_name: false } }
 */

const ZT_VERSION = "60+local1";
const ZT_DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const ZT_DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const ZT_PROGRAMS = ["1", "2", "3", "4"];
// zone settings the integration exposes as entities: [domain, Overkiz state name (end of the unique id)]
const ZT_ENTITIES = {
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
const ZT_KIND_WORDS = { comfort: "Comfort", eco: "Eco", manual: "Manual", override: "Override", holiday: "Holiday" };
// a theme can set these for the cards only: --overkiz-atlantic-zone-control-<name>-color
const ZT_COLORS = {
  heating: "var(--overkiz-atlantic-zone-control-heating-color, var(--state-climate-heat-color, #ff8100))",
  cooling: "var(--overkiz-atlantic-zone-control-cooling-color, var(--state-climate-cool-color, #2b9af9))",
  // not the theme's --state-climate-dry-color: that one is an orange close to heating
  drying: "var(--overkiz-atlantic-zone-control-drying-color, #009688)",
  pending: "var(--overkiz-atlantic-zone-control-pending-color, var(--warning-color, #ffa600))",
  sent: "var(--overkiz-atlantic-zone-control-sent-color, var(--info-color, #039be5))",
  error: "var(--overkiz-atlantic-zone-control-error-color, var(--error-color, #db4437))",
  away: "var(--overkiz-atlantic-zone-control-away-color, var(--state-unavailable-color, var(--disabled-text-color, #9e9e9e)))", // --disabled-color is black in some themes
};
// mdi icons, inlined: clock-outline, hand-back-right-outline, chart-box-outline, thermostat, check, stop-circle-outline
const ZT_ICONS = {
  programme: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z",
  override: "M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z", // timer-sand
  manual: "M21 7C21 5.62 19.88 4.5 18.5 4.5C18.33 4.5 18.16 4.5 18 4.55V4C18 2.62 16.88 1.5 15.5 1.5C15.27 1.5 15.04 1.53 14.83 1.59C14.46 .66 13.56 0 12.5 0C11.27 0 10.25 .89 10.04 2.06C9.87 2 9.69 2 9.5 2C8.12 2 7 3.12 7 4.5V10.39C6.66 10.08 6.24 9.85 5.78 9.73L5 9.5C4.18 9.29 3.31 9.61 2.82 10.35C2.44 10.92 2.42 11.66 2.67 12.3L5.23 18.73C6.5 21.91 9.57 24 13 24C17.42 24 21 20.42 21 16V7M19 16C19 19.31 16.31 22 13 22C10.39 22 8.05 20.41 7.09 18L4.5 11.45L5 11.59C5.5 11.71 5.85 12.05 6 12.5L7 15H9V4.5C9 4.22 9.22 4 9.5 4S10 4.22 10 4.5V12H12V2.5C12 2.22 12.22 2 12.5 2S13 2.22 13 2.5V12H15V4C15 3.72 15.22 3.5 15.5 3.5S16 3.72 16 4V12H18V7C18 6.72 18.22 6.5 18.5 6.5S19 6.72 19 7V16Z",
  history: "M9 17H7V10H9V17M13 17H11V7H13V17M17 17H15V13H17V17M19 19H5V5H19V19.1M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z",
  zc: "M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z", // thermostat, as in the Zone Control card's title
  // thermostat-auto, fire, snowflake, power: the icons Home Assistant uses for these modes
  drying: "M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z", // water-percent
  auto: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z",
  heating: "M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",
  cooling: "M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",
  power: "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13",
  // sofa, leaf (the icons Home Assistant uses for the comfort and eco presets), beach
  comfort: "M12.5 7C12.5 5.89 13.39 5 14.5 5H18C19.1 5 20 5.9 20 7V9.16C18.84 9.57 18 10.67 18 11.97V14H12.5V7M6 11.96V14H11.5V7C11.5 5.89 10.61 5 9.5 5H6C4.9 5 4 5.9 4 7V9.15C5.16 9.56 6 10.67 6 11.96M20.66 10.03C19.68 10.19 19 11.12 19 12.12V15H5V12C5 10.9 4.11 10 3 10S1 10.9 1 12V17C1 18.1 1.9 19 3 19V21H5V19H19V21H21V19C22.1 19 23 18.1 23 17V12C23 10.79 21.91 9.82 20.66 10.03Z",
  eco: "M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z",
  holiday: "M15,18.54C17.13,18.21 19.5,18 22,18V22H5C5,21.35 8.2,19.86 13,18.9V12.4C12.16,12.65 11.45,13.21 11,13.95C10.39,12.93 9.27,12.25 8,12.25C6.73,12.25 5.61,12.93 5,13.95C5.03,10.37 8.5,7.43 13,7.04V7A1,1 0 0,1 14,6A1,1 0 0,1 15,7V7.04C19.5,7.43 22.96,10.37 23,13.95C22.39,12.93 21.27,12.25 20,12.25C18.73,12.25 17.61,12.93 17,13.95C16.55,13.21 15.84,12.65 15,12.39V18.54M7,2A5,5 0 0,1 2,7V2H7Z",
  cancel: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  zcog: "M22 12.66C21.07 12.24 20.07 12 19 12C19 10.43 18.5 9 17.6 7.81L15.43 10C15.79 10.57 16 11.26 16 12C16 12.24 16 12.5 15.94 12.7C13.61 13.84 12 16.23 12 19C12 20.07 12.24 21.07 12.66 22C12.44 22 12.22 22 12 22C10.69 22 9.39 21.74 8.17 21.24C6.96 20.74 5.86 20 4.93 19.07C3.05 17.2 2 14.65 2 12C2 9.35 3.05 6.8 4.93 4.93C5.86 4 6.96 3.26 8.17 2.76C9.39 2.26 10.69 2 12 2C17.5 2 22 6.47 22 12C22 12.22 22 12.44 22 12.66M12 5C10.14 5 8.36 5.74 7.05 7.05C5.74 8.36 5 10.14 5 12C5 13.93 5.78 15.68 7.05 16.95L9.17 14.83C8.45 14.1 8 13.1 8 12C8 10.94 8.42 9.92 9.17 9.17C9.92 8.42 10.94 8 12 8C12.74 8 13.43 8.21 14 8.56L16.19 6.4C15 5.5 13.57 5 12 5M23.83 20.64C23.89 20.53 23.87 20.39 23.77 20.32L22.72 19.5C22.74 19.33 22.75 19.16 22.75 19C22.75 18.84 22.74 18.67 22.72 18.5L23.77 17.68C23.87 17.61 23.89 17.5 23.83 17.36L22.83 15.64C22.77 15.53 22.64 15.5 22.53 15.53L21.28 16L21.14 15.91C20.91 15.77 20.7 15.64 20.44 15.54L20.25 14.21C20.23 14.09 20.13 14 20 14H18C17.88 14 17.77 14.09 17.75 14.21L17.57 15.54C17.3 15.64 17.09 15.78 16.86 15.92L16.72 16L15.5 15.53C15.37 15.5 15.23 15.53 15.17 15.64L14.17 17.36C14.11 17.5 14.14 17.61 14.23 17.68L15.29 18.5L15.29 18.53C15.27 18.69 15.25 18.84 15.25 19C15.25 19.16 15.27 19.31 15.29 19.47C15.29 19.5 15.29 19.5 15.29 19.5L14.23 20.32C14.14 20.39 14.11 20.53 14.17 20.64L15.17 22.37C15.23 22.5 15.37 22.5 15.5 22.5L16.72 21.97C17 22.17 17.25 22.34 17.57 22.47L17.75 23.79C17.77 23.91 17.88 24 18 24H20C20.13 24 20.23 23.91 20.25 23.79L20.44 22.47C20.75 22.34 21 22.17 21.28 21.97L22.53 22.5C22.64 22.5 22.77 22.5 22.83 22.37L23.83 20.64M19 17.25C19.97 17.25 20.75 18.03 20.75 19C20.75 19.97 19.96 20.75 19 20.75C18.04 20.75 17.25 19.97 17.25 19C17.25 18.03 18.03 17.25 19 17.25Z", // thermostat-cog: open the Zone Control card
  apply: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",
  off: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4M9,9V15H15V9",
};
const ZT_SETTLE_S = 80; // after zone on / off: the integration refreshes the target 60 s later
const ZT_STEP_TIMEOUT_S = 20; // between the requests of one Apply
const ZT_CONFIRM_TIMEOUT_S = 90; // how long Apply waits for the heating to report the change
const ZT_SENT_TIMEOUT_MS = 5 * 60 * 1000;
// dial geometry: a 270° arc that starts bottom-left, as on HA's thermostat card
const ZT_SIZE = 320;
const ZT_C = ZT_SIZE / 2;
const ZT_H = 272; // the arc ends above the bottom of the circle
const ZT_R = 132;
const ZT_START = 135;
const ZT_SWEEP = 270;

const ztFmt = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
const ztToMin = (t) => {
  const p = String(t || "").split(":");
  return p.length < 2 ? NaN : +p[0] * 60 + +p[1];
};
const ztEsc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ztNum = (v) => (v === null || v === undefined || v === "" || isNaN(+v) ? null : +v);
const ztT1 = (v) => oazcTemp(v); // one decimal, the profile's decimal separator
const ztHalf = (v) => Math.round(v * 2) / 2;
const ztSleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ztColor = (value) =>
  !value ? null : /^[a-z][a-z-]*$/.test(value) && !["transparent", "currentcolor", "inherit"].includes(value) ? `var(--${value}-color, ${value})` : value;
const ztPoint = (deg, r = ZT_R) => {
  const rad = (deg * Math.PI) / 180;
  return [ZT_C + r * Math.cos(rad), ZT_C + r * Math.sin(rad)];
};
const ztArc = (from, to) => {
  if (to - from < 0.01) return "";
  const [x1, y1] = ztPoint(from);
  const [x2, y2] = ztPoint(to);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${ZT_R} ${ZT_R} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

class ZoneThermostatCard extends HTMLElement {
  static getConfigElement() { return document.createElement("overkiz-atlantic-zone-control-thermostat-card-editor"); }

  static getStubConfig(hass) {
    const zone = Object.keys(hass.states).find((e) => e.startsWith("climate.") && hass.states[e].attributes.active_heating_time_program !== undefined);
    return { entity: zone || "climate.zone" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("overkiz-atlantic-zone-control-thermostat-card: 'entity' (the zone's climate entity) is required");
    this._cfg = config;
    if (config.look === "material") this.setAttribute("look", "material"); else this.removeAttribute("look");
    this._colors = { ...ZT_COLORS };
    for (const [k, v] of Object.entries(config.colors || {})) if (ZT_COLORS[k] && ztColor(v)) this._colors[k] = ztColor(v);
    const fs = Number(config.fill_strength);
    this._fill = Number.isFinite(fs) ? Math.min(100, Math.max(0, fs)) : 100;
    this._e = this._e || {};
    this._sent = this._sent || {};
    this._sig = null;
    if (this._root) { this._root.querySelector("style").textContent = this._css(); this._render(); }
  }

  getCardSize() { return 9; }
  getGridOptions() { return { columns: 6, min_columns: 6, rows: "auto" }; }

  set hass(hass) {
    this._hass = hass;
    oazcSetLanguage(hass);
    if (this._ovCard) this._ovCard.hass = hass;
    this._render();
  }

  connectedCallback() {
    if (!this._root) this._build();
    this._tick = setInterval(() => this._render(), 30000); // sent time-outs
    this._render();
  }

  disconnectedCallback() {
    clearInterval(this._tick);
    clearInterval(this._histTick);
    clearInterval(this._settleTick);
    if (!this._ovDetached) this._closeSettings(); // an overlay that replaced a popup outlives the card in it
  }

  // true when the card sits in a dialog or popup (browser_mod popup, dialog): anything added to the page body would appear under it
  _inDialog() {
    for (let n = this; n; n = n.parentNode || n.host) if (n.nodeType === 1 && /dialog|popup/i.test(n.localName)) return true;
    return false;
  }

  // ------------------------------------------------------------------ data

  get _st() { return this._hass && this._hass.states[this._cfg.entity]; }
  get _a() { return (this._st && this._st.attributes) || {}; }

  get _mainId() {
    if (this._cfg.zone_control) return this._cfg.zone_control;
    if (this._st && this._st.attributes.active_heating_time_program === undefined && this._st.attributes.operating_mode !== undefined) return this._cfg.entity;
    if (this._mainFound && this._hass.states[this._mainFound]) return this._mainFound;
    this._mainFound = Object.keys(this._hass.states).find(
      (e) => e.startsWith("climate.") && this._hass.states[e].attributes.zones_number !== undefined
    ) || Object.keys(this._hass.states).find(
      (e) => e.startsWith("climate.") && e !== this._cfg.entity && (this._hass.states[e].attributes.hvac_modes || []).includes("auto") && this._cfg.entity.startsWith(e)
    );
    return this._mainFound;
  }
  get _main() { return this._hass && this._mainId && this._hass.states[this._mainId]; }

  // the card's entity is the zone control itself: show the system instead of a zone
  get _isSystem() {
    const a = this._a;
    return a.active_heating_time_program === undefined && (a.zones_number !== undefined || a.operating_mode !== undefined || (a.hvac_modes || []).includes("auto"));
  }

  // the system's mode as its switch shows it: auto (heating/cooling switch on), heating, cooling, off
  _systemDev() {
    const st = this._st;
    if (!st) return null;
    if (st.attributes.auto_switch === "on" || st.state === "auto") return "auto";
    return { heating: "heating", cooling: "cooling", drying: "drying", stop: "off" }[st.attributes.operating_mode] || { heat: "heating", cool: "cooling", dry: "drying", off: "off" }[st.state] || null;
  }

  _zoneList() {
    const h = this._hass;
    return Object.keys(h.states)
      .filter((e) => e.startsWith("climate.") && e !== this._cfg.entity && h.states[e].attributes.active_heating_time_program !== undefined)
      .sort((x, y) => String(h.states[x].attributes.friendly_name).localeCompare(String(h.states[y].attributes.friendly_name)));
  }

  // heating | cooling | drying | stop | null (unknown)
  _mode() {
    const m = this._main;
    if (!m) return null;
    const op = m.attributes.operating_mode;
    if (op === "heating" || op === "cooling" || op === "drying" || op === "stop") return op;
    return { heat: "heating", cool: "cooling", dry: "drying", off: "stop" }[m.state] || null;
  }

  _view() { return this._viewSel || (this._mode() === "cooling" ? "cooling" : "heating"); }

  _loadEnts() {
    if (this._ents || this._entsLoading) return;
    this._entsLoading = true;
    this._hass.callWS({ type: "config/entity_registry/list" }).then((list) => {
      const zone = list.find((e) => e.entity_id === this._cfg.entity);
      const map = {};
      if (zone) {
        for (const e of list) {
          if (e.platform !== zone.platform || !String(e.unique_id).startsWith(zone.unique_id + "-")) continue;
          for (const [field, def] of Object.entries(ZT_ENTITIES))
            if (e.entity_id.startsWith(def[0] + ".") && e.unique_id === `${zone.unique_id}-${def[1]}`) map[field] = e.entity_id;
        }
      }
      // the zone's room thermometer: the device right after the zone (zone …#8 -> sensor …#9-core:TemperatureState)
      const zm = zone && String(zone.unique_id).match(/^(.*#)(\d+)$/);
      if (zm) {
        const uid = `${zm[1]}${+zm[2] + 1}-core:TemperatureState`;
        const t = list.find((e) => e.platform === zone.platform && e.unique_id === uid && e.entity_id.startsWith("sensor.") && !e.disabled_by);
        if (t) map.room = t.entity_id;
      }
      this._ents = map;
      this._render(true);
    }).catch(() => { this._ents = {}; }).finally(() => { this._entsLoading = false; });
  }

  _ent(field) {
    if (!this._ents) { this._loadEnts(); return null; }
    const id = this._ents[field];
    const st = id && this._hass.states[id];
    return st && st.state !== "unavailable" && st.state !== "unknown" ? id : null;
  }

  // the value on the heating
  _dev(field) {
    const a = this._a;
    const ent = this._ent(field);
    if (ent) {
      const v = this._hass.states[ent].state;
      if (field === "heating_on" || field === "cooling_on" || field === "derogation") return v === "on";
      return field === "program" || field === "program_cooling" ? String(v) : ztNum(v);
    }
    switch (field) {
      case "program": return a.active_heating_time_program !== undefined ? String(a.active_heating_time_program) : null;
      case "heating_on": return a.heating_on === undefined ? null : a.heating_on;
      case "cooling_on": return a.cooling_on === undefined ? null : a.cooling_on;
      case "derogation": return a.derogation === undefined ? null : a.derogation === true;
      case "comfort_heating": return ztNum(a.comfort_heating_temperature);
      case "eco_heating": return ztNum(a.eco_heating_temperature);
      case "comfort_cooling": return ztNum(a.comfort_cooling_temperature);
      case "eco_cooling": return ztNum(a.eco_cooling_temperature);
      default: return null;
    }
  }

  // what the card shows: the pending edit, else the value on the heating
  _val(field) { return this._e[field] !== undefined ? this._e[field] : this._dev(field); }

  _setEdit(field, value) {
    if (value === undefined || (field !== "ovr" && value === this._dev(field))) delete this._e[field];
    else this._e[field] = value;
  }

  _limits(mode) {
    const a = this._a;
    return mode === "cooling"
      ? [ztNum(a.minimum_cooling_temperature) ?? 18, ztNum(a.maximum_cooling_temperature) ?? 27]
      : [ztNum(a.minimum_heating_temperature) ?? 16, ztNum(a.maximum_heating_temperature) ?? 24];
  }

  _holiday() {
    const m = (this._main && this._main.attributes) || {};
    return { active: !!m.absence_active || this._a.heating_profile === "absence", end: m.absence_end || null, temp: ztNum(m.absence_heating_temperature) };
  }

  // the time programmes, from the integration's action when it exists, else from the attribute of the local patch
  _progs() {
    const main = this._main;
    const attr = main && main.attributes.time_programs;
    const svc = this._hass.services && this._hass.services.overkiz;
    if (!main || !svc || !svc.get_time_programs) return attr || null;
    const stamp = `${main.last_updated}|${Math.floor(Date.now() / 60000)}`;
    if (stamp !== this._tpStamp && !this._tpLoading) {
      this._tpStamp = stamp;
      this._tpLoading = true;
      this._hass.callWS({ type: "call_service", domain: "overkiz", service: "get_time_programs", target: { entity_id: this._mainId }, return_response: true })
        .then((r) => {
          const res = r && r.response && r.response[this._mainId];
          if (res && res.time_programs) { this._tp = res.time_programs; this._tpFailed = false; } else this._tpFailed = true;
        })
        .catch(() => { this._tpFailed = true; })
        .finally(() => { this._tpLoading = false; this._render(true); });
    }
    return this._tp || (this._tpFailed ? attr : null) || null;
  }

  _windows(p, day) {
    const progs = this._progs() || {};
    return ((progs[p] || {})[day] || [])
      .map((w) => ({ s: ztToMin(w.start), e: ztToMin(w.end) }))
      .filter((w) => !isNaN(w.s) && !isNaN(w.e) && w.e > w.s)
      .sort((x, y) => x.s - y.s);
  }

  // the next change of the programme on the heating: "13:30 eco", "Mon 07:00 comfort"
  _nextChange(prog = this._dev("program")) {
    if (!prog || !this._progs()) return "";
    const now = new Date();
    const today = (now.getDay() + 6) % 7;
    const m = now.getHours() * 60 + now.getMinutes();
    for (let k = 0; k < 8; k++) {
      const d = (today + k) % 7;
      for (const w of this._windows(prog, ZT_DAYS[d])) {
        const day = k === 0 ? "" : `${tr(ZT_DAY_LABELS[d])} `;
        if (k === 0 && w.s <= m && m < w.e) return `${day}${ztFmt(w.e)} eco`;
        if (k > 0 || w.s > m) return `${day}${ztFmt(w.s)} comfort`;
      }
    }
    return tr("no comfort period in this programme");
  }

  // what the zone does now: { state, kind, target }
  _now() {
    const a = this._a;
    const mode = this._mode();
    if (!this._st || this._st.state === "unavailable") return { state: "unavailable" };
    if (mode === "stop") return { state: "sysoff" };
    if (mode === "drying") return { state: "sysdry" };
    if (mode !== "heating" && mode !== "cooling") return { state: "unknown" };
    if (this._dev(mode === "cooling" ? "cooling_on" : "heating_on") === false) return { state: "zoneoff" };
    const hol = this._holiday();
    if (hol.active) return { state: "on", kind: "holiday", target: ztNum(a.current_target_temperature) ?? hol.temp };
    const own = ztNum(mode === "cooling" ? a.cooling_target_temperature ?? a.target_temp_high : a.heating_target_temperature ?? a.target_temp_low);
    if (this._dev("derogation") === true) return { state: "on", kind: "override", target: own };
    if (this._devManual()) return { state: "on", kind: "manual", target: own };
    const t = ztNum(a.current_target_temperature);
    const c = this._dev(mode === "cooling" ? "comfort_cooling" : "comfort_heating");
    const e = this._dev(mode === "cooling" ? "eco_cooling" : "eco_heating");
    let kind = "";
    if (t !== null && c !== e) kind = t === c ? "comfort" : t === e ? "eco" : "";
    if (!kind) {
      const p = mode === "cooling" ? a.cooling_profile : a.heating_profile;
      kind = p === "comfort" || p === "eco" ? p : "";
    }
    // without the attribute of the local patch, fall back to the temperature of the programme's period
    return { state: "on", kind, target: t ?? (kind === "comfort" ? c : kind === "eco" ? e : null) };
  }

  // the zone's own mode on the heating: manual ("manu") instead of its schedule
  _devManual() { return this._a.heating_mode === "manu" || this._a.cooling_mode === "manu"; }

  // the mode shown, pending changes included: off | override | manual | programme
  _curMode(now) {
    const h = this._val("heating_on");
    const c = this._val("cooling_on");
    if ((h !== null || c !== null) && h !== true && c !== true) return "off";
    const e = this._e;
    if (e.ovr !== undefined) return "override";
    if (e.zmode) return e.zmode === "manual" ? "manual" : "programme";
    if (e.ovr_end) return this._devManual() ? "manual" : "programme";
    if (now.kind === "override") return "override";
    return now.kind === "manual" || this._devManual() ? "manual" : "programme";
  }

  _sentState(field) {
    const s = this._sent[field];
    if (!s) return false;
    if (Date.now() - s.at > ZT_SENT_TIMEOUT_MS || (s.value !== null && this._dev(field) === s.value)) { delete this._sent[field]; return false; }
    return true;
  }

  _pending() { return Object.keys(this._e); }

  // ------------------------------------------------------------------ rendering

  _build() {
    this._root = this.attachShadow({ mode: "open" });
    this._root.innerHTML = `<style>${this._css()}</style><ha-card><div class="zt"></div></ha-card>`;
    this._box = this._root.querySelector(".zt");
    this._box.addEventListener("click", (ev) => this._onClick(ev));
    this._box.addEventListener("pointerdown", (ev) => { this._onPointerDown(ev); this._onHistMove(ev); });
    this._box.addEventListener("pointermove", (ev) => { this._onPointerMove(ev); this._onHistMove(ev); });
    this._box.addEventListener("pointerleave", () => this._histHide());
    this._box.addEventListener("pointerup", (ev) => { this._onTapUp(ev); this._onPointerUp(ev); });
    this._box.addEventListener("pointercancel", (ev) => { this._tap = null; this._onPointerUp(ev); });
    this._box.addEventListener("keydown", (ev) => this._onKey(ev));
  }

  _css() {
    return `
      :host { display: block; }
      ha-card { padding: var(--ha-space-4, 16px); box-sizing: border-box; height: 100%; }
      .zt { font-family: var(--mdc-typography-font-family, var(--ha-font-family-body, inherit)); container-type: inline-size; color: var(--primary-text-color, var(--ha-color-text-primary)); font-size: var(--ha-font-size-m, 14px);
            --zt-pend: ${this._colors.pending}; --zt-sent: ${this._colors.sent}; --zt-err: ${this._colors.error}; --zt-away: ${this._colors.away}; }
      .zt.heating { --zt-cur: ${this._colors.heating}; }
      .zt.cooling { --zt-cur: ${this._colors.cooling}; }
      .zt { --zt-acc: ${this._colors.heating}; } .zt.fc { --zt-acc: ${this._colors.cooling}; }
      .zt.idle { --zt-cur: ${this._colors.away}; }
      .zt.drying { --zt-cur: ${this._colors.drying}; --zt-acc: ${this._colors.drying}; }
      .hi { margin-left: auto; display: inline-flex; gap: 2px; align-self: center; }
      button.ib { width: 36px; height: 36px; min-height: 36px; padding: 0; border: 0; background: transparent; display: inline-flex; align-items: center; justify-content: center;
                  color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      button.ib:hover { color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--oazc-tonal, var(--secondary-background-color, rgba(127,127,127,.12))); }
      button.ib .ic { width: 22px; height: 22px; }
      .head { display: flex; align-items: baseline; gap: var(--ha-space-2, 8px); margin-bottom: var(--ha-space-1, 4px); }
      .title { font-size: var(--ha-font-size-xl, 20px); font-weight: 500; display: inline-flex; align-items: center; gap: 8px; }
      .title .ic { width: 24px; height: 24px; }
      .head { align-items: center; }
      .muted { color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-size: var(--ha-font-size-s, 12px); }
      .dial { position: relative; max-width: 320px; margin: 0 auto; }
      .zt.heating .dial::before, .zt.cooling .dial::before, .zt.drying .dial::before { content: ""; position: absolute; left: 12%; width: 76%; top: 14.1%; aspect-ratio: 1; border-radius: 50%;
        background: radial-gradient(closest-side, var(--zt-acc) 0%, transparent 100%); opacity: .15; pointer-events: none; }
      .dial svg { display: block; position: relative; width: 100%; height: auto; touch-action: pan-y; overflow: visible; }
      /* only the knob (with a wider invisible grip) keeps a touch for itself; everywhere else on the dial a swipe scrolls the page */
      .grab { fill: transparent; stroke: none; }
      .dial:not(.ro):not(.off) .knob, .dial:not(.ro):not(.off) .grab { touch-action: none; cursor: grab; }
      .track { fill: none; stroke: var(--divider-color, rgba(127,127,127,.3)); stroke-width: 22; stroke-linecap: round; opacity: .55; }
      .fill { fill: none; stroke: color-mix(in srgb, var(--zt-cur) ${this._fill}%, white); stroke-width: 22; stroke-linecap: round; }
      .dial.off .fill.sys { display: block; opacity: .85; }
      .zl { display: grid; grid-template-columns: minmax(0, 1fr) auto auto auto 1.2em minmax(84px, auto); gap: var(--ha-space-2, 8px) var(--ha-space-2, 8px); align-items: baseline;
            border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); margin-top: var(--ha-space-3, 12px); padding-top: var(--ha-space-3, 12px); font-variant-numeric: tabular-nums; }
      .zl .zv { text-align: right; white-space: nowrap; }
      .zl .zk { font-weight: 500; min-width: 1em; text-align: center; }
      .zl .zx { text-align: right; white-space: nowrap; }
      .lgd b { font-weight: 600; color: var(--primary-text-color, var(--ha-color-text-primary)); }
      .lgd { border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); margin-top: var(--ha-space-3, 12px); padding-top: var(--ha-space-2, 8px); text-align: center; }
      .knob { fill: var(--card-background-color, #fff); stroke: var(--zt-cur); stroke-width: 5; cursor: grab; }
      .knob.drag { cursor: grabbing; }
      .room { fill: var(--primary-text-color, #000); opacity: .55; }
      .dial.off .knob, .dial.off .fill { display: none; }
      .hit { fill: none; stroke: transparent; stroke-width: 46; cursor: pointer; }
      .dial.off .hit, .dial.ro .hit, .dial.ro .knob { cursor: default; }
      .dial.ro .fill, .dial.ro .knob { stroke: var(--zt-away); }
      .dial.ro button.round { border-color: var(--zt-away); }
      .center { position: absolute; inset: 0; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; text-align: center; padding: 15% 22% 0; }
      .center > * { pointer-events: auto; }
      .kind { font-size: var(--ha-font-size-l, 16px); font-weight: 500; color: var(--zt-acc); min-height: 20px; white-space: nowrap;
        display: flex; align-items: center; justify-content: center; gap: 4px; }
      .kind .ic { width: 20px; height: 20px; }
      .kind.quiet { color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      .kind.sysfn { min-height: 44px; }
      .kind.sysfn .ic { width: 44px; height: 44px; }
      .kind .sep { opacity: 0.7; }
      .big.acc { color: var(--zt-acc); }
      .big { font-size: 56px; line-height: 1.05; font-variant-numeric: tabular-nums; font-weight: 400; white-space: nowrap; }
      .big small { font-size: var(--ha-font-size-2xl, 24px); }
      .big sup { font-size: var(--ha-font-size-l, 16px); vertical-align: top; position: relative; top: 8px; margin-left: 2px; }
      .big.word { font-size: 30px; line-height: 1.6; }
      .big.word.wi { display: flex; align-items: center; justify-content: center; gap: 8px; }
      .big.word.wi .ic { width: 30px; height: 30px; }
      .cur { font-size: var(--ha-font-size-m, 14px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); margin-top: 2px; }
      .pm { display: flex; gap: var(--ha-space-4, 16px); margin-top: var(--ha-space-2, 8px); }
      button { font: inherit; color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--oazc-tonal, var(--secondary-background-color, rgba(127,127,127,.12)));
               border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-pill, 9999px); padding: var(--ha-space-1, 4px) 10px; cursor: pointer; min-height: 32px; }
      button:hover:not(:disabled) { border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      button:focus-visible, .knob:focus-visible { outline: 2px solid var(--ha-color-focus, var(--primary-color)); outline-offset: 2px; }
      button:disabled { opacity: .45; cursor: default; }
      button.round { width: 40px; height: 40px; padding: 0; font-size: var(--ha-font-size-xl, 20px); line-height: 1; background: transparent; border-color: var(--zt-cur); }
      button.prim { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, #fff); border-color: transparent; }
      .gap { height: var(--ha-space-3, 12px); }
      .ovr { display: flex; align-items: center; justify-content: center; gap: var(--ha-space-2, 8px); flex-wrap: wrap; min-height: 40px; margin: var(--ha-space-1, 4px) 0 var(--ha-space-3, 12px); text-align: center; }
      .rows { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--ha-space-2, 8px) var(--ha-space-3, 12px); align-items: center;
              padding-top: var(--ha-space-1, 4px); } /* no line between the dial and the buttons (user) */
      .rows + .rows { margin-top: var(--ha-space-3, 12px); }
      .rows .l { color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      .rows .l button { color: var(--primary-text-color, var(--ha-color-text-primary)); }
      .rows .c { justify-self: end; display: flex; align-items: center; gap: var(--ha-space-2, 8px); flex-wrap: wrap; justify-content: flex-end; }
      .rows .mid { grid-column: 1 / -1; justify-self: center; justify-content: center; }
      .rows .full { grid-column: 1 / -1; justify-self: end; margin-top: -4px; }
      .seg { display: inline-flex; border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-pill, 9999px); overflow: hidden; }
      .seg button { border: 0; border-radius: 0; background: transparent; min-width: 36px; padding: var(--ha-space-1, 4px) 10px; font-weight: normal; }
      .seg button + button { border-left: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
      .seg button.sel { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, #fff); }
      .seg button { display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
      .ic { width: 18px; height: 18px; fill: currentColor; flex: none; }
      button.prim { display: inline-flex; align-items: center; gap: 6px; opacity: 1; }
      button.zcb { display: inline-flex; align-items: center; gap: 6px; }
      /* narrow card (phone): Auto | Heat over Cool | Off */
      @container (max-width: 340px) {
        .seg.sys { display: grid; grid-template-columns: 1fr 1fr; border-radius: var(--ha-border-radius-lg, 12px); }
        .seg.sys button:nth-child(3) { border-left: 0; }
        .seg.sys button:nth-child(n+3) { border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
      }
      /* phones: Schedule | Manual over Override | Off */
      @container (max-width: 420px) {
        .seg.zmodes { display: grid; grid-template-columns: 1fr 1fr; border-radius: var(--ha-border-radius-lg, 12px); }
        .seg.zmodes button:nth-child(3) { border-left: 0; }
        .seg.zmodes button:nth-child(n+3) { border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
      }
      .seg.act button.sel:disabled { opacity: 1; }
      .spin { animation: zt-spin 0.9s linear infinite; }
      .spin circle { fill: none; stroke: currentColor; stroke-width: 3; stroke-dasharray: 38 19; stroke-linecap: round; }
      @keyframes zt-spin { to { transform: rotate(360deg); } }
      .hist { border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); margin-top: var(--ha-space-3, 12px); padding-top: var(--ha-space-2, 8px); }
      .hist { position: relative; }
      .hist svg { display: block; width: 100%; height: auto; touch-action: pan-y; }
      .hist .xh { stroke: var(--primary-text-color, #000); stroke-width: 1; pointer-events: none; }
      .hist .tip { position: absolute; top: 12px; z-index: 2; pointer-events: none; padding: 6px 8px; border-radius: var(--ha-border-radius-sm, 4px); white-space: nowrap;
                   background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #888); box-shadow: 0 2px 6px rgba(0,0,0,.3);
                   font-size: var(--ha-font-size-s, 12px); line-height: 1.4; font-variant-numeric: tabular-nums; }
      .hist .ax { stroke: var(--secondary-text-color, #888); stroke-width: .5; opacity: .5; }
      .hist text { fill: var(--secondary-text-color, #888); font-size: var(--ha-font-size-xs, 10px); }
      .hist .room { fill: none; stroke: var(--primary-text-color, #000); stroke-width: 1.5; stroke-linejoin: round; }
      .hist .comf { fill: none; stroke: var(--zt-hist); stroke-width: 1.5; }
      .hist .eco { fill: none; stroke: var(--zt-hist); stroke-width: 1.5; stroke-dasharray: 5 4; }
      button.lnk { border: 0; background: none; min-height: 0; padding: 0; color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); text-decoration: underline; font-size: inherit; }
      .hist .lg + .lg { margin-top: 2px; }
      .hist .lg { display: flex; gap: var(--ha-space-3, 12px); flex-wrap: wrap; justify-content: center; font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, #888); }
      .hist .lg svg { display: inline-block; width: 22px; height: 6px; vertical-align: middle; }
      .hist .lg i { display: inline-block; width: 18px; border-top: 2px solid; vertical-align: middle; margin-right: 4px; }
      .stepper { display: inline-flex; align-items: center; gap: 2px; }
      .stepper .v { min-width: 44px; text-align: center; padding: var(--ha-space-1, 4px) 2px; border-radius: var(--ha-border-radius-md, 8px); font-variant-numeric: tabular-nums; }
      .stepper button { min-width: 32px; padding: 0; font-weight: 600; }
      .foot { display: flex; align-items: center; gap: var(--ha-space-2, 8px); flex-wrap: wrap; margin-top: var(--ha-space-3, 12px);
              border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); padding-top: var(--ha-space-3, 12px); }
      .foot .rt { margin-left: auto; display: flex; gap: var(--ha-space-2, 8px); }
      .msg { margin-top: var(--ha-space-2, 8px); font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); min-height: 16px; text-align: center; }
      .msg .ic { width: 14px; height: 14px; vertical-align: -2px; margin-right: 6px; }
      .msg.bad { color: var(--zt-err); }
      .banner { padding: var(--ha-space-2, 8px); border-radius: var(--ha-border-radius-sm, 4px); margin: 0 0 var(--ha-space-2, 8px);
                background: color-mix(in srgb, var(--b) 12%, transparent); border-left: 4px solid var(--b); }
      .banner.warn { --b: var(--warning-color, #ffa600); } .banner.info { --b: var(--info-color, #039be5); } .banner.err { --b: var(--error-color, #db4437); }
      @media (pointer: coarse) { button, .seg button { min-height: 40px; } .stepper button { min-width: 40px; } }
    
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
      :host([look="material"]) button:not(.ib):not(.lnk), :host([look="material"]) .seg button { min-height: 40px; }
      :host([look="material"]) button.round { border-color: transparent; background: var(--oazc-tonal); }
    `;
  }

  _signature() {
    const h = this._hass;
    const ids = [this._cfg.entity, this._mainId, ...Object.values(this._ents || {})];
    return JSON.stringify([
      ids.map((id) => (id && h.states[id] ? h.states[id].last_updated : null)),
      this._e, Object.keys(this._sent), this._viewSel, this._status, this._saving, !!this._wait, this._hist && [this._hist.open, this._hist.at, this._hist.loading], !!this._tp, Math.floor(Date.now() / 30000),
    ]);
  }

  _render(force) {
    if (!this._root || !this._hass || !this._cfg) return;
    if (this._drag) return; // the dial is updated directly while dragging
    this._checkWait();
    const sig = this._signature();
    if (!force && sig === this._sig) return;
    this._sig = sig;
    const st = this._st;
    if (!st) {
      this._box.innerHTML = `<div class="banner err">${tr("Zone {0} was not found. Check the entity of this card.", [ztEsc(this._cfg.entity)])}</div>`;
      return;
    }
    if (this._isSystem) { this._renderSystem(); return; }
    const mode = this._mode();
    const now = this._now();
    this._box.className = `zt ${now.state === "sysdry" ? "drying" : now.state === "on" || this._e.ovr !== undefined ? (mode === "cooling" ? "cooling" : "heating") : "idle"} ${mode === "cooling" ? "fc" : ""}`;
    const name = this._cfg.name || this._a.friendly_name || this._cfg.entity;
    this._box.innerHTML = `
      ${this._headHtml(this._cfg.name || tr("Zone: {0}", [name]))}
      ${this._bannerHtml(now)}
      ${this._dialHtml(now, mode)}
      ${this._overrideHtml(now, mode)}
      ${this._rowsHtml(mode)}
      ${this._msgHtml()}
      ${this._histHtml()}`;
    this._glide();
  }

  // ------------------------------------------------------------------ the system (zone control entity)

  _renderSystem() {
    const a = this._a;
    const op = this._mode();
    const dev = this._systemDev();
    const sel = this._e.system !== undefined ? this._e.system : dev;
    const pend = this._e.system !== undefined;
    const sent = !pend && !!this._sent.system && Date.now() - this._sent.system.at < ZT_SENT_TIMEOUT_MS && dev !== this._sent.system.value;
    if (this._sent.system && !sent) delete this._sent.system;
    this._box.className = `zt ${op === "cooling" ? "cooling" : op === "heating" ? "heating" : op === "drying" ? "drying" : "idle"} ${op === "cooling" ? "fc" : ""}`;
    const name = this._cfg.name || a.friendly_name || this._cfg.entity;
    const banners = [];
    if (this._st.state === "unavailable") banners.push(`<div class="banner warn">${tr("The zone control is not available. Home Assistant shows the last known values; changes can't be sent.")}</div>`);
    if (ztNum(a.error_code)) banners.push(`<div class="banner err">${tr("The heating reports error {0}. Check the controller or the Cozytouch app.", [ztEsc(a.error_code)])}</div>`);
    if (a.absence_active) {
      const until = a.absence_end ? ` until ${new Date(a.absence_end).toLocaleString(this._hass.language || undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : "";
      banners.push(`<div class="banner info">${tr("Holiday{0}: all zones are kept at the holiday temperature.", [until])}</div>`);
    } else if (a.absence_planned && a.absence_start) {
      banners.push(`<div class="banner info">${tr("Holiday planned from {0}.", [new Date(a.absence_start).toLocaleString(this._hass.language || undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })])}</div>`);
    }
    const words = { auto: tr("Auto"), heating: tr("Heating"), cooling: tr("Cooling"), drying: tr("Drying"), off: tr("Off") };
    const sub = dev === "auto" ? (op === "cooling" ? "cooling" : op === "heating" ? "heating" : "") : "";
    const arc = ztArc(ZT_START, ZT_START + ZT_SWEEP);
    // per zone: name, room >>> target with the letter of what it does now, and the next change of its schedule
    const letters = { comfort: "C", eco: "E", manual: "M", override: "T", holiday: "H", drying: "D" };
    const zones = this._zoneList().map((id) => {
      const za = this._hass.states[id].attributes;
      const m = op === "cooling" ? "cooling" : "heating";
      const off = op === "stop" || za[`${m}_on`] === false;
      let kind = "";
      let target = ztNum(za.current_target_temperature);
      // while drying the zones run at their cooling targets, outside the schedule: D, no next change
      if (!off && op === "drying") kind = "drying";
      else if (!off) {
        const c = ztNum(za[`comfort_${m}_temperature`]);
        const e = ztNum(za[`eco_${m}_temperature`]);
        if (a.absence_active || za.heating_profile === "absence") kind = "holiday";
        else if (za.derogation === true) { kind = "override"; target = ztNum(za[`${m}_target_temperature`]) ?? target; }
        else if (za.heating_mode === "manu" || za.cooling_mode === "manu") { kind = "manual"; target = ztNum(za[`${m}_target_temperature`]) ?? target; }
        else if (target !== null && c !== e && (target === c || target === e)) kind = target === c ? "comfort" : "eco";
        else { const p = za[`${m}_profile`]; kind = p === "comfort" || p === "eco" ? p : ""; }
      }
      const prog = za.active_heating_time_program;
      let next = !off && (kind === "comfort" || kind === "eco") && prog !== undefined ? this._nextChange(String(prog)) : "";
      next = next.startsWith("no ") ? "" : next.replace(/ comfort$/, " C").replace(/ eco$/, " E");
      const label = String(za.friendly_name || id).replace(new RegExp(`^${String(name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*`, "i"), "") || za.friendly_name || id;
      return `<span class="zn">${ztEsc(label)}</span>
        <span class="zv">${ztT1(ztNum(za.current_temperature))}°</span><span class="muted">&gt;&gt;</span><span class="zv">${off ? "–" : `${ztT1(target)}°`}</span>
        <span class="zk" ${kind === "drying" ? `style="color: ${this._colors.drying}"` : ""} title="${ztEsc(tr(off ? "off" : kind === "drying" ? "dry" : kind || ""))}">${off ? "O" : letters[kind] || ""}</span>
        <span class="zx muted">${ztEsc(next)}</span>`;
    }).join("");
    const act = this._actHtml();
    this._box.innerHTML = `
      ${this._headHtml(this._cfg.name || tr("All Zones"))}
      ${banners.join("")}
      <div class="dial off">
        <svg viewBox="0 0 ${ZT_SIZE} ${ZT_H}" role="img" aria-label="${tra("System mode")}">
          <path class="track" d="${arc}"/>
          ${dev && dev !== "off" ? `<path class="fill sys" d="${arc}"/>` : ""}
        </svg>
        <div class="center">
          <div class="kind sysfn">${sub ? this._fnIcon(sub) : dev === "drying" ? this._icon("drying", tr("Drying")) : ""}</div>
          <div class="big word ${dev && dev !== "off" ? "acc" : ""}">${ztEsc(words[dev] || "–")}</div>
          <div class="cur">${this._zoneList().length} ${tr("zones")}</div>
        </div>
      </div>
      <div class="gap"></div>
      <div class="rows"><span class="c mid"><span class="seg sys">${["auto", "heating", "cooling", "drying", "off"].map((m) =>
        `<button data-act="system" data-v="${m}" class="${sel === m ? "sel" : ""}" aria-pressed="${sel === m}" ${this._busy ? "disabled" : ""}
          title="${{ auto: tr("The heating chooses heating or cooling itself"), heating: tr("Heating only"), cooling: tr("Cooling only"), drying: tr("Drying only"), off: tr("Switch the whole system off") }[m]}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ZT_ICONS[m === "off" ? "power" : m]}"/></svg>${{ auto: tr("Auto"), heating: tr("Heat"), cooling: tr("Cool"), drying: tr("Dry"), off: tr("Off") }[m]}</button>`).join("")}</span></span>${act}</div>
      ${this._msgHtml()}
      ${zones ? `<div class="zl">${zones}</div>
      <div class="lgd muted"><b>C</b> ${tr("comfort ·")} <b>E</b> ${tr("eco ·")} <b>M</b> ${tr("manual ·")} <b>T</b> ${tr("override ·")} <b>H</b> ${tr("holiday ·")} <b>D</b> ${tr("dry ·")} <b>O</b> ${tr("off · time = next change · temperatures in °C")}</div>` : ""}
      ${this._histHtml()}`;
  }

  // what Apply is doing, directly under the button
  // the thermometer entity, only when it reads what the zone reports as room temperature
  _roomSensor() {
    const id = (this._ents || {}).room;
    const st = id && this._hass.states[id];
    const a = ztNum(st && st.state);
    const b = ztNum(this._a.current_temperature);
    return a !== null && b !== null && Math.abs(a - b) <= 0.5 ? id : null;
  }

  _icon(k, title) {
    return `<svg class="ic" viewBox="0 0 24 24" ${title ? `role="img" aria-label="${title}"` : `aria-hidden="true"`}>${title ? `<title>${title}</title>` : ""}<path d="${ZT_ICONS[k]}"/></svg>`;
  }

  // heating = flame, cooling = snowflake (in the ring's colour)
  _fnIcon(mode) { return mode === "cooling" ? this._icon("cooling", tr("Cooling")) : this._icon("heating", tr("Heating")); }

  _msgHtml() {
    const st = this._status;
    return st ? `<div class="msg ${st.error ? "bad" : ""}" role="status">${st.spin ? `<svg class="ic spin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>` : ""}${ztEsc(st.text)}</div>` : `<div role="status"></div>`;
  }

  _systemCalls(mode) {
    const id = this._cfg.entity;
    const hvac = { auto: "auto", heating: "heat", cooling: "cool", drying: "dry", off: "off" };
    const desc = `System: ${{ auto: "auto (heating/cooling switch)", heating: "heating", cooling: "cooling", drying: "drying", off: "off" }[mode]}`;
    const calls = [];
    // auto only turns the heating/cooling switch on, so from "off" or drying start heating first
    if (mode === "auto" && (this._systemDev() === "off" || this._systemDev() === "drying"))
      calls.push({ label: tr("the system mode (heating first)"), domain: "climate", service: "set_hvac_mode", data: { entity_id: id, hvac_mode: "heat" }, desc: "System: heating (before auto)" });
    calls.push({ label: tr("the system mode"), domain: "climate", service: "set_hvac_mode", data: { entity_id: id, hvac_mode: hvac[mode] }, desc });
    return calls;
  }

  // title + top right: history (the card's own 24 h chart) and Zone Control
  _headHtml(name) {
    const title = this._cfg.show_name === false ? "" : `<span class="title">${this._icon("zc")}${ztEsc(name)}</span>`;
    const ib = (v, label) => `<button class="ib" data-act="info" data-v="${v}" aria-label="${label}" title="${label}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ZT_ICONS[v]}"/></svg></button>`;
    const zc = this._cfg.show_settings !== false ? `<button class="ib" data-act="open-zc" aria-label="${tra("Zone Control settings")}" title="${tra("Zone Control settings: schedules, comfort and eco temperatures, holiday, all zones")}">${this._icon("zcog")}</button>` : "";
    const hist = this._cfg.show_icons === false ? "" : ib("history", tr("History of the last 24 hours"));
    const icons = zc || hist ? `<span class="hi">${hist}${zc}</span>` : "";
    return title || icons ? `<div class="head">${title}${icons}</div>` : "";
  }

  _bannerHtml(now) {
    if (now.state === "unavailable") return `<div class="banner warn">${tr("The zone is not available. Home Assistant shows the last known values; changes can't be sent.")}</div>`;
    if (now.state === "sysdry") return `<div class="banner info">${tr("The heating system is drying. Choose another mode in Zone Control to heat or cool this zone.")}</div>`;
    if (now.state === "sysoff") return `<div class="banner info">${tr("The heating system is off. Switch it on in Zone Control to heat or cool this zone.")}</div>`;
    if (now.state === "on" && now.kind === "holiday") {
      const end = this._holiday().end;
      const until = end ? ` until ${new Date(end).toLocaleString(this._hass.language || undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : "";
      return `<div class="banner info">${tr("Holiday{0}: the zone is kept at the holiday temperature. End the holiday in Zone Control to change it.", [until])}</div>`;
    }
    return "";
  }

  // the temperature on the dial: the pending override or manual temperature, else what the zone is driven to
  _dialValue(now) { return this._e.ovr ?? this._e.man ?? (now.state === "on" ? now.target : null); }

  // a zone that is off counts once switching it on is chosen (Off -> Manual in one Apply)
  _canOverride(now) {
    if (now.state === "zoneoff") return !this._holiday().active && (this._e.heating_on === true || this._e.cooling_on === true);
    return now.state === "on" && now.kind !== "holiday";
  }

  // the dial and - / + set a temperature only in Manual or Override mode (running or being started)
  _dialOn(now) {
    const goingOff = this._e.heating_on === false || this._e.cooling_on === false;
    const m = this._curMode(now);
    return this._canOverride(now) && !goingOff && (m === "override" || m === "manual");
  }

  // the arc and the knob glide to a new value: − / +, a click on the ring, a value from the heating.
  // Not while the knob is dragged (it follows the pointer), not with "reduce motion".
  _glide() {
    const to = this._angNow;
    const from = this._angShown;
    this._angShown = to;
    const same = to && from && from.mode === to.mode && Math.abs(from.ang - to.ang) < 0.5;
    if (same && !this._noGlide) { if (this._glideOn) this._glideOn(); return; } // a redraw during a glide: keep gliding
    cancelAnimationFrame(this._glideRaf);
    this._glideOn = null;
    if (!to || !from || same || from.mode !== to.mode || this._noGlide) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t0 = performance.now();
    const D = 260;
    const draw = (ang) => {
      const fill = this._root.querySelector(".dial .fill");
      const knob = this._root.querySelector(".dial .knob");
      const d = to.mode === "cooling" ? ztArc(ang, ZT_START + ZT_SWEEP) : ztArc(ZT_START, ang);
      if (fill && d) fill.setAttribute("d", d);
      if (knob) { const [x, y] = ztPoint(ang); knob.setAttribute("cx", x.toFixed(2)); knob.setAttribute("cy", y.toFixed(2)); }
    };
    const at = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / D)); return from.ang + (to.ang - from.ang) * (1 - Math.pow(1 - k, 3)); }; // ease-out
    const step = (t) => {
      draw(at(t));
      if (t - t0 < D) this._glideRaf = requestAnimationFrame(step); else this._glideOn = null;
    };
    this._glideOn = () => draw(at(performance.now()));
    draw(from.ang);
    this._glideRaf = requestAnimationFrame(step);
  }

  _angle(v, lim) {
    const f = Math.min(1, Math.max(0, (v - lim[0]) / (lim[1] - lim[0])));
    return ZT_START + ZT_SWEEP * f;
  }

  _dialHtml(now, mode) {
    const lim = this._limits(mode);
    const goingOff = this._e.heating_on === false || this._e.cooling_on === false; // Off chosen, not applied yet
    const value = goingOff ? null : this._dialValue(now);
    const pend = !goingOff && (this._e.ovr !== undefined || this._e.man !== undefined);
    const sent = !pend && (this._sentState("derogation_temperature") || this._sentState("manual_temperature"));
    const can = this._dialOn(now);
    const dialCls = goingOff ? "off" : this._canOverride(now) ? (can ? "" : "ro") : "off";
    const room = ztNum(this._a.current_temperature);
    let fill = "";
    let knob = "";
    if (value !== null) {
      const ang = this._angle(value, lim);
      this._angNow = { ang, mode };
      const d = mode === "cooling" ? ztArc(ang, ZT_START + ZT_SWEEP) : ztArc(ZT_START, ang);
      fill = d ? `<path class="fill ${pend ? "pend" : sent ? "sent" : ""}" d="${d}"/>` : "";
      const [x, y] = ztPoint(ang);
      knob = `<circle class="grab" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="44" data-knob="1" aria-hidden="true"/><circle class="knob ${pend ? "pend" : ""}" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="13" tabindex="${can ? 0 : -1}" role="slider"
        aria-label="${tra("Temperature")}" aria-valuemin="${lim[0]}" aria-valuemax="${lim[1]}" aria-valuenow="${value}" data-knob="1"/>`;
    }
    if (value === null) this._angNow = null;
    let roomDot = "";
    if (room !== null) {
      const [x, y] = ztPoint(this._angle(room, lim));
      roomDot = `<circle class="room" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="4"><title>${tr("Room: {0} °C", [ztT1(room)])}</title></circle>`;
    }
    const words = { sysoff: tr("System off"), zoneoff: mode === "cooling" ? tr("Cooling off") : tr("Heating off"), unavailable: tr("Unavailable"), unknown: "" };
    let kind;
    let big;
    const fn = this._fnIcon(mode); // what the system does (flame / snowflake), next to the zone's mode
    const kd = (k) => `<div class="kind">${this._icon(k)}${tr(ZT_KIND_WORDS[k])}<span class="sep">·</span>${fn}</div>`;
    // a mode chosen but not applied yet shows here at once
    const e = this._e;
    const cm = this._curMode(now);
    if (e.heating_on === false || e.cooling_on === false) {
      kind = `<div class="kind"></div>`; // the big "Off" below says it
    } else if (pend || ((e.ovr_end || e.zmode) && (cm === "manual" || cm === "override"))) {
      kind = kd(cm === "manual" ? "manual" : "override");
    } else if (e.ovr_end || e.zmode || e.heating_on === true || e.cooling_on === true) {
      kind = `<div class="kind">${this._icon("programme")}${tr("Schedule")}<span class="sep">·</span>${fn}</div>`;
    } else if (now.state === "on") {
      kind = ZT_KIND_WORDS[now.kind] ? kd(now.kind) : `<div class="kind">${fn}</div>`;
    } else {
      kind = `<div class="kind"></div>`;
    }
    if (value !== null) {
      const [i, f] = (+value).toFixed(1).split(".");
      big = `<div class="big" title="${pend ? tr("New temperature, not sent yet") : tr("The temperature this zone is driven to now")}">${i}<small>${oazcDecimal}${f}</small><sup>°C</sup></div>`;
    } else {
      big = now.state === "zoneoff" || goingOff ? `<div class="big word wi">${this._icon("off")}${tr("Off")}</div>`
        : now.state === "sysdry" ? `<div class="big word wi acc">${this._icon("drying")}${tr("Drying")}</div>` : `<div class="big word">${ztEsc(words[now.state] ?? "–")}</div>`;
    }
    return `
      <div class="dial ${dialCls}" data-dial="1">
        <svg viewBox="0 0 ${ZT_SIZE} ${ZT_H}" role="img" aria-label="${tra("Thermostat dial")}">
          <path class="track" d="${ztArc(ZT_START, ZT_START + ZT_SWEEP)}"/>
          ${fill}
          <path class="hit" d="${ztArc(ZT_START, ZT_START + ZT_SWEEP)}" data-hit="1"/>
          ${roomDot}
          ${knob}
        </svg>
        <div class="center">
          ${kind}
          ${big}
          <div class="cur">${room === null ? "" : tr("Currently {0} °C", [ztT1(room)])}</div>
          <div class="pm">
            <button class="round" data-act="ovr-step" data-d="-0.5" ${can ? "" : "disabled"} aria-label="${tra("Lower the temperature by 0.5°")}" title="${tra("0.5° lower")}">−</button>
            <button class="round" data-act="ovr-step" data-d="0.5" ${can ? "" : "disabled"} aria-label="${tra("Raise the temperature by 0.5°")}" title="${tra("0.5° higher")}">+</button>
          </div>
        </div>
      </div>`;
  }

  _overrideHtml() {
    return `<div class="gap"></div>`;
  }

  // Schedule | Manual | Override | Off. Manual = the controller's manual mode (one temperature, no schedule, until the mode
  // is changed); Override = a temporary temperature over the schedule (until ended); Off = the zone off (heating and cooling together, as
  // in the Cozytouch app: with only one of them off the heating reports a target of 8, seen 2026-12-19). Which programme
  // the zone follows is chosen in Zone Control.
  _modeHtml(next) {
    const now = this._now();
    const h = this._val("heating_on");
    const c = this._val("cooling_on");
    const hasSw = h !== null || c !== null;
    const off = hasSw && h !== true && c !== true;
    const mixed = hasSw && !off && (h === false || c === false);
    const swPend = this._e.heating_on !== undefined || this._e.cooling_on !== undefined;
    const swSent = !swPend && (this._sentState("heating_on") || this._sentState("cooling_on"));
    const cur = this._curMode(now);
    const ed = this._e;
    const pend = swPend || ed.ovr !== undefined || !!ed.ovr_end || ed.zmode !== undefined || ed.man !== undefined;
    const st = this._st.state !== "unavailable" && !this._busy;
    const canManual = st && (this._canOverride(now) || (swPend && off && now.kind !== "holiday" && now.state === "on")
      || (now.state === "zoneoff" && hasSw && !this._holiday().active));
    const prog = this._dev("program");
    const info = mixed ? tr("Now: heating {0}, cooling {1}. Choose a mode to set both.", [h ? tr("on") : tr("off"), c ? tr("on") : tr("off")])
      : off ? "" : [prog ? tr("Programme P{0}", [prog]) : "", next && !next.startsWith("no ") ? tr("next change {0}", [next]) : next].filter(Boolean).join(" · ");
    const btn = (v, label, tip, enabled) => `<button data-act="mode" data-v="${v}" class="${cur === v ? `sel ${pend ? "pend" : swSent ? "sent" : ""}` : ""}"
      aria-pressed="${cur === v}" ${enabled ? "" : "disabled"} title="${tip}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ZT_ICONS[v]}"/></svg>${label}</button>`;
    return `<span class="c mid"><span class="seg zmodes">
        ${btn("programme", tr("Schedule"), tr("Follow the schedule (comfort and eco periods)"), st)}
        ${btn("manual", tr("Manual"), tr("Hold one temperature, without the schedule, until you change the mode"), canManual)}
        ${btn("override", tr("Override"), tr("A temporary temperature over the schedule, until it is ended"), canManual)}
        ${hasSw ? btn("off", tr("Off"), tr("Switch this zone off"), st) : ""}</span></span>
      ${mixed ? `<span class="muted full">${ztEsc(info)}</span>` : ""}
      ${this._actHtml()}`;
  }

  // Cancel | Apply: own line under the mode row while there are changes (a spinner until the heating confirms)
  _actHtml() {
    if (!Object.keys(this._e).length) return "";
    const busy = this._busy;
    return `<span class="c mid"><span class="seg act">
        <button data-act="cancel" ${busy ? "disabled" : ""} title="${tra("Drop the change")}">${this._icon("cancel")}${tr("Cancel")}</button>
        <button class="sel" ${busy ? `disabled aria-busy="true"` : `data-act="apply" title="Send the change to the heating"`}>${busy
          ? `<svg class="ic spin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>${tr("Applying…")}`
          : `${this._icon("apply")}Apply`}</button></span></span>`;
  }

  _rowsHtml() {
    return `
      <div class="rows">
        ${this._modeHtml(this._devManual() ? "" : this._nextChange())}
      </div>`;
  }

  // ------------------------------------------------------------------ the dial

  _dialTemp(ev) {
    const svg = this._box.querySelector(".dial svg");
    if (!svg) return null;
    const r = svg.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / r.width) * ZT_SIZE - ZT_C;
    const y = ((ev.clientY - r.top) / r.width) * ZT_SIZE - ZT_C;
    let rel = ((Math.atan2(y, x) * 180) / Math.PI - ZT_START + 720) % 360;
    if (rel > ZT_SWEEP) rel = rel > ZT_SWEEP + (360 - ZT_SWEEP) / 2 ? 0 : ZT_SWEEP; // the gap at the bottom
    const lim = this._limits(this._mode());
    return Math.min(lim[1], Math.max(lim[0], ztHalf(lim[0] + (rel / ZT_SWEEP) * (lim[1] - lim[0]))));
  }

  // a temperature from the dial or - / +: the manual temperature in Manual mode, else the override
  _setOverride(v) {
    const now = this._now();
    // back on the value that is on the heating = nothing pending
    if (this._curMode(now) === "manual") {
      if (now.state === "on" && now.kind === "manual" && !this._e.zmode && v === now.target) delete this._e.man;
      else this._e.man = v;
      return;
    }
    delete this._e.ovr_end;
    if (now.state === "on" && now.kind === "override" && v === now.target) delete this._e.ovr;
    else this._e.ovr = v;
  }

  _onPointerDown(ev) {
    const t = ev.target;
    if (!(t instanceof Element) || !(t.dataset.knob || t.dataset.hit)) return;
    if (this._busy || !this._dialOn(this._now())) return;
    // a finger on the ring (not on the knob): nothing yet, it may be the start of a scroll; a tap is taken on release
    if (ev.pointerType === "touch" && !t.dataset.knob) { this._tap = { id: ev.pointerId, x: ev.clientX, y: ev.clientY }; return; }
    ev.preventDefault();
    this._drag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, moved: false };
    try { this._box.setPointerCapture(ev.pointerId); } catch (_) { /* older browsers */ }
    this._dragTo(ev, true); // a click on the ring: the knob glides there
  }

  _onPointerMove(ev) {
    const d = this._drag;
    if (!d || ev.pointerId !== d.id) return;
    // the small movement of a click is not a drag yet
    if (!d.moved && Math.hypot(ev.clientX - d.x, ev.clientY - d.y) < 4) return;
    d.moved = true;
    this._dragTo(ev);
  }

  // touch: a tap on the ring moves the knob there (a swipe that became a scroll was cancelled by the browser)
  _onTapUp(ev) {
    const tap = this._tap;
    if (!tap || ev.pointerId !== tap.id) return;
    this._tap = null;
    if (Math.hypot(ev.clientX - tap.x, ev.clientY - tap.y) > 10) return;
    if (this._busy || !this._dialOn(this._now())) return;
    this._dragTo(ev, true);
    this._schedule();
  }

  _onPointerUp(ev) {
    if (!this._drag || ev.pointerId !== this._drag.id) return;
    try { this._box.releasePointerCapture(ev.pointerId); } catch (_) { /* not captured */ }
    this._drag = null;
    this._schedule();
  }

  _dragTo(ev, first) {
    const v = this._dialTemp(ev);
    if (v === null) return;
    this._setOverride(v);
    // redraw now; _render() is held back while dragging so the captured pointer keeps its element
    const drag = this._drag;
    this._drag = null;
    this._noGlide = !first; // dragging: the knob follows the pointer directly
    this._render(true);
    this._noGlide = false;
    this._drag = drag;
  }

  _onKey(ev) {
    const t = ev.target;
    if (!(t instanceof Element) || !t.dataset.knob) return;
    const d = { ArrowUp: 0.5, ArrowRight: 0.5, ArrowDown: -0.5, ArrowLeft: -0.5 }[ev.key];
    if (!d) return;
    ev.preventDefault();
    this._stepOverride(d);
    const knob = this._box.querySelector("[data-knob]");
    if (knob) knob.focus();
  }

  _stepOverride(d) {
    const now = this._now();
    if (this._busy || !this._dialOn(now)) return;
    const lim = this._limits(this._mode());
    const base = this._dialValue(now) ?? (d > 0 ? lim[0] : lim[1]);
    this._setOverride(Math.min(lim[1], Math.max(lim[0], ztHalf(base + d))));
    this._schedule();
  }

  // ------------------------------------------------------------------ actions

  _onClick(ev) {
    const b = ev.target instanceof Element && ev.target.closest("[data-act]");
    if (!b || b.disabled) return;
    const act = b.dataset.act;
    const f = b.dataset.f;
    switch (act) {
      case "ovr-step": this._stepOverride(+b.dataset.d); return;
      case "mode": {
        const v = b.dataset.v;
        const zoneOn = (on) => { for (const fld of ["heating_on", "cooling_on"]) if (this._dev(fld) !== null) this._setEdit(fld, on); };
        delete this._e.ovr; delete this._e.ovr_end; delete this._e.zmode; delete this._e.man;
        zoneOn(v !== "off");
        if (v === "off") break;
        const now = this._now();
        const active = now.kind === "override";
        const man = this._devManual();
        const start = () => {
          const lim = this._limits(this._mode());
          // from Off there is no target: start at the last manual / override temperature, else comfort
          const m = this._mode() === "cooling" ? "cooling" : "heating";
          const last = ztNum(m === "cooling" ? this._a.cooling_target_temperature : this._a.heating_target_temperature);
          const base = now.target ?? (last !== null && last >= lim[0] && last <= lim[1] ? last : this._dev(`comfort_${m}`));
          return Math.min(lim[1], Math.max(lim[0], ztHalf(base ?? lim[0])));
        };
        if (v === "override") {
          // an override runs over the schedule: from manual mode the zone goes back to its schedule in the same request
          if (man) this._e.zmode = "schedule";
          if ((!active || man) && this._canOverride(now)) this._e.ovr = start();
        } else {
          if (active) this._e.ovr_end = true;
          if (v === "manual" && !man) { this._e.zmode = "manual"; if (this._canOverride(now)) this._e.man = start(); }
          if (v === "programme" && man) this._e.zmode = "schedule";
        }
        break;
      }
      case "system":
        if (b.dataset.v === this._systemDev()) delete this._e.system; else this._e.system = b.dataset.v;
        break;
      case "apply": this._apply(); return;
      case "cancel": this._e = {}; break;
      case "info": this._toggleHistory(); return;
      case "hist-more": {
        // the same things as the card's chart: room temperature (the zone's thermometer; the climate entity would add its
        // target high / low lines), comfort and eco temperatures, manual, on / off and the window pauses
        const m = this._mode() === "cooling" ? "cooling" : "heating";
        const en = this._ents || {};
        const ids = (this._isSystem ? [this._cfg.entity, ...this._zoneList()]
          : [this._roomSensor() || this._cfg.entity, en[`comfort_${m}`], en[`eco_${m}`], en.derogation, en[`${m}_on`], this._cfg.window_pause]).filter(Boolean);
        this._closePopup();
        history.pushState(null, "", `/history?entity_id=${encodeURIComponent(ids.join(","))}`);
        window.dispatchEvent(new CustomEvent("location-changed", { bubbles: true, composed: true, detail: { replace: false } }));
        return;
      }
      case "open-zc":
        if (!this._cfg.zone_control_path) { this._openSettings(true); return; }
        this._closePopup();
        history.pushState(null, "", this._cfg.zone_control_path);
        window.dispatchEvent(new CustomEvent("location-changed", { bubbles: true, composed: true, detail: { replace: false } }));
        return;
      default: return;
    }
    this._schedule();
  }

  // a change was made: nothing is sent until Apply is pressed
  _schedule() {
    this._status = null;
    this._render(true);
  }

  get _busy() { return !!this._saving || !!this._wait; }

  // Apply: send the pending changes, then wait (spinner) until the heating reports them
  _apply() {
    if (this._busy || !Object.keys(this._e).length) return;
    const e = this._e;
    let calls;
    const checks = [];
    if (this._isSystem) {
      const mode = e.system;
      calls = this._systemCalls(mode);
      checks.push(() => this._systemDev() === mode);
    } else {
      calls = this._zoneCalls();
      const goingOff = e.heating_on === false || e.cooling_on === false;
      if (goingOff) { delete e.ovr; delete e.ovr_end; delete e.zmode; delete e.man; }
      for (const f of ["heating_on", "cooling_on"]) if (e[f] !== undefined) { const v = e[f]; checks.push(() => this._dev(f) === v); }
      if (e.zmode !== undefined || e.man !== undefined) {
        // the zone's mode (schedule / manual), the manual temperature and the override in ONE request
        const c = this._modeCall();
        if (!c) { this._e = {}; this._render(true); return; }
        calls.push(c);
        if (e.zmode !== undefined) { const want = e.zmode === "manual"; checks.push(() => this._devManual() === want); }
        if (e.man !== undefined) { const v = e.man; checks.push(() => { const n = this._now(); return n.kind === "manual" && n.target === v; }); }
        if (e.ovr !== undefined) { const v = e.ovr; checks.push(() => { const n = this._now(); return n.kind === "override" && n.target === v; }); }
        if (e.ovr_end) checks.push(() => this._dev("derogation") === false);
      } else if (e.ovr_end) {
        calls.push(this._endOverrideCall());
        checks.push(() => this._dev("derogation") === false);
      } else if (e.ovr !== undefined) {
        const c = this._startOverrideCall();
        if (!c) { this._e = {}; this._render(true); return; }
        calls.push(c);
        const v = e.ovr;
        checks.push(() => { const n = this._now(); return n.kind === "override" && n.target === v; });
      }
    }
    if (!calls.length) { this._e = {}; this._status = null; this._render(true); return; }
    this._run(calls, checks);
  }

  _checkWait() {
    const w = this._wait;
    if (!w) return;
    if (w.checks.every((c) => { try { return c(); } catch (_) { return false; } })) {
      // only a zone switched ON has a target to wait for (an off zone shows no target)
      const settle = !this._isSystem && w.onOff && this._now().state === "on" && this._now().kind !== "override";
      const status = settle
        ? { spin: true, text: tr("Applied. The heating reports the new target in about a minute…") }
        : { text: tr("Applied: confirmed by the heating.") };
      this._endWait(status);
      if (settle) {
        // after a zone is switched on or off the target on the card is only right once the delayed refresh has run
        const t0 = this._a.current_target_temperature;
        const done = () => { if (this._status === status) { this._status = null; this._render(true); } clearInterval(this._settleTick); };
        const until = Date.now() + ZT_SETTLE_S * 1000;
        clearInterval(this._settleTick);
        this._settleTick = setInterval(() => { if (this._status !== status || this._a.current_target_temperature !== t0 || Date.now() > until) done(); }, 1000);
      } else setTimeout(() => { if (this._status === status) { this._status = null; this._render(true); } }, 5000);
    }
  }

  _endWait(status) {
    if (!this._wait) return;
    clearTimeout(this._wait.timer);
    this._wait = null;
    this._e = {};
    this._status = status;
    this._sig = null;
  }

  // ------------------------------------------------------------------ history (24 h): room temperature with the comfort and eco lines

  _toggleHistory() {
    this._hist = this._hist || {};
    this._hist.open = !this._hist.open;
    clearInterval(this._histTick);
    if (this._hist.open) {
      this._loadHistory();
      this._histTick = setInterval(() => this._loadHistory(), 5 * 60 * 1000);
    }
    this._render(true);
  }

  // system card: the running function (heating / cooling / off) as a strip and the room temperature of every zone
  _loadSystemHistory() {
    const h = this._hist;
    const main = this._cfg.entity;
    const zones = this._zoneList();
    const t1 = Date.now();
    const t0 = t1 - 24 * 3600e3;
    h.loading = true;
    this._hass.callWS({ type: "history/history_during_period", start_time: new Date(t0).toISOString(), end_time: new Date(t1).toISOString(), entity_ids: [main, ...zones],
      minimal_response: false, no_attributes: false, significant_changes_only: false })
      .then((res) => {
        const states = [];
        let la = {};
        for (const r of (res && res[main]) || []) {
          la = r.a || la;
          const t = Math.max(t0, (r.lu || r.lc) * 1000);
          const op = r.s === "unavailable" ? "unavailable" : { heating: "heating", cooling: "cooling", drying: "drying", stop: "off" }[la.operating_mode] || { heat: "heating", cool: "cooling", dry: "drying", off: "off" }[r.s] || "unknown";
          if (!states.length || states[states.length - 1][1] !== op) states.push([t, op]);
        }
        const series = zones.map((id) => {
          const pts = [];
          let za = {};
          for (const r of (res && res[id]) || []) {
            za = r.a || za;
            const v = ztNum(za.current_temperature);
            if (v !== null && r.s !== "unavailable") pts.push([Math.max(t0, (r.lu || r.lc) * 1000), v]);
          }
          return { name: this._zoneLabel(id), pts };
        });
        h.data = { t0, t1, system: true, states, series };
        h.error = null;
      })
      .catch((err) => { h.error = (err && err.message) || tr("could not be loaded"); })
      .finally(() => { h.loading = false; h.at = Date.now(); this._render(true); });
  }

  _zoneLabel(id) {
    const fn = String(this._hass.states[id].attributes.friendly_name || id);
    const own = String(this._cfg.name || this._a.friendly_name || "");
    return (own && fn.toLowerCase().startsWith(own.toLowerCase()) ? fn.slice(own.length).trim() : "") || fn;
  }

  _loadHistory() {
    const h = this._hist;
    if (!h || h.loading) return;
    if (this._isSystem) { this._loadSystemHistory(); return; }
    const mode = this._mode() === "cooling" ? "cooling" : "heating";
    const zone = this._cfg.entity;
    const comf = this._ent(`comfort_${mode}`);
    const eco = this._ent(`eco_${mode}`);
    const main = this._mainId;
    const win = this._cfg.window_pause;
    const ids = [zone, comf, eco, main, win].filter(Boolean);
    const t1 = Date.now();
    const t0 = t1 - 24 * 3600e3;
    h.loading = true;
    this._hass.callWS({ type: "history/history_during_period", start_time: new Date(t0).toISOString(), end_time: new Date(t1).toISOString(), entity_ids: ids,
      minimal_response: false, no_attributes: false, significant_changes_only: false })
      .then((res) => {
        const room = [];
        const states = [];
        const fromAttr = { comfort: [], eco: [] };
        let la = {};
        for (const r of (res && res[zone]) || []) {
          la = r.a || la;
          const t = Math.max(t0, (r.lu || r.lc) * 1000);
          // what the zone did: off, holiday, manual, else comfort / eco by its target
          let k;
          if (r.s === "unavailable") k = "unavailable";
          else if (la[`${mode}_on`] === false) k = "off";
          else if (la.heating_profile === "absence") k = "holiday";
          else if (la.derogation === true) k = "override";
          else if (la.heating_mode === "manu" || la.cooling_mode === "manu") k = "manual";
          else {
            const tg = ztNum(la.current_target_temperature);
            const c = ztNum(la[`comfort_${mode}_temperature`]);
            const e = ztNum(la[`eco_${mode}_temperature`]);
            const p = la[`${mode}_profile`];
            k = tg !== null && c !== e && tg === c ? "comfort" : tg !== null && c !== e && tg === e ? "eco" : p === "comfort" || p === "eco" ? p : "unknown";
          }
          if (!states.length || states[states.length - 1][1] !== k) states.push([t, k]);
          const v = ztNum(la.current_temperature);
          if (v !== null && r.s !== "unavailable") room.push([t, v]);
          for (const k of ["comfort", "eco"]) { const x = ztNum(la[`${k}_${mode}_temperature`]); if (x !== null) fromAttr[k].push([t, x]); }
        }
        // the entity's history where it exists, the zone's attributes (local patch) for the time before it
        const ofEnt = (id, attr) => {
          const pts = ((res && res[id]) || []).map((r) => [Math.max(t0, (r.lu || r.lc) * 1000), ztNum(r.s)]).filter((x) => x[1] !== null);
          return pts.length ? [...attr.filter((x) => x[0] < pts[0][0]), ...pts] : attr;
        };
        const at = (list, t) => { let v; for (const x of list) { if (x[0] > t) break; v = x[1]; } return v; };
        // off because a window is open (window_pause option)
        const paused = [];
        for (const r of (win && res && res[win]) || []) {
          if (r.s === "unavailable") continue;
          const p = !["", "unknown", "off", "0", "none", "None"].includes(String(r.s).trim());
          if (!paused.length || paused[paused.length - 1][1] !== p) paused.push([Math.max(t0, (r.lu || r.lc) * 1000), p]);
        }
        if (paused.some((x) => x[1])) {
          const zoneStates = states.slice();
          states.length = 0;
          for (const t of [...new Set([...zoneStates, ...paused].map((x) => x[0]))].sort((a, b) => a - b)) {
            const z = at(zoneStates, t) ?? "unknown";
            const k = z === "off" && at(paused, t) ? "window" : z;
            if (!states.length || states[states.length - 1][1] !== k) states.push([t, k]);
          }
        }
        // the pauses as [from, to]; a short gap without data (a restart) does not split one
        const pauses = [];
        states.forEach((st, i) => {
          if (st[1] !== "window") return;
          const end = i + 1 < states.length ? states[i + 1][0] : null;
          const prev = pauses[pauses.length - 1];
          const between = prev ? states.filter((q) => q[0] >= prev[1] && q[0] < st[0]) : [];
          if (prev && between.every((q) => q[1] === "unavailable" || q[1] === "unknown")) prev[1] = end;
          else pauses.push([st[0], end]);
        });
        // the stretches in which the system was drying replace what the zone did then
        const dry = [];
        let ma = {};
        for (const r of (main && res && res[main]) || []) {
          ma = r.a || ma;
          const d = r.s !== "unavailable" && (ma.operating_mode === "drying" || r.s === "dry");
          if (!dry.length || dry[dry.length - 1][1] !== d) dry.push([Math.max(t0, (r.lu || r.lc) * 1000), d]);
        }
        if (dry.some((x) => x[1])) {
          const zoneStates = states.slice();
          states.length = 0;
          for (const t of [...new Set([...zoneStates, ...dry].map((x) => x[0]))].sort((a, b) => a - b)) {
            const k = at(dry, t) ? "drying" : at(zoneStates, t) ?? "unknown";
            if (!states.length || states[states.length - 1][1] !== k) states.push([t, k]);
          }
        }
        h.data = { t0, t1, mode, room, states, pauses, comfort: ofEnt(comf, fromAttr.comfort), eco: ofEnt(eco, fromAttr.eco) };
        h.error = null;
      })
      .catch((err) => { h.error = (err && err.message) || tr("could not be loaded"); })
      .finally(() => { h.loading = false; h.at = Date.now(); this._render(true); });
  }

  _histHtml() {
    const h = this._hist;
    if (!h || !h.open) return "";
    if (!h.data) return `<div class="hist"><div class="muted">${h.error ? `History: ${ztEsc(h.error)}` : tr("Loading the last 24 hours…")}</div></div>`;
    const d = h.data;
    const W = 320, H = 150, L = 26, R = 6, T = 8, B = 16;
    if (d.system) return this._systemHistHtml(d, W, H, L, R, T, B);
    const all = [...d.room, ...d.comfort, ...d.eco].map((p) => p[1]);
    if (!all.length) return `<div class="hist"><div class="muted">${tr("No history for the last 24 hours.")}</div></div>`;
    const lo = Math.floor(Math.min(...all) - 0.5);
    const hi = Math.ceil(Math.max(...all) + 0.5);
    const SH = 8; // the strip of the zone's mode above the time axis
    const bottom = H - B - SH - 4;
    const x = (t) => L + ((t - d.t0) / (d.t1 - d.t0)) * (W - L - R);
    const y = (v) => T + (1 - (v - lo) / (hi - lo)) * (bottom - T);
    const stepN = Math.max(1, Math.ceil(d.room.length / 500));
    const roomPts = d.room.filter((_, i) => i % stepN === 0 || i === d.room.length - 1);
    const line = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`).join(" ");
    const steps = (pts) => {
      if (!pts.length) return "";
      let out = `M${x(pts[0][0]).toFixed(1)} ${y(pts[0][1]).toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) out += ` H${x(pts[i][0]).toFixed(1)} V${y(pts[i][1]).toFixed(1)}`;
      return `${out} H${x(d.t1).toFixed(1)}`;
    };
    const yStep = hi - lo > 8 ? 2 : 1;
    let grid = "";
    for (let v = Math.ceil(lo / yStep) * yStep; v <= hi; v += yStep)
      grid += `<line class="ax" x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/><text x="${L - 4}" y="${(y(v) + 3).toFixed(1)}" text-anchor="end">${v}</text>`;
    const first = new Date(d.t0);
    first.setMinutes(0, 0, 0);
    first.setHours(Math.ceil((first.getHours() + 1) / 6) * 6);
    for (let t = first.getTime(); t < d.t1; t += 6 * 3600e3)
      grid += `<line class="ax" x1="${x(t).toFixed(1)}" x2="${x(t).toFixed(1)}" y1="${T}" y2="${bottom}"/><text x="${x(t).toFixed(1)}" y="${H - 4}" text-anchor="middle">${String(new Date(t).getHours()).padStart(2, "0")}:00</text>`;
    const last = (pts) => (pts.length ? `${ztT1(pts[pts.length - 1][1])}°` : "–");
    const col = d.mode === "cooling" ? this._colors.cooling : this._colors.heating;
    const fill = { comfort: col, eco: `color-mix(in srgb, ${col} 40%, transparent)`, manual: "var(--primary-text-color)", override: "color-mix(in srgb, var(--primary-text-color) 55%, transparent)", holiday: "var(--info-color, #039be5)", drying: this._colors.drying, off: this._colors.away, window: "var(--overkiz-atlantic-zone-control-window-color, #ab47bc)" };
    const strip = this._stripSvg(d.states, fill, x, bottom + 4, SH, d.t1);
    const seen = [...new Set(d.states.map((st) => st[1]))].filter((k) => fill[k]);
    const hm = (t) => { const w = new Date(t); return ztFmt(w.getHours() * 60 + w.getMinutes()); };
    const pauses = (d.pauses || []).slice(-6).map((p) => (p[1] === null ? tr("since {0}", [hm(p[0])]) : `${p[0] <= d.t0 ? "…" : hm(p[0])}–${hm(p[1])}`));
    this._histMeta = { W, L, R, t0: d.t0, t1: d.t1, states: d.states,
      rows: [{ label: tr("Room"), pts: d.room }, { label: tr("Comfort"), pts: d.comfort }, { label: tr("Eco"), pts: d.eco }] };
    return `<div class="hist" style="--zt-hist: ${col}">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${tra("Room temperature of the last 24 hours with the comfort and eco temperatures")}">
        ${grid}
        <path class="comf" d="${steps(d.comfort)}"/><path class="eco" d="${steps(d.eco)}"/>
        <path class="room" d="${line(roomPts)}"/>${strip}
        <line class="xh" x1="0" x2="0" y1="${T}" y2="${bottom + 4 + SH}" style="display: none"/>
      </svg><div class="tip" hidden></div>
      <div class="lg"><span><i style="color: var(--primary-text-color)"></i>${tr("Room")} ${last(d.room)}</span><span><i style="color: ${col}"></i>${tr("Comfort")} ${last(d.comfort)}</span>
        <span><i style="color: ${col}; border-top-style: dashed"></i>${tr("Eco")} ${last(d.eco)}</span></div>
      <div class="lg">${seen.map((k) => `<span><i style="color: ${fill[k]}; border-top-width: 6px"></i>${k === "window" ? tr("window open") : k}</span>`).join("")}<span>24 h</span><button class="lnk" data-act="hist-more" title="${tra("Open Home Assistant's History page")}">${tr("Show more")}</button></div>${pauses.length ? `
      <div class="lg">${tr("Off, window open: {0}", [pauses.join(", ")])}</div>` : ""}</div>`;
  }

  _stripSvg(states, fill, x, yTop, h, t1) {
    return states.map((st, i) => {
      const x0 = x(st[0]);
      const x1 = x(i + 1 < states.length ? states[i + 1][0] : t1);
      return fill[st[1]] && fill[st[1]] !== "transparent" ? `<rect x="${x0.toFixed(1)}" y="${yTop}" width="${Math.max(0.5, x1 - x0).toFixed(1)}" height="${h}" style="fill: ${fill[st[1]]}"/>` : "";
    }).join("");
  }

  // crosshair + values at the pointer, as on Home Assistant's history graphs (drawn directly, no re-render)
  _onHistMove(ev) {
    const svg = ev.target instanceof Element ? ev.target.closest(".hist svg") : null;
    const m = this._histMeta;
    if (!svg || !m) { this._histHide(); return; }
    const hist = svg.parentElement;
    const xh = svg.querySelector(".xh");
    const tip = hist.querySelector(".tip");
    const r = svg.getBoundingClientRect();
    const px = ((ev.clientX - r.left) / r.width) * m.W;
    if (px < m.L || px > m.W - m.R) { this._histHide(); return; }
    const t = m.t0 + ((px - m.L) / (m.W - m.L - m.R)) * (m.t1 - m.t0);
    const at = (pts) => { let v = null; for (const p of pts) { if (p[0] <= t) v = p[1]; else break; } return v; };
    xh.setAttribute("x1", px.toFixed(1)); xh.setAttribute("x2", px.toFixed(1)); xh.style.display = "";
    const dt = new Date(t);
    const st = at(m.states);
    tip.innerHTML = `<b>${tr(ZT_DAY_LABELS[(dt.getDay() + 6) % 7])} ${ztFmt(dt.getHours() * 60 + dt.getMinutes())}</b>${st && st !== "unknown" ? ` · ${ztEsc(st === "window" ? tr("window open") : st)}` : ""}<br>` +
      m.rows.map((row) => `${ztEsc(row.label)} ${ztT1(at(row.pts))}°`).join("<br>");
    tip.hidden = false;
    const frac = px / m.W;
    tip.style.left = frac < 0.6 ? `calc(${(frac * 100).toFixed(1)}% + 8px)` : "auto";
    tip.style.right = frac < 0.6 ? "auto" : `calc(${((1 - frac) * 100).toFixed(1)}% + 8px)`;
  }

  _histHide() {
    if (!this._box) return;
    const xh = this._box.querySelector(".hist .xh");
    const tip = this._box.querySelector(".hist .tip");
    if (xh) xh.style.display = "none";
    if (tip) tip.hidden = true;
  }

  _systemHistHtml(d, W, H, L, R, T, B) {
    const SH = 8; // the state strip above the time axis
    const all = d.series.flatMap((z) => z.pts.map((p) => p[1]));
    if (!all.length && !d.states.length) return `<div class="hist"><div class="muted">${tr("No history for the last 24 hours.")}</div></div>`;
    const lo = Math.floor((all.length ? Math.min(...all) : 18) - 0.5);
    const hi = Math.ceil((all.length ? Math.max(...all) : 22) + 0.5);
    const bottom = H - B - SH - 4;
    const x = (t) => L + ((t - d.t0) / (d.t1 - d.t0)) * (W - L - R);
    const y = (v) => T + (1 - (v - lo) / (hi - lo)) * (bottom - T);
    const yStep = hi - lo > 8 ? 2 : 1;
    let grid = "";
    for (let v = Math.ceil(lo / yStep) * yStep; v <= hi; v += yStep)
      grid += `<line class="ax" x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/><text x="${L - 4}" y="${(y(v) + 3).toFixed(1)}" text-anchor="end">${v}</text>`;
    const first = new Date(d.t0);
    first.setMinutes(0, 0, 0);
    first.setHours(Math.ceil((first.getHours() + 1) / 6) * 6);
    for (let t = first.getTime(); t < d.t1; t += 6 * 3600e3)
      grid += `<line class="ax" x1="${x(t).toFixed(1)}" x2="${x(t).toFixed(1)}" y1="${T}" y2="${bottom}"/><text x="${x(t).toFixed(1)}" y="${H - 4}" text-anchor="middle">${String(new Date(t).getHours()).padStart(2, "0")}:00</text>`;
    const fill = { heating: this._colors.heating, cooling: this._colors.cooling, drying: this._colors.drying, off: this._colors.away, unavailable: "transparent", unknown: "transparent" };
    const strip = this._stripSvg(d.states, fill, x, bottom + 4, SH, d.t1);
    this._histMeta = { W, L, R, t0: d.t0, t1: d.t1, states: d.states, rows: d.series.map((z) => ({ label: z.name, pts: z.pts })) };
    // one line per zone: told apart by the dash pattern and named in the legend (the text colour, so it works in any theme)
    const dashes = [""]; // solid lines
    // one colour per zone: Home Assistant's graph colours, with fallbacks
    const zcol = (i) => `var(--graph-color-${(i % 8) + 1}, ${["#4269d0", "#f4bd4a", "#ff725c", "#6cc5b0", "#a463f2", "#ff8ab7", "#9c6b4e", "#97bbf5"][i % 8]})`;
    const lines = d.series.map((z, i) => {
      const n = Math.max(1, Math.ceil(z.pts.length / 400));
      const pts = z.pts.filter((_, k) => k % n === 0 || k === z.pts.length - 1);
      return `<path class="room" style="stroke: ${zcol(i)}; stroke-width: 1.5" d="${pts.map((p, k) => `${k ? "L" : "M"}${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`).join(" ")}"><title>${ztEsc(z.name)}</title></path>`;
    }).join("");
    const seen = [...new Set(d.states.map((st) => st[1]))].filter((k) => fill[k] !== "transparent");
    return `<div class="hist">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${tra("Last 24 hours: what the system did and the room temperature of each zone")}">
        ${grid}${lines}${strip}
        <line class="xh" x1="0" x2="0" y1="${T}" y2="${bottom + 4 + SH}" style="display: none"/>
      </svg><div class="tip" hidden></div>
      <div class="lg">${d.series.map((z, i) => `<span><svg width="22" height="6" aria-hidden="true"><line x1="0" x2="22" y1="3" y2="3" style="stroke: ${zcol(i)}; stroke-width: 2.5; stroke-dasharray: ${dashes[i % dashes.length] || "none"}"/></svg> ${ztEsc(z.name)}</span>`).join("")}</div>
      <div class="lg">${seen.map((k) => `<span><i style="color: ${fill[k]}; border-top-width: 6px"></i>${k}</span>`).join("")}<span>24 h</span><button class="lnk" data-act="hist-more" title="${tra("Open Home Assistant's History page")}">${tr("Show more")}</button></div></div>`;
  }

  _fire(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  // inside a browser_mod popup: close it (handled in this browser only; ignored when there is no popup)
  // ------------------------------------------------------------------ the settings card in an overlay
  // The cards ship as a set: without a view path the cog opens the Atlantic Zone Control Settings card over the page.

  async _openSettings(replacePopup) {
    if (this._ov) return;
    if (!customElements.get("overkiz-atlantic-zone-control-settings-card")) { // both cards are in one file: only when this source file is loaded alone
      this._status = { error: true, text: tr("The Atlantic Zone Control Settings card is not loaded (install overkiz-atlantic-zone-control-cards.js).") };
      this._render(true);
      return;
    }
    let card;
    try {
      card = document.createElement("overkiz-atlantic-zone-control-settings-card");
      card.setConfig({ type: "custom:overkiz-atlantic-zone-control-settings-card", entity: this._mainId, ...(this._cfg.look ? { look: this._cfg.look } : {}) });
      card.hass = this._hass;
    } catch (err) {
      this._status = { error: true, text: tr("The settings card could not be opened: {0}", [(err && err.message) || err]) };
      this._render(true);
      return;
    }
    const ov = document.createElement("div");
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", tr("Atlantic Zone Control Settings"));
    ov.style.cssText = "position:fixed;inset:0;z-index:999;overflow:auto;box-sizing:border-box;padding:8px 8px 24px;"
      + "background:var(--primary-background-color,#111);color:var(--primary-text-color,#fff);"
      + "font-family:var(--mdc-typography-font-family,var(--ha-font-family-body,Roboto,Noto,sans-serif));";
    const inner = document.createElement("div");
    inner.style.cssText = "max-width:1400px;margin:0 auto;";
    const bar = document.createElement("div");
    bar.style.cssText = "display:flex;justify-content:flex-end;margin-bottom:8px;";
    const close = document.createElement("button");
    close.type = "button";
    close.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="fill:currentColor"><path d="${ZT_ICONS.cancel}"/></svg>${tr("Close")}`;
    close.style.cssText = "display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 16px;cursor:pointer;font:inherit;font-size:var(--ha-font-size-m,14px);"
      + "color:var(--primary-text-color,#fff);background:var(--card-background-color,#222);"
      + "border:1px solid var(--divider-color,#444);border-radius:9999px;";
    close.addEventListener("click", () => this._closeSettings());
    bar.appendChild(close);
    inner.appendChild(bar);
    inner.appendChild(card);
    ov.appendChild(inner);
    document.body.appendChild(ov);
    this._ov = ov;
    this._ovCard = card;
    // Escape closes it (after the settings card's own popups); so does the browser's / phone's back
    this._ovKey = (ev) => { if (ev.key === "Escape" && !(card._ovrOpen || card._tpOpen)) this._closeSettings(); };
    this._ovPop = () => this._closeSettings(true);
    document.addEventListener("keydown", this._ovKey);
    try { history.pushState({ ztSettings: true }, ""); window.addEventListener("popstate", this._ovPop); } catch (_) { /* no history step */ }
    close.focus();
    if (replacePopup && window.browser_mod && this._inDialog()) {
      // opened from a browser_mod popup (browser_mod is optional: without it nothing here changes): the popup is closed (it is above anything on the page) and the overlay replaces it. The card in the
      // popup is removed with it, so the overlay's card gets hass from the page instead of from this card.
      this._ovDetached = true;
      this._ovHassTick = setInterval(() => { const h = document.querySelector("home-assistant")?.hass; if (h) card.hass = h; }, 1000);
      this._closePopup();
    }
  }

  _closeSettings(fromBack) {
    clearInterval(this._ovHassTick);
    this._ovDetached = false;
    if (!this._ov) return;
    document.removeEventListener("keydown", this._ovKey);
    window.removeEventListener("popstate", this._ovPop);
    this._ov.remove();
    this._ov = null;
    this._ovCard = null;
    if (!fromBack && history.state && history.state.ztSettings) history.back(); // drop the history step added on opening
    this._render(true);
  }

  _closePopup() {
    this._fire("ll-custom", { browser_mod: { service: "browser_mod.close_popup", data: {} } });
  }

  _log(message) {
    return this._hass.callService("logbook", "log", { name: "Zone Control", message, entity_id: this._cfg.entity }).catch(() => {});
  }

  async _run(calls, checks) {
    if (this._busy || !calls.length) return;
    this._saving = true;
    const delay = Math.max(0, this._cfg.save_delay === undefined ? 2 : +this._cfg.save_delay || 0) * 1000;
    try {
      for (let i = 0; i < calls.length; i++) {
        const c = calls[i];
        this._status = { text: tr("Sending {0}{1}…", [c.label, calls.length > 1 ? ` (${i + 1}/${calls.length})` : ""]) };
        this._render(true);
        try {
          await this._hass.callService(c.domain, c.service, c.data);
        } catch (err) {
          const msg = (err && (err.message || err.code)) || err;
          this._status = { error: true, text: tr("Sending {0} failed: {1}. It was not applied.", [c.label, msg]) };
          this._e = {};
          this._log(`${c.desc} · failed in Home Assistant: ${msg}`);
          return;
        }
        this._log(`${c.desc} · sent from the thermostat card`);
        if (i < calls.length - 1) {
          // one request at a time: the next one only after the heating reports this one (a request sent while the previous
          // was still running failed with a transport error, Child1 2026-12-19 10:24)
          if (c.until) {
            const t0 = Date.now();
            while (!c.until() && Date.now() - t0 < ZT_STEP_TIMEOUT_S * 1000) await ztSleep(500);
            if (!c.until()) {
              this._status = { error: true, text: tr("The heating did not confirm {0} within {1} s. The rest was not sent; the card shows what it reports now.", [c.label, ZT_STEP_TIMEOUT_S]) };
              this._e = {};
              this._log(`${c.desc} · not confirmed, the following requests were not sent`);
              return;
            }
          }
          if (delay) await ztSleep(delay);
        }
      }
      // sent: keep showing the asked state and wait until the heating reports it
      this._status = { text: tr("Sent. Waiting for the heating to confirm…") };
      this._wait = { checks, onOff: calls.some((c) => c.onOff), timer: setTimeout(() => {
        this._endWait({ error: true, text: tr("The heating did not confirm within {0} s. The card shows what it reports now.", [ZT_CONFIRM_TIMEOUT_S]) });
        this._render(true);
      }, ZT_CONFIRM_TIMEOUT_S * 1000) };
    } finally {
      this._saving = false;
      this._render(true);
    }
  }

  _modeCall() {
    const e = this._e;
    const name = this._cfg.name || this._a.friendly_name || this._cfg.entity;
    if (!(this._hass.services.overkiz || {}).set_zone_settings) {
      this._status = { error: true, text: "Manual mode needs the overkiz.set_zone_settings action, which this Home Assistant does not have." };
      return null;
    }
    const data = { entity_id: this._cfg.entity };
    const parts = [];
    if (e.zmode !== undefined) { data.mode = e.zmode; parts.push(e.zmode === "manual" ? "manual mode" : "back to the schedule"); }
    if (e.man !== undefined) { data.manual_temperature = e.man; parts.push(`manual ${ztT1(e.man)}°`); }
    if (e.ovr !== undefined) { data.derogation_temperature = e.ovr; parts.push(`override ${ztT1(e.ovr)}°`); }
    if (e.ovr_end) { data.derogation = false; parts.push("override ended"); }
    return { label: tr("the mode"), domain: "overkiz", service: "set_zone_settings", data, desc: `${name}: ${parts.join(", ")}` };
  }

  _startOverrideCall() {
    const v = this._e.ovr;
    const name = this._cfg.name || this._a.friendly_name || this._cfg.entity;
    if (!(this._hass.services.overkiz || {}).set_zone_settings) {
      this._status = { error: true, text: "Manual mode needs the overkiz.set_zone_settings action, which this Home Assistant does not have." };
      return null;
    }
    return {
      label: tr("the override"), domain: "overkiz", service: "set_zone_settings", data: { entity_id: this._cfg.entity, derogation_temperature: v },
      desc: `${name}: override ${ztT1(v)}°`,
    };
  }

  _endOverrideCall() {
    const name = this._cfg.name || this._a.friendly_name || this._cfg.entity;
    const sw = this._ent("derogation");
    const call = sw
      ? { domain: "switch", service: "turn_off", data: { entity_id: sw } }
      : { domain: "overkiz", service: "set_zone_settings", data: { entity_id: this._cfg.entity, derogation: false } };
    return { ...call, label: tr("the return to the schedule"), desc: `${name}: override ended, back to the schedule` };
  }

  // zone on / off: heating and cooling of the zone, each through its switch (only the ones that differ are pending)
  _zoneCalls() {
    const e = this._e;
    const name = this._cfg.name || this._a.friendly_name || this._cfg.entity;
    const calls = [];
    const rest = { entity_id: this._cfg.entity }; // without the switch entities: through the local patch, in one request
    for (const [f, l] of [["heating_on", "heating"], ["cooling_on", "cooling"]]) {
      if (e[f] === undefined) continue;
      const ent = this._ent(f);
      if (ent) calls.push({ label: `${l} ${e[f] ? "on" : "off"}`, domain: "switch", service: e[f] ? "turn_on" : "turn_off", data: { entity_id: ent },
        desc: `${name}: ${l} ${e[f] ? "on" : "off"}`, onOff: e[f] === true, until: ((v) => () => this._dev(f) === v)(e[f]) });
      else rest[f] = e[f];
    }
    if (Object.keys(rest).length > 1)
      calls.push({ label: tr("the zone on/off"), domain: "overkiz", service: "set_zone_settings", data: rest, desc: `${name}: zone ${e.heating_on === false || e.cooling_on === false ? "off" : "on"}`, onOff: !(e.heating_on === false || e.cooling_on === false) });
    return calls;
  }
}

// Visual editor: plain inputs, the documented "config-changed" event.
const ZT_EDITOR_COLORS = [["heating", "Heating"], ["cooling", "Cooling"], ["drying", "Drying"], ["away", "Off / inactive"], ["error", "Error"]];

class ZoneThermostatCardEditor extends HTMLElement {
  setConfig(config) {
    this._cfg = { ...config };
    this._fill();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._fill();
  }

  connectedCallback() {
    if (this._root) return;
    this._root = this.attachShadow({ mode: "open" });
    this._root.innerHTML = `<style>
      :host { display: block; color: var(--primary-text-color); font-size: var(--ha-font-size-m, 14px); }
      .g { display: grid; grid-template-columns: minmax(110px, auto) minmax(0, 1fr); gap: var(--ha-space-2, 8px) var(--ha-space-3, 12px); align-items: center; }
      h4 { grid-column: 1 / -1; margin: var(--ha-space-3, 12px) 0 0; font-size: var(--ha-font-size-m, 14px); font-weight: 500; }
      label { color: var(--secondary-text-color); }
      input[type=text], input[type=number], select { font: inherit; color: var(--primary-text-color); background: var(--secondary-background-color, rgba(127,127,127,.12));
        border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-sm, 4px); padding: 6px 8px; min-height: 32px; box-sizing: border-box; width: 100%; }
      input:focus-visible { outline: 2px solid var(--ha-color-focus, var(--primary-color)); outline-offset: 2px; }
      .row { display: flex; gap: var(--ha-space-2, 8px); align-items: center; }
      input[type=color] { width: 40px; height: 32px; padding: 0; border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-sm, 4px); background: none; flex: none; }
      input[type=range] { flex: 1; }
      .hint { grid-column: 1 / -1; color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); }
      .ac { position: relative; }
      .sug { position: absolute; z-index: 10; left: 0; right: 0; top: calc(100% + 2px); max-height: 240px; overflow: auto; padding: 4px 0;
        background: var(--card-background-color, #fff); border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-md, 8px); box-shadow: 0 4px 14px rgba(0,0,0,.3); }
      .sug[hidden] { display: none; }
      .sug div { padding: 6px 10px; cursor: pointer; display: flex; gap: 8px; align-items: baseline; }
      .sug div.act, .sug div:hover { background: color-mix(in srgb, var(--primary-color) 18%, transparent); }
      .sug .id { color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); }
      .sug .none { color: var(--secondary-text-color); cursor: default; }
      mark { background: none; color: var(--primary-color); font-weight: 600; }
    </style>
    <div class="g">
      <label for="entity">${tr("Entity")}</label><div class="ac"><input type="text" id="entity" autocomplete="off" placeholder="${tra("climate.…")}"><div class="sug" hidden></div></div>
      <div class="hint">${tr("A zone of the Zone Control, or the zone control itself (then the card shows the system).")}</div>
      <label for="name">${tr("Name")}</label><input type="text" id="name" placeholder="${tra("All Zones / Zone: name")}">
      <label for="show_name">${tr("Show the name")}</label><div class="row"><input type="checkbox" id="show_name"></div>
      <label for="show_icons">${tr("Show the history icon")}</label><div class="row"><input type="checkbox" id="show_icons"></div>
      <label for="show_settings">${tr("Show the settings icon")}</label><div class="row"><input type="checkbox" id="show_settings"></div>
      <label for="look">${tr("Look")}</label><select id="look"><option value="">${tr("Standard")}</option><option value="material">${tr("Material (filled, no outlines)")}</option></select>
      <label for="zone_control_path">${tr("Settings view (optional)")}</label><input type="text" id="zone_control_path" placeholder="${tra("e.g. /lovelace/heating")}">
      <div class="hint">${tr("Empty: the settings icon opens the Atlantic Zone Control Settings card over this page. With a path, it opens that dashboard view instead: the part of the view's address after the host, for example /lovelace/heating or /my-dashboard/zone-control.")}</div>
      <label for="window_pause">${tr("Window pause entity (optional)")}</label><input type="text" id="window_pause" placeholder="${tra("e.g. input_text.window_pause")}">
      <div class="hint">${tr("An entity that is not empty (or on) while an automation of yours keeps the zone off because a window is open: the history shows these pauses.")}</div>
      <h4>${tr("Colours")}</h4>
      <div class="hint">${tr("A Home Assistant colour name (red, teal, deep-orange…) or a CSS colour. Empty = the theme's colour.")}</div>
      ${ZT_EDITOR_COLORS.map(([k, l]) => `<label for="c_${k}">${tr(l)}</label><div class="row"><input type="text" id="c_${k}" data-color="${k}" placeholder="${tra("theme")}"><input type="color" data-pick="${k}" aria-label="${tra("{0}: pick a colour", [l])}"></div>`).join("")}
      <label for="fill_strength">${tr("Colour strength")}</label><div class="row"><input type="range" id="fill_strength" min="20" max="100" step="5"><span id="fs"></span></div>
    </div>`;
    this._root.addEventListener("change", (ev) => this._onChange(ev));
    this._root.addEventListener("input", (ev) => {
      if (ev.target.id === "entity") this._suggest(ev.target);
      else if (ev.target.id === "fill_strength" || ev.target.dataset.pick) this._onChange(ev);
    });
    this._root.addEventListener("focusin", (ev) => { if (ev.target.id === "entity") this._suggest(ev.target); });
    this._root.addEventListener("focusout", (ev) => { if (ev.target.id === "entity") setTimeout(() => this._hideSug(ev.target), 150); });
    this._root.addEventListener("keydown", (ev) => this._key(ev));
    // mousedown (not click) so the pick happens before the field loses focus
    this._root.addEventListener("mousedown", (ev) => {
      const item = ev.target.closest && ev.target.closest(".sug div[data-id]");
      if (!item) return;
      ev.preventDefault();
      this._pick(item.closest(".ac").querySelector("input"), item.dataset.id);
    });
    this._fill();
  }

  _fill() {
    if (!this._root || !this._cfg) return;
    const c = this._cfg;
    const active = this._root.activeElement;
    const set = (id, v) => { const el = this._root.getElementById(id); if (el && el !== active) el.value = v ?? ""; };
    set("entity", c.entity);
    set("name", c.name);
    set("zone_control_path", c.zone_control_path);
    set("window_pause", c.window_pause);
    this._root.getElementById("show_name").checked = c.show_name !== false;
    this._root.getElementById("show_icons").checked = c.show_icons !== false;
    this._root.getElementById("show_settings").checked = c.show_settings !== false;
    this._root.getElementById("look").value = c.look === "material" ? "material" : "";
    for (const [k] of ZT_EDITOR_COLORS) {
      const v = (c.colors || {})[k] || "";
      set(`c_${k}`, v);
      const pick = this._root.querySelector(`[data-pick="${k}"]`);
      if (pick !== active) pick.value = this._hex(ztColor(v) || ZT_COLORS[k]);
    }
    const fs = Number.isFinite(Number(c.fill_strength)) && c.fill_strength !== undefined && c.fill_strength !== "" ? Number(c.fill_strength) : 100;
    set("fill_strength", fs);
    this._root.getElementById("fs").textContent = `${fs} %`;
  }

  // ---- entity suggestions (zones and the zone control first, then the other climates)

  _candidates() {
    const st = this._hass ? this._hass.states : {};
    const mine = (e) => st[e].attributes.active_heating_time_program !== undefined || st[e].attributes.zones_number !== undefined;
    return Object.keys(st).filter((e) => e.startsWith("climate."))
      .map((e) => ({ id: e, name: st[e].attributes.friendly_name || "", pref: mine(e) }))
      .sort((a, b) => (b.pref - a.pref) || a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
  }

  _suggest(input) {
    const box = input.parentElement.querySelector(".sug");
    const q = input.value.trim().toLowerCase();
    const all = this._candidates();
    // a field that holds exactly an entity id shows everything (so it can be changed)
    const exact = all.some((c) => c.id === input.value.trim());
    const list = (q && !exact ? all.filter((c) => c.id.includes(q) || c.name.toLowerCase().includes(q)) : all).slice(0, 30);
    const hl = (t) => {
      if (!q || exact) return ztEsc(t);
      const i = t.toLowerCase().indexOf(q);
      return i < 0 ? ztEsc(t) : ztEsc(t.slice(0, i)) + "<mark>" + ztEsc(t.slice(i, i + q.length)) + "</mark>" + ztEsc(t.slice(i + q.length));
    };
    input._sug = list;
    input._act = list.length ? 0 : -1;
    box.innerHTML = list.length
      ? list.map((c, i) => `<div data-id="${ztEsc(c.id)}" class="${i === 0 ? "act" : ""}"><span>${hl(c.name || c.id)}</span><span class="id">${hl(c.id)}</span></div>`).join("")
      : `<div class="none">${tr("No matching climate entity")}</div>`;
    box.hidden = false;
  }

  _hideSug(input) {
    const box = input.parentElement.querySelector(".sug");
    if (box) box.hidden = true;
  }

  _key(ev) {
    const input = ev.target;
    if (input.id !== "entity") return;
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
    input.value = id;
    this._cfg = { ...this._cfg, entity: id };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._cfg }, bubbles: true, composed: true }));
  }

  // a colour (theme variable, HA colour name, CSS colour) as #rrggbb for the colour box
  _hex(css) {
    if (!this._probe) { this._probe = document.createElement("span"); this._probe.style.display = "none"; this._root.appendChild(this._probe); }
    const read = (c) => { this._probe.style.color = ""; this._probe.style.color = c; return (getComputedStyle(this._probe).color.match(/[\d.]+/g) || []).map(Number); };
    const m = read(css);
    if (m.length < 3) return "#808080";
    // a half-transparent theme colour: as it looks on the card
    const a = m.length > 3 ? m[3] : 1;
    const bg = a < 1 ? read("var(--card-background-color, #ffffff)") : [0, 0, 0];
    return "#" + m.slice(0, 3).map((n, i) => Math.round(n * a + (bg[i] ?? 0) * (1 - a)).toString(16).padStart(2, "0")).join("");
  }

  _onChange(ev) {
    const t = ev.target;
    const cfg = { ...this._cfg };
    const put = (k, v, dflt) => { if (v === "" || v === undefined || v === dflt) delete cfg[k]; else cfg[k] = v; };
    if (t.dataset.color || t.dataset.pick) {
      const k = t.dataset.color || t.dataset.pick;
      const colors = { ...(cfg.colors || {}) };
      const v = t.value.trim();
      if (v) colors[k] = v; else delete colors[k];
      if (Object.keys(colors).length) cfg.colors = colors; else delete cfg.colors;
    } else if (t.id === "entity") { if (!t.value.trim()) return; cfg.entity = t.value.trim(); }
    else if (t.id === "name") put("name", t.value.trim());
    else if (t.id === "zone_control_path") put("zone_control_path", t.value.trim());
    else if (t.id === "window_pause") put("window_pause", t.value.trim());
    else if (t.id === "show_name") put("show_name", t.checked, true);
    else if (t.id === "show_icons") put("show_icons", t.checked, true);
    else if (t.id === "show_settings") put("show_settings", t.checked, true);
    else if (t.id === "look") put("look", t.value);
    else if (t.id === "fill_strength") put("fill_strength", Number(t.value), 100);
    else return;
    this._cfg = cfg;
    this._fill();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
  }
}

if (!customElements.get("overkiz-atlantic-zone-control-thermostat-card-editor")) customElements.define("overkiz-atlantic-zone-control-thermostat-card-editor", ZoneThermostatCardEditor);
if (!customElements.get("overkiz-atlantic-zone-control-thermostat-card")) customElements.define("overkiz-atlantic-zone-control-thermostat-card", ZoneThermostatCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "overkiz-atlantic-zone-control-thermostat-card"))
  window.customCards.push({
    type: "overkiz-atlantic-zone-control-thermostat-card",
    name: "Atlantic Zone Control Thermostat",
    description: "Atlantic Pass APC Zone Control (Overkiz integration): thermostat dial for one zone (real target, Schedule | Manual | Off) or, with the zone control itself, the system mode and all zones.",
    preview: true,
    // offered in the card picker for a zone of the Zone Control and for the zone control itself ("All Zones")
    getEntitySuggestion: (hass, entityId) => {
      const st = entityId && entityId.startsWith("climate.") && hass && hass.states[entityId];
      const a = st && st.attributes;
      if (!a || (a.active_heating_time_program === undefined && a.zones_number === undefined)) return null;
      return { config: { type: "custom:overkiz-atlantic-zone-control-thermostat-card", entity: entityId } };
    },
  });
console.info(`%c overkiz-atlantic-zone-control-thermostat-card %c v${ZT_VERSION} `, "background:#ff8100;color:#fff", "background:#444;color:#fff");
