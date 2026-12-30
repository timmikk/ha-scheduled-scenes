# Task: native Zigbee2MQTT button bindings

**Task:** #19
**Status:** done
**Type:** feature
**Complexity:** large
**Mode:** auto
**Priority:** high
**Category:** Features
**Summary:** Add native Zigbee2MQTT wall-switch and remote bindings with device profiles, configurable hold-dimming, optional companion-room controls, and Sidebar Studio configuration
**Host:** all
**Created:** 2026-12-29
**Completed:** 2026-12-30

## Context

`ha-scheduled-scenes` currently manages circadian schedules, dim-to-warm curves, brightness distribution curves, and room entities inside one integration and its Home Assistant Sidebar Studio, but physical Zigbee2MQTT wall switches and remotes still require external YAML blueprints, automations, or third-party flow engines to invoke `scheduled_scenes.*` services.

External automation glue also introduces two recurring pain points:

1. **Button-hold physics:** Different Zigbee remotes emit different hold sequences. For example, IKEA STYRBAR (`E2001`/`E2002`) and IKEA 2-button dimmers (`E1743`/`E2201`) emit `brightness_move_up` once on hold start and `brightness_stop` on release, whereas Philips Hue Dimmer switches (`RWL020`/`RWL021`/`RWL022`) emit `up_press` followed by repeated `up_hold` events until `up_hold_release`. Continuous smooth ramping, safe release-drop cutoffs, and companion-room hold debouncing are brittle to express in YAML blueprints.
2. **Zigbee2MQTT 1.x and 2.0+ compatibility:** Zigbee2MQTT 2.0 removed `action` from the root JSON state payload (`<base_topic>/<device>`) by default while continuing to publish plain-text action tokens to `<base_topic>/<device>/action` when Home Assistant discovery is enabled.

This task adds first-class Zigbee2MQTT switch bindings directly inside `ha-scheduled-scenes`:

1. **Declarative Per-Program `z2m_switches` Model:** Optional list of switch bindings per room program with strict MQTT topic validation (rejecting wildcards `+`/`#` and control characters), built-in profiles (`hue_dimmer`, `ikea_styrbar`, `ikea_2button`, `ikea_5button`, `custom`), per-action overrides, configurable discrete `step`, configurable smooth `hold_rate`, configurable `min_hold_brightness` floor (default `1%`, range `0–20%`), and strictly opt-in `companion_programs`.
2. **Dual Z2M 1.x / 2.0+ MQTT Runtime Engine (`z2m.py`):** Subscribes to both `<topic>/action` (plain text) and `<topic>` (JSON `action` field) with 50 ms monotonic deduplication per `(topic, action)` so both Z2M 1.x and 2.0+ work seamlessly without double-firing.
3. **Zigbee-Friendly Hold-Ramping & Companion Debouncing:** Smooth async ramp loop at `0.35 s` ticks with matching light transitions (avoiding Zigbee coordinator saturation in multi-fixture rooms), bounded by a configurable `min_hold_brightness` floor (`0–20%`, default `1%`) and a `6.0 s` safety watchdog in case a Zigbee release packet drops.
4. **WebSocket Switch Discovery & Sidebar Studio UI (`RoomSwitchManager.vue`):** Admin WebSocket command listing Home Assistant MQTT/Z2M switch devices (excluding bulbs, plugs, routers, and sensors) with auto-inferred profiles, integrated into the Studio Room header card alongside `RoomLightManager.vue` and full bidirectional `YamlViewer.vue` sync.
5. **Optional MQTT Dependency & Diagnostics:** Declares `"after_dependencies": ["mqtt"]` in `manifest.json` so `hassfest` passes while installations without MQTT continue loading normally; surfaces switch triggers in `sensor.<room>_last_command` and missing-MQTT diagnostics in `binary_sensor.<room>_problem`.

## Affected hosts

