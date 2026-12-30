"""Native Zigbee2MQTT switch bindings, profiles, and hold-ramping runtime."""

from __future__ import annotations

import asyncio
import json
import logging
import time
from collections.abc import Callable
from dataclasses import dataclass, field
from enum import StrEnum
from typing import TYPE_CHECKING, Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant

from .const import (
    CONF_ACTIONS,
    CONF_COMPANION_PROGRAMS,
    CONF_DEVICE_ID,
    CONF_HOLD_RATE,
    CONF_MIN_HOLD_BRIGHTNESS,
    CONF_NAME,
    CONF_PROFILE,
    CONF_STEP,
    CONF_TOPIC,
    DEFAULT_HOLD_RATE,
    DEFAULT_HOLD_TICK_SECONDS,
    DEFAULT_MAX_HOLD_SECONDS,
    DEFAULT_MIN_HOLD_BRIGHTNESS,
    DEFAULT_SWITCH_STEP,
)

if TYPE_CHECKING:
    from .coordinator import ScheduledSceneProgram

_LOGGER = logging.getLogger(__name__)

DEDUP_WINDOW_SECONDS = 0.05
COMPANION_DEBOUNCE_SECONDS = 1.5
CLEAR_ACTION_TOKENS = frozenset({"", "none", "null"})


class SwitchOperation(StrEnum):
    """Canonical operations triggered by Zigbee2MQTT switch actions."""

    TURN_ON = "turn_on"
    TURN_OFF = "turn_off"
    TOGGLE = "toggle"
    RESUME_SCHEDULE = "resume_schedule"
    STEP_UP = "step_up"
    STEP_DOWN = "step_down"
    HOLD_UP = "hold_up"
    HOLD_DOWN = "hold_down"
    HOLD_STOP = "hold_stop"
    TURN_ON_WITH_COMPANIONS = "turn_on_with_companions"
    TURN_OFF_WITH_COMPANIONS = "turn_off_with_companions"
    TOGGLE_WITH_COMPANIONS = "toggle_with_companions"
    IGNORE = "ignore"


VALID_OPERATIONS: frozenset[str] = frozenset(op.value for op in SwitchOperation)

SWITCH_PROFILES: dict[str, dict[str, SwitchOperation]] = {
    "hue_dimmer": {
        "on_press": SwitchOperation.TURN_ON,
        "on_hold": SwitchOperation.TURN_ON_WITH_COMPANIONS,
        "off_press": SwitchOperation.TURN_OFF,
        "off_hold": SwitchOperation.TURN_OFF_WITH_COMPANIONS,
        "up_press": SwitchOperation.STEP_UP,
        "up_hold": SwitchOperation.HOLD_UP,
        "down_press": SwitchOperation.STEP_DOWN,
        "down_hold": SwitchOperation.HOLD_DOWN,
        "on_press_release": SwitchOperation.HOLD_STOP,
        "on_hold_release": SwitchOperation.HOLD_STOP,
        "on_release": SwitchOperation.HOLD_STOP,
        "off_press_release": SwitchOperation.HOLD_STOP,
        "off_hold_release": SwitchOperation.HOLD_STOP,
        "off_release": SwitchOperation.HOLD_STOP,
        "up_press_release": SwitchOperation.HOLD_STOP,
        "up_hold_release": SwitchOperation.HOLD_STOP,
        "up_release": SwitchOperation.HOLD_STOP,
        "down_press_release": SwitchOperation.HOLD_STOP,
        "down_hold_release": SwitchOperation.HOLD_STOP,
        "down_release": SwitchOperation.HOLD_STOP,
    },
    "ikea_styrbar": {
        "on": SwitchOperation.TURN_ON,
        "off": SwitchOperation.TURN_OFF,
        "brightness_move_up": SwitchOperation.HOLD_UP,
        "brightness_move_down": SwitchOperation.HOLD_DOWN,
        "brightness_stop": SwitchOperation.HOLD_STOP,
        "arrow_right_click": SwitchOperation.STEP_UP,
        "arrow_left_click": SwitchOperation.STEP_DOWN,
        "arrow_right_hold": SwitchOperation.IGNORE,
        "arrow_left_hold": SwitchOperation.IGNORE,
        "arrow_right_release": SwitchOperation.HOLD_STOP,
        "arrow_left_release": SwitchOperation.HOLD_STOP,
    },
    "ikea_2button": {
        "on": SwitchOperation.TURN_ON,
        "off": SwitchOperation.TURN_OFF,
        "brightness_move_up": SwitchOperation.HOLD_UP,
        "brightness_move_down": SwitchOperation.HOLD_DOWN,
        "brightness_stop": SwitchOperation.HOLD_STOP,
    },
    "ikea_5button": {
        "toggle": SwitchOperation.TOGGLE,
        "toggle_hold": SwitchOperation.TOGGLE_WITH_COMPANIONS,
        "brightness_up_click": SwitchOperation.STEP_UP,
        "brightness_down_click": SwitchOperation.STEP_DOWN,
        "brightness_up_hold": SwitchOperation.HOLD_UP,
        "brightness_down_hold": SwitchOperation.HOLD_DOWN,
        "brightness_up_release": SwitchOperation.HOLD_STOP,
        "brightness_down_release": SwitchOperation.HOLD_STOP,
        "arrow_right_click": SwitchOperation.RESUME_SCHEDULE,
    },
    "custom": {},
}


