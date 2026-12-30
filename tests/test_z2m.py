"""Tests for native Zigbee2MQTT switch bindings and hold-ramping runtime."""

from __future__ import annotations

import asyncio
from types import SimpleNamespace
from unittest.mock import MagicMock, patch

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import async_mock_service

from custom_components.scheduled_scenes import resolve_program_by_name
from custom_components.scheduled_scenes.binary_sensor import (
    ScheduledSceneProblemBinarySensor,
)
from custom_components.scheduled_scenes.const import (
    CONF_LIGHTS,
    CONF_NAME,
    CONF_SCHEDULE,
    CONF_Z2M_SWITCHES,
    DOMAIN,
)
from custom_components.scheduled_scenes.coordinator import ScheduledSceneProgram
from custom_components.scheduled_scenes.sensor import ScheduledSceneSensor
from custom_components.scheduled_scenes.z2m import (
    SwitchOperation,
    Z2mSwitchBinding,
    Z2mSwitchBindingManager,
    infer_switch_profile,
    parse_z2m_switches,
    validate_mqtt_topic,
)

SAMPLE_SCHEDULE = [
    {"time": "06:00", "brightness": 30, "temp": 2400},
    {"time": "12:00", "brightness": 100, "temp": 4500},
    {"time": "22:00", "brightness": 20, "temp": 2200},
]


def _make_program(
    hass: HomeAssistant,
    name: str = "living_room",
    lights: list[str] | None = None,
    z2m_switches: list[dict] | None = None,
) -> ScheduledSceneProgram:
    return ScheduledSceneProgram(
        hass,
        {
            CONF_NAME: name,
            CONF_LIGHTS: lights or ["light.living_main"],
            CONF_SCHEDULE: SAMPLE_SCHEDULE,
            CONF_Z2M_SWITCHES: z2m_switches or [],
        },
    )


