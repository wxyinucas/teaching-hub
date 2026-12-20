import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { reactive } from 'vue'
import { routeLocationKey, routerKey } from 'vue-router'
import CircleExhaustionDemo from '../src/components/demos/CircleExhaustionDemo.vue'
import DefiniteIntegralDemo from '../src/components/demos/DefiniteIntegralDemo.vue'
import LocalRiemannMicroscopeDemo from '../src/components/demos/LocalRiemannMicroscopeDemo.vue'
import RiemannApproximationDemo from '../src/components/demos/RiemannApproximationDemo.vue'
import AntiderivativeFamilyDemo from '../src/components/demos/AntiderivativeFamilyDemo.vue'
import BoundedAreaSlicingDemo from '../src/components/demos/BoundedAreaSlicingDemo.vue'
import TextbookAreaSlicingDemo from '../src/components/demos/TextbookAreaSlicingDemo.vue'
import PolarAreaElementDemo from '../src/components/demos/PolarAreaElementDemo.vue'
import ReflectionSubstitutionDemo from '../src/components/demos/ReflectionSubstitutionDemo.vue'
import GraphPairingDemo from '../src/components/demos/GraphPairingDemo.vue'
import PumpingWorkDemo from '../src/components/demos/PumpingWorkDemo.vue'
import WaterPressureDemo from '../src/components/demos/WaterPressureDemo.vue'
import LiftingWorkDemo from '../src/components/demos/LiftingWorkDemo.vue'
import PowerReflectionDemo from '../src/components/demos/PowerReflectionDemo.vue'
import {
  CIRCLE_SIDE_COUNTS,
  GOLDEN_ALPHA,
  GOLDEN_BETA,
  QUARTER_CIRCLE_AREA,
  boundedAreaVerticalSlice,
  buildQuarterCircleLocalApproximation,
  buildQuarterCircleApproximation,
  positiveWavePrimitive,
  upperLimitPrimitiveValue,
  unitCircleApproximation,
} from '../src/lib/definiteIntegral.js'

let wrapper

afterEach(() => {
  wrapper?.unmount()
  wrapper = null
  vi.restoreAllMocks()
})

function number(selector) {
  return Number(wrapper.get(selector).text())
}

describe('definite integral approximation math', () => {
  it('keeps the circle between the inner and outer polygon while the gap closes', () => {
    const coarse = unitCircleApproximation(4)
    const fine = unitCircleApproximation(64)
    expect(coarse.inner).toBeLessThan(Math.PI)
    expect(coarse.outer).toBeGreaterThan(Math.PI)
    expect(fine.inner).toBeLessThan(Math.PI)
    expect(fine.outer).toBeGreaterThan(Math.PI)
    expect(fine.outer - fine.inner).toBeLessThan(coarse.outer - coarse.inner)
  })

  it('keeps every arbitrary rectangle sum between the lower and upper sums', () => {
    for (const count of [2, 4, 8, 16, 32]) {
      for (const seed of [0, 1, 4]) {
        const result = buildQuarterCircleApproximation({
          count,
          partitionSeed: seed,
          sampleSeed: seed + 2,
        })
        expect(result.lower).toBeLessThanOrEqual(result.sample)
        expect(result.sample).toBeLessThanOrEqual(result.upper)
        expect(result.maxWidth).toBeGreaterThan(0)
        expect(result.trapezoid).toBeGreaterThan(0)
        expect(result.simpson).toBeGreaterThan(0)
      }
    }
  })

  it('keeps the local true area and every sampled rectangle inside the same bounds', () => {
    const leftSample = buildQuarterCircleLocalApproximation({ sampleRatio: 0 })
    const rightSample = buildQuarterCircleLocalApproximation({ sampleRatio: 1 })

    for (const result of [leftSample, rightSample]) {
      expect(result.lower).toBeLessThanOrEqual(result.trueArea)
      expect(result.trueArea).toBeLessThanOrEqual(result.upper)
      expect(result.lower).toBeLessThanOrEqual(result.sample)
      expect(result.sample).toBeLessThanOrEqual(result.upper)
    }
    expect(leftSample.sample).toBeGreaterThan(rightSample.sample)
    expect(leftSample.lower).toBe(rightSample.lower)
    expect(leftSample.upper).toBe(rightSample.upper)
  })

  it('selects one primitive by anchoring the upper-limit function at the moving start', () => {
    for (const start of [-2, -0.7, 0, 1.8]) {
      expect(upperLimitPrimitiveValue(start, start)).toBeCloseTo(0, 12)
      expect(upperLimitPrimitiveValue(0, start)).toBeCloseTo(-positiveWavePrimitive(start), 12)
    }
  })

  it('switches only the lower boundary of the vertical area slice', () => {
    const left = boundedAreaVerticalSlice((GOLDEN_ALPHA - 1) / 2)
    const right = boundedAreaVerticalSlice((GOLDEN_ALPHA + GOLDEN_BETA) / 2)
    const switchPoint = boundedAreaVerticalSlice(GOLDEN_ALPHA)

    expect(left.lowerSource).toBe('parabola')
    expect(left.lower).toBeCloseTo(-Math.sqrt(left.x + 1), 12)
    expect(right.lowerSource).toBe('line')
    expect(right.lower).toBeCloseTo(right.x, 12)
    expect(switchPoint.lower).toBeCloseTo(GOLDEN_ALPHA, 12)
    expect(boundedAreaVerticalSlice(GOLDEN_BETA).height).toBeCloseTo(0, 12)
  })
})