- `all` — Python component files in `custom_components/scheduled_scenes/` (`manifest.json`, `const.py`, new `z2m.py`, `__init__.py`, `coordinator.py`, `config_flow.py`, `sensor.py`, `binary_sensor.py`, `websocket.py`, `strings.json`, `translations/en.json`), Python tests in `tests/`, Frontend Studio files in `web/src/` (`types.ts`, `mock/data.ts`, `services/haBridge.ts`, `services/entityService.ts`, new `components/RoomSwitchManager.vue`, `App.vue`, `components/YamlViewer.vue`, tests), rebuilt bundled panel assets under `custom_components/scheduled_scenes/frontend/dist/`, and `README.md`.

## Security considerations

- **MQTT wildcard injection:** A user or YAML snippet specifying `+` or `#` in `topic` (e.g., `z2m/#`) would subscribe a room to unrelated MQTT topics across the broker. `parse_z2m_switches` and Voluptuous schema validation must reject `+`, `#`, empty strings, and NUL/control characters.
- **Admin-only discovery:** The new `scheduled_scenes/z2m_switches/list` WebSocket command must be decorated with `@websocket_api.require_admin`, matching `config/get` and `config/save`.
- **Public repository hygiene:** Keep all examples, mock data, fixtures, and documentation strictly generic (no real household device names, topics, credentials, or private network data).

---

## Work items

### 1. Manifest, Constants & Z2M Profile/Runtime Engine
**Files:** `custom_components/scheduled_scenes/manifest.json`, `custom_components/scheduled_scenes/const.py`, `custom_components/scheduled_scenes/z2m.py`

- [x] (auto) Update `manifest.json` to add `"after_dependencies": ["mqtt"]` (keeping MQTT optional so non-MQTT HA setups and unit tests still load cleanly while satisfying `hassfest`).
- [x] (auto) Add configuration constants and defaults in `const.py`:
  - `CONF_Z2M_SWITCHES = "z2m_switches"`, `CONF_TOPIC = "topic"`, `CONF_PROFILE = "profile"`, `CONF_COMPANION_PROGRAMS = "companion_programs"`, `CONF_HOLD_RATE = "hold_rate"`, `CONF_MIN_HOLD_BRIGHTNESS = "min_hold_brightness"`, `CONF_ACTIONS = "actions"`, `CONF_DEVICE_ID = "device_id"`.
  - `DEFAULT_SWITCH_STEP = 10` (range `1–50`), `DEFAULT_HOLD_RATE = 20.0` (range `5–50` `%/s`), `DEFAULT_HOLD_TICK_SECONDS = 0.35`, `DEFAULT_MAX_HOLD_SECONDS = 6.0`, `DEFAULT_MIN_HOLD_BRIGHTNESS = 1` (configurable range `0–20` `%`).
