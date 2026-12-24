function fluid(min,max,start,end) {
  if (![min,max,start,end].every(n=>Number.isFinite(n)&&n>0) || min>max || start>=end)
    throw new RangeError('Use positive values, increasing widths and a maximum size at least as large as the minimum.')
  const slope=(max-min)/(end-start)
  const round=n=>Number(n.toFixed(6))
  return 'clamp('+min+'px, '+round(min-start*slope)+'px + '+round(100*slope)+'vw, '+max+'px)'
}
if (typeof module!=='undefined') module.exports=fluid
