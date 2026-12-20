import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { routeLocationKey } from 'vue-router'
import { reactive } from 'vue'
import DifferentialEquationsDemo from '../src/components/demos/DifferentialEquationsDemo.vue'
import { futures, pastHeight, projectiles } from '../src/lib/trajectory.js'

describe('T09 motion and prediction', () => {
  it('starts both paths with the same velocity, then lands at different positions', () => {
    const [ideal, drag] = projectiles
    for (const { position, peak, end } of projectiles) {
      const dt = 1e-6
      expect(position(0).x).toBeCloseTo(0)
      expect(position(0).y).toBeCloseTo(0)
      expect(position(dt).x / dt).toBeCloseTo(1, 5)
      expect(position(dt).y / dt).toBeCloseTo(0.5, 5)
      expect(position(peak).y).toBeGreaterThan(position(peak - dt).y)
      expect(position(peak).y).toBeGreaterThan(position(peak + dt).y)
      expect(position(end).y).toBeCloseTo(0, 10)
      expect(position(end - dt).y).toBeGreaterThan(0)
    }
    expect(drag.position(drag.end).x).toBeLessThan(ideal.position(ideal.end).x)
    expect(ideal.position(ideal.peak).x).toBeCloseTo(ideal.position(ideal.end).x / 2)
    expect(drag.position(drag.peak).x).toBeGreaterThan(drag.position(drag.end).x / 2)
  })

  it('uses a common height and tangent but distinct future heights', () => {
    const dt = 1e-6
    const slope = (pastHeight(0) - pastHeight(-dt)) / dt
    for (const { height } of futures) {
      expect(height(0)).toEqual(pastHeight(0))
      expect((height(dt) - height(0)) / dt).toBeCloseTo(slope, 5)
    }
    const [steady, level, descend] = futures
    expect(steady.height(1)).toBeGreaterThan(level.height(1))
    expect(level.height(1)).toBeGreaterThan(pastHeight(0))
    expect(descend.height(1)).toBeLessThan(pastHeight(0))
  })

  it('resets at now on scene changes and keeps incomplete time steps off the rulers', async () => {
    const route = reactive({ query: { scene: 'aircraft' } })
    const view = mount(DifferentialEquationsDemo, { global: { provide: { [routeLocationKey]: route } } })
    try {
      expect(view.find('.tangent').exists()).toBe(true)
      await view.get('input').setValue('1')
      expect(view.findAll('.future')).toHaveLength(3)
      await view.get('[data-scene="projectile"]').trigger('click')
      const modes = view.findAll('.modes button')
      await modes[1].trigger('click')
      await view.get('input').setValue('0.9')
      expect(view.findAll('.ideal .mark')).toHaveLength(10)
      expect(view.findAll('.drag .mark')).toHaveLength(9)
      expect(view.findAll('.drag .name').at(-1).text()).toBe('落点')
      await modes[2].trigger('click')
      expect(view.findAll('.mirrored')).toHaveLength(2)
      await view.get('.play').trigger('click')
      expect(view.findAll('.mirrored')).toHaveLength(0)
      await view.get('[data-scene="aircraft"]').trigger('click')
      expect(view.find('.tangent').exists()).toBe(true)
      expect(view.find('.future').exists()).toBe(false)
    } finally {
      view.unmount()
    }
  })
})