- [x] (auto) Implement `custom_components/scheduled_scenes/z2m.py`:
  - Define canonical `SwitchOperation` values: `turn_on`, `turn_off`, `toggle`, `resume_schedule`, `step_up`, `step_down`, `hold_up`, `hold_down`, `hold_stop`, `turn_on_with_companions`, `turn_off_with_companions`, `toggle_with_companions`, `ignore`.
  - Define built-in `SWITCH_PROFILES` with normalized lowercase underscore action keys (`raw.strip().lower().replace("-", "_")`):
    - `hue_dimmer`: `on_press` -> `turn_on`, `on_hold` -> `turn_on_with_companions`, `off_press` -> `turn_off`, `off_hold` -> `turn_off_with_companions`, `up_press` -> `step_up`, `up_hold` -> `hold_up`, `down_press` -> `step_down`, `down_hold` -> `hold_down`, `*_release` -> `hold_stop`.
    - `ikea_styrbar`: `on` -> `turn_on`, `off` -> `turn_off`, `brightness_move_up` -> `hold_up`, `brightness_move_down` -> `hold_down`, `brightness_stop` -> `hold_stop`, `arrow_right_click` -> `step_up`, `arrow_left_click` -> `step_down`, `arrow_right_hold` -> `ignore`, `arrow_left_hold` -> `ignore`, `arrow_right_release` -> `hold_stop`, `arrow_left_release` -> `hold_stop` (no companion-room control by default; users can opt in via explicit `actions` overrides + `companion_programs`).
    - `ikea_2button`: `on` -> `turn_on`, `off` -> `turn_off`, `brightness_move_up` -> `hold_up`, `brightness_move_down` -> `hold_down`, `brightness_stop` -> `hold_stop`.
    - `ikea_5button`: `toggle` -> `toggle`, `toggle_hold` -> `toggle_with_companions`, `brightness_up_click` -> `step_up`, `brightness_down_click` -> `step_down`, `brightness_up_hold` -> `hold_up`, `brightness_down_hold` -> `hold_down`, `brightness_up_release` / `brightness_down_release` -> `hold_stop`, `arrow_right_click` -> `resume_schedule`.
    - `custom`: empty base action map using only explicit `actions`.
  - Implement `Z2mSwitchBinding` dataclass and `parse_z2m_switches(raw)` with strict topic validation (reject empty topics, `+`, `#`, `\x00`, and control chars), `min_hold_brightness` clamping/validation (`0–20`, default `1`), `step` (`1–50`, default `10`), `hold_rate` (`5–50`, default `20.0`), and `companion_programs` normalization (strip optional `switch.schedule_` prefix).
  - Implement `Z2mSwitchBindingManager` for MQTT subscription lifecycle:
    - Subscribe to `topic` alone if it already ends with `/action`; otherwise subscribe to both `f"{topic}/action"` (plain text) and `topic` (JSON `payload["action"]`, ignoring state updates without a non-empty action).
    - Drop empty / `"none"` / `"null"` clear frames and deduplicate identical `(topic, normalized_action)` events within `50 ms` monotonic time.
    - Manage smooth async hold-ramping (`0.35 s` ticks, `transition=0.35`, clamping between `binding.min_hold_brightness` and `100`, turning off only if `min_hold_brightness == 0` and target hits `0`, auto-cancelling on `hold_stop`, boundary reached, or `6.0 s` watchdog expiry).
    - Debounce `*_with_companions` per hold gesture until `hold_stop` (or `1.5 s` inactivity) so repeated hold keepalives do not spam companion transitions; when `companion_programs` is empty, act only on the target room.
    - Cleanly unsubscribe MQTT callbacks and cancel active hold tasks on `async_stop()`.

### 2. Coordinator, Schema, Config Flow & Diagnostic Entities
**Files:** `custom_components/scheduled_scenes/__init__.py`, `custom_components/scheduled_scenes/coordinator.py`, `custom_components/scheduled_scenes/config_flow.py`, `custom_components/scheduled_scenes/sensor.py`, `custom_components/scheduled_scenes/binary_sensor.py`, `custom_components/scheduled_scenes/strings.json`, `custom_components/scheduled_scenes/translations/en.json`

- [x] (auto) Extend `PROGRAM_SCHEMA` in `__init__.py` with optional `CONF_Z2M_SWITCHES` (default `[]`) validated against `parse_z2m_switches` and add a `resolve_program_by_name(hass, name)` helper for companion-room lookup.
- [x] (auto) Integrate `Z2mSwitchBindingManager` into `ScheduledSceneProgram` in `coordinator.py`:
  - Parse `self.z2m_switches`, start subscriptions in `async_start()`, stop and cancel hold timers in `async_stop()`.
  - Add `async_toggle()` helper method (`async_turn_off()` when any light is on, else `async_turn_on()`).
  - Record Z2M trigger provenance in `last_command` and `last_command_details` (`source: "z2m"`, `switch`, `topic`, `action`, `operation`).
  - Handle missing `mqtt` component gracefully by setting `self.z2m_error` (exposed on `is_problem` and problem diagnostic attributes) without aborting schedule startup.
- [x] (auto) Add optional multiline YAML `z2m_switches` field to Config Flow and Options Flow (`config_flow.py`), validated via `parse_z2m_switches`, with `invalid_z2m_switches` error strings in `strings.json` and `translations/en.json`.
- [x] (auto) Expose `z2m_switches` topics on `ScheduledSceneSensor.extra_state_attributes` (`sensor.py`) and `z2m_error` on `ScheduledSceneProblemBinarySensor.extra_state_attributes` (`binary_sensor.py`).

