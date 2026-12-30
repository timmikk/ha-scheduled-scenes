"""Tests for the Studio WebSocket configuration API."""

from unittest.mock import patch

import pytest
import voluptuous as vol
from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components import scheduled_scenes
from custom_components.scheduled_scenes import async_setup
from custom_components.scheduled_scenes.const import (
    CONF_LIGHTS,
    CONF_NAME,
    CONF_SCHEDULE,
    CONF_Z2M_SWITCHES,
    DOMAIN,
)
from custom_components.scheduled_scenes.websocket import (
    get_config,
    list_z2m_switches,
    save_config,
)


async def test_get_config_returns_saved_programs(hass: HomeAssistant) -> None:
    """Config retrieval returns persisted programs and shared curves."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Office",
        data={
            CONF_NAME: "office",
            CONF_LIGHTS: ["light.office"],
            CONF_SCHEDULE: [{"time": "07:00", "brightness": 25}],
            "curves": {
                "warm": {"lights": ["light.office"], "curve": [[1, 2000], [100, 4000]]}
            },
            "brightness_curves": {},
        },
    )
    entry.add_to_hass(hass)

    result = get_config(hass)

    assert result["programs"][0]["name"] == "office"
    assert "warm" in result["curves"]


async def test_setup_registers_admin_sidebar_panel(hass: HomeAssistant) -> None:
    """Built panel assets are served and registered for administrators."""
    assert await async_setup_component(hass, "http", {})

    with patch.object(
        scheduled_scenes.panel_custom, "async_register_panel"
    ) as register_panel:
        assert await async_setup(hass, {})

    register_panel.assert_awaited_once()
    assert register_panel.call_args.kwargs["require_admin"] is True
    assert register_panel.call_args.kwargs["frontend_url_path"] == "scheduled-scenes"
    assert (
        register_panel.call_args.kwargs["webcomponent_name"] == "scheduled-scenes-panel"
    )
    assert (
        register_panel.call_args.kwargs["module_url"]
        == "/scheduled_scenes_panel/panel.js"
    )


async def test_save_config_updates_entry_and_rejects_invalid_schedule(
    hass: HomeAssistant,
) -> None:
    """Saving validates schedule data before updating and reloading entries."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Office",
        data={
            CONF_NAME: "office",
            CONF_LIGHTS: ["light.office"],
            CONF_SCHEDULE: [{"time": "07:00", "brightness": 20}],
        },
    )
    entry.add_to_hass(hass)
    payload = {
        "programs": [
            {
                "name": "office",
                "lights": ["light.office"],
                "schedule": [
                    {"time": "07:00", "brightness": 25},
                    {"time": "22:00", "brightness": 10},
                ],
            }
        ],
        "curves": {},
        "brightness_curves": {},
    }

    with patch.object(hass.config_entries, "async_reload") as reload_entry:
        await save_config(hass, payload)

    assert entry.data[CONF_SCHEDULE][0]["brightness"] == 25
    reload_entry.assert_awaited_once_with(entry.entry_id)
    with pytest.raises(vol.Invalid):
        await save_config(
            hass,
            {**payload, "programs": [{**payload["programs"][0], "schedule": []}]},
        )
    assert entry.data[CONF_SCHEDULE][0]["brightness"] == 25


