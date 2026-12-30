"""Scheduled scenes custom component for Home Assistant."""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

import voluptuous as vol
from homeassistant.components import panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import SOURCE_IMPORT, ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.reload import async_integration_yaml_config
from homeassistant.helpers.storage import Store

from .const import (
    ATTR_BRIGHTNESS,
    ATTR_BRIGHTNESS_PCT,
    ATTR_DURATION,
    ATTR_STEP,
    ATTR_TRANSITION,
    CONF_ALLOW_TURN_ON_IF_ANY_ON,
    CONF_BRIGHTNESS_CURVES,
    CONF_CURVES,
    CONF_DISABLE_WHEN_LIGHTS_OFF,
    CONF_ENABLE_WHEN_LIGHT_TURN_ON,
    CONF_LIGHTS,
    CONF_MANUAL_OVERRIDE_TIMEOUT,
    CONF_NAME,
    CONF_PROGRAMS,
    CONF_SCHEDULE,
    CONF_TRANSITION_INTERVAL,
    CONF_TRANSITION_TIME,
    CONF_TRANSITION_TIME_ON,
    CONF_TRANSITION_TIME_ON_LIGHT_TURN_ON,
    CONF_Z2M_SWITCHES,
    DEFAULT_ALLOW_TURN_ON_IF_ANY_ON,
    DEFAULT_DISABLE_WHEN_LIGHTS_OFF,
    DEFAULT_ENABLE_WHEN_LIGHT_TURN_ON,
    DEFAULT_MANUAL_OVERRIDE_TIMEOUT,
    DEFAULT_TRANSITION_INTERVAL,
    DEFAULT_TRANSITION_TIME,
    DEFAULT_TRANSITION_TIME_ON,
    DEFAULT_TRANSITION_TIME_ON_LIGHT_TURN_ON,
    DOMAIN,
    SERVICE_ADJUST_BRIGHTNESS,
    SERVICE_DISABLE,
    SERVICE_ENABLE,
    SERVICE_RELOAD,
    SERVICE_RESUME_SCHEDULE,
    SERVICE_STEP_BRIGHTNESS,
    SERVICE_TURN_OFF,
    SERVICE_TURN_ON,
)
from .coordinator import ScheduledSceneProgram
from .websocket import async_register_websocket_commands
from .z2m import validate_z2m_switches

_LOGGER = logging.getLogger(__name__)

PLATFORMS: list[Platform] = [
    Platform.SWITCH,
    Platform.SENSOR,
    Platform.BINARY_SENSOR,
    Platform.LIGHT,
    Platform.NUMBER,
]

CURVES_SCHEMA = vol.Any(
    dict,
    vol.All(cv.ensure_list, [dict]),
)

BRIGHTNESS_CURVES_SCHEMA = vol.Any(
    dict,
    vol.All(cv.ensure_list, [dict]),
)

PROGRAM_SCHEMA = vol.Schema(
    {
        vol.Required(CONF_NAME): cv.string,
        vol.Required(CONF_LIGHTS): cv.entity_ids,
        vol.Optional(CONF_TRANSITION_TIME, default=DEFAULT_TRANSITION_TIME): vol.Coerce(
            float
        ),
        vol.Optional(
            CONF_TRANSITION_INTERVAL, default=DEFAULT_TRANSITION_INTERVAL
        ): vol.Coerce(float),
        vol.Optional(
            CONF_TRANSITION_TIME_ON_LIGHT_TURN_ON,
            default=DEFAULT_TRANSITION_TIME_ON_LIGHT_TURN_ON,
        ): vol.Coerce(float),
        vol.Optional(
            CONF_TRANSITION_TIME_ON, default=DEFAULT_TRANSITION_TIME_ON
        ): vol.Coerce(float),
        vol.Optional(
            CONF_ENABLE_WHEN_LIGHT_TURN_ON, default=DEFAULT_ENABLE_WHEN_LIGHT_TURN_ON
        ): cv.boolean,
        vol.Optional(
            CONF_DISABLE_WHEN_LIGHTS_OFF, default=DEFAULT_DISABLE_WHEN_LIGHTS_OFF
        ): cv.boolean,
        vol.Optional(
            CONF_ALLOW_TURN_ON_IF_ANY_ON, default=DEFAULT_ALLOW_TURN_ON_IF_ANY_ON
        ): cv.boolean,
        vol.Optional(
            CONF_MANUAL_OVERRIDE_TIMEOUT, default=DEFAULT_MANUAL_OVERRIDE_TIMEOUT
        ): vol.Coerce(float),
        vol.Optional(CONF_CURVES): CURVES_SCHEMA,
        vol.Optional(CONF_BRIGHTNESS_CURVES): BRIGHTNESS_CURVES_SCHEMA,
        vol.Optional(CONF_Z2M_SWITCHES, default=[]): validate_z2m_switches,
        vol.Required(CONF_SCHEDULE): vol.All(cv.ensure_list, [dict]),
    }
)