### 3. Admin WebSocket Z2M Switch Discovery
**Files:** `custom_components/scheduled_scenes/websocket.py`

- [x] (auto) Ensure `get_config` and `save_config` round-trip `z2m_switches` cleanly through `PROGRAM_SCHEMA` and `_validate_input`.
- [x] (auto) Register admin-only WebSocket command `scheduled_scenes/z2m_switches/list`:
  - Inspect HA's `device_registry`, `entity_registry`, and `area_registry` for MQTT devices exposing action triggers (via `mqtt.debug_info.info_for_device` / `device_automation`, or `event.*_action` / `sensor.*_action` entities) so lights, plugs, routers, and climate sensors are excluded.
  - Extract each device's base MQTT topic (stripping trailing `/action`, falling back to `<base_topic>/<device.name>`) and infer `recommended_profile` from `(manufacturer, model)` (`RWL02*`/`324131092621` -> `hue_dimmer`, `STYRBAR`/`E2001`/`E2002` -> `ikea_styrbar`, `E1743`/`E2201`/`RODRET` -> `ikea_2button`, `E1524`/`E1810` -> `ikea_5button`, else `custom`).

### 4. Sidebar Studio UI (`RoomSwitchManager.vue`) & Bidirectional YAML Sync
**Files:** `web/src/types.ts`, `web/src/mock/data.ts`, `web/src/services/haBridge.ts`, `web/src/services/entityService.ts`, `web/src/components/RoomSwitchManager.vue`, `web/src/App.vue`, `web/src/components/YamlViewer.vue`

- [x] (auto) Add `Z2mSwitchProfile`, `Z2mSwitchOperation`, `Z2mSwitchBinding`, and `DiscoveredZ2mSwitch` types in `web/src/types.ts`, and extend `ProgramConfig` with `z2m_switches?: Z2mSwitchBinding[]`.
- [x] (auto) Add realistic generic mock Z2M switches to `web/src/mock/data.ts` and implement `listZ2mSwitches()` in `haBridge.ts` + reactive switch discovery in `entityService.ts`.
- [x] (auto) Create `web/src/components/RoomSwitchManager.vue` matching `RoomLightManager.vue`:
  - `+ Add Z2M Switch` popover with search, area filter, model/profile badge, and manual MQTT topic entry (validating no `+`/`#` wildcards).
  - Assigned switch chips with inline configuration popover:
    - Profile selector (`hue_dimmer`, `ikea_styrbar`, `ikea_2button`, `ikea_5button`, `custom`) + read-only summary of active button mappings.
    - Numeric controls for `Click Step (%)` (`1–50`, default `10`), `Hold Ramp Speed (%/s)` (`5–50`, default `20`), and **`Hold Dim Floor (%)`** (`0–20`, default `1`, noting `0%` turns lights off).
    - **Companion Rooms** multi-select pills populated from sibling `config.programs` (empty by default).
    - Collapsible **Custom Action Overrides** editor mapping Z2M action strings to `Z2mSwitchOperation`.
- [x] (auto) Mount `RoomSwitchManager` in the Room Configuration card in `web/src/App.vue` and update `web/src/components/YamlViewer.vue` for lossless export/import of `z2m_switches`.
- [x] (auto) Rebuild bundled HA panel assets into `custom_components/scheduled_scenes/frontend/dist/` via `pnpm --dir web run build:ha`.

### 5. Automated Tests, Documentation & CI Parity
**Files:** `tests/test_z2m.py`, `tests/test_websocket.py`, `tests/test_config_flow.py`, `web/src/components/RoomSwitchManager.test.ts`, `web/src/components/YamlViewer.test.ts`, `README.md`