def normalize_action(raw: str) -> str:
    """Normalize a Z2M action token to lowercase snake_case."""
    return raw.strip().lower().replace("-", "_")


def validate_mqtt_topic(raw_topic: Any) -> str:
    """Validate and normalize a Z2M MQTT topic, rejecting wildcards and control chars."""
    if not isinstance(raw_topic, str):
        raise ValueError("MQTT topic must be a string")

    if any(ord(ch) < 32 or ord(ch) == 127 for ch in raw_topic):
        raise ValueError("MQTT topic must not contain control characters")

    topic = raw_topic.strip().rstrip("/")
    if not topic:
        raise ValueError("MQTT topic must not be empty")

    if "+" in topic or "#" in topic:
        raise ValueError("MQTT topic must not contain wildcards ('+' or '#')")

    return topic


def _normalize_companion_name(raw_name: Any) -> str:
    """Normalize a companion program name, stripping optional switch.schedule_ prefix."""
    if not isinstance(raw_name, str):
        raise ValueError("Companion program names must be strings")
    cleaned = raw_name.strip().lower().replace(" ", "_")
    if cleaned.startswith("switch.schedule_"):
        cleaned = cleaned.removeprefix("switch.schedule_")
    return cleaned


def _parse_int_range(value: Any, field_name: str, min_val: int, max_val: int) -> int:
    """Parse an integer within [min_val, max_val], rejecting booleans."""
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise ValueError(
            f"{field_name} must be an integer between {min_val} and {max_val}"
        )
    if isinstance(value, float) and not value.is_integer():
        raise ValueError(
            f"{field_name} must be an integer between {min_val} and {max_val}"
        )
    parsed = int(value)
    if parsed < min_val or parsed > max_val:
        raise ValueError(f"{field_name} must be between {min_val} and {max_val}")
    return parsed


def _parse_float_range(
    value: Any, field_name: str, min_val: float, max_val: float
) -> float:
    """Parse a float within [min_val, max_val], rejecting booleans."""
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise ValueError(
            f"{field_name} must be a number between {min_val} and {max_val}"
        )
    parsed = float(value)
    if parsed < min_val or parsed > max_val:
        raise ValueError(f"{field_name} must be between {min_val} and {max_val}")
    return parsed


def infer_switch_profile(manufacturer: str | None, model: str | None) -> str:
    """Infer a built-in Z2M switch profile from device manufacturer and model."""
    combined = f"{manufacturer or ''} {model or ''}".upper()
    if "RWL02" in combined or "324131092621" in combined:
        return "hue_dimmer"
    if any(token in combined for token in ("STYRBAR", "E2001", "E2002")):
        return "ikea_styrbar"
    if any(token in combined for token in ("E1743", "E2201", "RODRET")):
        return "ikea_2button"
    if any(token in combined for token in ("E1524", "E1810")):
        return "ikea_5button"
    return "custom"


