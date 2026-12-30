import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { routeLocationKey } from 'vue-router'
import DifferentialEquationsDemo from '../src/components/demos/DifferentialEquationsDemo.vue'
import { combination, examples, translatedSolutions } from '../src/lib/linearIndependence.js'

describe('linear independence through three heights', () => {
  it('forces the coefficients at the selected samples, then checks the rest of the graph', () => {
    const aligned = examples.map(item => combination(item, item.align))
    expect(aligned.map(s => s.matches)).toEqual([
      [true, true, true], [false, true, false], [true, true, true], [true, false, true],
    ])
    for (const x of [.1, .35, .72, 1.16, 1.45]) {
      expect(aligned[0].curve(x)).toBeCloseTo(2 * x * x)
      expect(aligned[2].curve(x)).toBeCloseTo(1)
    }
    expect(aligned[1].values).toEqual([.25, 1, 2.25])
    expect(aligned[3].values).toEqual([1, 1, 1])
    expect(aligned[3].goal).toEqual([1, 0, 1])
  })

  it('both pairs generate the same plane, even for negative coefficients', () => {
    for (const item of examples.slice(2)) {
      for (const a of [-1.2, -.5, 0, 1.2]) {
        for (const b of [-1.2, .3, 1.2]) {
          const [u, v, w] = combination(item, [a, b]).values
          expect(u + w).toBeCloseTo(2 * v)
        }
      }
    }
  })

  it('adds the same vector to every solution, including the zero solution', () => {
    for (const constants of [[0, 0], [-.4, .5], [1.2, -1.2], [-1.2, -1.2]]) {
      for (const t of [0, .23, .5, 1]) {
        const { values, goal, curve, target } = translatedSolutions(constants, t)
        const [u, v, w] = goal
        expect(u - 2 * v + w).toBeCloseTo(2 * t)
        expect(u - values[0]).toBeCloseTo(t)
        expect(v).toBe(values[1])
        expect(w - values[2]).toBeCloseTo(t)
        expect((w - u) / 2).toBeCloseTo(constants[1])
        expect(v).toBeCloseTo(constants[0])
        expect(target(-.73) - curve(-.73)).toBeCloseTo(t * .73 ** 2)
      }
    }
  })

  function mountScene(scene) {
    vi.stubGlobal('ResizeObserver', class {
      observe(element) {
        Object.defineProperties(element, { clientWidth: { value: 480 }, clientHeight: { value: 300 } })
      }
      disconnect() {}
    })
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    const route = { query: { scene } }
    return mount(DifferentialEquationsDemo, { global: { provide: { [routeLocationKey]: route } } })
  }

  it('translates the whole mesh, keeps the base fixed and resets on scene changes', async () => {
    const view = mountScene('plane-translation')
    try {
      await view.vm.$nextTick()
      const grid = () => view.get('path.plane').attributes('d')
      const shift = () => view.get('.shifted').attributes('transform').match(/[-.0-9]+/g).map(Number)
      const base = grid()
      expect(view.get('.shifted path.plane').attributes('d')).toBe(base)
      const full = shift()
      expect(Math.hypot(...full)).toBeGreaterThan(10)
      await view.get('.zero').trigger('click')
      expect(view.get('.triples .mix').text()).toContain('(0, 0, 0)')
      expect(view.get('.triples .target').text()).toContain('(1, 0, 1)')
      const sliders = view.findAll('.tune input')
      await sliders[0].setValue('0.7')
      await sliders[1].setValue('-0.5')
      expect(view.get('.triples .target').text()).toContain('(2.2, 0.7, 1.2)')
      await sliders[2].setValue('0.5')
      expect(grid()).toBe(base)
      shift().forEach((delta, i) => expect(delta).toBeCloseTo(full[i] / 2))
      expect(view.get('.triples .target').text()).toContain('(1.7, 0.7, 0.7)')
      expect(view.get('figcaption annotation').text()).toBe('u-2v+w=2t=1')
      await sliders[2].setValue('0')
      expect(view.find('.shifted').exists()).toBe(false)
      expect(view.get('.curves .curve.target').attributes('d')).toBe(view.get('.curves .curve.mix').attributes('d'))
      await view.get('.replay').trigger('click')
      expect(view.find('.shifted').exists()).toBe(true)
      await view.get('[data-view="edge"]').trigger('click')
      expect(grid()).not.toBe(base)
      await view.get('[data-scene="linear-independence"]').trigger('click')
      expect(view.find('.translation-demo').exists()).toBe(false)
      expect(view.findAll('.tune input')).toHaveLength(1)
      await view.get('[data-scene="plane-translation"]').trigger('click')
      expect(view.get('.triples .target').text()).toContain('(0.1, -0.4, 1.1)')
      expect(view.find('.katex-error').exists()).toBe(false)
    } finally {
      view.unmount()
      vi.unstubAllGlobals()
    }
  })

  it('links the controls, the function graph and the rotatable view in the T09 scene', async () => {
    const view = mountScene('linear-independence')
    try {
      await view.vm.$nextTick()
      const read = () => view.get('.triples .mix').text()
      const marker = () => view.get('.plot g.mix g').attributes('transform')
      const start = marker()
      expect(view.findAll('input[type=range]')).toHaveLength(1)
      await view.get('input').setValue('2')
      expect(read()).toContain('(0.5, 2, 4.5)')
      expect(marker()).not.toBe(start)
      expect(view.get('.finding').text()).toContain('线性相关')
      await view.get('.restart').trigger('click')
      expect(marker()).toBe(start)
      await view.get('[data-case="constant"]').trigger('click')
      await view.get('.align').trigger('click')
      expect(view.get('.finding').text()).toContain('线性无关')
      await view.get('[data-case="identity"]').trigger('click')
      const plane = () => view.get('path.plane').attributes('d')
      expect(view.findAll('input[type=range]')).toHaveLength(2)
      await view.get('.align').trigger('click')
      expect(read()).toContain('(1, 1, 1)')
      expect(view.get('.finding').text()).toContain('线性相关')
      // Seen edge-on, (.8, 1, 1.2) projects onto (1, 1, 1).
      const sliders = view.findAll('input[type=range]')
      await sliders[0].setValue('.8')
      await sliders[1].setValue('1.2')
      await view.get('[data-view="edge"]').trigger('click')
      expect(view.get('.finding').text()).toContain('换个角度看')
      await view.get('[data-view="reset"]').trigger('click')
      expect(view.get('.finding').text()).not.toContain('换个角度看')
      const initial = plane()
      await view.get('[data-case="quadratic"]').trigger('click')
      await view.get('.align').trigger('click')
      expect(plane()).toBe(initial)
      expect(read()).toContain('(1, 1, 1)')
      expect(view.get('.finding').text()).toContain('线性无关')
      const sameHeight = view.findAll('.curves .sample').map(sample =>
        sample.get('circle.mix').attributes('cy') === sample.get('circle.target').attributes('cy'))
      expect(sameHeight).toEqual([true, false, true])
      await view.get('[data-view="edge"]').trigger('click')
      expect(plane()).not.toBe(initial)
      expect(view.find('.guide.drop').exists()).toBe(true)
      expect(view.find('.katex-error').exists()).toBe(false)
      await view.get('[data-scene="projectile"]').trigger('click')
      expect(view.find('.independence-demo').exists()).toBe(false)
      expect(view.find('.play').exists()).toBe(true)
    } finally {
      view.unmount()
      vi.unstubAllGlobals()
    }
  })
})