- [x] (auto) Create `tests/test_z2m.py` covering:
  - Profile action resolution (`hue_dimmer`, `ikea_styrbar` verifying no default companion action on arrows, `ikea_2button`, `ikea_5button`, `custom`) and per-action overrides.
  - Topic validation rejecting `+`, `#`, empty strings, and control chars; `min_hold_brightness` validation (`0–20`, default `1`).
  - Dual Z2M 1.x JSON (`on-press`) and Z2M 2.0+ plain-text `/action` (`on_press`) handling, clear-frame ignoring, 50 ms duplicate suppression, and >150 ms double-click handling.
  - Hold-ramping up/down ticks, immediate cancellation on `*_release`/`brightness_stop`, configurable `min_hold_brightness` clamping (`1%` vs `0%` turn-off vs `5%`), and `6.0 s` watchdog cutoff when release is dropped.
  - Companion-room long-press firing once per hold gesture when configured and remaining room-local when `companion_programs` is empty.
  - Missing-MQTT graceful degradation surfacing `z2m_error` on `binary_sensor.<room>_problem`.
- [x] (auto) Extend `tests/test_websocket.py` and `tests/test_config_flow.py` for `z2m_switches` save/load round-trips, `scheduled_scenes/z2m_switches/list` discovery filtering, and YAML flow validation.
- [x] (auto) Create `web/src/components/RoomSwitchManager.test.ts` and extend `web/src/components/YamlViewer.test.ts` covering switch add/remove, `min_hold_brightness` editing, companion-room selection, custom overrides, and YAML round-tripping.
- [x] (auto) Update `README.md` with generic documentation for `z2m_switches`, supported switch profiles, `min_hold_brightness`, and the Studio switch manager.

## Validation

- [x] (auto) Python tests & coverage: `uv run --prerelease allow --with-requirements requirements_test.txt pytest -q --cov=custom_components/scheduled_scenes --cov-branch`
- [x] (auto) Python lint & typecheck: `ruff check custom_components tests`, `ruff format --check custom_components tests`, `mypy custom_components`
- [x] (auto) Frontend checks & HA bundle build: `pnpm --dir web run test:run`, `pnpm --dir web run build`, `pnpm --dir web run build:ha`, `pnpm --dir web run test:e2e`
- [x] (auto) Task board check: `node ~/dev/dev-tools/scripts/todo-status.mjs --check`
- [ ] (auto) Forgejo CI green (`hassfest`, `hacs`, `lint`, `pytest`, `web`, `sonar`) — verified after branch push/merge via `/push-changes`

## Completion record

- Implemented native Zigbee2MQTT switch binding engine (`custom_components/scheduled_scenes/z2m.py`), constants, and optional `"after_dependencies": ["mqtt"]` in `manifest.json` (alphabetically sorted for `hassfest`).
- Integrated `Z2mSwitchBindingManager` into `ScheduledSceneProgram`, extended `PROGRAM_SCHEMA` + `resolve_program_by_name`, added Config/Options Flow YAML support with translations, and exposed `z2m_switches` / `z2m_error` diagnostic entity attributes.
- Added admin-only `scheduled_scenes/z2m_switches/list` WebSocket discovery filtering to MQTT action-capable devices with automatic profile inference.
- Built `RoomSwitchManager.vue`, integrated it into `App.vue`, added lossless bidirectional `YamlViewer.vue` sync, updated `haBridge.ts`/`entityService.ts`/`mock/data.ts`, and rebuilt `custom_components/scheduled_scenes/frontend/dist/`.
- Validation evidence:
  - `uv run --prerelease allow --with-requirements requirements_test.txt pytest -q --cov=custom_components/scheduled_scenes --cov-branch`: 89 passed, 86% branch coverage (`z2m.py`: 87%).
  - `ruff check custom_components tests`: All checks passed.
  - `ruff format --check custom_components tests`: 25 files already formatted.
  - `mypy custom_components`: Success, no issues in 13 source files.
  - `pnpm --dir web run test:run`: 11 files, 77 tests passed.
  - `pnpm --dir web run build` and `pnpm --dir web run build:ha`: TypeScript check and Vite builds passed.
  - `pnpm --dir web run test:e2e`: 2 Playwright E2E smoke tests passed.
  - `node ~/dev/dev-tools/scripts/todo-status.mjs --check`: In sync.
