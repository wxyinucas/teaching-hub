import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils'
import * as catalog from '../src/lib/catalog.js'
import GuideView from '../src/views/GuideView.vue'
import { appendLessonTables, renderNotes } from '../src/lib/markdown.js'

const { findTopic, loadContent } = catalog
const { course, topic } = findTopic('2026-fall', 'calculus-i', 'topic-09-differential-equations')
const { sourceTopic, section } = topic.cumulativeTable
const review = course.topics.find(item => item.id === sourceTopic)

describe('calculus reference tables', () => {
  it('adds each group when its lesson appears and carries it into the review only once', async () => {
    const reference = await loadContent(review.resources.guide)
    const lessons = [...'一二三四五六七'].map(n => '## 第' + n + '次课 · 练习\n\n正文')
    const guide = [...lessons, '## 附录\n\n补充'].join('\n\n')
    const result = appendLessonTables(guide, reference, section)
    const parts = result.split(/^## /m).slice(1)
    const counts = parts.slice(0, 7).map(part => {
      const page = document.createElement('article')
      page.innerHTML = renderNotes(part).html
      expect(page.querySelector('h3').textContent).toBe('已解锁的微分方程类型表')
      return page.querySelectorAll('tbody tr').length
    })
    expect(counts).toEqual([2, 5, 9, 11, 15, 16, 16])
    expect(parts[0]).not.toContain('一阶齐次方程')
    expect(parts[1]).toContain('一阶齐次线性方程')
    expect(parts[1]).not.toContain('不显含自变量的二阶方程')
    expect(parts[2]).toContain('不显含自变量的二阶方程')
    expect(parts[2]).not.toContain('二阶齐次线性方程')
    expect(parts[3]).toContain('二阶齐次线性方程')
    expect(parts[3]).not.toContain('\\Delta=p^2-4q')
    expect(parts[4]).toContain('\\Delta=p^2-4q')
    expect(parts[3]).not.toContain('指数与多项式型右端')
    expect(parts[4]).toContain('指数与多项式型右端')
    expect(parts[4]).not.toContain('含正弦、余弦的右端')
    expect(parts[5]).toContain('含正弦、余弦的右端')
    expect(parts[6]).not.toContain('二阶和二重根分别看哪里')
    expect(parts.at(-1)).not.toContain('已解锁')
    expect(result).not.toContain('麦克劳林')
  })

  it('attaches one cumulative table to each lesson in the published T09 guide', async () => {
    const source = await loadContent(topic.resources.guide)
    const reference = await loadContent(review.resources.guide)
    const lessons = appendLessonTables(source, reference, section).split(/^## 第[一二三四五六七]次课/m).slice(1)
    expect(lessons).toHaveLength(7)
    lessons.forEach((lesson, index) => {
      const [, tables, extra] = lesson.split('### 已解锁的' + section)
      expect(tables).toBeDefined()
      expect(extra).toBeUndefined()
      // Lesson seven reviews existing types without introducing another group.
      expect(tables.match(/^#### 第.+次课/gm)).toHaveLength(Math.min(index + 1, 6))
    })
  })

  it('uses real lesson headings, ignoring quoted headings and unrelated reference sections', () => {
    const table = '| 名称 |\n| --- |\n| 测试 |'
    const reference = '## 分类\n### 第二次课\n' + table + '\n## 其他\n### 第一次课\n' + table
    const guide = '## 第一次课\n\n> ## 第二次课\n\n```md\n## 第二次课\n```'
    expect(appendLessonTables(guide, reference, '分类')).toBe(guide)
  })

  it('keeps the lesson readable when the reference guide fails to load', async () => {
    vi.spyOn(catalog, 'loadContent').mockImplementation(async path => {
      if (path === review.resources.guide) throw new Error('offline')
      return '# 微分方程\n\n## 第一次课\n\n指南正文'
    })
    const props = { termId: '2026-fall', courseId: course.id, topicId: topic.id }
    const wrapper = mount(GuideView, { props, global: { stubs: { RouterLink: RouterLinkStub } } })
    await flushPromises()
    expect(wrapper.get('.notes-content').text()).toContain('指南正文')
    expect(wrapper.get('[role="status"]').text()).toContain('汇总表暂时无法加载')
    wrapper.unmount()
  })

  it('renders the eight expansions and the numbered textbook integrals as formulas', async () => {
    const page = document.createElement('article')
    page.innerHTML = renderNotes(await loadContent(review.resources.guide)).html
    expect(page.querySelectorAll('.katex-error')).toHaveLength(0)
    const rowsFor = header => [...page.querySelectorAll('table')]
      .filter(table => table.querySelector('th').textContent === header)
      .flatMap(table => [...table.tBodies[0].rows])
    const expansions = rowsFor('函数')
    expect(expansions).toHaveLength(8)
    expect(expansions.every(row => row.cells[1].querySelector('.katex'))).toBe(true)
    const numbers = rowsFor('编号').map(row => row.cells[0].textContent)
    expect(numbers).toEqual(Array.from({ length: 24 }, (_, i) => '（' + (i + 1) + '）'))
  })
})
