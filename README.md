# Overkiz Atlantic Zone Control cards

Two Home Assistant dashboard cards for the Atlantic Pass APC Zone Control (Overkiz integration), shipped as one file,
`overkiz-atlantic-zone-control-cards.js`.

| Card | Type | For |
|---|---|---|
| Atlantic Zone Control Settings | `custom:overkiz-atlantic-zone-control-settings-card` | all zones: schedules, comfort / eco temperatures, mode, holiday, activity |
| Atlantic Zone Control Thermostat | `custom:overkiz-atlantic-zone-control-thermostat-card` | one zone, or the whole system ("All Zones") |

They need the Zone Control entities and actions of the patched Overkiz integration (zone numbers / selects / switches,
`overkiz.get_time_programs`, `overkiz.set_time_program`, `overkiz.set_absence`, …); with the stock integration most
controls have nothing to talk to.

## Install

With HACS: add this repository as a custom repository of type "Dashboard" and download it; HACS puts the file in
`/config/www/community/overkiz-atlantic-zone-control-cards/` and adds the resource. (HACS only works with public
repositories.)

By hand: copy `overkiz-atlantic-zone-control-cards.js` to `/config/www/community/overkiz-atlantic-zone-control-cards/` and add
ONE dashboard resource (JavaScript module):

    /local/community/overkiz-atlantic-zone-control-cards/overkiz-atlantic-zone-control-cards.js?v=1

Change the `?v=` number after every update: Home Assistant's service worker keeps what a URL first returned.

## Use

    type: custom:overkiz-atlantic-zone-control-settings-card
    entity: climate.zone_control

    type: custom:overkiz-atlantic-zone-control-thermostat-card
    entity: climate.zone_control_living      # a zone, or the zone control for "All Zones"

Both cards have a visual editor and offer themselves in "Add to dashboard → By entity". Options include `zones`, `title`,
`colors`, `look: material` (filled controls without outlines), `save_delay`, `default_view`, `show_settings`,
`zone_control_path`.

Theme variables: `--overkiz-atlantic-zone-control-{heating,cooling,pending,sent,error,away,now}-color`.

Nothing is sent to the heating before Apply is pressed. The Atlantic cloud is strictly rate limited: each Apply is one
request per changed schedule / zone / holiday.

## Build

Edit `src/*.js`, then run `./build.sh` (needs python3 and node). It writes `translations/en.json` (every text of the
cards), embeds the other `translations/<lang>.json` and joins everything into the distributed file.

## Translations

English is the key. Copy `translations/en.json` to `translations/<lang>.json`, translate the values, run `./build.sh`.
French and Polish are included (not yet reviewed by a native reader). Without rebuilding, a dashboard can also set
`window.overkizAtlanticZoneControlCardsTranslations = { de: { "English text": "…" } }`.

## Licence

MIT, see `LICENSE`.
