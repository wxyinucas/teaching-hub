import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createWebHashHistory } from 'vue-router'
import App from '../src/App.vue'
import { catalog, loadContent } from '../src/lib/catalog.js'
import { parseSlides } from '../src/lib/slides.js'
import { createTeachingRouter } from '../src/router.js'

const bundle = catalog.terms.flatMap((term) => term.courses.flatMap((course) => (
  course.weeks.map((week) => ({ term, course, week }))
))).find(({ course, week }) => (
  ['runbook', 'slides', 'guide'].every((kind) => week.resources[kind])
))

if (!bundle) throw new Error('路由测试至少需要一个同时登记台本、Slides 与学生指南的教学周。')

const { term, course, week } = bundle
const coursePath = `/terms/${term.id}/courses/${course.id}`
const weekPath = `${coursePath}/weeks/${week.id}`
const topicBundle = catalog.terms.flatMap((itemTerm) => itemTerm.courses.flatMap((itemCourse) => (
  itemCourse.topics.flatMap((topic) => (
    topic.resources.runbook ? [{ term: itemTerm, course: itemCourse, topic }] : []
  ))
))).at(0)
const topicDemoBundle = catalog.terms.flatMap((itemTerm) => itemTerm.courses.flatMap((itemCourse) => (
  itemCourse.topics.flatMap((topic) => (topic.demos ?? []).map((demo) => ({
    term: itemTerm, course: itemCourse, topic, demo,
  })))
))).at(0)
const examBundle = catalog.terms.flatMap((itemTerm) => itemTerm.courses.flatMap((itemCourse) => (
  itemCourse.topics.flatMap((topic) => (
    topic.resources.exams ? [{ term: itemTerm, course: itemCourse, topic }] : []
  ))
))).at(0)
const templateBundle = catalog.terms.flatMap((itemTerm) => itemTerm.courses.flatMap((itemCourse) => (
  itemCourse.weeks.map((itemWeek) => ({ term: itemTerm, course: itemCourse, week: itemWeek }))
))).find(({ course: itemCourse, week: itemWeek }) => (
  itemCourse.id === 'ai-agents' && itemWeek.id === 'week-01'
))

let wrapper
let router

function registerMaterialCourse() {
  const material = {
    id: 'example', title: '示例材料', authorId: 'author', author: '示例作者',
    resources: [
      { id: 'notes', title: '材料笔记', renderer: 'guide', path: week.resources.guide },
      { id: 'demo', title: '方法演示', renderer: 'slides', path: week.resources.slides },
      { id: 'cues', title: '我的提示', renderer: 'cards', path: week.resources.runbook },
    ],
  }
  const course = { id: 'test-materials', title: '材料课', organization: 'materials', materials: [material] }
  term.courses.push(course)
  onTestFinished(() => { term.courses.splice(term.courses.indexOf(course), 1) })
  return { term, course, material }
}

async function settle() {
  await flushPromises()
  await vi.dynamicImportSettled()
  await flushPromises()
}

async function openPage(path, history = createMemoryHistory()) {
  router = createTeachingRouter(history)
  if (path !== undefined) await router.push(path)
  wrapper = mount(App, { attachTo: document.body, global: { plugins: [router] } })
  await router.isReady()
  await settle()
}

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
})
afterEach(() => {
  wrapper?.unmount()
  router?.options.history.destroy()
  wrapper = null
  router = null
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
  window.history.replaceState({}, '', '/')
})

