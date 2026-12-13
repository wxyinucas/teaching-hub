import { describe, expect, it, vi } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import GuideView from '../src/views/GuideView.vue'

vi.mock('../src/lib/catalog.js', async (importOriginal) => ({
  ...await importOriginal(),
  loadContent: async () => '# 示例指南',
}))

describe('topic guide navigation', () => {
  it.each([
    ['topic-08-definite-integrals-and-applications', ['definite-integral']],
    ['topic-02-continuity', []],
    ['topic-00-entering-calculus', ['sequence-limit', 'rolle-lagrange']],
  ])('links only the demos belonging to %s', (topicId, demoIds) => {
    const props = { termId: '2026-fall', courseId: 'calculus-i', topicId }
    const wrapper = mount(GuideView, { props, global: { stubs: { RouterLink: RouterLinkStub } } })
    const links = wrapper.get('nav[aria-label="本专题材料"]').findAllComponents(RouterLinkStub)
    const destinations = links.map((link) => link.props('to')).filter((to) => to.name === 'topic-demo')
    expect(destinations).toEqual(demoIds.map((demoId) => ({
      name: 'topic-demo', params: { ...props, demoId },
    })))
    wrapper.unmount()
  })
})
