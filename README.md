# Overkiz Atlantic Zone Control cards

> **Requirements.** These cards need Zone Control support in the Overkiz integration that is not in Home Assistant yet. It
> is proposed in five pull requests to Home Assistant core:
>
> - [#198991](https://github.com/home-assistant/core/pull/198991): program selects, comfort / eco temperature numbers
> - [#199004](https://github.com/home-assistant/core/pull/199004): HVAC mode as one execution
> - [#199031](https://github.com/home-assistant/core/pull/199031): heating, cooling and override switches
> - [#199104](https://github.com/home-assistant/core/pull/199104): time program actions
> - [#199112](https://github.com/home-assistant/core/pull/199112): absence actions
>
> Until they are merged and released, a patched copy of the Overkiz integration with all of it is available at
> [jaroslawp/ha-overkiz-atlantic-zone-control](https://github.com/jaroslawp/ha-overkiz-atlantic-zone-control).
>
> More pull requests will follow once these five are reviewed: the cards also use parts of the patched copy that are
> not proposed yet (the `overkiz.set_zone_settings` action, which sends a zone's settings, its Schedule / Manual mode and
> an override in one request, and the zone attributes). Until those are in Home Assistant, the patched copy is needed
> for the Manual mode, the holiday and the one-request saves.

Two Home Assistant dashboard cards for the Atlantic Pass APC Zone Control (Overkiz integration), shipped as one file,
`overkiz-atlantic-zone-control-cards.js`.

| Card | Type | For |
|---|---|---|
| Atlantic Zone Control Settings | `custom:overkiz-atlantic-zone-control-settings-card` | all zones: schedules, comfort / eco temperatures, mode, holiday, activity |
| Atlantic Zone Control Thermostat | `custom:overkiz-atlantic-zone-control-thermostat-card` | one zone, or the whole system ("All Zones") |

## Screenshots

Home Assistant's default light theme.

| All Zones thermostat | Zone thermostat |
|---|---|
| ![All Zones thermostat card](screenshots/thermostat-all-zones.png) | ![Zone thermostat card](screenshots/thermostat-zone.png) |

Settings card:

![Atlantic Zone Control Settings card](screenshots/settings.png)

## Requirements

They need the Zone Control entities and actions of the patched Overkiz integration (zone numbers / selects / switches,
`overkiz.get_time_programs`, `overkiz.set_time_program`, `overkiz.set_absence`, …); with the stock integration most
controls have nothing to talk to.

## Install

[![Open your Home Assistant instance and open this repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=jaroslawp&repository=overkiz-atlantic-zone-control-cards&category=plugin)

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
`zone_control_path`, `window_pause` (thermostat card of a zone: an entity that is not empty / `on` while your own automation keeps
the zone off because a window is open; the history then shows these pauses and their times).

Theme variables: `--overkiz-atlantic-zone-control-{heating,cooling,drying,pending,sent,error,away,now,window}-color`.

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
