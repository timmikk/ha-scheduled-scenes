import { afterEach, expect, it, vi } from 'vitest'
import { haBridge, type Hass } from './haBridge'
import { liveOutputService } from './liveOutputService'

afterEach(() => { haBridge.setHass(undefined); haBridge.setEmbedded(false) })

it('rejects incomplete configuration instead of substituting an empty one', async () => {
  haBridge.setHass({ states: {}, callWS: vi.fn().mockResolvedValue({ curves: {}, brightness_curves: {} }), callService: vi.fn() } as Hass)
  await expect(haBridge.loadConfig()).rejects.toThrow('incomplete configuration')
})

it('uses the panel connection for live services and rejects disconnected calls', async () => {
  const hass = { states: {}, connected: true, callWS: vi.fn(), callService: vi.fn().mockResolvedValue(undefined) } as Hass
  haBridge.setEmbedded(true)
  haBridge.setHass(hass)
  await liveOutputService.startLiveSession('office')
  expect(hass.callService).toHaveBeenCalledWith('scheduled_scenes', 'disable', { entity_id: 'switch.schedule_office' })
  await liveOutputService.stopLiveSession()
  haBridge.setHass({ ...hass, connected: false })
  await expect(liveOutputService.startLiveSession('office')).rejects.toThrow('connection is not available')
  await liveOutputService.stopLiveSession().catch(() => {})
})

it('loads real light, area and switch data into the entity provider', async () => {
  const { entityService } = await import('./entityService')
  entityService.clear()
  const callWS = vi.fn(async (message: Record<string, unknown>) => {
    if (message.type === 'config/entity_registry/list') return [{ entity_id: 'light.actual', area_id: 'office' }]
    if (message.type === 'config/area_registry/list') return [{ area_id: 'office', name: 'Office' }]
    if (message.type === 'scheduled_scenes/z2m_switches/list') return { switches: [{ name: 'Actual Switch', topic: 'actual' }] }
    throw new Error('unexpected command')
  })
  haBridge.setHass({ states: { 'light.actual': { entity_id: 'light.actual', state: 'on', attributes: { friendly_name: 'Actual Light' } } }, callWS, callService: vi.fn() } as unknown as Hass)
  await entityService.refreshFromHomeAssistant()
  expect(entityService.getAllLights()).toEqual([expect.objectContaining({ entity_id: 'light.actual', name: 'Actual Light', area_name: 'Office' })])
  expect(entityService.getAllZ2mSwitches()).toEqual([expect.objectContaining({ name: 'Actual Switch' })])
  entityService.clear()
})