PROGRAMS_LIST_SCHEMA = vol.All(cv.ensure_list, [PROGRAM_SCHEMA])

CONFIG_SCHEMA = vol.Schema(
    {
        DOMAIN: vol.Any(
            PROGRAMS_LIST_SCHEMA,
            vol.Schema(
                {
                    vol.Optional(CONF_CURVES): CURVES_SCHEMA,
                    vol.Optional(CONF_BRIGHTNESS_CURVES): BRIGHTNESS_CURVES_SCHEMA,
                    vol.Optional(CONF_PROGRAMS): PROGRAMS_LIST_SCHEMA,
                    vol.Optional("rooms"): PROGRAMS_LIST_SCHEMA,
                },
                extra=vol.ALLOW_EXTRA,
            ),
        )
    },
    extra=vol.ALLOW_EXTRA,
)


def _resolve_programs_and_curves(
    domain_conf: Any,
) -> tuple[Any, list[dict[str, Any]]]:
    """Extract global curves and program configs from domain configuration."""
    global_curves: Any = {}
    global_b_curves: Any = {}
    programs: list[Any] = []

    if isinstance(domain_conf, list):
        programs = domain_conf
    elif isinstance(domain_conf, dict):
        curves = domain_conf.get(CONF_CURVES)
        if isinstance(curves, (dict, list)):
            global_curves = curves
        b_curves = domain_conf.get(CONF_BRIGHTNESS_CURVES)
        if isinstance(b_curves, (dict, list)):
            global_b_curves = b_curves
        raw_progs = domain_conf.get(CONF_PROGRAMS, domain_conf.get("rooms", []))
        if isinstance(raw_progs, list):
            programs = raw_progs

    resolved_programs: list[dict[str, Any]] = []
    for prog_conf in programs:
        data = dict(prog_conf)
        if global_curves:
            if CONF_CURVES not in data:
                data[CONF_CURVES] = global_curves
            elif isinstance(data[CONF_CURVES], dict) and isinstance(
                global_curves, dict
            ):
                data[CONF_CURVES] = {**global_curves, **data[CONF_CURVES]}
        if global_b_curves:
            if CONF_BRIGHTNESS_CURVES not in data:
                data[CONF_BRIGHTNESS_CURVES] = global_b_curves
            elif isinstance(data[CONF_BRIGHTNESS_CURVES], dict) and isinstance(
                global_b_curves, dict
            ):
                data[CONF_BRIGHTNESS_CURVES] = {
                    **global_b_curves,
                    **data[CONF_BRIGHTNESS_CURVES],
                }
        resolved_programs.append(data)

    return global_curves, resolved_programs


