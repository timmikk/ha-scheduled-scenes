# Task: fix Studio Home Assistant connection

**Task:** #20
**Status:** in-progress
**Type:** bugfix
**Complexity:** medium
**Mode:** auto
**Priority:** high
**Category:** Bug fixes
**Summary:** Connect the sidebar Studio to Home Assistant and reserve demo data and mode for standalone use
**Host:** all
**Created:** 2026-12-30
**Completed:** —

## Context

The Studio reportedly shows **Standalone Demo** inside Home Assistant instead of loading the real configuration. The integration currently registers an `iframe` panel in `custom_components/scheduled_scenes/__init__.py`. `web/src/services/haBridge.ts` looks for `window.hass` or `window.parent.hass`, and `App.vue` samples that connection only once while initializing the demo configuration. An iframe does not by itself establish that either window exposes the required object, and a connection delivered after startup would also be missed. This is a plausible cause, not yet verified against the running panel. `liveOutputService.ts` independently makes the same assumption, and `entityService.ts` starts with mock entities even when a real load fails. The header and footer also contain hard-coded standalone/development text.

Home Assistant sessions must use the authenticated Home Assistant connection and real data; only the standalone service should start with the demo configuration and mock entities. A failure to connect or load must be visible and must not silently turn a Home Assistant session into a demo or allow sample data to be saved over real configuration.

## Affected hosts

- `all` — Studio frontend and bundled assets, Home Assistant panel registration if needed, tests, and documentation.

## Work items

### 1. Establish and implement the panel connection

**Files:** `custom_components/scheduled_scenes/__init__.py`, `web/src/main.ts`, `web/src/services/haBridge.ts`, `web/vite.config.ts` as needed

- [x] (auto) Reproduce or inspect the actual Home Assistant sidebar panel lifecycle and supported connection contract; determine why the current iframe lookup fails, including connection timing and reconnects. Record the finding in the execution log.
- [x] (auto) Use a supported authenticated Home Assistant panel/connection mechanism, adjusting panel registration or the frontend entry point as needed. Explicitly distinguish the HA-hosted entry point from standalone, independently of whether a connection happens to be available. Preserve the admin-only panel and bundled asset paths.
- [x] (auto) Provide a shared reactive connection lifecycle for initial delivery, delayed readiness, disconnect and reconnect; avoid duplicate initialization and clean up listeners. Do not rely on an undocumented parent-window global or introduce a token entry requirement for the sidebar.

### 2. Load real data and make failures safe

**Files:** `web/src/App.vue`, `web/src/services/entityService.ts`, `web/src/services/liveOutputService.ts`, `web/src/components/RoomSwitchManager.vue` as needed

- [x] (auto) Initialize HA mode without demo configuration, lights, areas or switches. After connection, load the actual configuration and entity data; support an empty real configuration. Keep existing standalone demo behavior.
- [x] (auto) Show clear connecting, disconnected and load-error states with a retry or recovery path. Gate apply and live hardware actions until the required real data and connection are ready. A failed or partial load must never expose mock data as real or permit overwriting saved programs with demo/empty defaults. Preserve unsaved edits appropriately through reconnects.
- [x] (auto) Route configuration, discovery and live service calls through the same authenticated HA connection; keep standalone behavior working. Remove or make conditional the hard-coded standalone footer and development host label.

### 3. Regression coverage and distribution

**Files:** `web/src/**/*.test.ts`, `web/e2e/studio.spec.ts`, `tests/test_init.py`, `custom_components/scheduled_scenes/frontend/dist/`, `README.md`

- [x] (auto) Add meaningful tests for the actual panel handoff and delayed connection, real and empty config, entity and switch loading, save and live service routing, connection/load failure, reconnect, and standalone demo isolation. Assert that failed loading cannot enable a destructive save and that HA mode never displays mock data. Cover admin-only panel registration if changed.
- [ ] (auto) Add an integration or browser-level regression exercising the panel entry point and the real connection contract, rather than only setting an artificial global on the standalone page. Verify the behavior in a real Home Assistant instance when available, including a nonempty config, empty config, apply, reload and a disconnected/recovered connection; record any unavailable live validation explicitly.
- [x] (auto) Run frontend tests, browser tests and `pnpm build:ha`; run relevant Python tests if panel/backend changes. Rebuild and include the distributed frontend assets, and update the README for mode and connection behavior.

## Dependencies and security

- No known task dependencies. Confirm the supported Home Assistant frontend API and installed-version compatibility before implementation.
- Continue enforcing Home Assistant authentication, admin-only panel and WebSocket authorization. Do not expose or log credentials or introduce secrets into the public repository. Treat message origins and sources as untrusted if messaging is used. A save replaces the complete Studio program set, so loading and save gating must prevent accidental data loss.

## Validation

- [ ] Home Assistant sidebar displays real data and Home Assistant status, successfully applies an edit, and retains it after reload; an empty HA configuration stays empty.
- [ ] Delayed, failed and interrupted connections show actionable status without demo data, unintended saves or simulated live hardware success; reconnection recovers safely.
- [x] Standalone service still opens with demo data and does not require Home Assistant.
- [ ] Relevant frontend and backend automated tests and HA production build pass; bundled assets match the source. Record live-instance validation or its limitation.
- [x] Regenerate `TODO.md` with `node ~/dev/dev-tools/scripts/todo-status.mjs --write` after metadata changes.

## Execution log

- Home Assistant's documented `panel_custom` API supplies the `hass` property to a custom element; the previous built-in iframe did not provide the assumed window global. Registered an admin-only custom panel and bundled a separate element entry point with its styles isolated in a shadow root.
- Home Assistant mode starts empty, waits for configuration, entity, area and switch loads, and gates apply and live controls on success. Connection changes retry discovery while preserving loaded edits. Incomplete configuration responses are rejected instead of substituted with empty values. Standalone retains its demo.
- Automated validation: 84 frontend unit tests, 4 Playwright tests, the HA production build, and 89 Python tests passed. Python tests used the frontend package matching the pinned test Home Assistant version, now included in `requirements_test.txt`. Ruff passed on changed Python files.
- Live Home Assistant validation (including applying and reloading real configuration and reconnecting) remains outstanding: no deployment to the user's instance was performed. Keep the task open until that acceptance criterion is verified.

- Follow-up: v0.5.1's library bundle left `process.env.NODE_ENV` unresolved, preventing execution in a browser. The HA build now replaces it and Playwright loads the built panel itself. Four browser tests pass; live validation remains outstanding.

- Follow-up: Home Assistant panel shadow DOM retargeted clicks, causing the switch and light pickers to close immediately. Outside-click detection now uses the event path; packaged-panel browser tests cover opening, input, and outside dismissal.