def test_profile_action_resolution_and_overrides() -> None:
    """Built-in switch profiles resolve canonical actions and respect overrides."""
    hue = Z2mSwitchBinding(topic="zigbee2mqtt/hue_dimmer", profile="hue_dimmer")
    assert hue.resolve_action("on-press") == SwitchOperation.TURN_ON
    assert hue.resolve_action("on_hold") == SwitchOperation.TURN_ON_WITH_COMPANIONS
    assert hue.resolve_action("off_press") == SwitchOperation.TURN_OFF
    assert hue.resolve_action("off_hold") == SwitchOperation.TURN_OFF_WITH_COMPANIONS
    assert hue.resolve_action("up_press") == SwitchOperation.STEP_UP
    assert hue.resolve_action("up_hold") == SwitchOperation.HOLD_UP
    assert hue.resolve_action("down_press") == SwitchOperation.STEP_DOWN
    assert hue.resolve_action("down_hold") == SwitchOperation.HOLD_DOWN
    assert hue.resolve_action("up_hold_release") == SwitchOperation.HOLD_STOP
    assert hue.resolve_action("custom_button_release") == SwitchOperation.HOLD_STOP
    assert hue.resolve_action("") is None
    assert hue.resolve_action("none") is None
    assert hue.resolve_action("null") is None

    # IKEA STYRBAR must not perform companion-room actions by default on arrow holds
    styrbar = Z2mSwitchBinding(topic="zigbee2mqtt/styrbar", profile="ikea_styrbar")
    assert styrbar.resolve_action("on") == SwitchOperation.TURN_ON
    assert styrbar.resolve_action("off") == SwitchOperation.TURN_OFF
    assert styrbar.resolve_action("brightness_move_up") == SwitchOperation.HOLD_UP
    assert styrbar.resolve_action("brightness_move_down") == SwitchOperation.HOLD_DOWN
    assert styrbar.resolve_action("brightness_stop") == SwitchOperation.HOLD_STOP
    assert styrbar.resolve_action("arrow_right_click") == SwitchOperation.STEP_UP
    assert styrbar.resolve_action("arrow_left_click") == SwitchOperation.STEP_DOWN
    assert styrbar.resolve_action("arrow_right_hold") == SwitchOperation.IGNORE
    assert styrbar.resolve_action("arrow_left_hold") == SwitchOperation.IGNORE
    assert styrbar.resolve_action("arrow_right_release") == SwitchOperation.HOLD_STOP
    assert styrbar.resolve_action("arrow_left_release") == SwitchOperation.HOLD_STOP

    # IKEA 2-button dimmer
    two_btn = Z2mSwitchBinding(topic="zigbee2mqtt/rodret", profile="ikea_2button")
    assert two_btn.resolve_action("on") == SwitchOperation.TURN_ON
    assert two_btn.resolve_action("off") == SwitchOperation.TURN_OFF
    assert two_btn.resolve_action("brightness_move_up") == SwitchOperation.HOLD_UP
    assert two_btn.resolve_action("brightness_move_down") == SwitchOperation.HOLD_DOWN
    assert two_btn.resolve_action("brightness_stop") == SwitchOperation.HOLD_STOP

    # IKEA 5-button remote
    five_btn = Z2mSwitchBinding(topic="zigbee2mqtt/tradfri_5", profile="ikea_5button")
    assert five_btn.resolve_action("toggle") == SwitchOperation.TOGGLE
    assert (
        five_btn.resolve_action("toggle_hold") == SwitchOperation.TOGGLE_WITH_COMPANIONS
    )
    assert five_btn.resolve_action("brightness_up_click") == SwitchOperation.STEP_UP
    assert five_btn.resolve_action("brightness_down_click") == SwitchOperation.STEP_DOWN
    assert five_btn.resolve_action("brightness_up_hold") == SwitchOperation.HOLD_UP
    assert five_btn.resolve_action("brightness_down_hold") == SwitchOperation.HOLD_DOWN
    assert five_btn.resolve_action("brightness_up_release") == SwitchOperation.HOLD_STOP
    assert (
        five_btn.resolve_action("brightness_down_release") == SwitchOperation.HOLD_STOP
    )
    assert (
        five_btn.resolve_action("arrow_right_click") == SwitchOperation.RESUME_SCHEDULE
    )

    # Custom profile and per-action overrides
    custom = Z2mSwitchBinding(
        topic="zigbee2mqtt/custom_btn",
        profile="custom",
        actions={"single": SwitchOperation.TOGGLE},
    )
    assert custom.resolve_action("single") == SwitchOperation.TOGGLE
    assert custom.resolve_action("double") is None

    overridden = parse_z2m_switches(
        [
            {
                "topic": "zigbee2mqtt/styrbar",
                "profile": "ikea_styrbar",
                "actions": {
                    "arrow-right-hold": "turn_on_with_companions",
                    "arrow_left_click": "resume_schedule",
                },
            }
        ]
    )[0]
    assert (
        overridden.resolve_action("arrow_right_hold")
        == SwitchOperation.TURN_ON_WITH_COMPANIONS
    )
    assert (
        overridden.resolve_action("arrow_left_click") == SwitchOperation.RESUME_SCHEDULE
    )


