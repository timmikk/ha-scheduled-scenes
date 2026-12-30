# ha-scheduled-scenes

Dynamic scheduled scenes and circadian lighting for Home Assistant.

Home Assistant custom integration. Development happens on
[git.clo.dy.fi/timo/ha-scheduled-scenes](https://git.clo.dy.fi/timo/ha-scheduled-scenes);
the public GitHub mirror at
[timmikk/ha-scheduled-scenes](https://github.com/timmikk/ha-scheduled-scenes) is
HACS-installable. See `info.md` for install/rollback instructions.

## Features

- **Continuous Circadian & Schedule Interpolation**: Seamlessly interpolates brightness and color temperature (Kelvin) between defined time checkpoints across 24 hours.
- **Unified Virtual Room Light Entity**: Control the entire room as a standard Home Assistant `light` entity (`light.<room>_lights`) with On/Off, brightness percentage, and manual color temperature adjustments. Toggling ON restores automated circadian transitions; moving brightness or color temperature sliders engages smooth manual override.
- **Schedule Brightness Offset**: Nudge 24-hour scheduled brightness levels up or down (`-50%` to `+50%`) via a slider (`number.<room>_brightness_offset`) without breaking continuous automated transitions.
- **Interactive Brightness Stepping & Manual Override**: Increase or decrease room brightness in discrete steps (e.g. +10% / -10%) via wall buttons, remotes, or automations. Setting manual brightness suspends automated schedule transitions so periodic updates don't revert user adjustments.
- **Native Zigbee2MQTT Wall-Switch & Remote Bindings**: Bind physical Zigbee2MQTT switches directly to room programs with built-in device profiles (`hue_dimmer`, `ikea_styrbar`, `ikea_2button`, `ikea_5button`, `custom`), dual Z2M 1.x / 2.0+ topic support, smooth hold-dimming with a configurable minimum brightness floor (`min_hold_brightness`), and opt-in companion-room controls.
- **Start Brightness Estimation**: When brightness stepping is triggered, the integration estimates the room's current brightness level by inspecting active physical light states and inverting brightness curves, preventing abrupt jumps or wrong-direction stepping.
- **Room Brightness Distribution Curves**: Define non-linear light distribution across room brightness levels (e.g. mood lights at 100% while ceiling downlights are only at 30% when room brightness is 50%).
- **Dim-to-Warm Synergy**: Brightness adjustments automatically evaluate each fixture's configured dim-to-warm curve, smoothly warming or cooling the room as it dims or brightens. When dim-to-warm is disabled, brightness adjustments preserve the active scheduled color temperature.
- **Status & Diagnostic Entities**: Complete suite of entities per room program for operational mode, live room brightness, command history, curve usage, and problem monitoring.
- **Unified Device Grouping**: Automatically groups all lights, switches, sliders, sensors, and diagnostic binary sensors into a clean Home Assistant Device per room.
- **Midnight Wrapping**: Full mathematical support for schedules crossing midnight (e.g. 23:00 to 07:00).
- **Per-Light Overrides**: Override brightness or color temperature for specific lights within a multi-light room program.
- **Smart Light Automation**: Automatically adapts transitions when lights are turned on or off.
- **Two-Tier Configuration**: Configure effortlessly via YAML under `scheduled_scenes:` or directly via the Home Assistant UI / Config Flow.
- **Domain Services**: Provides `scheduled_scenes.turn_on`, `turn_off`, `enable`, `disable`, `adjust_brightness`, `step_brightness`, `resume_schedule`, and `reload`, plus legacy alias services (`<name>_adjust_brightness`, etc.).

## Control, Status & Diagnostic Entities

Each configured room program registers a Home Assistant Device grouping the following entities:

| Entity | Platform | ID Pattern | Description |
|--------|----------|------------|-------------|
| **Room Lights** | `light` | `light.<room>_lights` | Primary room light control: On/Off, Brightness slider, and Color Temperature override. Toggling ON restores automated schedule; moving sliders engages manual override. |
| **Brightness Offset** | `number` | `number.<room>_brightness_offset` | Schedule brightness offset slider (`-50%` to `+50%`) shifting baseline room brightness without leaving `auto` mode. |
| **Schedule Switch** | `switch` | `switch.schedule_<room>` | Enable or disable automated schedule transitions for the room. |
| **Schedule Phase** | `sensor` | `sensor.<room>_schedule_phase` | Current active schedule interval (`HH:MM-HH:MM` or `idle`), with start/end brightness and Kelvin in attributes. |
| **Current Mode** | `sensor` | `sensor.<room>_mode` | Operational mode: `off` (disabled manually), `auto-off` (lights off/standby), `auto` (schedule actively driving lights), or `manual` (manual brightness override active). |
| **Current Room Brightness** | `sensor` | `sensor.<room>_current_brightness` | Live overall room brightness percentage (`0-100%`), evaluated from manual overrides, inverted room curves, or schedule transitions. |
| **Last Command** | `sensor` *(diagnostic)* | `sensor.<room>_last_command` | Last command or trigger dispatched (`turn on`, `turn off`, `auto on`, `auto off`, `set brightness`, `step brightness`, `resume schedule`, `enable`, `disable`, `periodic update`), with execution timestamp and parameters in attributes. |
| **Dim-to-Warm In Use** | `binary_sensor` *(diagnostic)* | `binary_sensor.<room>_dim_to_warm_in_use` | `on` if dim-to-warm curves are configured, listing configured curves, assigned light entities, and currently active fixtures in attributes. |
| **Brightness Curve In Use** | `binary_sensor` *(diagnostic)* | `binary_sensor.<room>_brightness_curve_in_use` | `on` if room brightness distribution curves are configured, exposing mapped curves and fixtures in attributes. |
| **Problem State** | `binary_sensor` *(diagnostic, problem)* | `binary_sensor.<room>_problem` | `on` if missing or unavailable light entities, invalid schedules, or runtime service failures occur, exposing unavailable entity IDs and error logs in attributes. |

## Configuration

### Option 1: YAML

#### Basic Schedule (Explicit Brightness & Color Temp)

Add to your `configuration.yaml`:

```yaml
scheduled_scenes:
  - name: study
    lights:
      - light.desk_lamp
      - light.ceiling_light
    transition_time: 120
    transition_interval: 120
    schedule:
      - time: "07:00"
        brightness: 40
        temp: 2700
      - time: "09:00"
        brightness: 100
        temp: 4500
      - time: "18:00"
        brightness: 80
        temp: 3500
      - time: "22:30"
        brightness: 20
        temp: 2200
```

#### Dim-to-Warm Curves & Room Brightness Distribution

Define shared curves once by light model or entity group. When schedule steps specify `brightness` without `temp`, any entity mapped to a curve derives its color temperature automatically via piecewise linear interpolation along that curve:

```yaml
scheduled_scenes:
  curves:
    warm_glow_spots:
      lights:
        - light.kitchen_spot_1
        - light.kitchen_spot_2
        - light.hallway_spot_1
      curve:
        - brightness: 1
          temp: 2200
        - brightness: 50
          temp: 2700
        - brightness: 100
          temp: 4000
    ambient_led_strip:
      lights:
        - light.living_room_cove
      curve:
        - [1, 2000]
        - [50, 2600]
        - [100, 3500]

  # Optional room brightness curves mapping overall room % to individual fixtures
  brightness_curves:
    living_room_accent:
      lights:
        - light.living_room_cove
      points:
        - [0, 0]
        - [50, 100]    # Mood light is at 100% when room is at 50%
        - [100, 100]
    living_room_main:
      lights:
        - light.living_room_ceiling
      points:
        - [0, 0]
        - [30, 0]      # Ceiling stays off below 30% room brightness
        - [50, 30]     # Ceiling is at 30% when room is at 50%
        - [100, 100]

  programs:
    - name: living_room
      lights:
        - light.living_room_cove
        - light.living_room_ceiling
      schedule:
        - time: "07:00"
          brightness: 30
        - time: "13:00"
          brightness: 80
        - time: "21:00"
          brightness: 40
```

Curve checkpoints support both dictionary mappings (`[{brightness: 1, temp: 2200}, ...]`) and compact coordinate pairs (`[[1, 2200], [100, 4000]]`). Curves can also be defined directly inside individual room programs under `curves:` and `brightness_curves:`.

### Interactive Brightness Control & Wall Buttons

Use `scheduled_scenes.adjust_brightness` (or `scheduled_scenes.step_brightness`) to adjust brightness in steps or set an absolute target.

#### Service Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `entity_id` | string | Target scheduled scene switch (e.g. `switch.schedule_living_room`). |
| `step` | int | Relative brightness change percentage (e.g. `+10` or `-10`). |
| `brightness` | int | Optional absolute target room brightness percentage (`0-100%`). Setting `0` turns lights off. |
| `transition` | float | Optional transition time in seconds (defaults to `transition_time_on`, typically 0.3s). |

#### Native Zigbee2MQTT Switch Bindings (`z2m_switches`)

Instead of writing separate automations or blueprints for each physical remote, you can bind Zigbee2MQTT switches directly under a room program using `z2m_switches`.

The integration subscribes to both `<topic>/action` (Z2M 2.0+ plain-text actions) and `<topic>` (Z2M 1.x JSON `action` field) with 50 ms deduplication, smooth hold-ramping (`0.35 s` ticks with a `6.0 s` dropped-release watchdog), and optional companion-room controls. MQTT remains optional — installations without MQTT continue running normally, while rooms with `z2m_switches` surface missing-MQTT diagnostics on `binary_sensor.<room>_problem`.

```yaml
scheduled_scenes:
  programs:
    - name: living_room
      lights:
        - light.living_room_cove
        - light.living_room_ceiling
      z2m_switches:
        - topic: zigbee2mqtt/living_room_dimmer
          profile: hue_dimmer
          name: Living Room Wall Dimmer
          step: 10
          hold_rate: 20
          min_hold_brightness: 1      # 0-20%; 0% turns lights off on full dim-down
          companion_programs:         # Optional; omit/empty to keep actions room-local
            - kitchen
          actions:                    # Optional per-action overrides
            up_press: step_up
      schedule:
        - time: "07:00"
          brightness: 30
        - time: "21:00"
          brightness: 40
```

| Field | Default | Description |
|-------|---------|-------------|
| `topic` | *(required)* | Base Zigbee2MQTT MQTT topic (e.g. `zigbee2mqtt/living_room_dimmer`) or explicit `/action` topic. Wildcards (`+`, `#`) and control characters are rejected. |
| `profile` | `custom` | Built-in action map: `hue_dimmer`, `ikea_styrbar`, `ikea_2button`, `ikea_5button`, or `custom`. |
| `step` | `10` | Discrete click brightness step (`1–50%`). |
| `hold_rate` | `20` | Smooth hold-dimming speed (`5–50 %/s`). |
| `min_hold_brightness` | `1` | Hold dim-down floor (`0–20%`). Default `1%` stops at minimum brightness without turning off; set `0` to turn lights off when held to zero. |
| `companion_programs` | `[]` | Optional sibling room names (or `switch.schedule_<room>` IDs) controlled by `*_with_companions` long-press operations. |
| `actions` | `{}` | Optional map of Z2M action tokens to canonical operations (`turn_on`, `turn_off`, `toggle`, `resume_schedule`, `step_up`, `step_down`, `hold_up`, `hold_down`, `hold_stop`, `turn_on_with_companions`, `turn_off_with_companions`, `toggle_with_companions`, `ignore`). |

Built-in profiles:
- **`hue_dimmer`** (`RWL020`/`RWL021`/`RWL022`): `on_press`/`off_press` on/off, `on_hold`/`off_hold` on/off with companions, `up_press`/`down_press` step, `up_hold`/`down_hold` smooth ramp, `*_release` stop.
- **`ikea_styrbar`** (`E2001`/`E2002`): `on`/`off`, `brightness_move_up`/`down` smooth ramp, `brightness_stop` stop, `arrow_right_click`/`arrow_left_click` step up/down (arrow holds default to `ignore`; opt in via `actions` overrides).
- **`ikea_2button`** (`E1743`/`E2201`/`RODRET`): `on`/`off`, `brightness_move_up`/`down` smooth ramp, `brightness_stop` stop.
- **`ikea_5button`** (`E1524`/`E1810`): `toggle`, `toggle_hold` toggle with companions, `brightness_up_click`/`down_click` step, `brightness_up_hold`/`down_hold` smooth ramp, `arrow_right_click` resume schedule.
- **`custom`**: Uses only explicit `actions` overrides.

In the **Scheduled Scenes Studio**, use **+ Add Z2M Switch** inside the room header card to discover Zigbee2MQTT switches from Home Assistant (with auto-inferred profiles) or enter an MQTT topic manually, tune `min_hold_brightness` and companion rooms, and sync bidirectionally with YAML.

#### Automation Example: Zigbee Remote Button

```yaml
automation:
  - alias: "Living Room Remote - Brightness Up"
    trigger:
      - platform: device
        domain: mqtt
        device_id: <your_device_id>
        type: action
        subtype: brightness_move_up
    action:
      - service: scheduled_scenes.adjust_brightness
        target:
          entity_id: switch.schedule_living_room
        data:
          step: 10
          transition: 0.3

  - alias: "Living Room Remote - Brightness Down"
    trigger:
      - platform: device
        domain: mqtt
        device_id: <your_device_id>
        type: action
        subtype: brightness_move_down
    action:
      - service: scheduled_scenes.adjust_brightness
        target:
          entity_id: switch.schedule_living_room
        data:
          step: -10
          transition: 0.3

  - alias: "Living Room Remote - Resume Automated Schedule"
    trigger:
      - platform: device
        domain: mqtt
        device_id: <your_device_id>
        type: action
        subtype: arrow_right_click
    action:
      - service: scheduled_scenes.resume_schedule
        target:
          entity_id: switch.schedule_living_room
```

### Option 2: Home Assistant UI / Config Flow

1. Go to **Settings** -> **Devices & Services** -> **Add Integration**.
2. Search for **Dynamic scheduled scenes**.
3. Fill in the program name, select light entities from the dropdown, and paste or customize your YAML schedule (and optional curves).
4. Future adjustments can be made anytime by clicking **Configure** on the integration card.

### Scheduled Scenes Sidebar Studio

The integration also provides an admin-only **Scheduled Scenes** sidebar panel
when its bundled Studio frontend is installed. Open it from the Home Assistant
sidebar to edit live light assignments, schedules, and shared curves. Use
**Apply to Home Assistant** to validate and save the complete set of Studio
programs; the integration reloads changed programs so the runtime immediately
uses the new configuration. The panel reads Home Assistant light entities and
area assignments from the active Home Assistant connection. The sidebar waits
for its authenticated connection and real data; errors can be retried without
loading demo data. The standalone development server uses demo data only.

For development or packaging, build the panel assets from `web/` with
`pnpm build:ha`. The command outputs the HACS-distributed files to
`custom_components/scheduled_scenes/frontend/dist/`.

## Development

- Component code lives in `custom_components/scheduled_scenes/`.
- Tests: `pytest` (uses `pytest-homeassistant-custom-component`).
- CI: `.forgejo/workflows/ci.yml` runs `hassfest` + `hacs/action` + pytest.
- Release: tag `vX.Y.Z` on Forgejo -> mirror syncs -> GitHub Actions creates release assets.

## Secrets policy

This repo is **public**. Never commit tokens, passwords, or personal data.
Home Assistant fills those at runtime from `configuration.yaml`, config-flow
options, or `secrets.yaml` on the host - none of that touches this repo.