async def async_setup(hass: HomeAssistant, config: dict[str, Any]) -> bool:
    """Set up scheduled_scenes from YAML."""
    hass.data.setdefault(DOMAIN, {})
    studio_store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}_studio_config")
    stored_studio_config = await studio_store.async_load() or {}
    hass.data[DOMAIN]["_studio_store"] = studio_store
    hass.data[DOMAIN]["_studio_curves"] = {
        CONF_CURVES: stored_studio_config.get(CONF_CURVES, {}),
        CONF_BRIGHTNESS_CURVES: stored_studio_config.get(CONF_BRIGHTNESS_CURVES, {}),
    }

    _register_services(hass)
    async_register_websocket_commands(hass)
    frontend_dir = Path(__file__).parent / "frontend" / "dist"
    if (frontend_dir / "panel.js").is_file() and hass.http is not None:
        await hass.http.async_register_static_paths(
            [StaticPathConfig("/scheduled_scenes_panel", str(frontend_dir), False)]
        )
        await panel_custom.async_register_panel(
            hass,
            frontend_url_path="scheduled-scenes",
            webcomponent_name="scheduled-scenes-panel",
            sidebar_title="Scheduled Scenes",
            sidebar_icon="mdi:weather-sunset",
            module_url="/scheduled_scenes_panel/panel.js",
            require_admin=True,
        )

    if DOMAIN in config:
        _, programs = _resolve_programs_and_curves(config[DOMAIN])
        for prog_conf in programs:
            hass.async_create_task(
                hass.config_entries.flow.async_init(
                    DOMAIN,
                    context={"source": SOURCE_IMPORT},
                    data=prog_conf,
                )
            )

    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up scheduled_scenes from a config entry."""
    entry_data = {**entry.data, **entry.options}
    program = ScheduledSceneProgram(hass, entry_data)
    await program.async_start()

    hass.data[DOMAIN][entry.entry_id] = program

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    # Register legacy compatibility aliases per program
    _register_program_aliases(hass, program)

    entry.async_on_unload(entry.add_update_listener(async_reload_entry))
    return True


async def async_reload_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload config entry after options update."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if DOMAIN in hass.data and entry.entry_id in hass.data[DOMAIN]:
        program: ScheduledSceneProgram = hass.data[DOMAIN].pop(entry.entry_id)
        await program.async_stop()
        _unregister_program_aliases(hass, program)
    return unload_ok


def resolve_program_by_name(
    hass: HomeAssistant, name: str
) -> ScheduledSceneProgram | None:
    """Resolve a running ScheduledSceneProgram by room name (or switch.schedule_ entity)."""
    normalized = name.strip().lower().replace(" ", "_")
    if normalized.startswith("switch.schedule_"):
        normalized = normalized.removeprefix("switch.schedule_")
    if not normalized:
        return None

    store = hass.data.get(DOMAIN, {})
    for prog in store.values():
        if isinstance(prog, ScheduledSceneProgram) and prog.name == normalized:
            return prog
    return None


def _get_programs(
    hass: HomeAssistant, call: ServiceCall
) -> list[ScheduledSceneProgram]:
    """Resolve target programs from service call target or all entries."""
    store = hass.data.get(DOMAIN, {})
    programs: list[ScheduledSceneProgram] = [
        p for k, p in store.items() if isinstance(p, ScheduledSceneProgram)
    ]

    target_entities = call.data.get("entity_id")
    if not target_entities:
        return programs

    if isinstance(target_entities, str):
        target_entities = [target_entities]

    matched: list[ScheduledSceneProgram] = []
    for prog in programs:
        expected_switch = f"switch.schedule_{prog.name}"
        expected_short = f"switch.{prog.name}"
        expected_light = f"light.{prog.name}"
        if any(
            e in target_entities or prog.name in e
            for e in (expected_switch, expected_short, expected_light, *target_entities)
        ):
            matched.append(prog)

    return matched or programs


def _register_services(hass: HomeAssistant) -> None:
    """Register domain-level services."""
    if hass.services.has_service(DOMAIN, SERVICE_TURN_ON):
        return

    async def _handle_turn_on(call: ServiceCall) -> None:
        transition = call.data.get(ATTR_TRANSITION)
        for prog in _get_programs(hass, call):
            await prog.async_turn_on(transition_time=transition)

    async def _handle_turn_off(call: ServiceCall) -> None:
        transition = call.data.get(ATTR_TRANSITION)
        for prog in _get_programs(hass, call):
            await prog.async_turn_off(transition_time=transition)

    async def _handle_enable(call: ServiceCall) -> None:
        for prog in _get_programs(hass, call):
            prog.set_enabled(True)

    async def _handle_disable(call: ServiceCall) -> None:
        duration = int(call.data.get(ATTR_DURATION, 0))
        for prog in _get_programs(hass, call):
            prog.set_enabled(False, duration=duration)

    async def _handle_adjust_brightness(call: ServiceCall) -> None:
        step = call.data.get(ATTR_STEP)
        brightness = call.data.get(ATTR_BRIGHTNESS, call.data.get(ATTR_BRIGHTNESS_PCT))
        transition = call.data.get(ATTR_TRANSITION)
        for prog in _get_programs(hass, call):
            await prog.async_adjust_brightness(
                step=step, brightness=brightness, transition=transition
            )

    async def _handle_resume_schedule(call: ServiceCall) -> None:
        transition = call.data.get(ATTR_TRANSITION)
        for prog in _get_programs(hass, call):
            await prog.async_resume_schedule(transition_time=transition)

    async def _handle_reload(_call: ServiceCall) -> None:
        conf = await async_integration_yaml_config(hass, DOMAIN)
        if conf and DOMAIN in conf:
            _, programs = _resolve_programs_and_curves(conf[DOMAIN])
            for prog_conf in programs:
                await hass.config_entries.flow.async_init(
                    DOMAIN,
                    context={"source": SOURCE_IMPORT},
                    data=prog_conf,
                )

    hass.services.async_register(DOMAIN, SERVICE_TURN_ON, _handle_turn_on)
    hass.services.async_register(DOMAIN, SERVICE_TURN_OFF, _handle_turn_off)
    hass.services.async_register(DOMAIN, SERVICE_ENABLE, _handle_enable)
    hass.services.async_register(DOMAIN, SERVICE_DISABLE, _handle_disable)
    hass.services.async_register(
        DOMAIN, SERVICE_ADJUST_BRIGHTNESS, _handle_adjust_brightness
    )
    hass.services.async_register(
        DOMAIN, SERVICE_STEP_BRIGHTNESS, _handle_adjust_brightness
    )
    hass.services.async_register(
        DOMAIN, SERVICE_RESUME_SCHEDULE, _handle_resume_schedule
    )
    hass.services.async_register(DOMAIN, SERVICE_RELOAD, _handle_reload)


def _register_program_aliases(
    hass: HomeAssistant, program: ScheduledSceneProgram
) -> None:
    """Register legacy service aliases for a program."""
    name = program.name
    if not name:
        return

    async def _alias_turn_on(call: ServiceCall) -> None:
        await program.async_turn_on(transition_time=call.data.get(ATTR_TRANSITION))

    async def _alias_turn_off(call: ServiceCall) -> None:
        await program.async_turn_off(transition_time=call.data.get(ATTR_TRANSITION))

    async def _alias_enable(_call: ServiceCall) -> None:
        program.set_enabled(True)

    async def _alias_disable(call: ServiceCall) -> None:
        program.set_enabled(False, duration=int(call.data.get(ATTR_DURATION, 0)))

    async def _alias_adjust_brightness(call: ServiceCall) -> None:
        step = call.data.get(ATTR_STEP)
        brightness = call.data.get(ATTR_BRIGHTNESS, call.data.get(ATTR_BRIGHTNESS_PCT))
        transition = call.data.get(ATTR_TRANSITION)
        await program.async_adjust_brightness(
            step=step, brightness=brightness, transition=transition
        )

    async def _alias_resume_schedule(call: ServiceCall) -> None:
        await program.async_resume_schedule(
            transition_time=call.data.get(ATTR_TRANSITION)
        )

    hass.services.async_register(DOMAIN, f"{name}_turn_on", _alias_turn_on)
    hass.services.async_register(DOMAIN, f"{name}_turn_off", _alias_turn_off)
    hass.services.async_register(DOMAIN, f"{name}_enable", _alias_enable)
    hass.services.async_register(DOMAIN, f"{name}_disable", _alias_disable)
    hass.services.async_register(
        DOMAIN, f"{name}_adjust_brightness", _alias_adjust_brightness
    )
    hass.services.async_register(
        DOMAIN, f"{name}_step_brightness", _alias_adjust_brightness
    )
    hass.services.async_register(
        DOMAIN, f"{name}_resume_schedule", _alias_resume_schedule
    )


def _unregister_program_aliases(
    hass: HomeAssistant, program: ScheduledSceneProgram
) -> None:
    """Unregister legacy service aliases when a program unloads."""
    name = program.name
    if not name:
        return
    for svc in (
        f"{name}_turn_on",
        f"{name}_turn_off",
        f"{name}_enable",
        f"{name}_disable",
        f"{name}_adjust_brightness",
        f"{name}_step_brightness",
        f"{name}_resume_schedule",
    ):
        if hass.services.has_service(DOMAIN, svc):
            hass.services.async_remove(DOMAIN, svc)