def test_topic_and_parameter_validation() -> None:
    """Topic validation rejects wildcards/control chars; numeric ranges are enforced."""
    assert (
        validate_mqtt_topic("  zigbee2mqtt/living_switch/  ")
        == "zigbee2mqtt/living_switch"
    )

    for bad_topic in (
        "",
        "   ",
        "/",
        "zigbee2mqtt/+",
        "zigbee2mqtt/#",
        "z2m/a\x00b",
        "z2m/a\nb",
    ):
        with pytest.raises(ValueError):
            validate_mqtt_topic(bad_topic)

    parsed = parse_z2m_switches(
        [
            {
                "topic": "zigbee2mqtt/hall_switch",
                "profile": "hue_dimmer",
                "companion_programs": ["switch.schedule_kitchen", "Office", "kitchen"],
            }
        ]
    )
    assert len(parsed) == 1
    assert parsed[0].min_hold_brightness == 1
    assert parsed[0].step == 10
    assert parsed[0].hold_rate == 20.0
    assert parsed[0].companion_programs == ("kitchen", "office")

    # Valid boundary values for min_hold_brightness (0..20)
    assert (
        parse_z2m_switches([{"topic": "z2m/s", "min_hold_brightness": 0}])[
            0
        ].min_hold_brightness
        == 0
    )
    assert (
        parse_z2m_switches([{"topic": "z2m/s", "min_hold_brightness": 20}])[
            0
        ].min_hold_brightness
        == 20
    )

    # Invalid parameter values
    for bad_entry in (
        {"topic": "z2m/s", "min_hold_brightness": -1},
        {"topic": "z2m/s", "min_hold_brightness": 21},
        {"topic": "z2m/s", "min_hold_brightness": True},
        {"topic": "z2m/s", "step": 0},
        {"topic": "z2m/s", "step": 51},
        {"topic": "z2m/s", "hold_rate": 4.5},
        {"topic": "z2m/s", "hold_rate": 51},
        {"topic": "z2m/s", "profile": "nonexistent"},
        {"topic": "z2m/s", "actions": {"on": "not_an_operation"}},
        {"topic": "z2m/s", "companion_programs": "kitchen"},
    ):
        with pytest.raises(ValueError):
            parse_z2m_switches([bad_entry])


def test_infer_switch_profile() -> None:
    """Profile inference maps known Hue and IKEA remote models accurately."""
    assert infer_switch_profile("Signify Netherlands B.V.", "RWL022") == "hue_dimmer"
    assert infer_switch_profile("Philips", "324131092621") == "hue_dimmer"
    assert (
        infer_switch_profile("IKEA", "STYRBAR remote control (E2002)") == "ikea_styrbar"
    )
    assert infer_switch_profile("IKEA", "E2001") == "ikea_styrbar"
    assert (
        infer_switch_profile("IKEA", "RODRET wireless dimmer (E2201)") == "ikea_2button"
    )
    assert infer_switch_profile("IKEA", "E1743") == "ikea_2button"
    assert infer_switch_profile("IKEA", "E1810") == "ikea_5button"
    assert infer_switch_profile("IKEA", "E1524") == "ikea_5button"
    assert infer_switch_profile("Generic", "SW-01") == "custom"


async def test_dual_z2m_topics_dedup_and_clear_frames(hass: HomeAssistant) -> None:
    """Subscribes to both JSON and plain-text topics, deduplicates within 50ms, and ignores clears."""
    turn_on_calls = async_mock_service(hass, "light", "turn_on")
    hass.states.async_set("light.living_main", "off")

    binding = Z2mSwitchBinding(
        topic="zigbee2mqtt/living_dimmer",
        profile="hue_dimmer",
        name="Living Dimmer",
    )
    program = _make_program(hass, z2m_switches=[binding.to_dict()])

    callbacks: dict[str, object] = {}
    unsub_mock = MagicMock()

    async def fake_subscribe(_hass, topic, callback, **_kwargs):
        callbacks[topic] = callback
        return unsub_mock

    with (
        patch(
            "homeassistant.components.mqtt.async_wait_for_mqtt_client",
            return_value=True,
        ),
        patch(
            "homeassistant.components.mqtt.async_subscribe", side_effect=fake_subscribe
        ),
    ):
        manager = Z2mSwitchBindingManager(hass, program, [binding])
        err = await manager.async_start()
        assert err is None
        assert set(callbacks) == {
            "zigbee2mqtt/living_dimmer/action",
            "zigbee2mqtt/living_dimmer",
        }

        plain_cb = callbacks["zigbee2mqtt/living_dimmer/action"]
        json_cb = callbacks["zigbee2mqtt/living_dimmer"]

        # Clear frames & non-action state frames are ignored
        await plain_cb(SimpleNamespace(payload=""))
        await plain_cb(SimpleNamespace(payload="none"))
        await plain_cb(SimpleNamespace(payload="null"))
        await json_cb(SimpleNamespace(payload='{"battery": 98}'))
        await json_cb(SimpleNamespace(payload='{"action": ""}'))
        await json_cb(SimpleNamespace(payload="not-json"))
        assert len(turn_on_calls) == 0

        # Dual delivery within 50ms (Z2M 1.x JSON 'on-press' + Z2M 2.0 plain 'on_press') fires once
        with patch(
            "custom_components.scheduled_scenes.z2m.time.monotonic",
            side_effect=[10.00, 10.02, 10.20],
        ):
            await json_cb(SimpleNamespace(payload='{"action": "on-press"}'))
            await plain_cb(SimpleNamespace(payload=b"on_press"))
            assert len(turn_on_calls) == 1

            # Double-click >150ms later fires a second time
            await plain_cb(SimpleNamespace(payload="on_press"))
            assert len(turn_on_calls) == 2

        assert program.last_command == "z2m turn on"
        assert program.last_command_details["source"] == "z2m"
        assert program.last_command_details["switch"] == "Living Dimmer"
        assert program.last_command_details["topic"] == "zigbee2mqtt/living_dimmer"
        assert program.last_command_details["action"] == "on_press"
        assert program.last_command_details["operation"] == "turn_on"

        sensor = ScheduledSceneSensor(program, "entry_1")
        assert sensor.extra_state_attributes["z2m_switches"] == [
            "zigbee2mqtt/living_dimmer"
        ]

        await manager.async_stop()
        assert unsub_mock.call_count == 2