async def test_save_and_get_config_roundtrip_z2m_switches(hass: HomeAssistant) -> None:
    """save_config validates and persists z2m_switches and rejects wildcard topics."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Living Room",
        data={
            CONF_NAME: "living_room",
            CONF_LIGHTS: ["light.living_room"],
            CONF_SCHEDULE: [{"time": "07:00", "brightness": 30}],
        },
    )
    entry.add_to_hass(hass)

    payload = {
        "programs": [
            {
                "name": "living_room",
                "lights": ["light.living_room"],
                "schedule": [{"time": "07:00", "brightness": 30}],
                "z2m_switches": [
                    {
                        "topic": "zigbee2mqtt/living_dimmer",
                        "profile": "hue_dimmer",
                        "step": 15,
                        "hold_rate": 25,
                        "min_hold_brightness": 3,
                        "companion_programs": ["switch.schedule_kitchen"],
                        "actions": {"up-press": "step_up"},
                    }
                ],
            }
        ],
        "curves": {},
        "brightness_curves": {},
    }

    with patch.object(hass.config_entries, "async_reload") as reload_entry:
        await save_config(hass, payload)

    reload_entry.assert_awaited_once_with(entry.entry_id)
    config = get_config(hass)
    saved_switch = config["programs"][0][CONF_Z2M_SWITCHES][0]
    assert saved_switch["topic"] == "zigbee2mqtt/living_dimmer"
    assert saved_switch["min_hold_brightness"] == 3
    assert saved_switch["companion_programs"] == ["kitchen"]
    assert saved_switch["actions"] == {"up_press": "step_up"}

    # Wildcard topics must be rejected
    bad_payload = {
        **payload,
        "programs": [
            {
                **payload["programs"][0],
                "z2m_switches": [{"topic": "zigbee2mqtt/#", "profile": "custom"}],
            }
        ],
    }
    with pytest.raises(vol.Invalid):
        await save_config(hass, bad_payload)


async def test_list_z2m_switches_filters_non_switches_and_infers_profiles(
    hass: HomeAssistant,
) -> None:
    """Discovery returns only MQTT action-capable switches and infers profiles."""
    from homeassistant.helpers import area_registry as ar
    from homeassistant.helpers import device_registry as dr
    from homeassistant.helpers import entity_registry as er

    mqtt_entry = MockConfigEntry(domain="mqtt", title="MQTT")
    mqtt_entry.add_to_hass(hass)
    other_entry = MockConfigEntry(domain="hue", title="Hue")
    other_entry.add_to_hass(hass)

    area_reg = ar.async_get(hass)
    dev_reg = dr.async_get(hass)
    ent_reg = er.async_get(hass)

    living_area = area_reg.async_create("Living Room")

    # 1. Hue Dimmer exposed via MQTT device_automation trigger
    hue_dev = dev_reg.async_get_or_create(
        config_entry_id=mqtt_entry.entry_id,
        identifiers={("mqtt", "zigbee2mqtt_0x00178801001")},
        manufacturer="Signify Netherlands B.V.",
        model="RWL022",
        name="living_room_dimmer",
    )
    dev_reg.async_update_device(hue_dev.id, area_id=living_area.id)

    # 2. IKEA STYRBAR exposed via event.*_action entity (Z2M 2.0+)
    styrbar_dev = dev_reg.async_get_or_create(
        config_entry_id=mqtt_entry.entry_id,
        identifiers={("mqtt", "zigbee2mqtt_0x00178801002")},
        manufacturer="IKEA",
        model="E2002",
        name="kitchen_remote",
    )
    ent_reg.async_get_or_create(
        "event",
        "mqtt",
        "0x00178801002_action",
        device_id=styrbar_dev.id,
        suggested_object_id="kitchen_remote_action",
    )

    # 3. MQTT Bulb (must be excluded)
    bulb_dev = dev_reg.async_get_or_create(
        config_entry_id=mqtt_entry.entry_id,
        identifiers={("mqtt", "zigbee2mqtt_0x00178801003")},
        manufacturer="IKEA",
        model="LED1934G3",
        name="living_bulb",
    )
    ent_reg.async_get_or_create(
        "light", "mqtt", "0x00178801003_light", device_id=bulb_dev.id
    )

    # 4. MQTT Temperature Sensor (must be excluded)
    climate_dev = dev_reg.async_get_or_create(
        config_entry_id=mqtt_entry.entry_id,
        identifiers={("mqtt", "zigbee2mqtt_0x00178801004")},
        manufacturer="Aqara",
        model="WSDCGQ11LM",
        name="office_temp",
    )
    ent_reg.async_get_or_create(
        "sensor", "mqtt", "0x00178801004_temperature", device_id=climate_dev.id
    )

    # 5. Non-MQTT device with _action sensor (must be excluded)
    non_mqtt_dev = dev_reg.async_get_or_create(
        config_entry_id=other_entry.entry_id,
        identifiers={("hue", "non_mqtt_1")},
        manufacturer="Signify",
        model="RWL022",
        name="native_hue_dimmer",
    )
    ent_reg.async_get_or_create(
        "event",
        "hue",
        "native_hue_action",
        device_id=non_mqtt_dev.id,
        suggested_object_id="native_hue_action",
    )

    def fake_info_for_device(_hass, device_id: str):
        if device_id == hue_dev.id:
            return {
                "entities": [],
                "triggers": [
                    {
                        "discovery_data": {
                            "topic": "homeassistant/device_automation/0x1/action_on_press/config",
                            "payload": {
                                "type": "action",
                                "subtype": "on_press",
                                "topic": "zigbee2mqtt/living_room_dimmer/action",
                            },
                        }
                    }
                ],
            }
        return {"entities": [], "triggers": []}

    with patch(
        "homeassistant.components.mqtt.debug_info.info_for_device",
        side_effect=fake_info_for_device,
    ):
        switches = list_z2m_switches(hass)

    assert len(switches) == 2
    by_topic = {sw["topic"]: sw for sw in switches}
    assert "zigbee2mqtt/living_room_dimmer" in by_topic
    assert (
        by_topic["zigbee2mqtt/living_room_dimmer"]["recommended_profile"]
        == "hue_dimmer"
    )
    assert by_topic["zigbee2mqtt/living_room_dimmer"]["area_name"] == "Living Room"

    assert "zigbee2mqtt/kitchen_remote" in by_topic
    assert (
        by_topic["zigbee2mqtt/kitchen_remote"]["recommended_profile"] == "ikea_styrbar"
    )


async def test_ws_list_z2m_switches_command_is_registered(hass: HomeAssistant) -> None:
    """Admin WebSocket command scheduled_scenes/z2m_switches/list is registered."""
    assert await async_setup(hass, {})
    assert f"{DOMAIN}/z2m_switches/list" in hass.data["websocket_api"]


async def test_list_z2m_switches_extracts_entity_subscription_topic(
    hass: HomeAssistant,
) -> None:
    """Discovery extracts base topics from action entity subscriptions and JSON payloads."""
    from homeassistant.helpers import device_registry as dr
    from homeassistant.helpers import entity_registry as er

    mqtt_entry = MockConfigEntry(domain="mqtt", title="MQTT")
    mqtt_entry.add_to_hass(hass)

    dev_reg = dr.async_get(hass)
    ent_reg = er.async_get(hass)

    rodret_dev = dev_reg.async_get_or_create(
        config_entry_id=mqtt_entry.entry_id,
        identifiers={("mqtt", "zigbee2mqtt_0x002")},
        manufacturer="IKEA",
        model="RODRET",
        name="Bedroom Dimmer",
    )
    rodret_ent = ent_reg.async_get_or_create(
        "sensor",
        "mqtt",
        "0x002_action",
        device_id=rodret_dev.id,
        suggested_object_id="bedroom_dimmer_action",
    )

    def fake_info(_hass, _device_id: str):
        return {
            "triggers": [],
            "entities": [
                {
                    "entity_id": rodret_ent.entity_id,
                    "subscriptions": [{"topic": "z2m_custom/bedroom_dimmer/action"}],
                    "discovery_data": {
                        "payload": '{"state_topic": "z2m_custom/bedroom_dimmer/action"}'
                    },
                }
            ],
        }

    with patch(
        "homeassistant.components.mqtt.debug_info.info_for_device",
        side_effect=fake_info,
    ):
        switches = list_z2m_switches(hass)

    assert len(switches) == 1
    assert switches[0]["topic"] == "z2m_custom/bedroom_dimmer"
    assert switches[0]["recommended_profile"] == "ikea_2button"
