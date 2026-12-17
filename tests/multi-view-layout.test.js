import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MultiViewLayout from '../src/components/demos/MultiViewLayout.vue'

const views = [
  { id: 'space', label: '三维' },
  { id: 'front', label: '主视图' },
  { id: 'top', label: '俯视图' },
  { id: 'side', label: '侧视图' },
  { id: 'section', label: '截面' },
]

let wrapper
const button = id => wrapper.get(`[data-view-toggle="${id}"]`)
const panel = id => wrapper.get(`[data-view="${id}"]`)
const shown = () => wrapper.findAll('figure').filter(item => item.isVisible()).map(item => item.attributes('data-view'))
const mountViews = (initialVisible, slots) => mount(MultiViewLayout, {
  attachTo: document.body, props: { views, initialVisible }, slots,
})
afterEach(() => wrapper?.unmount())

describe('multi-view layout', () => {
  it('pairs named views and their tools while keeping the 3D camera mounted', async () => {
    wrapper = mountViews(['space', 'front', 'section'], {
      space: '<canvas></canvas>',
      'space-tools': '<button>重置视角</button>',
      front: '平面区域',
      section: '<template #section="{visible}">{{ visible ? "圆环" : "" }}</template>',
    })
    expect(shown()).toEqual(['space', 'front', 'section'])
    expect(panel('space').get('figcaption').text()).toContain('重置视角')
    expect(panel('front').text()).toContain('平面区域')
    expect(panel('section').text()).toContain('圆环')
    const canvas = panel('space').get('canvas').element
    await button('space').trigger('click')
    expect(shown()).toEqual(['front', 'section'])
    expect(button('space').attributes('aria-pressed')).toBe('false')
    expect(wrapper.get('.view-grid').classes()).not.toContain('has-space')
    await button('space').trigger('click')
    expect(panel('space').get('canvas').element).toBe(canvas)
    expect(wrapper.get('.view-grid').classes()).toContain('has-space')
  })

  it('lets each planar view be selected independently and never hides the last view', async () => {
    wrapper = mountViews(['space'])
    expect(button('space').element.disabled).toBe(true)
    for (const id of ['section', 'front', 'side', 'top']) {
      await button(id).trigger('click')
      expect(button(id).attributes('aria-pressed')).toBe('true')
    }
    expect(shown()).toEqual(views.map(view => view.id))
    expect(wrapper.get('.view-grid').attributes('data-planes')).toBe('4')
    for (const id of ['front', 'side', 'space', 'top']) await button(id).trigger('click')
    expect(shown()).toEqual(['section'])
    expect(button('section').element.disabled).toBe(true)
    await button('section').trigger('click')
    expect(shown()).toEqual(['section'])
  })

  it('omits optional views and recovers when the only selected view is removed', async () => {
    wrapper = mountViews(['section'])
    await wrapper.setProps({ views: views.slice(0, 4) })
    expect(wrapper.find('[data-view-toggle="section"]').exists()).toBe(false)
    expect(wrapper.find('[data-view="section"]').exists()).toBe(false)
    expect(shown()).toEqual(['space'])
    await button('side').trigger('click')
    expect(shown()).toEqual(['space', 'side'])
  })
})
