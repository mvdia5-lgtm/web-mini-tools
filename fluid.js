function fluid(min, max, start, end) {
  const valid = [min, max, start, end].every(n => Number.isFinite(n) && n > 0)
  if (!valid || min > max || start >= end) {
    throw new RangeError('Use positive values, increasing widths and a maximum size at least as large as the minimum.')
  }

  const slope = (max - min) / (end - start)
  const offset = Number((min - start * slope).toFixed(6))
  const vw = Number((100 * slope).toFixed(6))

  return `clamp(${min}px, ${offset}px + ${vw}vw, ${max}px)`
}

if (typeof module !== 'undefined') module.exports = fluid
