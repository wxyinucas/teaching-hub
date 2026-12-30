// A function gives an ordered triple of heights. Coefficients act on those
// triples in exactly the same way as on the original functions.
const square = x => x * x
const one = () => 1
const parabola = {
  basis: [square], formula: 'ax^2', samples: [.5, 1, 1.5],
  ticks: ['0.5', '1', '1.5'], domain: [0, 1.65], range: [-2.6, 6],
  limits: [-1, 2.5],
}

// The same three heights encode the last independence problem and both solution families.
export const solutionFamily = {
  basis: [one, x => x], samples: [-1, 0, 1], ticks: ['−1', '0', '1'],
  domain: [-1.1, 1.1], range: [-2.7, 3.85], limits: [-1.2, 1.2],
  initial: [-.4, .5],
}

export const examples = [
  {
    ...parabola, id: 'multiple', choice: 'x^2', goal: '2x^2',
    target: x => 2 * square(x), initial: [1], align: [2],
    reason: '取 a = 2，第二个函数就是第一个函数的两倍。',
    identity: '2\\cdot x^2-1\\cdot(2x^2)\\equiv0',
  },
  {
    ...parabola, id: 'constant', choice: 'x^2', goal: '1',
    target: one, initial: [.5], align: [1],
    reason: '在 x = 1 处相等就要求 a = 1。此时 x = 0.5 处的高度只有 0.25，达不到 1。',
  },
  {
    id: 'identity', choice: '\\cos^2 x,\\ \\sin^2 x', goal: '1',
    basis: [x => Math.cos(x) ** 2, x => Math.sin(x) ** 2],
    formula: 'a\\cos^2 x+b\\sin^2 x', target: one,
    samples: [0, Math.PI / 4, Math.PI / 2], ticks: ['0', 'π/4', 'π/2'],
    domain: [-.18, Math.PI / 2 + .18], range: [-1.65, 1.85], limits: [-1.2, 1.2],
    initial: [.4, 1.1], align: [1, 1],
    reason: '两端分别确定 a = 1 和 b = 1。由三角恒等式，整条曲线都重合。',
    identity: '\\cos^2 x+\\sin^2 x-1\\equiv0',
  },
  {
    id: 'quadratic', choice: '1,\\ x', goal: 'x^2',
    ...solutionFamily, formula: 'a+bx', target: square,
    domain: [-1.2, 1.2], range: [-2.6, 2.6],
    initial: [.3, .7], align: [1, 0],
    reason: '两端都等于 1，直线只能是 y = 1。中间的高度相差 1，所以 1 和 x 拼不出 x²。',
  },
]

function samplePair({ basis, samples }, coefficients, targetFor) {
  const curve = x => basis.reduce((sum, fn, i) => sum + coefficients[i] * fn(x), 0)
  const target = targetFor(curve)
  const heights = fn => samples.map(x => Number(fn(x).toFixed(3)))
  return { curve, target, values: heights(curve), goal: heights(target) }
}

export function combination(example, coefficients) {
  const pair = samplePair(example, coefficients, () => example.target)
  const matches = pair.values.map((value, i) => value === pair.goal[i])
  // Matching finite samples alone cannot prove a function identity.
  const aligned = example.align.every((v, i) => v === coefficients[i])
  return { ...pair, matches, aligned }
}

export function translatedSolutions(coefficients, amount) {
  // At -1, 0, 1, adding t x² translates every triple by (t, 0, t).
  return samplePair(solutionFamily, coefficients, line => x => line(x) + amount * square(x))
}
