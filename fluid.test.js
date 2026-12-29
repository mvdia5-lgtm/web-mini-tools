const test = require('node:test')
const assert = require('node:assert/strict')
const fluid = require('./fluid')

test('scales from 16px to 32px between 400px and 1200px', () => {
  assert.equal(fluid(16, 32, 400, 1200), 'clamp(16px, 8px + 2vw, 32px)')
})

test('keeps negative offsets', () => {
  assert.equal(fluid(12, 48, 400, 800), 'clamp(12px, -24px + 9vw, 48px)')
})

test('rounds the default preview to six decimal places', () => {
  assert.equal(fluid(24, 68, 360, 1440), 'clamp(24px, 9.333333px + 4.074074vw, 68px)')
})

test('rejects reversed sizes and identical breakpoints', () => {
  assert.throws(() => fluid(12, 10, 400, 800), RangeError)
  assert.throws(() => fluid(12, 20, 400, 400), RangeError)
})

test('rejects missing or non-positive values', () => {
  assert.throws(() => fluid(NaN, 24, 320, 960), RangeError)
  assert.throws(() => fluid(Infinity, 24, 320, 960), RangeError)
  assert.throws(() => fluid(0, 20, 320, 960), RangeError)
  assert.throws(() => fluid(12, 20, -320, 960), RangeError)
  assert.throws(() => fluid(12, 20, 320, 0), RangeError)
})
