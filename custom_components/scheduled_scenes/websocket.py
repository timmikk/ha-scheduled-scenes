"""WebSocket API for the Scheduled Scenes Studio."""

from __future__ import annotations

import json
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er

from .config_flow import _validate_input
from .const import (
    CONF_BRIGHTNESS_CURVES,
    CONF_CURVES,
    CONF_NAME,
    CONF_PROGRAMS,
    DOMAIN,
)
from .logic import parse_brightness_curves, parse_dim_to_warm_curves
from .z2m import infer_switch_profile, validate_mqtt_topic


def _merge_curves(target: dict[str, Any], curves: Any) -> None:
    """Normalize supported named-map and list curve formats for the Studio."""
    if isinstance(curves, dict):
        target.update(curves)
    elif isinstance(curves, list):
        for index, curve in enumerate(curves, start=1):
            if isinstance(curve, dict):
                target[str(curve.get("name", f"curve_{index}"))] = curve


def _parse_discovery_payload(payload: Any) -> dict[str, Any] | None:
    """Parse an MQTT discovery payload whether dict or JSON string."""
    if isinstance(payload, dict):
        return payload
    if isinstance(payload, str):
        stripped = payload.strip()
        if stripped.startswith("{"):
            try:
                parsed = json.loads(stripped)
            except ValueError:
                return None
            if isinstance(parsed, dict):
                return parsed
    return None


def _normalize_base_topic(raw_topic: str) -> str | None:
    """Strip trailing /action and validate an extracted MQTT topic."""
    topic = raw_topic.strip().rstrip("/")
    if topic.endswith("/action"):
        topic = topic[: -len("/action")].rstrip("/")
    if not topic:
        return None
    try:
        return validate_mqtt_topic(topic)
    except ValueError:
        return None


def _extract_action_info_from_mqtt_debug(
    mqtt_info: dict[str, list[Any]],
    action_entity_ids: set[str],
) -> tuple[bool, str | None]:
    """Check MQTT debug info for action triggers/entities and return (is_switch, topic)."""
    has_action_trigger = False
    found_topic: str | None = None

    for trigger in mqtt_info.get("triggers", []):
        if not isinstance(trigger, dict):
            continue
        discovery = trigger.get("discovery_data") or {}
        if not isinstance(discovery, dict):
            continue
        disc_topic = str(discovery.get("topic") or "")
        payload = _parse_discovery_payload(discovery.get("payload"))
        if payload is not None:
            trigger_type = str(payload.get("type") or "").lower()
            if trigger_type == "action" or "action" in disc_topic.lower():
                has_action_trigger = True
                raw_t = payload.get("topic") or payload.get("state_topic")
                if isinstance(raw_t, str) and not found_topic:
                    found_topic = _normalize_base_topic(raw_t)
        elif "action" in disc_topic.lower():
            has_action_trigger = True

    if found_topic is None:
        for ent_info in mqtt_info.get("entities", []):
            if not isinstance(ent_info, dict):
                continue
            ent_id = str(ent_info.get("entity_id") or "")
            is_action_ent = ent_id in action_entity_ids or ent_id.endswith("_action")
            if not is_action_ent:
                continue
            for sub in ent_info.get("subscriptions", []):
                if isinstance(sub, dict) and isinstance(sub.get("topic"), str):
                    candidate = _normalize_base_topic(sub["topic"])
                    if candidate:
                        found_topic = candidate
                        break
            if found_topic:
                break
            discovery = ent_info.get("discovery_data") or {}
            payload = _parse_discovery_payload(
                discovery.get("payload") if isinstance(discovery, dict) else None
            )
            if payload is not None:
                raw_t = payload.get("state_topic") or payload.get("topic")
                if isinstance(raw_t, str):
                    found_topic = _normalize_base_topic(raw_t)
                    if found_topic:
                        break

    if found_topic is None and (has_action_trigger or action_entity_ids):
        # Fallback to any non-availability subscription topic on the same device
        for ent_info in mqtt_info.get("entities", []):
            if not isinstance(ent_info, dict):
                continue
            for sub in ent_info.get("subscriptions", []):
                if isinstance(sub, dict) and isinstance(sub.get("topic"), str):
                    raw_sub = sub["topic"].strip().rstrip("/")
                    if raw_sub.endswith("/availability"):
                        continue
                    candidate = _normalize_base_topic(raw_sub)
                    if candidate:
                        found_topic = candidate
                        break
            if found_topic:
                break

    return has_action_trigger or bool(action_entity_ids), found_topic


