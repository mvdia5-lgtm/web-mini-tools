const test = require('node:test')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright-core')

async function open(browser, file, width) {
  const page = await browser.newPage({
    viewport: { width, height: 800 }
  })
  page.setDefaultTimeout(4000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(pathToFileURL(file).href)
  assert.deepEqual(errors, [])
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  return page
}

test('Preview responds to invalid and corrected sizes', { timeout: 30000 }, async t => {
  const browser = await chromium.launch({ channel: 'chrome' })
  t.after(() => browser.close())

  for (const width of [320, 1280]) {
    const page = await open(browser, 'index.html', width)
    const min = page.getByLabel('Minimum size')
    const copy = page.getByRole('button')
    const preview = page.locator('aside')
    assert.ok(await preview.isVisible())
    assert.equal(await preview.evaluate(el => parseFloat(getComputedStyle(el).fontSize).toFixed(1)),
      width === 320 ? '24.0' : '61.5')
    await min.fill('90')
    assert.ok(await copy.isDisabled())
    assert.ok(await preview.isHidden())
    await min.fill('14')
    assert.ok(await copy.isEnabled())
    assert.ok(await preview.isVisible())
    assert.equal(await page.locator('code').textContent(), 'font-size: clamp(14px, -4px + 5vw, 68px);')
    await page.close()
  }
})