@dataclass(frozen=True)
class Z2mSwitchBinding:
    """Validated declarative binding for a Zigbee2MQTT switch/remote."""

    topic: str
    profile: str = "custom"
    name: str | None = None
    device_id: str | None = None
    step: int = DEFAULT_SWITCH_STEP
    hold_rate: float = DEFAULT_HOLD_RATE
    min_hold_brightness: int = DEFAULT_MIN_HOLD_BRIGHTNESS
    companion_programs: tuple[str, ...] = ()
    actions: dict[str, SwitchOperation] = field(default_factory=dict)

    def resolve_action(self, raw_action: str) -> SwitchOperation | None:
        """Resolve a raw Z2M action string into a canonical SwitchOperation."""
        action = normalize_action(raw_action)
        if action in CLEAR_ACTION_TOKENS:
            return None

        if action in self.actions:
            return self.actions[action]

        profile_map = SWITCH_PROFILES.get(self.profile, {})
        if action in profile_map:
            return profile_map[action]

        if self.profile == "hue_dimmer" and action.endswith("_release"):
            return SwitchOperation.HOLD_STOP

        return None

    def to_dict(self) -> dict[str, Any]:
        """Serialize binding back to a clean configuration dictionary."""
        data: dict[str, Any] = {
            CONF_TOPIC: self.topic,
            CONF_PROFILE: self.profile,
            CONF_STEP: self.step,
            CONF_HOLD_RATE: self.hold_rate,
            CONF_MIN_HOLD_BRIGHTNESS: self.min_hold_brightness,
        }
        if self.name:
            data[CONF_NAME] = self.name
        if self.device_id:
            data[CONF_DEVICE_ID] = self.device_id
        if self.companion_programs:
            data[CONF_COMPANION_PROGRAMS] = list(self.companion_programs)
        if self.actions:
            data[CONF_ACTIONS] = {k: v.value for k, v in self.actions.items()}
        return data


def parse_z2m_switches(raw: Any) -> list[Z2mSwitchBinding]:
    """Parse and validate a list of Z2M switch binding dictionaries."""
    if raw is None:
        return []
    if not isinstance(raw, list):
        raise ValueError("z2m_switches must be a list")

    bindings: list[Z2mSwitchBinding] = []
    for item in raw:
        if not isinstance(item, dict):
            raise ValueError("Each z2m_switches entry must be a mapping")

        topic = validate_mqtt_topic(item.get(CONF_TOPIC))

        raw_profile = item.get(CONF_PROFILE, "custom")
        if not isinstance(raw_profile, str):
            raise ValueError("Switch profile must be a string")
        profile = raw_profile.strip().lower()
        if profile not in SWITCH_PROFILES:
            raise ValueError(
                f"Unknown switch profile '{profile}'; expected one of {sorted(SWITCH_PROFILES)}"
            )

        raw_name = item.get(CONF_NAME)
        if raw_name is not None and not isinstance(raw_name, str):
            raise ValueError("Switch name must be a string")
        name = (
            raw_name.strip() if isinstance(raw_name, str) and raw_name.strip() else None
        )

        raw_device_id = item.get(CONF_DEVICE_ID)
        if raw_device_id is not None and not isinstance(raw_device_id, str):
            raise ValueError("Switch device_id must be a string")
        device_id = (
            raw_device_id.strip()
            if isinstance(raw_device_id, str) and raw_device_id.strip()
            else None
        )

        step = _parse_int_range(
            item.get(CONF_STEP, DEFAULT_SWITCH_STEP), CONF_STEP, 1, 50
        )
        hold_rate = _parse_float_range(
            item.get(CONF_HOLD_RATE, DEFAULT_HOLD_RATE), CONF_HOLD_RATE, 5.0, 50.0
        )
        min_hold_brightness = _parse_int_range(
            item.get(CONF_MIN_HOLD_BRIGHTNESS, DEFAULT_MIN_HOLD_BRIGHTNESS),
            CONF_MIN_HOLD_BRIGHTNESS,
            0,
            20,
        )

        raw_companions = item.get(CONF_COMPANION_PROGRAMS)
        companions_list: list[str] = []
        if raw_companions is not None:
            if not isinstance(raw_companions, list):
                raise ValueError("companion_programs must be a list of program names")
            for comp in raw_companions:
                normalized_comp = _normalize_companion_name(comp)
                if normalized_comp and normalized_comp not in companions_list:
                    companions_list.append(normalized_comp)

        raw_actions = item.get(CONF_ACTIONS)
        actions: dict[str, SwitchOperation] = {}
        if raw_actions is not None:
            if not isinstance(raw_actions, dict):
                raise ValueError(
                    "actions must be a mapping of action token to operation"
                )
            for raw_act, raw_op in raw_actions.items():
                if not isinstance(raw_act, str) or not isinstance(raw_op, str):
                    raise ValueError("actions keys and values must be strings")
                norm_act = normalize_action(raw_act)
                if not norm_act:
                    raise ValueError("action key must not be empty")
                op_str = raw_op.strip().lower()
                if op_str not in VALID_OPERATIONS:
                    raise ValueError(
                        f"Unknown switch operation '{raw_op}' for action '{raw_act}'"
                    )
                actions[norm_act] = SwitchOperation(op_str)

        bindings.append(
            Z2mSwitchBinding(
                topic=topic,
                profile=profile,
                name=name,
                device_id=device_id,
                step=step,
                hold_rate=hold_rate,
                min_hold_brightness=min_hold_brightness,
                companion_programs=tuple(companions_list),
                actions=actions,
            )
        )

    return bindings


