import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ReflectionParityDemo from '../src/components/demos/ReflectionParityDemo.vue'

let wrapper

afterEach(() => {
  wrapper?.unmount()
  wrapper = null
})

const curves = {
  sine: x => Math.abs(Math.sin(x)),
  linear: x => x - Math.PI,
  cosine: Math.cos,
}

function heights(curve, multiplesOfPi) {
  const points = wrapper.findAll(`circle[data-on="${curve}"]`)
  expect(points).toHaveLength(multiplesOfPi.length)
  return points.map((point, i) => {
    const x = multiplesOfPi[i] * Math.PI
    const y = Number(point.attributes('data-y'))
    expect(Number(point.attributes('data-x'))).toBeCloseTo(x, 10)
    expect(y).toBeCloseTo(curves[curve](x), 10)
    return y
  })
}

describe('reflection parity demo', () => {
  it('pairs opposite linear values about π and opposite cosines about each half-interval midpoint', async () => {
    wrapper = mount(ReflectionParityDemo)
    const slider = () => wrapper.get('input[type="range"]')
    await slider().setValue('0.4')
    const whole = [0.6, 1.4]
    for (const curve of ['sine', 'cosine', 'linear']) {
      const [left, right] = heights(curve, whole)
      expect(right).toBeCloseTo(curve === 'linear' ? -left : left, 10)
    }

    await wrapper.get('button[data-mode="split"]').trigger('click')
    expect(slider().element.value).toBe('0.4')
    const split = [0.3, 0.7, 1.3, 1.7]
    const sine = heights('sine', split)
    const cosine = heights('cosine', split)
    heights('linear', split)
    for (const i of [0, 2]) {
      expect(sine[i + 1]).toBeCloseTo(sine[i], 10)
      expect(cosine[i + 1]).toBeCloseTo(-cosine[i], 10)
    }

    await slider().setValue('0.6')
    heights('cosine', [0.2, 0.8, 1.2, 1.8])
    await wrapper.get('button[data-mode="whole"]').trigger('click')
    expect(slider().element.value).toBe('0.6')
    heights('linear', [0.4, 1.6])
  })

  it('keeps the line x − π at 45 degrees in both folding modes', async () => {
    wrapper = mount(ReflectionParityDemo)
    await wrapper.get('input[type="range"]').setValue('0.5')
    for (const mode of ['whole', 'split']) {
      await wrapper.get(`button[data-mode="${mode}"]`).trigger('click')
      expect(wrapper.get('svg').attributes('preserveAspectRatio') ?? 'xMidYMid meet').not.toMatch(/\bnone\b/)
      const points = wrapper.findAll('circle[data-on="linear"]')
      expect(points).toHaveLength(mode === 'whole' ? 2 : 4)
      for (let i = 0; i < points.length; i += 2) {
        const span = attr => Math.abs(Number(points[i + 1].attributes(attr)) - Number(points[i].attributes(attr)))
        expect(span('cx')).toBeGreaterThan(0)
        expect(span('cy')).toBeCloseTo(span('cx'), 8)
      }
    }
  })

  it('keeps both colours visible where two markers coincide', async () => {
    wrapper = mount(ReflectionParityDemo)
    const radius = curve => Number(wrapper.get('circle[data-on="' + curve + '"]').attributes('r'))
    await wrapper.get('button[data-mode="split"]').trigger('click')
    await wrapper.get('input[type="range"]').setValue('0.5')
    expect(radius('sine')).toBeGreaterThan(radius('cosine'))
    await wrapper.get('button[data-curve="cosine"]').trigger('click')
    expect(radius('sine')).toBe(radius('linear'))
  })

  it('toggles each curve and its points independently without moving the slider', async () => {
    wrapper = mount(ReflectionParityDemo)
    await wrapper.get('input[type="range"]').setValue('0.7')
    const button = curve => wrapper.get(`button[data-curve="${curve}"]`)
    const checkVisible = hidden => {
      expect(wrapper.get('input[type="range"]').element.value).toBe('0.7')
      for (const curve of Object.keys(curves)) {
        const visible = curve !== hidden
        expect(button(curve).attributes('aria-pressed')).toBe(String(visible))
        expect(wrapper.findAll(`path[data-function="${curve}"]`)).toHaveLength(visible ? 1 : 0)
        heights(curve, visible ? [0.3, 1.7] : [])
      }
    }
    checkVisible()
    for (const curve of Object.keys(curves)) {
      await button(curve).trigger('click')
      checkVisible(curve)
      await button(curve).trigger('click')
      checkVisible()
    }
  })
})
