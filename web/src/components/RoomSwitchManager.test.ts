import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import RoomSwitchManager from './RoomSwitchManager.vue'
import type { Z2mSwitchBinding } from '../types'

describe('RoomSwitchManager.vue', () => {
  const initialBinding: Z2mSwitchBinding = {
    topic: 'zigbee2mqtt/living_room_wall_dimmer',
    profile: 'hue_dimmer',
    name: 'Living Room Wall Dimmer',
    step: 10,
    hold_rate: 20,
    min_hold_brightness: 1,
    companion_programs: [],
  }

  it('adds a discovered Z2M switch from the popover', async () => {
    const wrapper = mount(RoomSwitchManager, {
      props: {
        modelValue: [],
        roomName: 'living_room',
        availablePrograms: ['living_room', 'kitchen'],
      },
    })

    const addTrigger = wrapper.findAll('button').find((b) => b.text().includes('+ Add Z2M Switch'))
    expect(addTrigger).toBeDefined()
    await addTrigger!.trigger('click')

    const livingSwitchBtn = wrapper
      .findAll('button')
      .find((b) => b.text().includes('Living Room Wall Dimmer'))
    expect(livingSwitchBtn).toBeDefined()
    await livingSwitchBtn!.trigger('click')

    const emitted = wrapper.emitted('update:modelValue')
    expect(emitted).toBeTruthy()
    const updated = emitted![0][0] as Z2mSwitchBinding[]
    expect(updated).toHaveLength(1)
    expect(updated[0].topic).toBe('zigbee2mqtt/living_room_wall_dimmer')
    expect(updated[0].profile).toBe('hue_dimmer')
    expect(updated[0].min_hold_brightness).toBe(1)
  })

  it('lists all found devices immediately and filters them via the search field', async () => {
    const wrapper = mount(RoomSwitchManager, {
      props: {
        modelValue: [initialBinding],
        roomName: 'living_room',
        availablePrograms: ['living_room', 'kitchen'],
      },
    })

    await wrapper
      .findAll('button')
      .find((b) => b.text().includes('+ Add Z2M Switch'))!
      .trigger('click')

    // Even when living_room already has its switch assigned, all found devices are listed
    expect(wrapper.text()).toContain('Found Zigbee2MQTT Devices')
    expect(wrapper.text()).toContain('Kitchen STYRBAR Remote')
    expect(wrapper.text()).toContain('Bedroom Bedside Dimmer')
    expect(wrapper.text()).toContain('Added')

    const searchInput = wrapper.find('input[aria-label="Search Zigbee2MQTT devices"]')
    await searchInput.setValue('E2002')
    expect(wrapper.text()).toContain('Kitchen STYRBAR Remote')
    expect(wrapper.text()).not.toContain('Bedroom Bedside Dimmer')
  })

  it('validates and rejects wildcard MQTT topics in manual entry', async () => {
    const wrapper = mount(RoomSwitchManager, {
      props: {
        modelValue: [],
        roomName: 'hallway',
        availablePrograms: ['hallway', 'living_room'],
      },
    })

    await wrapper
      .findAll('button')
      .find((b) => b.text().includes('+ Add Z2M Switch'))!
      .trigger('click')

    const topicInput = wrapper.find('input[placeholder="zigbee2mqtt/hallway_switch"]')
    await topicInput.setValue('zigbee2mqtt/#')
    expect(wrapper.text()).toContain('MQTT wildcards (+ and #) are not allowed.')

    const addBtn = wrapper.findAll('button').find((b) => b.text().trim() === 'Add')
    expect(addBtn?.attributes('disabled')).toBeDefined()

    await topicInput.setValue('zigbee2mqtt/custom_hall_switch')
    await addBtn!.trigger('click')

    const emitted = wrapper.emitted('update:modelValue')
    expect(emitted).toBeTruthy()
    expect((emitted![0][0] as Z2mSwitchBinding[])[0].topic).toBe('zigbee2mqtt/custom_hall_switch')
  })

  it('edits min_hold_brightness, companion rooms, custom overrides, and removes switches', async () => {
    const wrapper = mount(RoomSwitchManager, {
      props: {
        modelValue: [initialBinding],
        roomName: 'living_room',
        availablePrograms: ['living_room', 'kitchen', 'hallway'],
      },
    })

    // Open inline configuration popover
    const chipBtn = wrapper
      .findAll('button')
      .find((b) => b.text().includes('Living Room Wall Dimmer'))
    await chipBtn!.trigger('click')

    // Update Hold Dim Floor (%) to 5
    const minHoldInput = wrapper.find('#min-hold-0')
    await minHoldInput.setValue('5')
    let lastEmit = wrapper.emitted('update:modelValue')!.at(-1)![0] as Z2mSwitchBinding[]
    expect(lastEmit[0].min_hold_brightness).toBe(5)

    // Companion rooms should list siblings (kitchen, hallway) and exclude living_room
    const kitchenPill = wrapper.findAll('button').find((b) => b.text().trim() === 'kitchen')
    expect(kitchenPill).toBeDefined()
    expect(wrapper.findAll('button').find((b) => b.text().trim() === 'living_room')).toBeUndefined()
    await kitchenPill!.trigger('click')
    lastEmit = wrapper.emitted('update:modelValue')!.at(-1)![0] as Z2mSwitchBinding[]
    expect(lastEmit[0].companion_programs).toEqual(['kitchen'])

    // Expand Custom Action Overrides and add an override
    const overridesToggle = wrapper
      .findAll('button')
      .find((b) => b.text().includes('Custom Action Overrides'))
    await overridesToggle!.trigger('click')

    const actionInput = wrapper.find('input[placeholder="arrow_right_hold"]')
    await actionInput.setValue('double-press')
    const addOverrideBtn = wrapper.findAll('button').find((b) => b.text().trim() === '+')
    await addOverrideBtn!.trigger('click')
    lastEmit = wrapper.emitted('update:modelValue')!.at(-1)![0] as Z2mSwitchBinding[]
    expect(lastEmit[0].actions).toEqual({ double_press: 'resume_schedule' })

    // Remove the switch binding
    const removeBtn = wrapper.find('button[title="Remove zigbee2mqtt/living_room_wall_dimmer from room"]')
    await removeBtn.trigger('click')
    lastEmit = wrapper.emitted('update:modelValue')!.at(-1)![0] as Z2mSwitchBinding[]
    expect(lastEmit).toEqual([])
  })

  it('lists default supported profile actions for override and reverts when set back to default', async () => {
    const styrbarBinding: Z2mSwitchBinding = {
      topic: 'zigbee2mqtt/kitchen_styrbar_remote',
      profile: 'ikea_styrbar',
      name: 'Kitchen STYRBAR Remote',
      step: 10,
      hold_rate: 20,
      min_hold_brightness: 1,
      companion_programs: [],
    }
    const wrapper = mount(RoomSwitchManager, {
      props: {
        modelValue: [styrbarBinding],
        roomName: 'kitchen',
        availablePrograms: ['kitchen', 'living_room'],
      },
    })

    // Open inline editor and expand Custom Action Overrides
    await wrapper
      .findAll('button')
      .find((b) => b.text().includes('Kitchen STYRBAR Remote'))!
      .trigger('click')
    await wrapper
      .findAll('button')
      .find((b) => b.text().includes('Custom Action Overrides'))!
      .trigger('click')

    // All default supported actions for ikea_styrbar are listed
    expect(wrapper.text()).toContain('Supported Actions for IKEA STYRBAR')
    const arrowRightHoldSelect = wrapper.find('select[aria-label="Operation for arrow_right_hold"]')
    expect(arrowRightHoldSelect.exists()).toBe(true)
    expect((arrowRightHoldSelect.element as HTMLSelectElement).value).toBe('ignore')

    // Override a default action directly from its dropdown
    await arrowRightHoldSelect.setValue('turn_on_with_companions')
    let lastEmit = wrapper.emitted('update:modelValue')!.at(-1)![0] as Z2mSwitchBinding[]
    expect(lastEmit[0].actions).toEqual({ arrow_right_hold: 'turn_on_with_companions' })

    // Selecting the default operation back removes the override cleanly
    await wrapper.setProps({ modelValue: lastEmit })
    await arrowRightHoldSelect.setValue('ignore')
    lastEmit = wrapper.emitted('update:modelValue')!.at(-1)![0] as Z2mSwitchBinding[]
    expect(lastEmit[0].actions).toBeUndefined()
  })
})
