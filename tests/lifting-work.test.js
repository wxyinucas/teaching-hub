import { describe, expect, it } from 'vitest'
import { weightBelow, workCell, workStrip } from '../src/lib/liftingWork.js'

function strips(pool, byPath) {
  return [0, 1].map(index => workStrip({ pool, byPath, index }))
}

describe('lifting work by source and by path', () => {
  it('counts both halves above the step and only the deep half below it', () => {
    expect([0, 0.5, 1, 2, 3].map(weightBelow)).toEqual([40, 30, 20, 10, 0])
    expect(weightBelow(1 - 0.001)).toBeCloseTo(20.02, 8)
    expect(weightBelow(1 + 0.001)).toBeCloseTo(19.99, 8)
  })

  it.each([false, true])('matches every row and column sum (pool: %s)', pool => {
    const cells = [0, 1].map(row => [0, 1].map(column => workCell({ pool, row, column })))
    expect(cells).toEqual(pool ? [[10, 20], [0, 20]] : [[10, 20], [0, 40]])
    for (const index of [0, 1]) {
      const row = cells[index][0] + cells[index][1]
      const column = cells[0][index] + cells[1][index]
      expect(row).toBe(workStrip({ pool, index, byPath: true }).work)
      expect(column).toBe(workStrip({ pool, index, byPath: false }).work)
    }
  })

  it('regroups the same 70 J by bucket or by shared route', () => {
    expect(strips(false, false)).toEqual([
      { start: 1, end: 1, weight: 10, distance: 1, work: 10, before: 0, total: 70 },
      { start: 3, end: 3, weight: 20, distance: 3, work: 60, before: 10, total: 70 },
    ])
    expect(strips(false, true)).toEqual([
      { start: 0, end: 1, weight: 30, distance: 1, work: 30, before: 0, total: 70 },
      { start: 1, end: 3, weight: 20, distance: 2, work: 40, before: 30, total: 70 },
    ])
  })

  it('regroups the stepped pool’s 50 kJ by layer or by mean crossing weight', () => {
    expect(strips(true, false)).toEqual([
      { start: 0, end: 1, weight: 20, distance: 0.5, work: 10, before: 0, total: 50 },
      { start: 1, end: 3, weight: 20, distance: 2, work: 40, before: 10, total: 50 },
    ])
    expect(strips(true, true)).toEqual([
      { start: 0, end: 1, weight: 30, distance: 1, work: 30, before: 0, total: 50 },
      { start: 1, end: 3, weight: 10, distance: 2, work: 20, before: 30, total: 50 },
    ])
  })
})