def validate_z2m_switches(raw: Any) -> list[dict[str, Any]]:
    """Voluptuous-compatible validator returning normalized switch binding dicts."""
    bindings = parse_z2m_switches(raw)
    return [binding.to_dict() for binding in bindings]


class Z2mSwitchBindingManager:
    """Manages MQTT subscriptions, deduplication, and hold-ramping for a program."""

    def __init__(
        self,
        hass: HomeAssistant,
        program: ScheduledSceneProgram,
        bindings: list[Z2mSwitchBinding],
        *,
        program_resolver: Callable[[HomeAssistant, str], ScheduledSceneProgram | None]
        | None = None,
        hold_tick_seconds: float = DEFAULT_HOLD_TICK_SECONDS,
        max_hold_seconds: float = DEFAULT_MAX_HOLD_SECONDS,
        dedup_window_seconds: float = DEDUP_WINDOW_SECONDS,
        companion_debounce_seconds: float = COMPANION_DEBOUNCE_SECONDS,
    ) -> None:
        """Initialize the Z2M switch binding manager."""
        self.hass = hass
        self.program = program
        self.bindings = list(bindings)
        self._program_resolver = program_resolver
        self.hold_tick_seconds = hold_tick_seconds
        self.max_hold_seconds = max_hold_seconds
        self.dedup_window_seconds = dedup_window_seconds
        self.companion_debounce_seconds = companion_debounce_seconds

        self._unsubs: list[CALLBACK_TYPE] = []
        self._last_seen: dict[tuple[str, str], float] = {}
        self._hold_tasks: dict[str, tuple[int, asyncio.Task[None]]] = {}
        self._companion_hold_active: dict[str, tuple[SwitchOperation, float]] = {}

    async def async_start(self) -> str | None:
        """Subscribe to MQTT topics for all bindings. Returns an error string on failure."""
        if not self.bindings:
            return None

        try:
            from homeassistant.components import mqtt
        except ImportError:
            err = "MQTT integration is not available for Z2M switch bindings"
            _LOGGER.warning("Program [%s]: %s", self.program.name, err)
            return err

        if not await mqtt.async_wait_for_mqtt_client(self.hass):
            err = (
                "MQTT integration is not configured or connected; Z2M switches inactive"
            )
            _LOGGER.warning("Program [%s]: %s", self.program.name, err)
            return err

        try:
            for binding in self.bindings:
                if binding.topic.endswith("/action"):
                    unsub = await mqtt.async_subscribe(
                        self.hass,
                        binding.topic,
                        self._make_plain_callback(binding),
                    )
                    self._unsubs.append(unsub)
                else:
                    unsub_action = await mqtt.async_subscribe(
                        self.hass,
                        f"{binding.topic}/action",
                        self._make_plain_callback(binding),
                    )
                    unsub_json = await mqtt.async_subscribe(
                        self.hass,
                        binding.topic,
                        self._make_json_callback(binding),
                    )
                    self._unsubs.extend((unsub_action, unsub_json))
        except Exception as exc:
            await self.async_stop()
            err = f"Failed to subscribe to MQTT for Z2M switches: {exc}"
            _LOGGER.error("Program [%s]: %s", self.program.name, err)
            return err

        return None

    async def async_stop(self) -> None:
        """Unsubscribe from all MQTT topics and cancel active hold tasks."""
        for unsub in self._unsubs:
            try:
                unsub()
            except Exception:  # pragma: no cover - defensive cleanup
                _LOGGER.debug("Error unsubscribing MQTT callback", exc_info=True)
        self._unsubs.clear()

        tasks_to_cancel = [task for _, task in self._hold_tasks.values()]
        self._hold_tasks.clear()
        for task in tasks_to_cancel:
            if not task.done():
                task.cancel()
        if tasks_to_cancel:
            await asyncio.gather(*tasks_to_cancel, return_exceptions=True)

        self._companion_hold_active.clear()
        self._last_seen.clear()

    def _make_plain_callback(self, binding: Z2mSwitchBinding) -> Callable[[Any], Any]:
        """Create an MQTT callback for plain-text `<topic>/action` messages."""

        async def _on_message(msg: Any) -> None:
            payload = msg.payload
            if isinstance(payload, bytes):
                payload = payload.decode("utf-8", errors="ignore")
            if not isinstance(payload, str):
                return
            await self.async_handle_action(binding, payload)

        return _on_message

    def _make_json_callback(self, binding: Z2mSwitchBinding) -> Callable[[Any], Any]:
        """Create an MQTT callback for Z2M 1.x JSON state `<topic>` messages."""

        async def _on_message(msg: Any) -> None:
            payload = msg.payload
            if isinstance(payload, bytes):
                payload = payload.decode("utf-8", errors="ignore")
            if not isinstance(payload, str):
                return
            stripped = payload.strip()
            if not stripped.startswith("{"):
                return
            try:
                data = json.loads(stripped)
            except ValueError:
                return
            if not isinstance(data, dict):
                return
            raw_action = data.get("action")
            if not isinstance(raw_action, str):
                return
            await self.async_handle_action(binding, raw_action)

        return _on_message

    async def async_handle_action(
        self, binding: Z2mSwitchBinding, raw_action: str
    ) -> None:
        """Normalize, deduplicate, resolve, and dispatch a Z2M action."""
        normalized = normalize_action(raw_action)
        if normalized in CLEAR_ACTION_TOKENS:
            return

        now_mono = time.monotonic()
        dedup_key = (binding.topic, normalized)
        prev_seen = self._last_seen.get(dedup_key)
        if prev_seen is not None and (now_mono - prev_seen) < self.dedup_window_seconds:
            return
        self._last_seen[dedup_key] = now_mono

        operation = binding.resolve_action(normalized)
        if operation is None or operation == SwitchOperation.IGNORE:
            return

        _LOGGER.debug(
            "Program [%s] Z2M switch [%s] action=%s -> operation=%s",
            self.program.name,
            binding.name or binding.topic,
            normalized,
            operation.value,
        )

        if operation == SwitchOperation.HOLD_STOP:
            self._cancel_hold(binding.topic)
            self._companion_hold_active.pop(binding.topic, None)
            return

        if operation == SwitchOperation.HOLD_UP:
            self._start_hold(
                binding, direction=1, action=normalized, operation=operation
            )
            return

        if operation == SwitchOperation.HOLD_DOWN:
            self._start_hold(
                binding, direction=-1, action=normalized, operation=operation
            )
            return

        # Any discrete action cancels an active hold ramp on the same switch.
        self._cancel_hold(binding.topic)

        if operation in (
            SwitchOperation.TURN_ON_WITH_COMPANIONS,
            SwitchOperation.TURN_OFF_WITH_COMPANIONS,
            SwitchOperation.TOGGLE_WITH_COMPANIONS,
        ):
            active = self._companion_hold_active.get(binding.topic)
            if (
                active is not None
                and active[0] == operation
                and (now_mono - active[1]) < self.companion_debounce_seconds
            ):
                self._companion_hold_active[binding.topic] = (operation, now_mono)
                return
            self._companion_hold_active[binding.topic] = (operation, now_mono)
            await self._execute_with_companions(binding, normalized, operation)
            return

        if operation == SwitchOperation.TURN_ON:
            await self.program.async_turn_on()
        elif operation == SwitchOperation.TURN_OFF:
            await self.program.async_turn_off()
        elif operation == SwitchOperation.TOGGLE:
            await self.program.async_toggle()
        elif operation == SwitchOperation.RESUME_SCHEDULE:
            await self.program.async_resume_schedule()
        elif operation == SwitchOperation.STEP_UP:
            await self.program.async_adjust_brightness(step=binding.step)
        elif operation == SwitchOperation.STEP_DOWN:
            await self.program.async_adjust_brightness(step=-binding.step)

        self._record_trigger(self.program, binding, normalized, operation)

    def _resolve_companion_programs(
        self, binding: Z2mSwitchBinding
    ) -> list[ScheduledSceneProgram]:
        """Resolve configured companion programs safely."""
        if not binding.companion_programs or self._program_resolver is None:
            return []
        companions: list[ScheduledSceneProgram] = []
        for comp_name in binding.companion_programs:
            prog = self._program_resolver(self.hass, comp_name)
            if prog is not None and prog is not self.program:
                companions.append(prog)
        return companions

    async def _execute_with_companions(
        self,
        binding: Z2mSwitchBinding,
        action: str,
        operation: SwitchOperation,
    ) -> None:
        """Execute an operation on the target room and any opted-in companions."""
        companions = self._resolve_companion_programs(binding)
        targets = [self.program, *companions]

        if operation == SwitchOperation.TURN_ON_WITH_COMPANIONS:
            for target in targets:
                await target.async_turn_on()
                self._record_trigger(target, binding, action, operation)
        elif operation == SwitchOperation.TURN_OFF_WITH_COMPANIONS:
            for target in targets:
                await target.async_turn_off()
                self._record_trigger(target, binding, action, operation)
        elif operation == SwitchOperation.TOGGLE_WITH_COMPANIONS:
            any_on = any(target.is_any_light_on() for target in targets)
            for target in targets:
                if any_on:
                    await target.async_turn_off()
                else:
                    await target.async_turn_on()
                self._record_trigger(target, binding, action, operation)

    def _record_trigger(
        self,
        target: ScheduledSceneProgram,
        binding: Z2mSwitchBinding,
        action: str,
        operation: SwitchOperation,
    ) -> None:
        """Attach Z2M trigger provenance to a program's last_command sensor state."""
        target.record_z2m_command(
            switch_name=binding.name or binding.topic,
            topic=binding.topic,
            action=action,
            operation=operation.value,
        )

    def _cancel_hold(self, topic: str) -> None:
        """Cancel any active hold-ramp task for a switch topic."""
        existing = self._hold_tasks.pop(topic, None)
        if existing is not None:
            _, task = existing
            if not task.done():
                task.cancel()

    def _start_hold(
        self,
        binding: Z2mSwitchBinding,
        *,
        direction: int,
        action: str,
        operation: SwitchOperation,
    ) -> None:
        """Start a smooth hold-ramp loop unless already ramping in the same direction."""
        existing = self._hold_tasks.get(binding.topic)
        if existing is not None:
            existing_dir, existing_task = existing
            if existing_dir == direction and not existing_task.done():
                return
            self._cancel_hold(binding.topic)

        task = self.hass.async_create_task(
            self._async_hold_ramp_loop(binding, direction, action, operation)
        )
        self._hold_tasks[binding.topic] = (direction, task)

    async def _async_hold_ramp_loop(
        self,
        binding: Z2mSwitchBinding,
        direction: int,
        action: str,
        operation: SwitchOperation,
    ) -> None:
        """Smoothly ramp brightness at fixed ticks until stopped, bounded, or timed out."""
        started_at = time.monotonic()
        current_b = float(self.program.get_current_room_brightness())
        delta = binding.hold_rate * self.hold_tick_seconds

        try:
            while True:
                if (time.monotonic() - started_at) >= self.max_hold_seconds:
                    _LOGGER.debug(
                        "Program [%s] Z2M hold watchdog expired after %.1fs for %s",
                        self.program.name,
                        self.max_hold_seconds,
                        binding.topic,
                    )
                    break

                if direction > 0:
                    next_b = min(100.0, current_b + delta)
                else:
                    next_b = max(float(binding.min_hold_brightness), current_b - delta)

                target_int = round(next_b)
                current_b = next_b

                if (
                    direction < 0
                    and target_int <= 0
                    and binding.min_hold_brightness == 0
                ):
                    await self.program.async_turn_off(
                        transition_time=self.hold_tick_seconds
                    )
                    self._record_trigger(self.program, binding, action, operation)
                    break

                await self.program.async_adjust_brightness(
                    brightness=target_int,
                    transition=self.hold_tick_seconds,
                )
                self._record_trigger(self.program, binding, action, operation)

                if direction > 0 and target_int >= 100:
                    break
                if direction < 0 and target_int <= binding.min_hold_brightness:
                    break

                await asyncio.sleep(self.hold_tick_seconds)
        except asyncio.CancelledError:
            raise
        finally:
            current = self._hold_tasks.get(binding.topic)
            if current is not None and current[1] is asyncio.current_task():
                self._hold_tasks.pop(binding.topic, None)
