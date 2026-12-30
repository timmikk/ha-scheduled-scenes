export interface LightOverride {
  brightness?: number
  temp?: number
}

export interface ScheduleStep {
  id: string
  time: string // "HH:MM"
  brightness: number // 0-100
  temp?: number // Kelvin e.g. 2700
  lights?: Record<string, LightOverride>
  dynamic?: DynamicPointConfig
}

export interface ResolvedScheduleStep extends ScheduleStep {
  resolvedMinuteOfDay: number
}

export type DynamicPointSourceType = 'sun' | 'sensor'
export type SunEvent = 'sunrise' | 'sunset' | 'solar_noon' | 'solar_midnight' | 'dawn' | 'dusk' | 'elevation'
export type OffsetUnit = 'time' | 'angle'
export interface DynamicPointConfig {
  type: DynamicPointSourceType
  event?: SunEvent
  elevation?: number
  direction?: 'rising' | 'setting' | 'any'
  offset_value?: number
  offset_unit?: OffsetUnit
  overlap_priority?: number
}

export interface DimToWarmCurve {
  name: string
  lights: string[]
  points: [number, number][] // [brightness, kelvin]
}

export interface BrightnessCurve {
  name: string
  lights: string[]
  points: [number, number][] // [room_brightness, fixture_brightness]
}

export type Z2mSwitchProfile =
  | 'hue_dimmer'
  | 'ikea_styrbar'
  | 'ikea_2button'
  | 'ikea_5button'
  | 'custom'

export type Z2mSwitchOperation =
  | 'turn_on'
  | 'turn_off'
  | 'toggle'
  | 'resume_schedule'
  | 'step_up'
  | 'step_down'
  | 'hold_up'
  | 'hold_down'
  | 'hold_stop'
  | 'turn_on_with_companions'
  | 'turn_off_with_companions'
  | 'toggle_with_companions'
  | 'ignore'

export interface Z2mSwitchBinding {
  topic: string
  profile: Z2mSwitchProfile
  name?: string
  device_id?: string
  step?: number
  hold_rate?: number
  min_hold_brightness?: number
  companion_programs?: string[]
  actions?: Record<string, Z2mSwitchOperation>
}

export interface DiscoveredZ2mSwitch {
  device_id: string
  name: string
  topic: string
  manufacturer?: string | null
  model?: string | null
  area_id?: string | null
  area_name?: string | null
  recommended_profile: Z2mSwitchProfile
}

export interface ProgramConfig {
  name: string
  lights: string[]
  transition_time: number
  transition_interval: number
  transition_time_on?: number
  transition_time_on_light_turn_on?: number
  enable_when_light_turn_on?: boolean
  disable_when_lights_off?: boolean
  allow_turn_on_if_any_on?: boolean
  manual_override_timeout?: number
  z2m_switches?: Z2mSwitchBinding[]
  schedule: ScheduleStep[]
}

export interface ScheduledScenesConfig {
  curves: Record<string, DimToWarmCurve>
  brightness_curves: Record<string, BrightnessCurve>
  programs: ProgramConfig[]
}

export interface HAArea {
  area_id: string
  name: string
}

export interface HALightEntity {
  entity_id: string
  name: string
  area_id?: string
  area_name?: string
  state?: 'on' | 'off'
  supported_color_modes?: string[]
  min_mireds?: number
  max_mireds?: number
  min_color_temp_kelvin: number
  max_color_temp_kelvin: number
}

// Backwards-compatibility alias
export type MockLight = HALightEntity

// Live Mode types
export type LiveModeType = 'off' | 'room' | 'dim_to_warm'

export interface FixtureLiveTarget {
  entityId: string
  brightnessPct: number
  kelvin?: number
}

export interface FixtureLiveState extends FixtureLiveTarget {
  updatedAt: number
  status: 'synced' | 'sending' | 'error'
}

export interface HAConnectionConfig {
  url: string
  token: string
  resumeOnExit: boolean
}
