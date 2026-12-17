// The generating region is in the xy plane. A positive radius starts towards +z.
const { PI, sin, cos, asin } = Math
export const fullTurn = 2 * PI
export const heightAt = x => x === PI ? 0 : 2 * sin(x)

export function sectionAt(axis, level) {
  if (axis === 'x') return { inner: 0, outer: heightAt(level) }
  const inner = asin(level / 2)
  return { inner, outer: PI - inner }
}

export function regionsOf({ problem, axis, part }) {
  if (problem !== '649') return ['sine']
  if (axis === 'x' && (part === 'upper' || part === 'lower')) return [part]
  return ['upper', 'lower']
}

// Trace the original boundary from left to right, including its endpoints.
export function regionPoint(kind, t) {
  if (kind === 'upper') return [2 - cos(PI * t), t === 1 ? 0 : sin(PI * t)]
  if (kind === 'lower') return [1 + 2*t, 4*t*(t-1)]
  return [PI * t, heightAt(PI * t)]
}

// Radii are distances. Keep the starting side separately: at half a turn
// the two halves of a diameter sweep opposite semicircles, not the same one.
export function slicesAt(sweep) {
  const { axis, level, problem } = sweep
  if (problem !== '649') return [{ kind: 'sine', sign: 1, ...sectionAt(axis, level) }]
  if (axis === 'y') {
    const upper = level >= 0
    const halfWidth = Math.sqrt(Math.max(0, upper ? 1 - level**2 : 1 + level))
    return [{ kind: upper ? 'upper' : 'lower', sign: 1, inner: 2 - halfWidth, outer: 2 + halfWidth }]
  }
  const u = Math.max(0, 1 - (level - 2)**2)
  return regionsOf(sweep).map(kind => ({
    kind, sign: kind === 'upper' ? 1 : -1,
    inner: 0, outer: kind === 'upper' ? Math.sqrt(u) : u,
  }))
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

// Non-axial views trace the two extreme projections of each row of the
// profile. Draw each part separately so overlap remains visible.
export function projectionOf(sweep, view, kind) {
  const { axis, angle, level } = sweep
  const cuts = slicesAt(sweep)
  const cut = kind ? cuts.find(item => item.kind === kind) : cuts[0]
  kind ??= cut.kind
  const paired = kind !== 'sine'
  const alongX = axis === 'x'
  const endView = alongX ? 'side' : 'top'
  const plane = view === 'section' ? endView : view
  const labels = { front: 'xy', side: 'zy', top: 'xz' }[plane]
  if (plane === endView) {
    // Looking along y, the entire region in 649 stays at least 1 away
    // from the axis. The hole in a particular slice can be larger.
    const radius = paired ? (alongX ? 1 : 3) : (alongX ? 2 : PI)
    return { kind, labels, radius, hole: paired && !alongX ? 1 : 0, cut }
  }

  const depth = plane !== 'front'
  const sign = alongX && kind === 'lower' ? -1 : 1
  const point = (s, u) => alongX ? [s, sign * u] : [u, s]
  const half = 48
  const profile = Array.from({ length: 2 * half + 1 }, (_, i) => regionPoint(kind, i / (2 * half)))
  const lo = [], hi = []
  // For a horizontal row, the left endpoint fixes the right by symmetry.
  // Sampling the original curve avoids inverse functions at their endpoints.
  for (const [x, y] of alongX ? profile : profile.slice(0, half + 1)) {
    const s = alongX ? x : y
    const radii = alongX ? { inner: 0, outer: Math.abs(y) } : { inner: x, outer: (paired ? 4 : PI) - x }
    const [a, b] = projectedSpan(radii, angle, depth)
    lo.push(point(s, a))
    hi.push(point(s, b))
  }
  return {
    kind, labels, outline: lo.concat(hi.reverse()), profile,
    initial: !depth && cut ? [point(level, cut.inner), point(level, cut.outer)] : [],
    line: cut ? projectedSpan(cut, angle, depth).map(u => point(level, u)) : [],
  }
}
