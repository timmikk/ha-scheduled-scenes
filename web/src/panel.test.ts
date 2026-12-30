import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import './panel'
import type { Hass } from './services/haBridge'

const emptyConfig = { programs: [], curves: {}, brightness_curves: {} }
function connection(overrides: { fail?: boolean; connected?: boolean } = {}) {
  const callWS = vi.fn(async (message: Record<string, unknown>) => {
    if (message.type === 'scheduled_scenes/config/get') {
      if (overrides.fail) throw new Error('Config unavailable')
      return structuredClone(emptyConfig)
    }
    if (message.type === 'config/entity_registry/list' || message.type === 'config/area_registry/list') return []
    if (message.type === 'scheduled_scenes/z2m_switches/list') return { switches: [] }
    return undefined
  })
  return { connected: overrides.connected ?? true, states: {}, callWS, callService: vi.fn() } as unknown as Hass
}

describe('Home Assistant custom panel', () => {
  let panel: (HTMLElement & { hass: Hass }) | undefined
  afterEach(() => { panel?.remove(); panel = undefined; vi.restoreAllMocks(); vi.unstubAllGlobals() })

  it('waits for the hass property, loads real empty data and preserves edits after reconnect', async () => {
    panel = document.createElement('scheduled-scenes-panel') as typeof panel
    document.body.append(panel!)
    await flushPromises()
    const root = panel!.shadowRoot!
    expect(root.textContent).toContain('Waiting for Home Assistant connection')
    expect(root.textContent).not.toContain('Standalone Demo')
    expect(root.querySelector('button[title="Add another room"]')).toBeNull()
    const hass = connection()
    panel!.hass = hass
    await flushPromises()
    expect(root.textContent).toContain('Home Assistant')
    expect(root.textContent).not.toContain('living_room')
    expect(hass.callWS).toHaveBeenCalledWith({ type: 'scheduled_scenes/config/get' })
    vi.stubGlobal('prompt', vi.fn(() => 'My Room'))
    ;(root.querySelector('button[title="Add another room"]') as HTMLButtonElement).click()
    await flushPromises()
    panel!.hass = { ...hass, connected: false }
    await flushPromises()
    expect(root.textContent).toContain('Waiting for Home Assistant connection')
    panel!.hass = hass
    await flushPromises()
    expect(root.textContent).toContain('My Room')
    expect(vi.mocked(hass.callWS).mock.calls.filter(([m]) => m.type === 'scheduled_scenes/config/get')).toHaveLength(1)
    const apply = Array.from(root.querySelectorAll('button')).find((button) => button.textContent?.includes('Apply to Home Assistant'))!
    apply.click()
    await flushPromises()
    expect(hass.callWS).toHaveBeenCalledWith(expect.objectContaining({ type: 'scheduled_scenes/config/save', programs: [expect.objectContaining({ name: 'My Room' })] }))
  })

  it('does not expose demo data or allow saving if loading fails, and retries', async () => {
    panel = document.createElement('scheduled-scenes-panel') as typeof panel
    document.body.append(panel!)
    panel!.hass = connection({ fail: true })
    await flushPromises()
    const root = panel!.shadowRoot!
    expect(root.textContent).toContain('Config unavailable')
    expect(root.textContent).not.toContain('Standalone Demo')
    const apply = Array.from(root.querySelectorAll('button')).find((button) => button.textContent?.includes('Apply to Home Assistant'))!
    expect(apply.disabled).toBe(true)
    const hass = connection()
    panel!.hass = hass
    ;(Array.from(root.querySelectorAll('button')).find((button) => button.textContent?.includes('Retry'))!).click()
    await flushPromises()
    expect(apply.disabled).toBe(false)
    expect(hass.callWS).toHaveBeenCalledWith({ type: 'scheduled_scenes/config/get' })
  })
})
