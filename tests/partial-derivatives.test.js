import { describe, expect, it } from 'vitest'
import { saddle, sliceAt } from '../src/lib/partialDerivatives.js'

describe('partial derivative projections', () => {
  it('projects the same point into both planes and lifts each section back onto the surface', () => {
    const xSection = sliceAt('x', 1.5, 0.5)
    const ySection = sliceAt('y', 1.5, 0.5)
    expect(xSection).toMatchObject({ fixedAxis: 'y', fixed: 0.5, u: 1.5, z: 1, slope: 1.5 })
    expect(ySection).toMatchObject({ fixedAxis: 'x', fixed: 1.5, u: 0.5, z: 1, slope: -0.5 })

    for (const section of [xSection, ySection]) {
      expect(section.lift(section.u, section.z)).toEqual([1.5, 0.5, 1])
      for (const [t, height] of section.curve) {
        const [x, y, z] = section.lift(t, height)
        expect([x, y]).toEqual(section.axis === 'x' ? [t, 0.5] : [1.5, t])
        expect(z).toBeCloseTo(saddle(x, y))
      }
      for (const [t, height] of section.tangent) {
        expect(height).toBeCloseTo(section.z + section.slope * (t - section.u))
      }
    }
  })

  it.each([
    ['x', 0, 1, [[-2, -0.5], [2, -0.5]]],
    ['y', 1, 0, [[-2, 0.5], [2, 0.5]]],
    ['x', 2, 0, [[0, -2], [2, 2]]],
    ['y', 0, 2, [[0, 2], [2, -2]]],
    ['x', -2, 1, [[-2, 1.5], [-0.25, -2]]],
    ['y', 1, -2, [[-2, -1.5], [-0.25, 2]]],
  ])('clips the %s tangent at (%s, %s) to the projection square', (axis, x, y, endpoints) => {
    expect(sliceAt(axis, x, y).tangent).toEqual(endpoints)
  })
})
