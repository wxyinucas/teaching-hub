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
import PumpingWorkDemo from '../src/components/demos/PumpingWorkDemo.vue'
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
  it('keeps the nine scenes behind one route-aware entry', async () => {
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

    await wrapper.get('[data-scene="exhaustion"]').trigger('click')
    expect(replace).toHaveBeenLastCalledWith({ query: { scene: undefined, from: 'runbook' } })
    route.query = { from: 'runbook' }
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.circle-exhaustion-demo').exists()).toBe(true)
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