async def test_action_suffix_topic_subscribes_only_once(hass: HomeAssistant) -> None:
    """Topics already ending in /action subscribe only to that plain-text topic."""
    binding = Z2mSwitchBinding(
        topic="zigbee2mqtt/hall_switch/action", profile="ikea_2button"
    )
    program = _make_program(hass)
    subscribed_topics: list[str] = []

    async def fake_subscribe(_hass, topic, _callback, **_kwargs):
        subscribed_topics.append(topic)
        return lambda: None

    with (
        patch(
            "homeassistant.components.mqtt.async_wait_for_mqtt_client",
            return_value=True,
        ),
        patch(
            "homeassistant.components.mqtt.async_subscribe", side_effect=fake_subscribe
        ),
    ):
        manager = Z2mSwitchBindingManager(hass, program, [binding])
        assert await manager.async_start() is None
        assert subscribed_topics == ["zigbee2mqtt/hall_switch/action"]
        await manager.async_stop()


async def test_hold_ramp_up_and_cancel_on_release(hass: HomeAssistant) -> None:
    """Smooth hold-ramping sends incremental brightness transitions and cancels on release."""
    turn_on_calls = async_mock_service(hass, "light", "turn_on")
    hass.states.async_set("light.living_main", "on", {"brightness": 102})  # ~40%

    binding = Z2mSwitchBinding(
        topic="zigbee2mqtt/living_dimmer",
        profile="hue_dimmer",
        hold_rate=20.0,
    )
    program = _make_program(hass)
    manager = Z2mSwitchBindingManager(
        hass,
        program,
        [binding],
        hold_tick_seconds=0.02,
        max_hold_seconds=1.0,
    )

    await manager.async_handle_action(binding, "up_hold")
    await asyncio.sleep(0.05)
    # Sending repeated up_hold keepalive does not reset the ramp
    await manager.async_handle_action(binding, "up_hold")
    await asyncio.sleep(0.01)
    await manager.async_handle_action(binding, "up_hold_release")
    count_after_stop = len(turn_on_calls)
    await asyncio.sleep(0.05)

    assert count_after_stop >= 2
    assert len(turn_on_calls) == count_after_stop
    assert program.manual_brightness is not None
    assert program.manual_brightness > 40
    await manager.async_stop()


