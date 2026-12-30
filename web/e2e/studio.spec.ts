import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

test.describe('Scheduled Scenes Studio E2E Smoke Suite', () => {
  test('boots without console errors and renders core components', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    await page.goto('/')

    // Verify page title / heading
    await expect(page.locator('h1, h2, h3').first()).toBeVisible()

    // Assert zero unhandled console exceptions
    expect(errors).toHaveLength(0)

    // Verify presence of room configuration elements
    await expect(page.locator('text=Real-Time Scrubbing & Room Simulator')).toBeVisible()

    // Verify time range input exists
    const timeScrubber = page.locator('input[type="range"][max="1439"]')
    await expect(timeScrubber).toBeVisible()

    // Verify YAML preview exists
    await expect(page.locator('text=Home Assistant YAML Configuration')).toBeVisible()
    await expect(page.locator('pre').first()).toBeVisible()
  })

  test('scrubbing time slider updates simulator display', async ({ page }) => {
    await page.goto('/')

    const scrubber = page.locator('input[type="range"][max="1439"]')
    await expect(scrubber).toBeVisible()

    // Read initial time
    const initialText = await page.locator('text=/\\d\\d:\\d\\d/').first().textContent()
    expect(initialText).toBeTruthy()

    // Move slider value
    await scrubber.fill('720') // 12:00
    await scrubber.dispatchEvent('input')

    // Verify time text shows 12:00
    await expect(page.locator('text=12:00').first()).toBeVisible()
  })

  test('mobile viewport renders switch controls without horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')

    const assertNoHorizontalOverflow = async () => {
      const dims = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }))
      expect(dims.scrollWidth).toBeLessThanOrEqual(dims.clientWidth)
    }

    await expect(page.locator('text=Z2M Switches')).toBeVisible()
    await assertNoHorizontalOverflow()

    // Open "+ Add Z2M Switch" popover and verify found devices + search fit within mobile viewport
    await page.locator('button:has-text("+ Add Z2M Switch")').click()
    await expect(page.locator('text=Found Zigbee2MQTT Devices')).toBeVisible()
    await expect(page.locator('text=Kitchen STYRBAR Remote')).toBeVisible()
    await page.locator('input[aria-label="Search Zigbee2MQTT devices"]').fill('STYRBAR')
    await expect(page.locator('text=Kitchen STYRBAR Remote')).toBeVisible()
    await assertNoHorizontalOverflow()

    // Close popover and open inline switch configuration panel
    await page.locator('button:has-text("+ Add Z2M Switch")').click()
    await page.locator('button:has-text("Living Room Wall Dimmer")').first().click()
    await expect(page.locator('text=Hold Dim Floor (%)')).toBeVisible()
    await assertNoHorizontalOverflow()

    // Expand Custom Action Overrides and verify default supported actions + custom input fit cleanly
    await page.locator('button:has-text("Custom Action Overrides")').click()
    await expect(page.locator('text=Supported Actions for Hue Dimmer')).toBeVisible()
    await expect(page.locator('select[aria-label="Operation for on_press"]')).toBeVisible()
    await expect(page.locator('input[aria-label="Custom Z2M action token"]')).toBeVisible()
    await assertNoHorizontalOverflow()
  })
})

test('Home Assistant custom panel receives a delayed connection', async ({ page }) => {
  await page.goto('/')
  const bundle = readFileSync(fileURLToPath(new URL('../../custom_components/scheduled_scenes/frontend/dist/panel.js', import.meta.url)), 'utf8')
  await page.addScriptTag({ type: 'module', content: bundle })
  await page.waitForFunction(() => !!customElements.get('scheduled-scenes-panel'))
  await page.evaluate(() => {
    const panel = document.createElement('scheduled-scenes-panel')
    document.body.replaceChildren(panel)
  })
  await expect(page.getByText('Waiting for Home Assistant connection.')).toBeVisible()
  await expect(page.getByText('Standalone Demo')).toHaveCount(0)
  await page.evaluate(() => {
    const panel = document.querySelector('scheduled-scenes-panel') as HTMLElement & { hass: unknown }
    panel.hass = {
      connected: true,
      states: {},
      callService: async () => {},
      callWS: async (message: { type: string }) => {
        if (message.type === 'scheduled_scenes/config/get') return { programs: [], curves: {}, brightness_curves: {} }
        if (message.type === 'scheduled_scenes/z2m_switches/list') return { switches: [] }
        return []
      },
    }
  })
  await expect(page.getByRole('button', { name: 'Apply to Home Assistant' })).toBeEnabled()
  await expect(page.getByText('Standalone Demo')).toHaveCount(0)
  page.once('dialog', (dialog) => dialog.accept('Office'))
  await page.getByTitle('Add another room').click()
  await page.getByRole('button', { name: /Add Z2M Switch/ }).click()
  await expect(page.getByText('Found Zigbee2MQTT Devices')).toBeVisible()
  await page.getByRole('searchbox', { name: 'Search Zigbee2MQTT devices' }).fill('test')
  await expect(page.getByText('Found Zigbee2MQTT Devices')).toBeVisible()
  await page.getByText('Room Name', { exact: true }).click()
  await expect(page.getByText('Found Zigbee2MQTT Devices')).toHaveCount(0)
  await page.getByRole('button', { name: /Add Light/ }).click()
  await expect(page.getByPlaceholder(/Search/).first()).toBeVisible()
})
