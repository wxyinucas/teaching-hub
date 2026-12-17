import { afterAll, afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { routeLocationKey } from 'vue-router'
import { fullTurn, profilePoint, projectedSpan, projectionOf, sectionAt, slicesAt } from '../src/lib/revolution.js'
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
// Stubbing the async view can still start its Three.js import.
afterAll(() => vi.dynamicImportSettled())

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

describe('exercise 649 — semicircle and parabola', () => {
  const halfTurn = { problem: '649', axis: 'x', angle: PI, level: 2, part: 'both' }

  it('sweeps opposite halves of a disk at the midpoint and unequal halves away from it', () => {
    expect(slicesAt(halfTurn).map(cut => cut.sign * cut.outer)).toEqual([1, -1])
    const sweep = { ...halfTurn, level: 2.6 }
    const upper = projectionOf(sweep, 'top', 'upper')
    const lower = projectionOf(sweep, 'top', 'lower')
    expect(upper.line[1][1]).toBeCloseTo(.8)
    expect(lower.line[1][1]).toBeCloseTo(-.64)
    for (let i = 0; i <= 100; i++) {
      const [a, b] = slicesAt({ ...sweep, level: 1 + i/50 })
      expect(b.outer).toBeLessThanOrEqual(a.outer)
      expect(b.outer).toBeCloseTo(a.outer**2)
    }
  })

  it('keeps the hole in the full top view and changes the horizontal chord at y = 0', () => {
    for (const [level, inner, kind] of [[-1, 2, 'lower'], [-.64, 1.4, 'lower'], [0, 1, 'upper'], [.6, 1.2, 'upper'], [1, 2, 'upper']]) {
      const sweep = { ...halfTurn, axis: 'y', angle: fullTurn, level }
      const top = projectionOf(sweep, 'top')
      expect(top.hole).toBe(1)
      expect(top.radius).toBe(3)
      expect(top.cut.kind).toBe(kind)
      expect(top.cut.inner).toBeCloseTo(inner)
      expect(top.cut.outer + top.cut.inner).toBeCloseTo(4)
    }
  })

  it('opens directly from the 649 link, toggles parts, and retains both exercises independently', async () => {
    wrapper = mount(RevolutionDemo, {
      global: { stubs: { RevolutionSpace: true }, provide: { [routeLocationKey]: { query: { problem: '649' } } } },
    })
    const section = () => wrapper.get('[data-view="section"]')
    expect(section().text()).toContain('x = 2')
    await wrapper.get('#sweep-angle').setValue('180')
    const halves = section().findAll('.slice')
    expect(halves).toHaveLength(2)
    expect(halves[0].attributes('d')).not.toBe(halves[1].attributes('d'))
    await wrapper.get('.slice-slider button').trigger('click')
    expect(section().text()).toContain('上段 = 0.8')
    expect(section().text()).toContain('下段 = 0.64')
    await wrapper.get('#sweep-angle').setValue('360')
    for (const part of ['upper', 'lower']) {
      await wrapper.get('[data-part="' + part + '"]').trigger('click')
      expect(section().findAll('.slice')).toHaveLength(1)
      expect(section().find('.' + part + ' .slice').exists()).toBe(true)
    }
    await wrapper.get('[data-axis="y"]').trigger('click')
    expect(section().text()).toContain('R + r = 4')
    expect(wrapper.get('.boundary').text()).toContain('半圆')
    await wrapper.get('#slice-level').setValue(18)
    expect(wrapper.get('.boundary').text()).toContain('抛物线')
    expect(section().text()).toContain('r = 1.4')
    expect(section().text()).toContain('R = 2.6')
    await wrapper.get('[data-problem="sine"]').trigger('click')
    expect(section().text()).toContain('x = π/2')
    await wrapper.get('[data-problem="649"]').trigger('click')
    expect(section().text()).toContain('y = -0.64')
    await wrapper.get('[data-axis="x"]').trigger('click')
    expect(section().text()).toContain('x = 2.6')
    expect(wrapper.get('[data-part="lower"]').attributes('aria-pressed')).toBe('true')
    expect(wrapper.html()).not.toMatch(/NaN|Infinity|katex-error/)
  })
})
