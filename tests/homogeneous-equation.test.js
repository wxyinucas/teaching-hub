import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { routeLocationKey } from 'vue-router'
import DifferentialEquationsDemo from '../src/components/demos/DifferentialEquationsDemo.vue'

function openDemo() {
  const route = { query: { scene: 'homogeneous' } }
  return mount(DifferentialEquationsDemo, { global: { provide: { [routeLocationKey]: route } } })
}

// SVG's vertical coordinate increases downwards. Compare the drawn tangents
// with the ODE itself, independently of the rounded numbers in the table.
function slope(view, point) {
  const line = view.get('[data-point="' + point + '"] .tangent')
  const delta = axis => Number(line.attributes(axis + '2')) - Number(line.attributes(axis + '1'))
  return -delta('y') / delta('x')
}

describe('homogeneous first-order equation', () => {
  it('keeps the same x when switching from a ray to a solution curve', async () => {
    const view = openDemo()
    try {
      const slider = view.get('input[type="range"]')
      const values = () => view.findAll('tbody td:last-child').map(cell => cell.text())
      expect(values()).toEqual(['3', '1', '1/3', '2/3'])
      expect(view.findAll('svg .solution')).toHaveLength(2)
      expect(view.findAll('svg .ray')).toHaveLength(1)
      await view.get('[data-path="solution"]').trigger('click')
      expect(values()).toEqual(['3', '3', '1', '2'])
      expect(view.findAll('svg .solution')).toHaveLength(1)
      expect(view.findAll('svg .ray')).toHaveLength(2)
      for (const x of [1.25, 2, 2.75, 3]) {
        await slider.setValue(String(x))
        expect(slope(view, 'M')).toBeCloseTo(2 / 3)
        expect(slope(view, 'N')).toBeCloseTo(2 * x / 3)
        await view.get('[data-path="ray"]').trigger('click')
        expect(Number(slider.element.value)).toBe(x)
        expect(slope(view, 'N')).toBeCloseTo(slope(view, 'M'))
        await view.get('[data-path="solution"]').trigger('click')
      }
    } finally {
      view.unmount()
    }
  })

  it('handles coincident points and switches back to the motion scenes', async () => {
    const view = openDemo()
    try {
      await view.get('input[type="range"]').setValue('1')
      for (const path of ['ray', 'solution']) {
        await view.get('[data-path="' + path + '"]').trigger('click')
        expect(view.findAll('svg .solution')).toHaveLength(1)
        expect(view.findAll('svg .tangent')).toHaveLength(1)
        expect(view.get('svg').text()).toContain('M=N')
      }
      await view.get('[data-scene="aircraft"]').trigger('click')
      expect(view.find('.homogeneous-demo').exists()).toBe(false)
      expect(view.get('input').attributes('aria-label')).toBe('从现在起的时间')
    } finally {
      view.unmount()
    }
  })
})
