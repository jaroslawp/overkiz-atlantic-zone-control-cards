/*
 * Translations for both cards. Every text the cards show goes through tr("English text", [values]) (tra() for HTML
 * attributes): the English text is the key, {0} {1} … stand for the values. A language without a translation for a text
 * shows the English one.
 *
 * Language = the one chosen in the Home Assistant user profile. Translations come from, in this order:
 *   1. window.overkizAtlanticZoneControlCardsTranslations = { fr: { "Schedule": "Programme", … } }   (set by your own script)
 *   2. the files translations/<language>.json of this project, built into this file by build.sh
 * translations/en.json lists every text (written by build.sh): copy it to <language>.json and replace the values.
 */
// texts that reach tr() through a variable (day names, kinds…): listed here so build.sh puts them into translations/en.json
const OAZC_VARIABLE_TEXTS = /*EXTRA*/["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Comfort", "Eco", "Manual", "Holiday", "comfort", "eco", "manual", "holiday", "off", "on", "Heating", "Cooling", "Off / inactive", "Error", "heating", "cooling", "dry", "drying", "Drying", "override"]/*END-EXTRA*/;
const OAZC_TRANSLATIONS = /*TRANSLATIONS*/{}/*END*/;
let oazcLang = "en";
let oazcDecimal = ".";
let oazcDateFormat = "language";
function oazcSetLanguage(hass) {
  const loc = (hass && hass.locale) || {};
  const l = loc.language || (hass && hass.language);
  if (l) oazcLang = String(l);
  // decimal separator and date order: the user's Home Assistant profile settings (number format, date format)
  const nf = loc.number_format || "language";
  try {
    oazcDecimal = nf === "decimal_comma" || nf === "space_comma" ? ","
      : nf === "comma_decimal" || nf === "quote_decimal" || nf === "none" ? "."
      : new Intl.NumberFormat(nf === "system" ? undefined : oazcLang).format(1.5).replace(/[0-9]/g, "") || ".";
  } catch (_) { oazcDecimal = "."; }
  oazcDateFormat = loc.date_format || "language";
}
// a temperature with one decimal ("–" when there is none)
function oazcTemp(v) { return v === null || v === undefined ? "–" : (+v).toFixed(1).replace(".", oazcDecimal); }
// a date "YYYY-MM-DD" in the profile's date format
function oazcDate(ymd) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || "");
  if (!m) return "";
  const [, y, mo, d] = m;
  if (oazcDateFormat === "DMY") return `${d}/${mo}/${y}`;
  if (oazcDateFormat === "MDY") return `${mo}/${d}/${y}`;
  if (oazcDateFormat === "YMD") return `${y}-${mo}-${d}`;
  try {
    return new Date(+y, +mo - 1, +d).toLocaleDateString(oazcDateFormat === "system" ? undefined : oazcLang, { year: "numeric", month: "2-digit", day: "2-digit" });
  } catch (_) { return ymd; }
}
function oazcLookup(text) {
  if (window.overkizAtlanticZoneControlCardsPseudo) return `⟦${text}⟧`; // test aid: shows what is (not) translatable
  const own = window.overkizAtlanticZoneControlCardsTranslations || {};
  for (const lang of [oazcLang, oazcLang.split("-")[0]])
    for (const set of [own, OAZC_TRANSLATIONS]) {
      const t = set[lang] && set[lang][text];
      if (typeof t === "string" && t) return t;
    }
  return text;
}
function oazcFill(t, vars) { return vars ? t.replace(/\{(\d+)\}/g, (m, i) => (vars[i] === undefined || vars[i] === null ? "" : vars[i])) : t; }
function tr(text, vars) { return oazcFill(oazcLookup(text), vars); }
// for an HTML attribute value: the translated text is escaped, the values are inserted as they are
function tra(text, vars) {
  return oazcFill(oazcLookup(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), vars);
}