def list_z2m_switches(hass: HomeAssistant) -> list[dict[str, Any]]:
    """Discover Zigbee2MQTT switch/remote devices registered in Home Assistant."""
    device_registry = dr.async_get(hass)
    entity_registry = er.async_get(hass)
    area_registry = ar.async_get(hass)

    mqtt_debug_info: Any = None
    try:
        from homeassistant.components.mqtt import debug_info as _mqtt_debug_info

        mqtt_debug_info = _mqtt_debug_info
    except ImportError:
        mqtt_debug_info = None

    inferred_base_topic = "zigbee2mqtt"
    pending_entries: list[tuple[dr.DeviceEntry, str | None]] = []

    for device in device_registry.devices.values():
        entities = er.async_entries_for_device(
            entity_registry, device.id, include_disabled_entities=True
        )
        is_mqtt = any(domain == "mqtt" for domain, _ in device.identifiers) or any(
            ent.platform == "mqtt" for ent in entities
        )
        if not is_mqtt:
            continue

        action_entity_ids = {
            ent.entity_id
            for ent in entities
            if ent.domain in ("event", "sensor")
            and (
                ent.entity_id.endswith("_action")
                or (ent.unique_id or "").lower().endswith("_action")
            )
        }

        mqtt_info: dict[str, list[Any]] = {"entities": [], "triggers": []}
        if mqtt_debug_info is not None:
            try:
                mqtt_info = mqtt_debug_info.info_for_device(hass, device.id)
            except Exception:
                mqtt_info = {"entities": [], "triggers": []}

        is_switch, topic = _extract_action_info_from_mqtt_debug(
            mqtt_info, action_entity_ids
        )
        if not is_switch:
            continue

        if topic and "/" in topic:
            inferred_base_topic = topic.split("/", 1)[0]

        pending_entries.append((device, topic))

    switches: list[dict[str, Any]] = []
    for device, topic in pending_entries:
        resolved_topic = topic
        if not resolved_topic:
            fallback_name = (device.name or device.name_by_user or "").strip()
            if not fallback_name:
                continue
            resolved_topic = _normalize_base_topic(
                f"{inferred_base_topic}/{fallback_name}"
            )
            if not resolved_topic:
                continue

        area_name: str | None = None
        if device.area_id:
            area = area_registry.async_get_area(device.area_id)
            if area is not None:
                area_name = area.name

        model_str = device.model or getattr(device, "model_id", None)
        switches.append(
            {
                "device_id": device.id,
                "name": device.name_by_user or device.name or resolved_topic,
                "topic": resolved_topic,
                "manufacturer": device.manufacturer,
                "model": model_str,
                "area_id": device.area_id,
                "area_name": area_name,
                "recommended_profile": infer_switch_profile(
                    device.manufacturer, model_str
                ),
            }
        )

    switches.sort(
        key=lambda item: (str(item["name"]).lower(), str(item["topic"]).lower())
    )
    return switches


def get_config(hass: HomeAssistant) -> dict[str, Any]:
    """Collect the programs and shared curves currently stored in config entries."""
    programs = []
    stored_curves = hass.data.get(DOMAIN, {}).get("_studio_curves", {})
    curves: dict[str, Any] = dict(stored_curves.get(CONF_CURVES, {}))
    brightness_curves: dict[str, Any] = dict(
        stored_curves.get(CONF_BRIGHTNESS_CURVES, {})
    )
    for entry in hass.config_entries.async_entries(DOMAIN):
        data = {**entry.data, **entry.options}
        programs.append(data)
        _merge_curves(curves, data.get(CONF_CURVES, {}))
        _merge_curves(brightness_curves, data.get(CONF_BRIGHTNESS_CURVES, {}))
    return {
        CONF_PROGRAMS: programs,
        CONF_CURVES: curves,
        CONF_BRIGHTNESS_CURVES: brightness_curves,
    }


