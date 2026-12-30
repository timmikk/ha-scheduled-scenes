import type { DiscoveredZ2mSwitch, ScheduledScenesConfig } from '../types'

import { computed, ref, shallowRef, triggerRef } from 'vue'

export type Hass = {
  states: Record<string, { entity_id: string; attributes: Record<string, unknown>; state: string }>
  connected?: boolean
  callWS<T>(message: Record<string, unknown>): Promise<T>
  callService(domain: string, service: string, data: Record<string, unknown>): Promise<unknown>
}

const embedded = ref(false)
const currentHass = shallowRef<Hass>()
const connected = computed(() => Boolean(currentHass.value?.callWS && currentHass.value.connected !== false))

export const haBridge = {
  embedded,
  connected,
  setEmbedded(value: boolean) { embedded.value = value },
  setHass(hass?: Hass) { currentHass.value = hass; triggerRef(currentHass) },
  connection(): Hass | undefined { return connected.value ? currentHass.value : undefined },
  isConnected(): boolean { return connected.value },

  async loadConfig(): Promise<ScheduledScenesConfig> {
    const hass = this.connection()
    if (!hass) throw new Error('Home Assistant connection is not available')
    const config = await hass.callWS<ScheduledScenesConfig>({
      type: 'scheduled_scenes/config/get',
    })
    if (!config || !Array.isArray(config.programs) || !config.curves || Array.isArray(config.curves) || typeof config.curves !== 'object' || !config.brightness_curves || Array.isArray(config.brightness_curves) || typeof config.brightness_curves !== 'object') {
      throw new Error('Home Assistant returned an incomplete configuration')
    }
    return config
  },

  async saveConfig(config: ScheduledScenesConfig): Promise<void> {
    const hass = this.connection()
    if (!hass) throw new Error('Home Assistant connection is not available')
    await hass.callWS({
      type: 'scheduled_scenes/config/save',
      ...config,
    })
  },

  async listZ2mSwitches(): Promise<DiscoveredZ2mSwitch[]> {
    const hass = this.connection()
    if (!hass) throw new Error('Home Assistant connection is not available')
    const response = await hass.callWS<
      { switches?: DiscoveredZ2mSwitch[] } | DiscoveredZ2mSwitch[]
    >({
      type: 'scheduled_scenes/z2m_switches/list',
    })
    return Array.isArray(response) ? response : (response.switches ?? [])
  },
}