describe('definite integral topic demo', () => {
  it('keeps the integral scenes behind one route-aware entry', async () => {
    const route = reactive({ query: { scene: 'local', from: 'runbook' } })
    const replace = vi.fn()
    wrapper = mount(DefiniteIntegralDemo, {
      global: { provide: { [routeLocationKey]: route, [routerKey]: { replace } } },
    })

    expect(wrapper.find('.local-riemann-microscope-demo').exists()).toBe(true)
    await wrapper.get('[data-scene="riemann"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'riemann', from: 'runbook' } })
    route.query = { scene: 'riemann', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.riemann-approximation-demo').exists()).toBe(true)

    await wrapper.get('[data-scene="antiderivative-family"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'antiderivative-family', from: 'runbook' } })
    route.query = { scene: 'antiderivative-family', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.antiderivative-family-demo').exists()).toBe(true)

    await wrapper.get('[data-scene="area-slicing"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'area-slicing', from: 'runbook' } })
    route.query = { scene: 'area-slicing', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.bounded-area-slicing-demo').exists()).toBe(true)

    await wrapper.get('[data-scene="textbook-area-slicing"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'textbook-area-slicing', from: 'runbook' } })
    route.query = { scene: 'textbook-area-slicing', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.textbook-area-slicing-demo').exists()).toBe(true)

    await wrapper.get('[data-scene="polar-area"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'polar-area', from: 'runbook' } })
    route.query = { scene: 'polar-area', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.polar-area-element-demo').exists()).toBe(true)

    await wrapper.get('[data-scene="reflection-substitution"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'reflection-substitution', from: 'runbook' } })
    route.query = { scene: 'reflection-substitution', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.reflection-substitution-demo').exists()).toBe(true)

    await wrapper.get('[data-scene="pumping-work"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'pumping-work', from: 'runbook' } })
    route.query = { scene: 'pumping-work', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.findComponent(PumpingWorkDemo).exists()).toBe(true)

    await wrapper.get('[data-scene="water-pressure"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'water-pressure', from: 'runbook' } })
    route.query = { scene: 'water-pressure', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.findComponent(WaterPressureDemo).exists()).toBe(true)

    await wrapper.get('[data-scene="lifting-work"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'lifting-work', from: 'runbook' } })
    route.query = { scene: 'lifting-work', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.findComponent(LiftingWorkDemo).exists()).toBe(true)

    await wrapper.get('[data-scene="power-reflection"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'power-reflection', from: 'runbook' } })
    route.query = { scene: 'power-reflection', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.power-reflection-demo').exists()).toBe(true)

    await wrapper.get('[data-scene="revolution"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'revolution', from: 'runbook' } })
    route.query = { scene: 'revolution', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.revolution-demo').exists()).toBe(true)

    await wrapper.get('[data-scene="graph-pairing"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'graph-pairing', from: 'runbook' } })
    route.query = { scene: 'graph-pairing', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.graph-pairing-demo').exists()).toBe(true)

    await wrapper.get('[data-scene="reflection-parity"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: 'reflection-parity', from: 'runbook' } })
    route.query = { scene: 'reflection-parity', from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.reflection-parity-demo').exists()).toBe(true)

    await wrapper.get('[data-scene="exhaustion"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: undefined, from: 'runbook' } })
    route.query = { from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.circle-exhaustion-demo').exists()).toBe(true)
  })

  it('distinguishes one equal-height pair from matching arcs under a rigid motion', async () => {
    wrapper = mount(GraphPairingDemo)
    const position = () => wrapper.get('[data-action="pair-position"]')
    const overlay = () => wrapper.get('[data-action="overlay"]')
    const checkPair = (a, b) => {
      const { x, u, heightA, heightB } = wrapper.get('svg[data-x]').element.dataset
      expect(Number(x)).toBeCloseTo(a * Math.PI / 24, 10)
      expect(Number(u)).toBeCloseTo(b * Math.PI / 24, 10)
      expect(Number(heightA)).toBeCloseTo(Math.abs(Math.sin(Number(x))), 10)
      expect(Number(heightB)).toBeCloseTo(Math.abs(Math.sin(Number(u))), 10)
    }

    // The half-period shift agrees at π/4, but fails on either side.
    checkPair(6, 18)
    for (const a of [0, 4, 5.99, 6.01, 12, 8]) {
      await position().setValue(String(a))
      checkPair(a, a + 12)
    }

    await overlay().trigger('click')
    expect(overlay().attributes('aria-pressed')).toBe('true')
    await wrapper.get('[data-pairing="reflect"]').trigger('click')
    expect(overlay().attributes('aria-pressed')).toBe('false')
    checkPair(8, 16)
    for (const a of [0, 4, 6.01, 6, 12]) {
      await position().setValue(String(a))
      checkPair(a, 24 - a)
    }

    await wrapper.get('[data-pairing="shift-period"]').trigger('click')
    for (const a of [0, 6, 12, 18.37, 24]) {
      await position().setValue(String(a))
      checkPair(a, a + 24)
    }
    expect(wrapper.findAll('.katex-error')).toHaveLength(0)
  })

  it('tracks fine slider steps right to the arc endpoints and restores exact angle presets', async () => {
    wrapper = mount(GraphPairingDemo)
    const slider = wrapper.get('[data-action="pair-position"]')
    expect(Number(slider.attributes('step'))).toBeCloseTo(0.01, 6)
    await slider.setValue('0.37')
    expect(wrapper.get('.readouts').text()).not.toMatch(/NaN|undefined/)
    expect(wrapper.find('.equal').exists()).toBe(false)

    // At the left boundary each highlighted arc spans a fractional number of sample steps.
    const strips = wrapper.findAll('.strip')
    expect(strips).toHaveLength(2)
    for (const strip of strips) {
      const left = Number(strip.attributes('x'))
      const right = left + Number(strip.attributes('width'))
      const arc = strip.element.parentElement.querySelector('.curve.local').getAttribute('d')
      const coords = arc.match(/[0-9.]+/g).map(Number)
      expect(coords[0]).toBeCloseTo(left, 1)
      expect(coords.at(-2)).toBeCloseTo(right, 1)
    }

    const [quarter, third] = wrapper.findAll('.presets button')
    await quarter.trigger('click')
    expect(slider.attributes('aria-valuetext')).toBe('π/4')
    expect(wrapper.find('.equal').exists()).toBe(true)
    await third.trigger('click')
    expect(slider.attributes('aria-valuetext')).toBe('π/3')
    expect(wrapper.find('.equal').exists()).toBe(false)
  })

  it('keeps the unit square fixed and reflects the horizontal slice of each power curve', async () => {
    wrapper = mount(PowerReflectionDemo)
    const cut = i => wrapper.get('[data-cut="' + i + '"]').trigger('click')
    const square = wrapper.get('[data-mark="square"]')
    const unit = Number(square.attributes('width'))
    const tail = wrapper.get('[data-mark="tail"]')
    const position = () => ['cx', 'cy'].map(a => Number(tail.get('circle').attributes(a)) / unit)
    expect(position()).toEqual([0.25, 2])
    expect(tail.get('line').attributes('y1')).toBe('0')
    for (const p of [0.5, 1, 2]) {
      await wrapper.get('[data-power="' + p + '"]').trigger('click')
      await cut(1)
      await wrapper.get('input').setValue('3')
      const [width, height] = position()
      expect(width).toBeCloseTo(3 ** (-1 / p), 9)
      expect(height).toBe(3)
      expect(tail.get('line').attributes('x1')).toBe('0')
      expect(tail.get('line').attributes('y1')).toBe(tail.get('line').attributes('y2'))
      expect(tail.classes()).not.toContain('reflected')
      await cut(2)
      expect(tail.classes()).toContain('reflected')
      expect(tail.find('[data-mark="square"]').exists()).toBe(false)
      expect(square.attributes('width')).toBe(square.attributes('height'))
      expect(wrapper.get('[data-mark="verdict"]').text()).toContain(p === 0.5 ? '总面积为 2' : '发散')
      expect(wrapper.find('.katex-error').exists()).toBe(false)
    }
  })

  it('regroups the same work cells and keeps the progress when switching lifting methods', async () => {
    wrapper = mount(LiftingWorkDemo)
    const progress = wrapper.get('input[type="range"]')
    const switchView = i => wrapper.get('[data-lift-view="' + i + '"]').trigger('click')
    const check = (view, parts, total, lit) => {
      expect(wrapper.get('[data-lift-view="' + view + '"]').attributes('aria-pressed')).toBe('true')
      expect(wrapper.findAll('[data-lift-total] button').map(b => Number(b.text()))).toEqual(parts)
      expect(wrapper.get('[data-lift-total] b').text()).toBe(total)
      expect(wrapper.findAll('td.lit').map(cell => cell.text())).toEqual(lit)
      expect(wrapper.find('.katex-error').exists()).toBe(false)
    }

    await wrapper.get('[data-lift-column="1"]').trigger('click')
    check(0, [10, 60], '70 J', ['20', '40'])
    await progress.setValue('0.5')
    expect(wrapper.findAll('td.passing').map(cell => cell.text())).toEqual(['40'])
    await switchView(1)
    expect(progress.element.value).toBe('0.5')
    expect(wrapper.get('[data-lift-row="1"]').attributes('aria-pressed')).toBe('true')
    await wrapper.get('[data-lift-row="0"]').trigger('click')
    check(1, [30, 40], '70 J', ['10', '20'])

    await switchView(2)
    expect(progress.element.value).toBe('0')
    await wrapper.get('[data-lift-column="1"]').trigger('click')
    check(2, [10, 40], '50 kJ', ['20', '20'])
    await progress.setValue('0.25')
    expect(wrapper.findAll('td.passing').map(cell => cell.text())).toEqual(['10', '20', '20'])
    await switchView(3)
    expect(progress.element.value).toBe('0.25')
    expect(wrapper.get('[data-lift-row="1"]').attributes('aria-pressed')).toBe('true')
    expect(wrapper.get('.amount annotation').text()).toBe('10\\times 2=20')
    await wrapper.get('[data-lift-row="0"]').trigger('click')
    check(3, [30, 20], '50 kJ', ['10', '20'])
    expect(wrapper.get('.amount annotation').text()).toBe('30\\times 1=30')
    await switchView(0)
    expect(progress.element.value).toBe('0')
  })

  it('holds the shallow bucket at one metre until the deeper bucket catches up', async () => {
    wrapper = mount(LiftingWorkDemo)
    await wrapper.get('[data-lift-view="1"]').trigger('click')
    const progress = wrapper.get('input[type="range"]')
    const buckets = () => wrapper.findAll('[data-mark="bucket"]').map(b => b.attributes('transform'))
    const passing = () => wrapper.findAll('td.passing').map(cell => cell.text())
    const initial = buckets()
    await progress.setValue('0.5')
    expect(buckets()[0]).toBe(initial[0])
    expect(buckets()).toEqual(['translate(194 154)', 'translate(365 194)'])
    expect(passing()).toEqual(['40'])
    expect(wrapper.get('[data-lift-row="1"]').attributes('aria-pressed')).toBe('true')
    await progress.setValue('0.75')
    expect(buckets()).toEqual(['translate(194 134)', 'translate(365 134)'])
    expect(passing()).toEqual(['10', '20'])
    expect(wrapper.get('[data-lift-row="0"]').attributes('aria-pressed')).toBe('true')
  })

  it('picks up water from the stepped pool bottom up and highlights the corresponding path segment', async () => {
    wrapper = mount(LiftingWorkDemo)
    await wrapper.get('[data-lift-view="3"]').trigger('click')
    for (const [progress, row, weight, passing] of [
      ['0.25', 1, 7.5, ['20']],
      ['0.5', 1, 15, ['20']],
      ['0.75', 0, 25, ['10', '20']],
    ]) {
      await wrapper.get('input[type="range"]').setValue(progress)
      expect(Number(wrapper.get('[data-mark="lift-front"]').attributes('data-weight'))).toBeCloseTo(weight)
      expect(wrapper.get('[data-lift-row="' + row + '"]').attributes('aria-pressed')).toBe('true')
      expect(wrapper.findAll('td.passing').map(cell => cell.text())).toEqual(passing)
    }
  })

  it('pauses at the step and preserves that depth when comparing the two path views', async () => {
    wrapper = mount(LiftingWorkDemo)
    let tick
    vi.spyOn(performance, 'now').mockReturnValue(0)
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(fn => { tick = fn; return 42 })
    const switchView = i => wrapper.get('[data-lift-view="' + i + '"]').trigger('click')
    const buckets = () => wrapper.findAll('[data-mark="bucket"]').map(b => b.attributes('transform'))
    const level = ['translate(194 154)', 'translate(365 154)']
    await switchView(1)
    await wrapper.get('[data-lift-action="play"]').trigger('click')
    for (const time of [6000, 6800]) {
      tick(time)
      await wrapper.vm.$nextTick()
      expect(buckets()).toEqual(level)
    }
    await switchView(3)
    expect(wrapper.get('[data-mark="lift-front"]').attributes('data-weight')).toBe('20')
    tick(8350)
    await wrapper.vm.$nextTick()
    expect(wrapper.get('[data-mark="lift-front"]').attributes('data-weight')).toBe('30')
    await wrapper.get('[data-lift-action="step"]').trigger('click')
    await switchView(1)
    expect(buckets()).toEqual(level)
    expect(wrapper.get('[data-lift-action="play"]').text()).toBe('继续')
  })

  it('plays the lift to the rim and cancels replay on reset', async () => {
    wrapper = mount(LiftingWorkDemo)
    let tick
    vi.spyOn(performance, 'now').mockReturnValue(0)
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(fn => { tick = fn; return 42 })
    const cancel = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {})
    const play = wrapper.get('[data-lift-action="play"]')
    const progress = wrapper.get('input[type="range"]')
    await play.trigger('click')
    tick(4500)
    await wrapper.vm.$nextTick()
    expect(progress.element.value).toBe('0.5')
    tick(9000)
    await wrapper.vm.$nextTick()
    expect(progress.element.value).toBe('1')
    expect(play.text()).toBe('重播')
    await play.trigger('click')
    tick(1000)
    await wrapper.vm.$nextTick()
    cancel.mockClear()
    await wrapper.get('[data-lift-action="reset"]').trigger('click')
    expect(cancel).toHaveBeenCalledWith(42)
    expect(progress.element.value).toBe('0')
    expect(play.text()).toBe('向上提')
  })

  it('keeps the same chord while changing the coordinate, limits and pressure factor', async () => {
    wrapper = mount(WaterPressureDemo)
    const slider = () => wrapper.get('[data-action="pressure-coordinate"]')
    const strip = () => wrapper.get('[data-mark="pressure-strip"] line').attributes()
    const width = () => Number(strip().x2) - Number(strip().x1)
    const formula = () => wrapper.get('.equation annotation').text()
    const [surface, bottom] = wrapper.findAll('.ends button')
    await surface.trigger('click')
    const diameter = width()
    expect(diameter).toBeGreaterThan(0)
    await bottom.trigger('click')
    expect(width()).toBe(0)
    await slider().setValue('0.8')
    const chord = strip()
    expect(width()).toBeCloseTo(0.6 * diameter)
    expect(formula()).toBe('\\int_0^R 1\\,dh=R')
    await wrapper.get('[data-axis="y"]').trigger('click')
    expect(strip()).toEqual(chord)
    expect(slider().attributes()).toMatchObject({ min: '-1', max: '0' })
    expect(slider().element.value).toBe('-0.8')
    expect(formula()).toBe('\\int_{-R}^0 1\\,dy=R')
    await wrapper.findAll('footer button')[1].trigger('click')
    expect(formula()).toBe('F=\\int_{-R}^0 \\gamma(-y)\\cdot 2\\sqrt{R^2-y^2}\\,dy')
    await wrapper.get('[data-axis="h"]').trigger('click')
    expect(formula()).toBe('F=\\int_0^R \\gamma h\\cdot 2\\sqrt{R^2-h^2}\\,dh')
    expect(wrapper.find('.katex-error').exists()).toBe(false)
  })

  it('sweeps in increasing coordinate order and stops when the coordinate changes', async () => {
    wrapper = mount(WaterPressureDemo)
    let advance
    vi.spyOn(performance, 'now').mockReturnValue(10)
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(fn => { advance = fn; return 42 })
    const cancel = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {})
    const play = wrapper.get('[data-action="pressure-play"]')
    const coordinate = () => Number(wrapper.get('[data-action="pressure-coordinate"]').element.value)
    await play.trigger('click')
    expect(coordinate()).toBe(0)
    advance(4510)
    await wrapper.vm.$nextTick()
    expect(coordinate()).toBeCloseTo(0.5)
    await wrapper.get('[data-axis="y"]').trigger('click')
    expect(cancel).toHaveBeenCalledWith(42)
    expect(coordinate()).toBeCloseTo(-0.5)
    await play.trigger('click')
    expect(coordinate()).toBe(-1)
    advance(9010)
    await wrapper.vm.$nextTick()
    expect(coordinate()).toBe(0)
    expect(play.text()).toBe('扫描端面')
  })

  it('links the top water layer to the work per unit drop as the tank drains', async () => {
    wrapper = mount(PumpingWorkDemo)
    const depth = wrapper.get('input[type="range"][data-action="pump-depth"]')
    expect(depth.attributes()).toMatchObject({ min: '0', max: '1', step: '0.01' })

    const points = []
    for (const h of [0, 0.2, 0.5, 0.8, 1]) {
      await depth.setValue(String(h))
      expect(number('[data-pump-value="height"]')).toBeCloseTo(1 - h, 3)
      expect(number('[data-pump-value="intensity"]')).toBeCloseTo(h * (1 - h), 3)
      expect(wrapper.find('[data-pump-mark="layer"]').exists()).toBe(h < 1)
      const point = wrapper.get('[data-pump-mark="point"]')
      points.push({ x: Number(point.attributes('cx')), y: Number(point.attributes('cy')) })
      expect(wrapper.html()).not.toMatch(/NaN|Infinity/)
      expect(wrapper.findAll('.katex-error')).toHaveLength(0)
    }

    const [full, early, peak, late, empty] = points
    expect(full.y).toBeCloseTo(empty.y, 3)
    expect(early.y).toBeCloseTo(late.y, 3)
    expect(early.y).toBeLessThan(full.y)
    expect(peak.y).toBeLessThan(early.y)
    expect(early.x).toBeLessThan(peak.x)
    expect(peak.x).toBeLessThan(late.x)
  })

  it('shows the point reflection before comparing the two cumulative areas', async () => {
    wrapper = mount(ReflectionSubstitutionDemo)

    expect(wrapper.find('[data-reflection-point-view]').exists()).toBe(true)
    await wrapper.get('[data-action="reflection-progress"]').setValue('0.35')
    const sourcePoint = wrapper.get('[data-reflection-point="source"]')
    const mirrorPoint = wrapper.get('[data-reflection-point="mirror"]')
    expect(Number(sourcePoint.attributes('cy'))).toBeCloseTo(Number(mirrorPoint.attributes('cy')), 10)
    const pointView = wrapper.get('[data-reflection-point-view]')
    expect(Number(pointView.attributes('data-source-x'))
      + Number(pointView.attributes('data-mirror-x'))).toBeCloseTo(Math.PI / 2, 3)

    await wrapper.get('[data-reflection-view="integral"]').trigger('click')
    await wrapper.get('[data-action="reflection-progress"]').setValue('0.35')
    expect(number('[data-reflection-value="source-area"]'))
      .toBeCloseTo(number('[data-reflection-value="mirror-area"]'), 10)

    await wrapper.get('[data-reflection-example="generic"]').trigger('click')
    await wrapper.get('[data-action="reflection-progress"]').setValue('0.73')
    expect(number('[data-reflection-value="source-readout"]'))
      .toBeCloseTo(number('[data-reflection-value="mirror-readout"]'), 10)
    expect(wrapper.text()).toContain('不是两个函数分别轴对称')
    expect(wrapper.html()).not.toMatch(/NaN|Infinity/)
    expect(wrapper.findAll('.katex-error')).toHaveLength(0)
  })

  it('shows the polygon gap shrinking as the number of sides increases', async () => {
    wrapper = mount(CircleExhaustionDemo)
    const initialGap = number('[data-circle-gap]')
    await wrapper.get('#circle-side-level').setValue(String(CIRCLE_SIDE_COUNTS.length - 1))
    expect(Number(wrapper.get('svg').attributes('data-sides'))).toBe(64)
    expect(number('[data-circle-gap]')).toBeLessThan(initialGap)
    expect(number('[data-circle-value="inner"]')).toBeLessThan(Math.PI)
    expect(number('[data-circle-value="outer"]')).toBeGreaterThan(Math.PI)
  })

  it('shows how moving one local sample changes the rectangle without changing its bounds', async () => {
    wrapper = mount(LocalRiemannMicroscopeDemo)
    await wrapper.get('[data-action="local-sample"]').setValue('0')
    const leftArea = number('[data-local-value="sample"]')
    expect(wrapper.get('[data-local-value="status"]').text()).toContain('高于')

    await wrapper.get('[data-action="local-sample"]').setValue('100')
    expect(number('[data-local-value="sample"]')).toBeLessThan(leftArea)
    expect(wrapper.get('[data-local-value="status"]').text()).toContain('低于')
    expect(wrapper.html()).not.toMatch(/NaN|Infinity/)
    expect(wrapper.findAll('.katex-error')).toHaveLength(0)
  })

  it('changes partitions, samples and local models without changing the common target', async () => {
    wrapper = mount(RiemannApproximationDemo)
    const lower = number('[data-riemann-value="lower"]')
    const sample = number('[data-riemann-value="sample"]')
    const upper = number('[data-riemann-value="upper"]')
    expect(lower).toBeLessThanOrEqual(sample)
    expect(sample).toBeLessThanOrEqual(upper)

    const firstSample = number('[data-riemann-value="current"]')
    await wrapper.get('[data-action="resample"]').trigger('click')
    expect(number('[data-riemann-value="current"]')).not.toBe(firstSample)
    await wrapper.get('[data-action="repartition"]').trigger('click')
    expect(wrapper.text()).toContain('当前：不等分')

    await wrapper.get('[data-method="trapezoid"]').trigger('click')
    expect(wrapper.get('[data-action="resample"]').element.disabled).toBe(true)
    expect(Number.isFinite(number('[data-riemann-value="current"]'))).toBe(true)
    await wrapper.get('[data-method="parabola"]').trigger('click')
    await wrapper.get('#riemann-refinement').setValue('4')
    expect(number('[data-riemann-value="current"]')).toBeCloseTo(QUARTER_CIRCLE_AREA, 3)
    expect(wrapper.html()).not.toMatch(/NaN|Infinity/)
    expect(wrapper.findAll('.katex-error')).toHaveLength(0)
  })

  it('moves from the primitive family to the uniquely anchored upper-limit function', async () => {
    wrapper = mount(AntiderivativeFamilyDemo)
    expect(wrapper.get('[data-primitive-value="intercept"]').text()).toBe('0')

    await wrapper.get('[data-primitive-view="upper-limit"]').trigger('click')
    expect(wrapper.find('[data-primitive-point="anchor"]').exists()).toBe(true)
    await wrapper.get('[data-action="primitive-anchor"]').setValue('-2')

    expect(number('[data-primitive-value="intercept"]')).toBeCloseTo(-positiveWavePrimitive(-2), 3)
    expect(wrapper.text()).toContain('经过 (a,0) 的那条原函数')
    expect(wrapper.html()).not.toMatch(/NaN|Infinity/)
    expect(wrapper.findAll('.katex-error')).toHaveLength(0)
  })

  it('moves and shrinks the same local strip on one page', async () => {
    wrapper = mount(BoundedAreaSlicingDemo)

    expect(wrapper.find('[data-action="area-slice"]').exists()).toBe(true)
    expect(wrapper.find('[data-action="strip-width"]').exists()).toBe(true)
    expect(wrapper.find('[data-area-mark="true-strip"]').exists()).toBe(true)
    expect(wrapper.find('[data-area-mark="approx-rectangle"]').exists()).toBe(true)
    expect(number('[data-area-value="strip-height"]')).toBe(1)

    const initialWidth = number('[data-area-value="strip-width"]')
    const initialArea = number('[data-area-value="strip-area"]')
    await wrapper.get('[data-action="strip-width"]').setValue('0.2')

    expect(number('[data-area-value="strip-width"]')).toBeCloseTo(0.2, 3)
    expect(number('[data-area-value="strip-area"]')).toBeCloseTo(0.2, 3)
    expect(number('[data-area-value="strip-width"]')).toBeLessThan(initialWidth)
    expect(number('[data-area-value="strip-area"]')).toBeLessThan(initialArea)

    await wrapper.get('[data-action="area-slice"]').setValue('-0.8')
    expect(wrapper.get('[data-area-lower-source]').text()).toContain('抛物线下支')
    expect(number('[data-area-value="top"]')).toBeCloseTo(Math.sqrt(0.2), 3)
    expect(number('[data-area-value="bottom"]')).toBeCloseTo(-Math.sqrt(0.2), 3)

    await wrapper.get('[data-action="area-slice"]').setValue('0')
    expect(wrapper.get('[data-area-lower-source]').text()).toContain('直线')
    expect(number('[data-area-value="bottom"]')).toBe(0)
    expect(number('[data-area-value="strip-height"]')).toBe(1)
    expect(wrapper.html()).not.toMatch(/NaN|Infinity/)
    expect(wrapper.get('.area-element-panel .katex-html').text()).not.toContain('mathrm')
    expect(wrapper.findAll('.katex-error')).toHaveLength(0)
  })

  it('keeps a finite strip inside the region while it crosses alpha or reaches an endpoint', async () => {
    wrapper = mount(BoundedAreaSlicingDemo)

    await wrapper.get('[data-action="area-slice"]').setValue(String(GOLDEN_ALPHA))
    await wrapper.get('[data-action="strip-width"]').setValue('0.7')
    const crossingStrip = wrapper.get('[data-area-mark="true-strip"]')
    expect(Number(crossingStrip.attributes('data-strip-start'))).toBeLessThan(GOLDEN_ALPHA)
    expect(Number(crossingStrip.attributes('data-strip-end'))).toBeGreaterThan(GOLDEN_ALPHA)

    for (const endpoint of [-1, GOLDEN_BETA]) {
      await wrapper.get('[data-action="area-slice"]').setValue(String(endpoint))
      const strip = wrapper.get('[data-area-mark="true-strip"]')
      expect(Number(strip.attributes('data-strip-start'))).toBeGreaterThanOrEqual(-1)
      expect(Number(strip.attributes('data-strip-end'))).toBeLessThanOrEqual(GOLDEN_BETA + 1e-12)
    }
    expect(wrapper.html()).not.toMatch(/NaN|Infinity/)
    expect(wrapper.findAll('.katex-error')).toHaveLength(0)
  })

  it('compares one horizontal integral with two vertical pieces in textbook example 2', async () => {
    wrapper = mount(TextbookAreaSlicingDemo)

    expect(wrapper.get('[data-scan-mode="horizontal"]').attributes('aria-pressed')).toBe('true')
    await wrapper.get('[data-action="horizontal-scan"]').setValue('0')
    expect(number('[data-textbook-value="left"]')).toBe(0)
    expect(number('[data-textbook-value="right"]')).toBe(4)
    expect(number('[data-textbook-value="length"]')).toBe(4)

    await wrapper.get('[data-scan-mode="vertical"]').trigger('click')
    await wrapper.get('[data-action="vertical-scan"]').setValue('1')
    expect(wrapper.get('[data-textbook-lower-source]').text()).toContain('抛物线下支')
    expect(number('[data-textbook-value="top"]')).toBeCloseTo(Math.sqrt(2), 3)
    expect(number('[data-textbook-value="bottom"]')).toBeCloseTo(-Math.sqrt(2), 3)

    await wrapper.get('[data-action="vertical-scan"]').setValue('5')
    expect(wrapper.get('[data-textbook-lower-source]').text()).toContain('直线')
    expect(number('[data-textbook-value="bottom"]')).toBe(1)
    expect(number('[data-textbook-value="length"]')).toBeCloseTo(Math.sqrt(10) - 1, 3)
    expect(wrapper.html()).not.toMatch(/NaN|Infinity/)
    expect(wrapper.findAll('.katex-error')).toHaveLength(0)
  })

  it('links polar coordinates to a shrinking sector area element', async () => {
    wrapper = mount(PolarAreaElementDemo)

    expect(wrapper.find('[data-polar-mark="angle-arc"]').exists()).toBe(true)
    expect(wrapper.find('[data-polar-mark="true-wedge"]').exists()).toBe(true)
    expect(wrapper.find('[data-polar-mark="approx-sector"]').exists()).toBe(true)

    await wrapper.get('[data-action="polar-angle"]').setValue(String(Math.PI / 2))
    expect(number('[data-polar-value="radius"]')).toBeCloseTo(1.6, 2)
    expect(number('[data-polar-value="x"]')).toBeCloseTo(0, 2)
    expect(number('[data-polar-value="y"]')).toBeCloseTo(1.6, 2)

    const wideArea = number('[data-polar-value="area"]')
    await wrapper.get('[data-action="polar-width"]').setValue('0.2')
    expect(number('[data-polar-value="area"]')).toBeCloseTo(wideArea / 2, 2)

    await wrapper.get('[data-action="polar-angle"]').setValue(String(Math.PI))
    expect(number('[data-polar-value="radius"]')).toBe(0)
    expect(number('[data-polar-value="area"]')).toBe(0)

    for (const boundaryAngle of [0, 2 * Math.PI]) {
      await wrapper.get('[data-action="polar-angle"]').setValue(String(boundaryAngle))
      expect(wrapper.get('[data-polar-mark="true-wedge"]').attributes('d')).not.toMatch(/NaN|Infinity/)
      expect(wrapper.get('[data-polar-mark="approx-sector"]').attributes('d')).not.toMatch(/NaN|Infinity/)
    }

    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })))
    await wrapper.get('[data-action="polar-reset"]').trigger('click')
    await wrapper.get('[data-action="polar-play"]').trigger('click')
    expect(Number(wrapper.get('[data-action="polar-width"]').element.value)).toBeCloseTo(0.02, 3)
    vi.unstubAllGlobals()

    expect(wrapper.html()).not.toMatch(/NaN|Infinity/)
    expect(wrapper.findAll('.katex-error')).toHaveLength(0)
  })
})
