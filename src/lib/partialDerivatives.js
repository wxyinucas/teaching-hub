// The two projections use the same horizontal and vertical units.
export const limit = 2
export const saddle = (x, y) => (x * x - y * y) / 2

export function sliceAt(axis, x, y) {
  const alongX = axis === 'x'
  const fixed = alongX ? y : x
  const u = alongX ? x : y
  const z = saddle(x, y)
  const slope = alongX ? x : -y
  const lift = (t, h) => alongX ? [t, fixed, h] : [fixed, t, h]
  const curve = Array.from({ length: 81 }, (_, i) => {
    const t = limit * (i / 40 - 1)
    return [t, alongX ? saddle(t, y) : saddle(x, t)]
  })

  // Clip the tangent to the same square in both views.
  let start = -limit
  let end = limit
  if (slope !== 0) {
    const a = u + (-limit - z) / slope
    const b = u + (limit - z) / slope
    start = Math.max(start, Math.min(a, b))
    end = Math.min(end, Math.max(a, b))
  }
  const tangent = [start, end].map(t => [t, z + slope * (t - u)])
  return { axis, fixedAxis: alongX ? 'y' : 'x', fixed, u, z, slope, lift, curve, tangent }
}