@pytest.mark.parametrize(
    ("min_floor", "expect_turn_off", "expected_final_brightness"),
    [
        (1, False, 1),
        (5, False, 5),
        (0, True, None),
    ],
)
async def test_hold_ramp_down_respects_min_hold_brightness(
    hass: HomeAssistant,
    min_floor: int,
    expect_turn_off: bool,
    expected_final_brightness: int | None,
) -> None:
    """Hold-down clamps at min_hold_brightness and only turns off when floor is 0%."""
    async_mock_service(hass, "light", "turn_on")
    turn_off_calls = async_mock_service(hass, "light", "turn_off")
    hass.states.async_set("light.living_main", "on", {"brightness": 31})  # ~12%

    binding = Z2mSwitchBinding(
        topic="zigbee2mqtt/living_dimmer",
        profile="ikea_styrbar",
        hold_rate=50.0,
        min_hold_brightness=min_floor,
    )
    program = _make_program(hass)
    manager = Z2mSwitchBindingManager(
        hass,
        program,
        [binding],
        hold_tick_seconds=0.05,
        max_hold_seconds=2.0,
    )

    await manager.async_handle_action(binding, "brightness_move_down")
    await asyncio.sleep(0.35)

    if expect_turn_off:
        assert len(turn_off_calls) == 1
        assert program.enabled is False
    else:
        assert len(turn_off_calls) == 0
        assert program.manual_brightness == expected_final_brightness

    await manager.async_stop()


async def test_hold_ramp_watchdog_stops_when_release_dropped(
    hass: HomeAssistant,
) -> None:
    """Dropped release packet stops hold-ramping once the watchdog expires."""
    turn_on_calls = async_mock_service(hass, "light", "turn_on")
    hass.states.async_set("light.living_main", "on", {"brightness": 26})  # ~10%

    binding = Z2mSwitchBinding(
        topic="zigbee2mqtt/living_dimmer",
        profile="ikea_2button",
        hold_rate=5.0,
    )
    program = _make_program(hass)
    manager = Z2mSwitchBindingManager(
        hass,
        program,
        [binding],
        hold_tick_seconds=0.02,
        max_hold_seconds=0.07,
    )

    await manager.async_handle_action(binding, "brightness_move_up")
    await asyncio.sleep(0.15)

    count_after_watchdog = len(turn_on_calls)
    await asyncio.sleep(0.06)

    assert count_after_watchdog >= 1
    assert len(turn_on_calls) == count_after_watchdog
    assert binding.topic not in manager._hold_tasks
    await manager.async_stop()


async def test_companion_room_hold_debouncing_and_opt_in(hass: HomeAssistant) -> None:
    """Companion long-press fires once per hold gesture and stays room-local if unset."""
    turn_on_calls = async_mock_service(hass, "light", "turn_on")
    turn_off_calls = async_mock_service(hass, "light", "turn_off")
    hass.states.async_set("light.living_main", "off")
    hass.states.async_set("light.kitchen_main", "off")

    living = _make_program(hass, name="living_room", lights=["light.living_main"])
    kitchen = _make_program(hass, name="kitchen", lights=["light.kitchen_main"])
    hass.data.setdefault(DOMAIN, {})["e1"] = living
    hass.data[DOMAIN]["e2"] = kitchen

    # 1. With companion_programs configured
    binding_with_comp = Z2mSwitchBinding(
        topic="zigbee2mqtt/living_dimmer",
        profile="hue_dimmer",
        companion_programs=("kitchen",),
    )
    manager = Z2mSwitchBindingManager(
        hass,
        living,
        [binding_with_comp],
        program_resolver=resolve_program_by_name,
        dedup_window_seconds=0.0,
        companion_debounce_seconds=1.5,
    )

    with patch(
        "custom_components.scheduled_scenes.z2m.time.monotonic",
        side_effect=[100.0, 100.4, 100.8, 101.0],
    ):
        await manager.async_handle_action(binding_with_comp, "on_hold")
        # Repeated hold keepalive within 1.5s is debounced
        await manager.async_handle_action(binding_with_comp, "on_hold")
        assert len(turn_on_calls) == 2  # living + kitchen once each

        # Release resets debounce so a new gesture fires again
        await manager.async_handle_action(binding_with_comp, "on_hold_release")
        await manager.async_handle_action(binding_with_comp, "on_hold")
        assert len(turn_on_calls) == 4

    # Toggle with companions turns all off when any light is on
    hass.states.async_set("light.living_main", "on")
    five_btn = Z2mSwitchBinding(
        topic="zigbee2mqtt/five_btn",
        profile="ikea_5button",
        companion_programs=("kitchen",),
    )
    await manager.async_handle_action(five_btn, "toggle_hold")
    assert len(turn_off_calls) == 2

    # 2. Without companion_programs, acts only on target room
    turn_on_calls.clear()
    binding_local = Z2mSwitchBinding(
        topic="zigbee2mqtt/local_dimmer",
        profile="hue_dimmer",
        companion_programs=(),
    )
    await manager.async_handle_action(binding_local, "on_hold")
    assert len(turn_on_calls) == 1
    assert turn_on_calls[0].data["entity_id"] == "light.living_main"
    await manager.async_stop()


