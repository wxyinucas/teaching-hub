const levels = [0, 1, 3]
const bucketWeights = [10, 20]

// The first metre spans both halves of the pool. Below the step only
// the right half continues, carrying 10 kN per metre of depth.
export function weightBelow(depth) {
  return depth >= 1 ? 10 * (3 - depth) : 40 - 20 * depth
}

function sourceWeight(pool, index) {
  if (!pool) return bucketWeights[index]
  return weightBelow(levels[index]) - weightBelow(levels[index + 1])
}

// Columns are buckets or layers, rows are segments of the ascent.
export function workCell({ pool, row, column }) {
  if (row > column) return 0
  const length = levels[row + 1] - levels[row]
  // A water layer travels only half its own segment on average.
  const distance = pool && row === column ? length / 2 : length
  return sourceWeight(pool, column) * distance
}

// Depth increases from the rim downwards. Use N and J for the two buckets,
// kN and kJ for the pool. Distances are always in metres.
export function workStrip({ pool, byPath, index }) {
  const end = levels[index + 1]
  const start = pool || byPath ? levels[index] : end
  const mid = (start + end) / 2
  const distance = byPath ? end - start : mid
  let weight = sourceWeight(pool, index)
  if (byPath) {
    // Each segment stays on one side of the step, so its midpoint gives
    // the exact mean crossing weight.
    weight = pool ? weightBelow(mid) : bucketWeights.slice(index).reduce((a, b) => a + b)
  }
  const before = index === 0 ? 0 : (byPath ? 30 : 10)
  const total = pool ? 50 : 70
  return { start, end, weight, distance, work: weight * distance, before, total }
}
