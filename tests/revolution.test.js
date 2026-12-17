import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { fullTurn, profilePoint, projectedSpan, projectionOf, sectionAt } from '../src/lib/revolution.js'
import RevolutionDemo from '../src/components/demos/RevolutionDemo.vue'

const { PI } = Math
describe('sweeping the sine region', () => {
  it('rotates the same profile around either axis towards positive z', () => {
    const x = PI / 6
    for (const axis of ['x', 'y']) {
      const original = profilePoint(axis, x, 0)
      const end = profilePoint(axis, x, fullTurn)
      ;[x, 1, 0].forEach((coordinate, i) => {
        expect(original[i]).toBeCloseTo(coordinate)
        expect(end[i]).toBeCloseTo(coordinate)
      })
    }
    expect(profilePoint('x', x, PI / 2)[2]).toBeCloseTo(1)
    expect(profilePoint('y', x, PI / 2)[2]).toBeCloseTo(x)
  })

  it('distinguishes a disk, an annulus, and their degenerate endpoints', () => {
    expect(sectionAt('x', PI / 2)).toEqual({ inner: 0, outer: 2 })
    expect(sectionAt('x', PI)).toEqual({ inner: 0, outer: 0 })
    const model = { axis: 'y', level: 1, angle: fullTurn }
    const top = projectionOf(model, 'top')
    expect(top.radius).toBe(PI)
    expect(top.cut.inner).toBeCloseTo(PI / 6)
    expect(top.cut.outer).toBeCloseTo(5 * PI / 6)
    expect(sectionAt('y', 0)).toEqual({ inner: 0, outer: PI })
    expect(sectionAt('y', 2)).toEqual({ inner: PI / 2, outer: PI / 2 })
  })

  it('retains extrema that were swept earlier and projects the entire solid', () => {
    const cut = sectionAt('y', 1)
    expect(projectedSpan(cut, 0, false)).toEqual([cut.inner, cut.outer])
    expect(projectedSpan(cut, PI / 3, false)[0]).toBeCloseTo(cut.inner / 2)
    expect(projectedSpan(cut, PI, true)).toEqual([0, cut.outer])
    expect(projectedSpan(cut, 1.25 * PI, true)[0]).toBeCloseTo(-cut.outer / Math.SQRT2)
    expect(projectedSpan(cut, fullTurn, true)).toEqual([-cut.outer, cut.outer])
    const front = projectionOf({ axis: 'y', angle: fullTurn, level: 1 }, 'front')
    expect(front.line).toEqual([[-cut.outer, 1], [cut.outer, 1]])
    expect(front.initial).toEqual([[cut.inner, 1], [cut.outer, 1]])
  })
})

let wrapper
afterEach(() => wrapper?.unmount())

describe('rotation controls', () => {
  it('shares angle and slice across views and remembers both cut positions', async () => {
    wrapper = mount(RevolutionDemo, { global: { stubs: { RevolutionSpace: true } } })
    const slice = () => wrapper.get('[data-view="section"] .slice').attributes('d')
    const top = () => wrapper.get('[data-view="top"] .area').attributes('d')
    await wrapper.get('#slice-level').setValue(25)
    expect(wrapper.get('#slice-level').attributes('aria-valuetext')).toBe('x = 0.25π')
    await wrapper.get('[data-axis="y"]').trigger('click')
    await wrapper.get('[data-view-toggle="top"]').trigger('click')
    expect(wrapper.get('#slice-level').attributes('aria-valuetext')).toBe('y = 1')
    expect(slice().match(/M/g)).toHaveLength(2)
    expect(top().match(/M/g)).toHaveLength(1)
    const disk = top()
    await wrapper.get('#slice-level').setValue(0)
    expect(slice()).toBe(disk)
    await wrapper.get('#sweep-angle').setValue(90)
    expect(top()).not.toBe(disk)
    expect(top()).toBe(slice())
    await wrapper.get('[data-axis="x"]').trigger('click')
    expect(wrapper.get('#sweep-angle').attributes('aria-valuetext')).toBe('90°')
    expect(wrapper.get('#slice-level').attributes('aria-valuetext')).toBe('x = 0.25π')
  })
})
