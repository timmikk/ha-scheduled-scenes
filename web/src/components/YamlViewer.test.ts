import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import YamlViewer from './YamlViewer.vue'
import type { ScheduledScenesConfig } from '../types'

describe('YamlViewer.vue', () => {
  const sampleConfig: ScheduledScenesConfig = {
    curves: {
      warm_glow: {
        name: 'warm_glow',
        lights: ['light.spot_1'],
        points: [[1, 2200], [100, 4000]],
      },
    },
    brightness_curves: {},
    programs: [
      {
        name: 'living_room',
        lights: ['light.spot_1'],
        transition_time: 120,
        transition_interval: 120,
        schedule: [{ id: '1', time: '08:00', brightness: 100, temp: 4000 }],
      },
    ],
  }

  it('renders YAML output for given configuration', () => {
    const wrapper = mount(YamlViewer, {
      props: { config: sampleConfig },
    })

    const text = wrapper.text()
    expect(text).toContain('Home Assistant YAML Configuration')
    expect(text).toContain('living_room')
    expect(text).toContain('warm_glow')
  })

  it('opens import modal when Import YAML is clicked', async () => {
    const wrapper = mount(YamlViewer, {
      props: { config: sampleConfig },
    })

    expect(wrapper.find('textarea').exists()).toBe(false)
    const importBtn = wrapper.findAll('button').find((b) => b.text().includes('Import YAML'))
    expect(importBtn).toBeDefined()
    await importBtn!.trigger('click')

    expect(wrapper.find('textarea').exists()).toBe(true)
  })

  it('handles clipboard copy button', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      writable: true,
      configurable: true,
    })

    const wrapper = mount(YamlViewer, {
      props: { config: sampleConfig },
    })

    const copyBtn = wrapper.findAll('button').find((b) => b.text().includes('Copy YAML'))
    expect(copyBtn).toBeDefined()
    await copyBtn!.trigger('click')

    expect(writeTextMock).toHaveBeenCalled()
  })

  it('exports and imports z2m_switches losslessly', async () => {
    const configWithSwitches: ScheduledScenesConfig = {
      ...sampleConfig,
      programs: [
        {
          ...sampleConfig.programs[0],
          z2m_switches: [
            {
              topic: 'zigbee2mqtt/living_dimmer',
              profile: 'hue_dimmer',
              name: 'Living Dimmer',
              step: 15,
              hold_rate: 25,
              min_hold_brightness: 3,
              companion_programs: ['kitchen'],
              actions: { arrow_right_hold: 'resume_schedule' },
            },
          ],
        },
      ],
    }

    const wrapper = mount(YamlViewer, {
      props: { config: configWithSwitches },
    })

    const exportedYaml = wrapper.find('pre').text()
    expect(exportedYaml).toContain('z2m_switches:')
    expect(exportedYaml).toContain('zigbee2mqtt/living_dimmer')
    expect(exportedYaml).toContain('min_hold_brightness: 3')
    expect(exportedYaml).toContain('companion_programs:')
    expect(exportedYaml).toContain('arrow_right_hold: resume_schedule')

    // Re-import exported YAML and verify lossless round-trip
    await wrapper
      .findAll('button')
      .find((b) => b.text().includes('Import YAML'))!
      .trigger('click')
    await wrapper.find('textarea').setValue(exportedYaml)
    await wrapper
      .findAll('button')
      .find((b) => b.text().includes('Apply to Studio'))!
      .trigger('click')

    const emitted = wrapper.emitted('update:config')
    expect(emitted).toBeTruthy()
    const imported = emitted![0][0] as ScheduledScenesConfig
    expect(imported.programs[0].z2m_switches).toEqual([
      {
        topic: 'zigbee2mqtt/living_dimmer',
        profile: 'hue_dimmer',
        name: 'Living Dimmer',
        step: 15,
        hold_rate: 25,
        min_hold_brightness: 3,
        companion_programs: ['kitchen'],
        actions: { arrow_right_hold: 'resume_schedule' },
      },
    ])
  })
})