async def save_config(hass: HomeAssistant, payload: dict[str, Any]) -> None:
    """Validate and synchronize the complete Studio config with HA entries."""
    payload = {
        CONF_PROGRAMS: payload[CONF_PROGRAMS],
        CONF_CURVES: payload.get(CONF_CURVES, {}),
        CONF_BRIGHTNESS_CURVES: payload.get(CONF_BRIGHTNESS_CURVES, {}),
    }
    try:
        parse_dim_to_warm_curves(payload[CONF_CURVES])
        parse_brightness_curves(payload[CONF_BRIGHTNESS_CURVES])
    except (TypeError, ValueError, KeyError) as err:
        raise vol.Invalid(str(err)) from err

    names: set[str] = set()
    cleaned_programs = []
    for program in payload[CONF_PROGRAMS]:
        if not isinstance(program, dict):
            raise vol.Invalid("Each program must be an object")
        try:
            # Reuse the integration's voluptuous program schema, including
            # required fields and Home Assistant entity ID validation.
            from . import PROGRAM_SCHEMA

            program = PROGRAM_SCHEMA(program)
        except vol.Invalid as err:
            raise vol.Invalid(str(err)) from err
        name = program.get(CONF_NAME)
        if not isinstance(name, str):
            raise vol.Invalid("Each program must have a name")
        name = name.strip().lower().replace(" ", "_")
        if not name or name in names:
            raise vol.Invalid("Program names must be unique")
        names.add(name)
        validated, errors = _validate_input({**program, CONF_NAME: name})
        if errors:
            raise vol.Invalid(f"Invalid program {name}: {', '.join(errors)}")
        validated[CONF_CURVES] = payload[CONF_CURVES]
        validated[CONF_BRIGHTNESS_CURVES] = payload[CONF_BRIGHTNESS_CURVES]
        cleaned_programs.append(validated)

    existing = {
        entry.data.get(CONF_NAME): entry
        for entry in hass.config_entries.async_entries(DOMAIN)
    }
    for program in cleaned_programs:
        name = program[CONF_NAME]
        entry = existing.pop(name, None)
        if entry is None:
            await hass.config_entries.flow.async_init(
                DOMAIN, context={"source": "user"}, data=program
            )
        else:
            hass.config_entries.async_update_entry(entry, data=program, options={})
            await hass.config_entries.async_reload(entry.entry_id)
    for entry in existing.values():
        await hass.config_entries.async_remove(entry.entry_id)
    hass.data.setdefault(DOMAIN, {})["_studio_curves"] = {
        CONF_CURVES: payload[CONF_CURVES],
        CONF_BRIGHTNESS_CURVES: payload[CONF_BRIGHTNESS_CURVES],
    }
    if studio_store := hass.data[DOMAIN].get("_studio_store"):
        await studio_store.async_save(
            {
                CONF_CURVES: payload[CONF_CURVES],
                CONF_BRIGHTNESS_CURVES: payload[CONF_BRIGHTNESS_CURVES],
            }
        )


def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register authenticated Studio configuration commands."""

    @websocket_api.websocket_command({"type": f"{DOMAIN}/config/get"})
    @websocket_api.require_admin
    @websocket_api.async_response
    async def ws_get_config(hass: HomeAssistant, connection: Any, msg: dict) -> None:
        connection.send_result(msg["id"], get_config(hass))

    @websocket_api.websocket_command(
        {
            "type": f"{DOMAIN}/config/save",
            vol.Required(CONF_PROGRAMS): list,
            vol.Optional(CONF_CURVES, default={}): dict,
            vol.Optional(CONF_BRIGHTNESS_CURVES, default={}): dict,
        }
    )
    @websocket_api.require_admin
    @websocket_api.async_response
    async def ws_save_config(hass: HomeAssistant, connection: Any, msg: dict) -> None:
        try:
            await save_config(hass, msg)
        except vol.Invalid as err:
            connection.send_error(msg["id"], "invalid_format", str(err))
            return
        connection.send_result(msg["id"], {"success": True})

    @websocket_api.websocket_command({"type": f"{DOMAIN}/z2m_switches/list"})
    @websocket_api.require_admin
    @websocket_api.async_response
    async def ws_list_z2m_switches(
        hass: HomeAssistant, connection: Any, msg: dict
    ) -> None:
        connection.send_result(msg["id"], {"switches": list_z2m_switches(hass)})

    websocket_api.async_register_command(hass, ws_get_config)
    websocket_api.async_register_command(hass, ws_save_config)
    websocket_api.async_register_command(hass, ws_list_z2m_switches)