async def test_missing_mqtt_sets_problem_without_aborting_startup(
    hass: HomeAssistant,
) -> None:
    """Missing MQTT integration surfaces z2m_error on problem sensor while schedule still starts."""
    hass.states.async_set("light.living_main", "on")
    program = _make_program(
        hass,
        z2m_switches=[{"topic": "zigbee2mqtt/living_dimmer", "profile": "hue_dimmer"}],
    )

    with patch(
        "homeassistant.components.mqtt.async_wait_for_mqtt_client",
        return_value=False,
    ):
        await program.async_start()

    assert program.current_transition is not None
    assert program.z2m_error is not None
    assert program.is_problem is True

    problem_sensor = ScheduledSceneProblemBinarySensor(program, "entry_1")
    assert problem_sensor.is_on is True
    assert problem_sensor.extra_state_attributes["z2m_error"] == program.z2m_error

    await program.async_stop()


async def test_discrete_operations_and_toggle_off_companions(
    hass: HomeAssistant,
) -> None:
    """Discrete turn_off, toggle, step_up/down, resume_schedule, and turn_off_with_companions work."""
    turn_on_calls = async_mock_service(hass, "light", "turn_on")
    turn_off_calls = async_mock_service(hass, "light", "turn_off")
    hass.states.async_set("light.living_main", "on", {"brightness": 128})
    hass.states.async_set("light.kitchen_main", "on", {"brightness": 128})

    living = _make_program(hass, name="living_room", lights=["light.living_main"])
    kitchen = _make_program(hass, name="kitchen", lights=["light.kitchen_main"])
    hass.data.setdefault(DOMAIN, {})["e1"] = living
    hass.data[DOMAIN]["e2"] = kitchen

    binding = Z2mSwitchBinding(
        topic="zigbee2mqtt/living_5btn",
        profile="ikea_5button",
        step=15,
        companion_programs=("kitchen",),
        actions={"off_all": SwitchOperation.TURN_OFF_WITH_COMPANIONS},
    )
    manager = Z2mSwitchBindingManager(
        hass,
        living,
        [binding],
        program_resolver=resolve_program_by_name,
        dedup_window_seconds=0.0,
    )

    # Step up & step down
    await manager.async_handle_action(binding, "brightness_up_click")
    assert living.manual_brightness == 65
    await manager.async_handle_action(binding, "brightness_down_click")
    assert living.manual_brightness == 50

    # Resume schedule clears manual override
    await manager.async_handle_action(binding, "arrow_right_click")
    assert living.manual_brightness is None

    # Toggle turns off when on, then turns on when off
    await manager.async_handle_action(binding, "toggle")
    assert len(turn_off_calls) == 1
    hass.states.async_set("light.living_main", "off")
    turn_on_before = len(turn_on_calls)
    await manager.async_handle_action(binding, "toggle")
    assert len(turn_on_calls) == turn_on_before + 1

    # Turn off with companions turns off both rooms
    turn_off_before = len(turn_off_calls)
    await manager.async_handle_action(binding, "off_all")
    assert len(turn_off_calls) == turn_off_before + 2
    await manager.async_stop()