describe('teaching hub navigation', () => {
  it('honors course visibility on the home page and at bookmarked course addresses', async () => {
    const manifests = import.meta.glob('../terms/*/courses/*/course.json', { eager: true, import: 'default' })
    await openPage('/')
    const links = wrapper.findAll('.course-card').map((link) => link.attributes('href'))
    for (const [file, manifest] of Object.entries(manifests)) {
      const path = file.replace(/^\.\./, '').replace(/\/course\.json$/, '')
      expect(links.includes(path), path).toBe(manifest.visible !== false)
      if (manifest.visible === false) {
        await router.push(path)
        await settle()
        expect(wrapper.get('.error-state h1').text()).toBe('未找到课程或材料')
      }
    }
  })

  it('links the spring calculus demo and follows the selected course term in the header', async () => {
    const spring = '/terms/2027-spring/courses/calculus-ii'
    await openPage('/')
    expect(wrapper.get('.site-note').text()).toBe('课程准备')
    const courseLink = wrapper.get(`.course-card[href="${spring}"]`)
    expect(courseLink.text()).toContain('高等数学（下）')
    await courseLink.trigger('click')
    await settle()
    expect(wrapper.get('.site-note').text()).toBe('2027 春 · 按专题准备')
    expect(wrapper.get('.resource-demo').attributes('href'))
      .toBe(`${spring}/topics/topic-00-space-and-projection/demos/partial-derivatives`)
    await wrapper.get('.resource-demo').trigger('click')
    await settle()
    expect(wrapper.get('.partial-demo h1').text()).toBe('曲面、截线与偏导数')
    expect(wrapper.get('.partial-demo .graph').attributes('aria-label')).toContain('切线斜率为 1')
    await wrapper.findAll('.partial-demo .directions button')[1].trigger('click')
    expect(wrapper.get('.partial-demo .graph').attributes('aria-label')).toContain('切线斜率为 -1')

    await router.push('/terms/2026-fall/courses/calculus-i')
    await settle()
    expect(wrapper.get('.site-note').text()).toBe('2026 秋 · 按专题准备')
  })

  it('opens material resources with their own names and keeps slides inside their declared identity', async () => {
    const item = registerMaterialCourse()
    const directory = `/terms/${item.term.id}/courses/${item.course.id}`
    const base = `${directory}/authors/${item.material.authorId}/materials/${item.material.id}/resources`
    await openPage(directory)
    expect(wrapper.find('.site-note').text()).toContain('按材料学习')
    const notes = item.material.resources.find((resource) => resource.renderer === 'guide')
    const slides = item.material.resources.find((resource) => resource.renderer === 'slides')
    const cards = item.material.resources.find((resource) => resource.renderer === 'cards')

    const noteLink = wrapper.findAll('.resource-link').find((link) => link.attributes('href') === `${base}/${notes.id}`)
    expect(noteLink.text()).toContain(notes.title)
    await noteLink.trigger('click')
    await settle()
    expect(wrapper.find('.guide-reader').exists()).toBe(true)
    expect(wrapper.find('.breadcrumbs [aria-current]').text()).toBe(notes.title)
    expect(wrapper.findAll('.resource-tabs a').map((link) => link.text())).toEqual(item.material.resources.map((resource) => resource.title))

    await wrapper.findAll('.resource-tabs a').find((link) => link.attributes('href') === `${base}/${slides.id}/1`).trigger('click')
    await settle()
    expect(wrapper.find('.slides-reader').exists()).toBe(true)
    expect(wrapper.find('.site-shell').classes()).toContain('is-slide-route')
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    await settle()
    expect(router.currentRoute.value.path).toBe(`${base}/${slides.id}/2`)

    await wrapper.findAll('.resource-tabs a').find((link) => link.attributes('href') === `${base}/${cards.id}`).trigger('click')
    await settle()
    expect(wrapper.find('.runbook-reader--cards').exists()).toBe(true)
    expect(wrapper.find('.segment-time').exists()).toBe(false)
    expect(wrapper.find('.site-shell').classes()).not.toContain('is-slide-route')
    expect(wrapper.find('.breadcrumbs [aria-current]').text()).toBe(cards.title)

    await router.push(`${directory}/authors/wrong-author/materials/${item.material.id}/resources/${notes.id}`)
    await settle()
    expect(wrapper.find('.error-state').exists()).toBe(true)
  })

  it('allows two named resources to share the same guide reader and source', async () => {
    const item = registerMaterialCourse()
    const original = item.material.resources.find((resource) => resource.renderer === 'guide')
    const alternative = { ...original, id: 'comparison', title: '观点对照' }
    item.material.resources.push(alternative)
    const base = `/terms/${item.term.id}/courses/${item.course.id}/authors/${item.material.authorId}/materials/${item.material.id}/resources`
    await openPage(`${base}/${original.id}`)
    await wrapper.findAll('.resource-tabs a').find((link) => link.attributes('href') === `${base}/${alternative.id}`).trigger('click')
    await settle()
    expect(router.currentRoute.value.path).toBe(`${base}/${alternative.id}`)
    expect(wrapper.find('.guide-reader').exists()).toBe(true)
    expect(wrapper.find('.breadcrumbs [aria-current]').text()).toBe(alternative.title)
    expect(document.title).toContain(alternative.title)
  })

  it('opens each declared weekly resource from the course directory', async () => {
    await openPage('/')
    const courseLink = wrapper.findAll('.course-card').find((link) => link.attributes('href') === coursePath)
    expect(courseLink).toBeDefined()
    await courseLink.trigger('click')
    await settle()
    expect(router.currentRoute.value.path).toBe(coursePath)

    const runbookLink = wrapper.findAll('.resource-runbook').find((link) => link.attributes('href') === `${weekPath}/runbook`)
    expect(runbookLink).toBeDefined()
    await runbookLink.trigger('click')
    await settle()
    expect(wrapper.find('.runbook-reader').exists()).toBe(true)

    const slidesLink = wrapper.findAll('.resource-tabs a')
      .find((link) => link.attributes('href') === `${weekPath}/slides/1`)
    expect(slidesLink).toBeDefined()
    await slidesLink.trigger('click')
    await settle()
    expect(router.currentRoute.value.path).toBe(`${weekPath}/slides/1`)
    expect(wrapper.find('.slides-reader').exists()).toBe(true)

    const guideLink = wrapper.findAll('.resource-tabs a')
      .find((link) => link.attributes('href') === `${weekPath}/guide`)
    expect(guideLink).toBeDefined()
    await guideLink.trigger('click')
    await settle()
    expect(router.currentRoute.value.path).toBe(`${weekPath}/guide`)
    expect(wrapper.find('.guide-reader').exists()).toBe(true)
  })

  it('opens the semester-wide topic template after W1 materials and keeps it in the resource tabs', async () => {
    expect(templateBundle).toBeDefined()
    const item = templateBundle
    const directory = `/terms/${item.term.id}/courses/${item.course.id}`
    const base = `${directory}/weeks/${item.week.id}`
    expect(item.week.resources.template).toBe(`${item.term.id}/courses/${item.course.id}/template.md`)
    await openPage(directory)

    const card = wrapper.findAll('.week-card').find((entry) => (
      entry.findAll('.resource-link').some((link) => link.attributes('href') === `${base}/guide`)
    ))
    expect(card).toBeDefined()
    const links = card.findAll('.resource-link')
    const templateLink = links.find((link) => link.attributes('href') === `${base}/template`)
    expect(templateLink).toBeDefined()
    expect(templateLink.text()).toContain('话题交流模板')
    expect(templateLink.text()).toContain('全学期通用')
    expect(links.at(-1).attributes('href')).toBe(`${base}/template`)
    await templateLink.trigger('click')
    await settle()

    expect(router.currentRoute.value.path).toBe(`${base}/template`)
    expect(wrapper.find('.guide-reader').exists()).toBe(true)
    expect(wrapper.find('.breadcrumbs [aria-current]').text()).toBe('话题交流模板')
    expect(document.title).toContain('话题交流模板')
    const guideTab = wrapper.findAll('.resource-tabs a').find((link) => (
      link.attributes('href') === `${base}/guide`
    ))
    await guideTab.trigger('click')
    await settle()
    const templateTab = wrapper.findAll('.resource-tabs a').find((link) => (
      link.attributes('href') === `${base}/template`
    ))
    expect(templateTab.text()).toBe('话题交流模板')
    await templateTab.trigger('click')
    await settle()
    expect(router.currentRoute.value.path).toBe(`${base}/template`)
    expect(wrapper.find('.breadcrumbs [aria-current]').text()).toBe('话题交流模板')
  })

  it('loads the named template route and copies its complete original Markdown', async () => {
    expect(templateBundle).toBeDefined()
    const item = templateBundle
    const source = await loadContent(item.week.resources.template)
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    await openPage({
      name: 'template',
      params: { termId: item.term.id, courseId: item.course.id, weekId: item.week.id },
    })

    expect(router.currentRoute.value.path).toBe(`/terms/${item.term.id}/courses/${item.course.id}/weeks/${item.week.id}/template`)
    expect(wrapper.find('.guide-reader').exists()).toBe(true)
    const copyButton = wrapper.findAll('button').find((button) => button.text() === '复制整份模板')
    expect(copyButton).toBeDefined()
    await copyButton.trigger('click')
    await settle()
    expect(writeText).toHaveBeenCalledTimes(1)
    expect(writeText).toHaveBeenCalledWith(source)
  })

  it('offers the complete original Markdown for manual copying when clipboard writing fails', async () => {
    expect(templateBundle).toBeDefined()
    const item = templateBundle
    const source = await loadContent(item.week.resources.template)
    const writeText = vi.fn().mockRejectedValue(new Error('Clipboard unavailable'))
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    await openPage(`/terms/${item.term.id}/courses/${item.course.id}/weeks/${item.week.id}/template`)

    const copyButton = wrapper.findAll('button').find((button) => button.text() === '复制整份模板')
    await copyButton.trigger('click')
    await settle()
    const manualCopy = wrapper.find('textarea[aria-label="原始 Markdown"]')
    expect(manualCopy.exists()).toBe(true)
    expect(manualCopy.attributes('readonly')).toBeDefined()
    expect(manualCopy.element.value).toBe(source)
  })

  it('does not substitute the W2 guide for an undeclared template', async () => {
    expect(templateBundle).toBeDefined()
    const item = templateBundle
    const secondWeek = item.course.weeks.find((entry) => entry.id === 'week-02')
    expect(secondWeek.resources.guide).toBeDefined()
    expect(secondWeek.resources.template).toBeUndefined()
    const base = `/terms/${item.term.id}/courses/${item.course.id}/weeks/${secondWeek.id}`
    await openPage(`${base}/guide`)
    expect(wrapper.find('.guide-reader').exists()).toBe(true)
    expect(wrapper.findAll('.resource-tabs a').some((link) => link.attributes('href') === `${base}/template`)).toBe(false)
    expect(wrapper.findAll('button').some((button) => button.text() === '复制整份模板')).toBe(false)

    await router.push(`${base}/template`)
    await settle()
    expect(wrapper.find('.error-state').exists()).toBe(true)
    expect(wrapper.find('.guide-reader').exists()).toBe(false)
  })

  it('keeps the slide page in the URL during keyboard navigation', async () => {
    const deck = parseSlides(await loadContent(week.resources.slides))
    await openPage(`${weekPath}/slides/1`)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    await settle()
    expect(router.currentRoute.value.path).toBe(`${weekPath}/slides/2`)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'End' }))
    await settle()
    expect(router.currentRoute.value.path).toBe(`${weekPath}/slides/${deck.count}`)
  })

  it('opens a declared topic runbook from the course directory', async () => {
    expect(topicBundle).toBeDefined()
    const item = topicBundle
    const itemCoursePath = `/terms/${item.term.id}/courses/${item.course.id}`
    const itemTopicPath = `${itemCoursePath}/topics/${item.topic.id}`
    await openPage(itemCoursePath)

    const runbookLink = wrapper.findAll('.resource-runbook')
      .find((link) => link.attributes('href') === `${itemTopicPath}/runbook`)
    expect(runbookLink).toBeDefined()

    await runbookLink.trigger('click')
    await settle()
    expect(router.currentRoute.value.path).toBe(`${itemTopicPath}/runbook`)
    expect(wrapper.find('.runbook-reader').exists()).toBe(true)
  })

  it('registers every topic resource route without changing week route names', async () => {
    expect(topicBundle).toBeDefined()
    const item = topicBundle
    await openPage('/')
    const params = { termId: item.term.id, courseId: item.course.id, topicId: item.topic.id }
    const base = `/terms/${item.term.id}/courses/${item.course.id}/topics/${item.topic.id}`

    expect(router.resolve({ name: 'topic-runbook', params }).path).toBe(`${base}/runbook`)
    expect(router.resolve({ name: 'topic-slides', params: { ...params, page: 2 } }).path).toBe(`${base}/slides/2`)
    expect(router.resolve({ name: 'topic-guide', params }).path).toBe(`${base}/guide`)
    expect(router.resolve({ name: 'topic-exams', params }).path).toBe(`${base}/exams`)
    expect(router.resolve({ name: 'topic-demo', params: { ...params, demoId: 'example' } }).path).toBe(`${base}/demos/example`)
    expect(router.resolve({ name: 'runbook', params: { termId: term.id, courseId: course.id, weekId: week.id } }).path)
      .toBe(`${weekPath}/runbook`)
  })

  it('boots from a GitHub-Pages-friendly hash deep link', async () => {
    window.history.replaceState({}, '', `/#${weekPath}/runbook`)
    await openPage(undefined, createWebHashHistory('/'))
    expect(router.currentRoute.value.path).toBe(`${weekPath}/runbook`)
    expect(wrapper.find('.runbook-reader').exists()).toBe(true)
  })

  it('opens a declared topic demo from the course page', async () => {
    expect(topicDemoBundle).toBeDefined()
    const item = topicDemoBundle
    const itemCoursePath = `/terms/${item.term.id}/courses/${item.course.id}`
    const demoPath = `${itemCoursePath}/topics/${item.topic.id}/demos/${item.demo.id}`
    await openPage(itemCoursePath)
    const demoLink = wrapper.findAll('.resource-demo').find((link) => link.attributes('href') === demoPath)
    expect(demoLink).toBeDefined()
    await demoLink.trigger('click')
    await settle()
    expect(router.currentRoute.value.path).toBe(demoPath)
    expect(wrapper.find('.demo-reader').exists()).toBe(true)
  })

  it('reassembles the six calculus finals and reveals answers independently', async () => {
    const path = '/terms/2026-fall/courses/calculus-i/topics/topic-10-course-review/exams'
    await openPage(path)
    expect(wrapper.get('.paper-head').text()).toContain('2025 年')
    const papers = [
      [2025, 14, [18, 50, 20, 12]],
      [2024, 14, [15, 54, 18, 13]],
      [2023, 19, [15, 15, 56, 14]],
      [2022, 17, [21, 56, 9, 14]],
      [2021, 17, [21, 48, 16, 15]],
      [2020, 19, [15, 15, 56, 14]],
    ]
    for (const [year, count, points] of papers) {
      await router.push(`${path}?year=${year}`)
      await settle()
      const current = wrapper.findAll('.paper-picker [aria-current="page"]')
      expect(current.map((link) => link.text())).toEqual([`${year} 年`])
      expect(wrapper.get('.paper-head').text()).toContain(`${count} 题 · 满分 100 分`)
      const sections = wrapper.findAll('.paper-section')
      expect(sections).toHaveLength(points.length)
      sections.forEach((section, index) => {
        expect(section.get('header').text()).toContain(`共 ${points[index]} 分`)
        const numbers = section.findAll('.exam-number').map((number) => number.text())
        const length = year === 2022 && index === 2 ? 0 : section.findAll('.exam-question').length
        expect(numbers).toEqual(Array.from({ length }, (_, i) => `${i + 1}.`))
      })
      for (const choice of sections[0].findAll('.exam-question')) {
        expect(choice.findAll('.exam-option-label').map((label) => label.text())).toEqual(['A.', 'B.', 'C.', 'D.'])
      }
      if (year === 2024) expect(wrapper.get('.exam-question img').attributes('src')).toContain('gate-2024.svg')
      const buttons = wrapper.findAll('.answer-toggle')
      const answers = wrapper.findAll('.exam-answer')
      expect(buttons).toHaveLength(count)
      expect(answers).toHaveLength(count)
      expect(wrapper.findAll('.exam-answer[hidden]')).toHaveLength(count)
      expect(buttons.every((button, i) => button.attributes('aria-expanded') === 'false'
        && button.attributes('aria-controls') === answers[i].attributes('id'))).toBe(true)
      await Promise.all(buttons.map((button) => button.trigger('click')))
      expect(wrapper.find('.katex-error').exists()).toBe(false)
      expect(answers.every((answer) => answer.text().length > 0)).toBe(true)
      await buttons[0].trigger('click')
      expect(wrapper.findAll('.exam-answer[hidden]')).toHaveLength(1)
      expect(buttons[0].attributes('aria-expanded')).toBe('false')
      expect(buttons[1].attributes('aria-expanded')).toBe('true')
    }

    await wrapper.get('.paper-basic').trigger('click')
    await settle()
    expect(wrapper.get('.exam-heading h1').text()).toBe('基础知识')
    expect(wrapper.findAll('.exam-answer[hidden]')).toHaveLength(10)
  }, 15000)

  it('opens a declared exam collection from the course directory', async () => {
    expect(examBundle).toBeDefined()
    const item = examBundle
    const itemCoursePath = `/terms/${item.term.id}/courses/${item.course.id}`
    const examPath = `${itemCoursePath}/topics/${item.topic.id}/exams`
    await openPage(itemCoursePath)

    const examLink = wrapper.findAll('.resource-exams').find((link) => link.attributes('href') === examPath)
    expect(examLink).toBeDefined()
    await examLink.trigger('click')
    await settle()

    expect(router.currentRoute.value.path).toBe(examPath)
    expect(wrapper.find('.exam-reader').exists()).toBe(true)
  })

  it.each([
    '/unknown',
    `/terms/${term.id}/courses/${course.id}/weeks/missing/runbook`,
  ])('offers recovery for an unknown address: %s', async (path) => {
    await openPage(path)
    expect(wrapper.find('.error-state').exists()).toBe(true)
    await wrapper.find('.error-state a').trigger('click')
    await settle()
    expect(router.currentRoute.value.path).toBe('/')
  })
})
