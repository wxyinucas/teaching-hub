// The generating region is in the xy plane. Both sweeps start towards +z.
const { PI, sin, cos, asin } = Math
export const fullTurn = 2 * PI
export const heightAt = x => x === PI ? 0 : 2 * sin(x)

export function sectionAt(axis, level) {
  if (axis === 'x') return { inner: 0, outer: heightAt(level) }
  const inner = asin(level / 2)
  return { inner, outer: PI - inner }
}

// s is measured along the rotation axis, r is the perpendicular distance.
export function orbit(axis, s, r, angle) {
  const u = r * cos(angle)
  const z = r * sin(angle)
  return axis === 'x' ? [s, u, z] : [u, s, z]
}

export function profilePoint(axis, x, angle) {
  const y = heightAt(x)
  return axis === 'x' ? orbit(axis, x, y, angle) : orbit(axis, y, x, angle)
}

// Extremes of r cos(t) or r sin(t) over the entire sweep, not just the
// two end faces. A horizontal slice need not reach the rotation axis.
export function projectedSpan({ inner, outer }, angle, depth) {
  const lo = depth ? Math.min(0, sin(Math.min(angle, 1.5 * PI))) : cos(Math.min(angle, PI))
  const hi = depth ? sin(Math.min(angle, PI / 2)) : 1
  return [lo * (lo < 0 ? outer : inner), hi * outer]
}

export function projectionOf({ axis, angle, level }, view) {
  const cut = sectionAt(axis, level)
  const alongX = axis === 'x'
  const endView = alongX ? 'side' : 'top'
  const plane = view === 'section' ? endView : view
  const labels = { front: 'xy', side: 'zy', top: 'xz' }[plane]
  if (plane === endView) {
    // The full projection reaches the axis even if this one slice does not.
    const radius = alongX ? 2 : PI
    return { labels, radius, cut }
  }

  const depth = plane !== 'front'
  const point = (s, u) => alongX ? [s, u] : [u, s]
  const span = s => projectedSpan(sectionAt(axis, s), angle, depth)
  const lo = [], hi = []
  for (let i = 0; i <= 96; i++) {
    // Parameterising by x avoids the vertical tangent of arcsin(y/2) at y=2.
    const s = alongX ? PI * i / 96 : heightAt(PI * i / 192)
    const [a, b] = span(s)
    lo.push(point(s, a))
    hi.push(point(s, b))
  }
  const initial = depth ? [] : [cut.inner, cut.outer].map(r => point(level, r))
  return {
    labels, outline: lo.concat(hi.reverse()), initial,
    line: span(level).map(u => point(level, u)),
  }
}
