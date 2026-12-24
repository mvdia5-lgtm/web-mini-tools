const test = require('node:test')
const assert = require('node:assert/strict')
const fluid = require('./fluid')
test('interpolates from 16 to 32 pixels',()=>{
  assert.equal(fluid(16,32,400,1200),'clamp(16px, 8px + 2vw, 32px)')
})
test('allows negative intercepts',()=>{
  assert.equal(fluid(12,48,400,800),'clamp(12px, -24px + 9vw, 48px)')
})
test('rejects invalid bounds',()=>{
  for(const args of [[12,10,400,800],[12,20,400,400],[NaN,24,320,960],[0,20,320,960]])
    assert.throws(()=>fluid(...args),RangeError)
})
