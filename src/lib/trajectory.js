// Classroom units: the ideal arc lasts one time unit and spans one distance unit.
// Both paths start at (0, 0) with velocity (1, 1/2) and gravity (0, -1).
const drag = 1.2
export function idealPosition(t) {
  return { x: t, y: t * (1 - t) / 2 }
}

// Linear drag, x'' = -k x', y'' = -1 - k y'. Air is at rest.
export function dragPosition(t) {
  const x = -Math.expm1(-drag * t) / drag
  return { x, y: x / 2 + (x - t) / drag }
}

function returnToGround() {
  let lo = 0
  let hi = 1
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2
    if (dragPosition(mid).y > 0) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

export const projectiles = [
  { id: 'ideal', name: '无阻力', position: idealPosition, peak: 0.5, end: 1 },
  { id: 'drag', name: '有阻力', position: dragPosition, peak: Math.log1p(drag / 2) / drag, end: returnToGround() },
]

// The record ends at t=0, h(0)=0.5, h'(0)=0.35. All continuations share
// this tangent. The middle one approaches H with h' = 3(H-h).
const h0 = 0.5
const climb = 0.35
export const pastHeight = t => h0 + climb * t + 0.1 * t * t - 0.05 * Math.sin(Math.PI * t) ** 2
export const futures = [
  { id: 'steady', name: '匀速爬升', height: t => h0 + climb * t },
  { id: 'level', name: '逐渐改平', height: t => h0 - climb * Math.expm1(-3 * t) / 3 },
  { id: 'descend', name: '转为下降', height: t => h0 + climb * t - 0.68 * t * t },
]
