import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import RunbookReader from '../src/components/runbook/RunbookReader.vue'
import SegmentNotes from '../src/components/runbook/SegmentNotes.vue'
import SlidesReader from '../src/components/slides/SlidesReader.vue'
import { parseSlides } from '../src/lib/slides.js'

const runbookSource = [
  '# W1｜示例台本',
  '## 第一课时',
  '### 0-20 | 第一段',
  '> 第一段落点',
  '教师提示一。',
  '### 20-50 | 第二段',
  '> 第二段落点',
  '教师提示二。',
].join('\n')

const slidesSource = [
  '<!-- layout: cover -->',
  '# 示例课件',
  '---',
  '<!-- section: 第一课时 -->',
  '---',
  '# 纵向列表',
  '- 第一项',
  '- 第二项',
  '- 第三项',
  '<!-- footer -->',
  '一句落点。',
  '---',
  '<!-- layout: prompt -->',
  '# 示例任务',
  '请只执行指定命令。',
].join('\n')

let wrapper
let restoreFullscreen
let restoreScrollIntoView
let restoreLocalStorage
afterEach(() => {
  wrapper?.unmount()
  wrapper = null
  restoreFullscreen?.()
  restoreFullscreen = null
  restoreScrollIntoView?.()
  restoreScrollIntoView = null
  restoreLocalStorage?.()
  restoreLocalStorage = null
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  window.sessionStorage.clear()
  document.body.innerHTML = ''
})

function installLocalStorageMock(initial = {}) {
  const descriptor = Object.getOwnPropertyDescriptor(window, 'localStorage')
  const entries = new Map(Object.entries(initial))
  const storage = {
    getItem: vi.fn((key) => entries.get(key) ?? null),
    setItem: vi.fn((key, value) => entries.set(key, String(value))),
    removeItem: vi.fn((key) => entries.delete(key)),
    clear: vi.fn(() => entries.clear()),
  }
  Object.defineProperty(window, 'localStorage', { configurable: true, value: storage })
  restoreLocalStorage = () => {
    if (descriptor) Object.defineProperty(window, 'localStorage', descriptor)
    else delete window.localStorage
  }
  return storage
}

function installFullscreenMock() {
  const requestDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'requestFullscreen')
  const exitDescriptor = Object.getOwnPropertyDescriptor(document, 'exitFullscreen')
  const elementDescriptor = Object.getOwnPropertyDescriptor(document, 'fullscreenElement')
  let fullscreenElement = null

  const requestFullscreen = vi.fn(function requestFullscreen() {
    fullscreenElement = this
    document.dispatchEvent(new Event('fullscreenchange'))
    return Promise.resolve()
  })
  const exitFullscreen = vi.fn(() => {
    fullscreenElement = null
    document.dispatchEvent(new Event('fullscreenchange'))
    return Promise.resolve()
  })

  Object.defineProperty(HTMLElement.prototype, 'requestFullscreen', { configurable: true, value: requestFullscreen })
  Object.defineProperty(document, 'exitFullscreen', { configurable: true, value: exitFullscreen })
  Object.defineProperty(document, 'fullscreenElement', { configurable: true, get: () => fullscreenElement })

  restoreFullscreen = () => {
    if (requestDescriptor) Object.defineProperty(HTMLElement.prototype, 'requestFullscreen', requestDescriptor)
    else delete HTMLElement.prototype.requestFullscreen
    if (exitDescriptor) Object.defineProperty(document, 'exitFullscreen', exitDescriptor)
    else delete document.exitFullscreen
    if (elementDescriptor) Object.defineProperty(document, 'fullscreenElement', elementDescriptor)
    else delete document.fullscreenElement
  }

  return { requestFullscreen, exitFullscreen }
}

describe('runbook disclosure', () => {
  it('reuses disclosure and outline navigation for free cards and restores each card independently', async () => {
    const source = '# 我的提示\n## 组织\n### 先看听众\n> 一个判断\n#### 试一次\n写下当前理解。\n### 先看听众\n另一条提醒。'
    const props = { source, file: 'materials/cues.md', format: 'cards' }
    wrapper = mount(RunbookReader, { props })
    expect(wrapper.classes()).toContain('runbook-reader--cards')
    expect(wrapper.find('#route-title').text()).toContain('提示卡片')
    expect(wrapper.find('.notes-heading').text()).toContain('个人提示')
    expect(wrapper.find('.segment-time').exists()).toBe(false)
    expect(wrapper.find('.period-duration').exists()).toBe(false)
    expect(wrapper.find('.topic-side-nav').text()).toContain('分组')
    expect(wrapper.find('.topic-outline').text()).toContain('试一次')
    const triggers = wrapper.findAll('.segment-trigger')
    await triggers[1].trigger('click')
    expect(triggers[0].attributes('aria-expanded')).toBe('false')
    expect(triggers[1].attributes('aria-expanded')).toBe('true')

    wrapper.unmount()
    wrapper = mount(RunbookReader, { props })
    await flushPromises()
    expect(wrapper.findAll('.segment-trigger')[0].attributes('aria-expanded')).toBe('false')
    expect(wrapper.findAll('.segment-trigger')[1].attributes('aria-expanded')).toBe('true')
    await wrapper.find('.collapse-all').trigger('click')
    expect(wrapper.findAll('.segment-trigger').every((trigger) => trigger.attributes('aria-expanded') === 'false')).toBe(true)
  })

  it('opens multiple cards independently and collapses all', async () => {
    wrapper = mount(RunbookReader, { props: { source: runbookSource, file: 'runbook.md' } })
    const triggers = wrapper.findAll('.segment-trigger')
    expect(triggers).toHaveLength(2)
    await triggers[0].trigger('click')
    await triggers[1].trigger('click')
    expect(wrapper.find('#segment-1-notes').isVisible()).toBe(true)
    expect(wrapper.find('#segment-2-notes').isVisible()).toBe(true)
    await wrapper.find('.collapse-all').trigger('click')
    expect(triggers.every((trigger) => trigger.attributes('aria-expanded') === 'false')).toBe(true)
    expect(wrapper.find('.collapse-all').attributes('disabled')).toBeDefined()

    wrapper.unmount()
    wrapper = mount(RunbookReader, { props: { source: runbookSource, file: 'runbook.md' } })
    await flushPromises()
    expect(wrapper.findAll('.segment-trigger').every(
      (trigger) => trigger.attributes('aria-expanded') === 'false',
    )).toBe(true)
  })

  it('keeps open cards across content updates and drops cards that no longer exist', async () => {
    wrapper = mount(RunbookReader, { props: { source: runbookSource, file: 'runbook.md' } })
    await wrapper.findAll('.segment-trigger')[0].trigger('click')

    await wrapper.setProps({ source: runbookSource.replace('教师提示一。', '教师提示一，已更新。') })
    await flushPromises()
    expect(wrapper.findAll('.segment-trigger')[0].attributes('aria-expanded')).toBe('true')

    const updatedSource = wrapper.props('source')
    wrapper.unmount()
    wrapper = mount(RunbookReader, { props: { source: updatedSource, file: 'runbook.md' } })
    await flushPromises()
    expect(wrapper.findAll('.segment-trigger')[0].attributes('aria-expanded')).toBe('true')

    await wrapper.findAll('.segment-trigger')[0].trigger('click')
    await wrapper.findAll('.segment-trigger')[1].trigger('click')
    await wrapper.setProps({ source: runbookSource.split('### 20-50')[0].trim() })
    await flushPromises()
    expect(wrapper.find('.collapse-all').attributes('disabled')).toBeDefined()

    wrapper.unmount()
    wrapper = mount(RunbookReader, { props: { source: runbookSource, file: 'another-runbook.md' } })
    await flushPromises()
    expect(wrapper.findAll('.segment-trigger')[0].attributes('aria-expanded')).toBe('false')
  })

  it('shows a non-interactive boundary between two 50-minute periods', () => {
    const source = [
      '# W1｜双课时台本',
      '## 第一次课 · 两节连上',
      '### 0-20 | 第一段',
      '### 20-50 | 第二段',
      '### 50-75 | 第三段',
      '### 75-100 | 第四段',
    ].join('\n')
    wrapper = mount(RunbookReader, { props: { source, file: 'runbook.md' } })

    const boundary = wrapper.find('.period-boundary')
    expect(boundary.exists()).toBe(true)
    expect(boundary.attributes('role')).toBe('separator')
    expect(boundary.attributes('aria-label')).toBe('第 2 课时从第 50 分钟开始')
    expect(boundary.text()).toContain('50–100 min')
    expect(boundary.element.tagName).toBe('DIV')
  })

  it('shows both halves of the current calculus lesson without changing the default reader', async () => {
    const source = [
      '# T01｜专题台本',
      '> 高数测试',
      '## 第一次课 · 建立定义',
      '### 0-50 | 第一课时',
      '#### 从直觉进入定义',
      '- 画出误差带。',
      '### 50-100 | 第二课时',
      '#### 用定义完成证明',
      '- 写清量词次序。',
      '## 第二次课 · 比较定义',
      '### 0-50 | 第三课时',
      '#### 比较两种定义',
      '- 找到共同结构。',
      '### 50-100 | 第四课时',
      '#### 汇总两种定义',
      '- 形成比较结果。',
    ].join('\n')
    wrapper = mount(RunbookReader, {
      props: { source, file: 'runbook.md', variant: 'calculus-topic' },
    })

    expect(wrapper.find('.runbook-reader--calculus-topic').exists()).toBe(true)
    expect(wrapper.find('.topic-side-nav').exists()).toBe(true)
    expect(wrapper.find('.topic-toc-stack').attributes('aria-label')).toBe('当前课次目录')
    expect(wrapper.findAll('.topic-segment-toc')).toHaveLength(2)
    expect(wrapper.findAll('.topic-segment-link span').map((item) => item.text())).toEqual([
      '第一次课 · 0–50',
      '第一次课 · 50–100',
    ])

    await wrapper.findAll('.topic-lesson-index button')[1].trigger('click')
    expect(wrapper.findAll('.topic-segment-toc')).toHaveLength(2)
    expect(wrapper.findAll('.topic-segment-link span').map((item) => item.text())).toEqual([
      '第二次课 · 0–50',
      '第二次课 · 50–100',
    ])
    expect(wrapper.find('.anchors').exists()).toBe(false)
    expect(wrapper.find('[aria-labelledby="controls-title"]').exists()).toBe(false)
  })

  it('renders the lesson-cards layout as one knowledge map and three period cards', async () => {
    const source = [
      '# W1｜预备课',
      '> 三节连上',
      '## 知识地图',
      '- **Road map：为后续课程打开入口**',
      '  - 认识新的合作关系',
      '  - 搭起本地工作台',
      '## 本次课 · 从人的责任到可接续的工作台',
      '### 0-50 | 第一课时',
      '> 看见 Agent 的行动能力。',
      '#### 看见 Agent 在执行工作',
      '### 50-100 | 第二课时',
      '> 把 WSL 变成可核验状态。',
      '#### 课前检查',
      '### 100-150 | 第三课时',
      '> 让三个入口指向同一目录。',
      '#### 本次课回顾',
      '## 临场取舍',
      '- 默认：沿主线推进。',
    ].join('\n')
    wrapper = mount(RunbookReader, {
      props: { source, file: 'week-01/runbook.md', variant: 'lesson-cards' },
    })

    expect(wrapper.find('.runbook-reader--lesson-cards').exists()).toBe(true)
    expect(wrapper.find('.topic-roadmap').exists()).toBe(true)
    expect(wrapper.findAll('.period-boundary')).toHaveLength(2)
    expect(wrapper.find('.topic-side-nav').attributes('aria-label')).toBe('本周台本导航')
    expect(wrapper.findAll('.topic-lesson-index button')).toHaveLength(3)
    expect(wrapper.find('.anchors').exists()).toBe(false)
    expect(wrapper.find('[aria-labelledby="controls-title"]').exists()).toBe(false)

    const navigationToggle = wrapper.find('.topic-floating-nav-toggle')
    expect(navigationToggle.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('.topic-side-nav').attributes('style') ?? '').not.toContain('display: none')
    await wrapper.findAll('.topic-lesson-index button')[1].trigger('click')
    expect(wrapper.findAll('.topic-lesson-index button')[1].attributes('aria-current')).toBe('location')
    expect(navigationToggle.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('.topic-side-nav').attributes('style') ?? '').not.toContain('display: none')
  })

  it('renders a topic roadmap as nested bullets with mathematics', () => {
    const source = [
      '# T01｜专题台本',
      '## 本专题',
      '- 根问题：怎样描述趋近？',
      '- **Road map：定义与存在**',
      '  - 描述接近',
      '    - 定义：数列极限（$\\varepsilon$–$N$）',
      '## 第一次课',
      '### 0-50 | 第一课时',
    ].join('\n')
    wrapper = mount(RunbookReader, {
      props: { source, file: 'topic-01/runbook.md', variant: 'calculus-topic' },
    })

    const roadmap = wrapper.find('.topic-roadmap')
    expect(roadmap.find('h2').text()).toBe('Road map · 定义与存在')
    expect(roadmap.find('.notes-content > ul > li > ul > li').text()).toContain('数列极限')
    expect(roadmap.find('.katex').exists()).toBe(true)
    expect(wrapper.find('.anchors').exists()).toBe(false)
  })

  it('keeps the roadmap folded across source updates and remounts, per file', async () => {
    const source = [
      '# T01｜专题台本',
      '## 本专题',
      '- **Road map：定义与存在**',
      '  - 描述接近',
      '    - 定义：数列极限',
      '## 第一次课',
      '### 0-50 | 第一课时',
    ].join('\n')
    const props = { source, file: 'topic-01/runbook.md', variant: 'calculus-topic' }
    wrapper = mount(RunbookReader, { props })

    const toggle = wrapper.find('.topic-roadmap-toggle')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('.topic-roadmap-content').isVisible()).toBe(true)

    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('.topic-roadmap-content').attributes('style')).toContain('display: none')

    await wrapper.setProps({ source: source.replace('描述接近', '描述趋近') })
    expect(wrapper.find('.topic-roadmap-toggle').attributes('aria-expanded')).toBe('false')

    wrapper.unmount()
    wrapper = mount(RunbookReader, { props })
    await flushPromises()
    expect(wrapper.find('.topic-roadmap-toggle').attributes('aria-expanded')).toBe('false')

    await wrapper.setProps({ file: 'topic-02/runbook.md' })
    expect(wrapper.find('.topic-roadmap-toggle').attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('.topic-roadmap-content').isVisible()).toBe(true)
  })

  it('uses the topic directory without closing it after navigation actions', async () => {
    const scrollIntoView = vi.fn()
    const scrollDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: scrollIntoView,
    })
    restoreScrollIntoView = () => {
      if (scrollDescriptor) Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollDescriptor)
      else delete HTMLElement.prototype.scrollIntoView
    }
    const source = [
      '# T01｜专题台本',
      '## 第一次课 · 建立定义',
      '### 0-50 | 第一课时',
      '#### 第一处',
      '- 内容。',
      '### 50-100 | 第二课时',
      '#### 第二处',
      '- 内容。',
      '## 第二次课 · 比较定义',
      '### 0-50 | 第三课时',
      '#### 第三处',
      '- 内容。',
    ].join('\n')
    wrapper = mount(RunbookReader, {
      props: { source, file: 'runbook.md', variant: 'calculus-topic' },
    })
    await flushPromises()

    const triggers = wrapper.findAll('.segment-trigger')
    await triggers[0].trigger('click')
    await triggers[1].trigger('click')
    expect(triggers[0].attributes('aria-expanded')).toBe('true')
    expect(triggers[1].attributes('aria-expanded')).toBe('true')

    const navigationToggle = wrapper.find('.topic-floating-nav-toggle')
    expect(navigationToggle.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('.topic-side-nav').attributes('style') ?? '').not.toContain('display: none')

    const remoteToggle = wrapper.find('.topic-segment-toggle')
    expect(remoteToggle.attributes('aria-expanded')).toBe('true')
    await remoteToggle.trigger('click')
    expect(triggers[0].attributes('aria-expanded')).toBe('false')
    expect(triggers[1].attributes('aria-expanded')).toBe('true')
    expect(remoteToggle.attributes('aria-expanded')).toBe('false')
    expect(scrollIntoView).toHaveBeenCalled()
    expect(wrapper.find('.topic-side-nav').attributes('style') ?? '').not.toContain('display: none')

    await wrapper.find('.topic-outline button').trigger('click')
    await flushPromises()
    expect(triggers[0].attributes('aria-expanded')).toBe('true')
    expect(scrollIntoView).toHaveBeenLastCalledWith({ behavior: 'auto', block: 'start' })
    expect(wrapper.find('.topic-side-nav').attributes('style') ?? '').not.toContain('display: none')

    await wrapper.findAll('.topic-lesson-index button')[1].trigger('click')
    expect(wrapper.findAll('.topic-lesson-index button')[1].attributes('aria-current')).toBe('location')
    expect(triggers[1].attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('.topic-side-nav').attributes('style') ?? '').not.toContain('display: none')

    await navigationToggle.trigger('click')
    expect(wrapper.find('.topic-side-nav').attributes('style')).toContain('display: none')
  })

  it('keeps the original overview and controls outside the calculus layout', () => {
    const source = [
      '# W1｜普通台本',
      '## 本次课',
      '- 根问题：今天做什么？',
      '## 第一课时',
      '### 0-50 | 内容',
      '## 临场取舍',
      '- 默认：沿主线推进。',
    ].join('\n')
    wrapper = mount(RunbookReader, { props: { source, file: 'runbook.md' } })

    expect(wrapper.find('.anchors').text()).toContain('今天做什么？')
    expect(wrapper.find('.side-notes').text()).toContain('临场取舍')
    expect(wrapper.find('.topic-side-nav').exists()).toBe(false)
  })

  it('copies fenced teaching material without executing it', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    wrapper = mount(SegmentNotes, { props: { source: '```bash\ncode .\n```' } })
    await wrapper.find('[data-copy-code]').trigger('click')
    await flushPromises()
    expect(writeText).toHaveBeenCalledWith('code .\n')
  })

  it('mounts accessible inline and display mathematics in note bodies', () => {
    wrapper = mount(SegmentNotes, { props: { source: '行内 $x^2$。\n\n$$\\int_0^1 x\\,dx$$' } })
    expect(wrapper.find('.katex').exists()).toBe(true)
    expect(wrapper.find('.katex-display').exists()).toBe(true)
    expect(wrapper.find('math').exists()).toBe(true)
  })
})

describe('slides reader', () => {
  it('switches a dense global directory to two columns in reading order', () => {
    const source = Array.from(
      { length: 8 },
      (_, index) => `<!-- section: 第 ${index + 1} 部分 -->`,
    ).join('\n---\n')
    const deck = parseSlides(source)
    wrapper = mount(SlidesReader, { props: { deck, page: 1 } })

    const directory = wrapper.find('.slide-section ol')
    expect(directory.classes()).toContain('is-multicolumn')
    expect(directory.attributes('style')).toContain('--section-column-count: 2')
    expect(directory.attributes('style')).toContain('--section-row-count: 4')
  })

  it('omits the reference panel on a standalone exercise and resets its timer on page change', async () => {
    vi.useFakeTimers()
    const deck = parseSlides([
      '<!-- layout: exercise -->', '<!-- timer: 60 -->', '<!-- formulas: none -->',
      '# 第一题', '求 $x^2$ 的导数。',
      '', '![示意图](assets/graph.svg)', '<!-- footer -->', '[动态演示](#/demo)',
      '---',
      '<!-- layout: exercise -->', '<!-- timer: 90 -->',
      '# 第二题', '求 $x^3$ 的导数。', '<!-- formulas -->', '幂函数求导法则',
    ].join('\n'))
    wrapper = mount(SlidesReader, { props: { deck, page: 1 } })

    expect(wrapper.find('.exercise-problem .katex').exists()).toBe(true)
    expect(wrapper.find('.exercise-problem img').attributes('src')).toBe('assets/graph.svg')
    expect(wrapper.find('.exercise-problem a').exists()).toBe(false)
    expect(wrapper.find('.slide-footer a').attributes('href')).toBe('#/demo')
    expect(wrapper.find('.exercise-formulas').exists()).toBe(false)
    await wrapper.find('.exercise-timer-controls button').trigger('click')
    await vi.advanceTimersByTimeAsync(1000)
    expect(wrapper.find('.exercise-timer output').text()).toBe('00:59')

    await wrapper.setProps({ page: 2 })
    expect(wrapper.find('.slide-footer').exists()).toBe(false)
    expect(wrapper.find('.exercise-formulas').text()).toContain('幂函数求导法则')
    expect(wrapper.find('.exercise-timer output').text()).toBe('01:30')
    expect(wrapper.find('.exercise-timer').classes()).not.toContain('is-running')
  })

  it('runs, pauses, adjusts and resets an exercise timer when slides change', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-11-10T08:00:00Z'))
    const deck = parseSlides([
      '<!-- layout: exercise -->',
      '<!-- timer: 90 -->',
      '<!-- formulas-title: 可能用到的求导法则 -->',
      '# 第一题',
      '$$\\int e^x\\,dx$$',
      '<!-- formulas -->',
      '- **（5）** $\\displaystyle\\int e^x\\,dx=e^x+C$',
      '---',
      '<!-- layout: exercise -->',
      '<!-- timer: 60 -->',
      '# 第二题',
      '$$\\int x^2\\,dx$$',
      '<!-- formulas -->',
      '- **（2）** $\\displaystyle\\int x^\\alpha\\,dx=\\frac{x^{\\alpha+1}}{\\alpha+1}+C$',
    ].join('\n'))
    wrapper = mount(SlidesReader, { attachTo: document.body, props: { deck, page: 1 } })

    expect(wrapper.find('.exercise-timer output').text()).toBe('01:30')
    expect(wrapper.find('.exercise-formulas h2').text()).toBe('可能用到的求导法则')
    expect(wrapper.find('.exercise-formulas').attributes('aria-label')).toBe('可能用到的求导法则')
    await wrapper.find('.exercise-timer-controls button').trigger('click')
    await vi.advanceTimersByTimeAsync(1000)
    expect(wrapper.find('.exercise-timer output').text()).toBe('01:29')

    await wrapper.find('.exercise-timer-controls button').trigger('click')
    await vi.advanceTimersByTimeAsync(1000)
    expect(wrapper.find('.exercise-timer output').text()).toBe('01:29')

    const controls = wrapper.findAll('.exercise-timer-controls button')
    await controls[3].trigger('click')
    expect(wrapper.find('.exercise-timer output').text()).toBe('01:59')
    await controls[2].trigger('click')
    expect(wrapper.find('.exercise-timer output').text()).toBe('01:29')
    await controls[1].trigger('click')
    expect(wrapper.find('.exercise-timer output').text()).toBe('01:30')

    await controls[0].trigger('click')
    await wrapper.setProps({ page: 2 })
    expect(wrapper.find('.exercise-timer output').text()).toBe('01:00')
    expect(wrapper.find('.exercise-formulas h2').text()).toBe('可能用到的积分表')
    expect(wrapper.find('.exercise-timer').classes()).not.toContain('is-running')

    await wrapper.find('.exercise-timer-controls button').trigger('click')
    await vi.advanceTimersByTimeAsync(60000)
    expect(wrapper.find('.exercise-timer output').text()).toBe('00:00')
    expect(wrapper.find('.exercise-timer').classes()).toContain('is-done')
    expect(wrapper.find('.exercise-timer-controls button').attributes('disabled')).toBeDefined()
  })

  it('uses controls and keyboard events to request page changes', async () => {
    const deck = parseSlides(slidesSource)
    wrapper = mount(SlidesReader, { attachTo: document.body, props: { deck, page: 1 } })
    await wrapper.find('.slide-next').trigger('click')
    expect(wrapper.emitted('change').at(-1)).toEqual([2])
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'End' }))
    expect(wrapper.emitted('change').at(-1)).toEqual([deck.count])
  })

  it('enters and exits fullscreen while preserving the slide reader', async () => {
    const { requestFullscreen, exitFullscreen } = installFullscreenMock()
    const deck = parseSlides(slidesSource)
    wrapper = mount(SlidesReader, { attachTo: document.body, props: { deck, page: 1 } })
    await flushPromises()
    const fullscreen = wrapper.find('.slide-fullscreen')

    expect(fullscreen.attributes('aria-pressed')).toBe('false')
    await fullscreen.trigger('click')
    await flushPromises()
    expect(requestFullscreen).toHaveBeenCalledOnce()
    expect(fullscreen.attributes('aria-pressed')).toBe('true')

    await fullscreen.trigger('click')
    await flushPromises()
    expect(exitFullscreen).toHaveBeenCalledOnce()
    expect(fullscreen.attributes('aria-pressed')).toBe('false')
  })

  it('omits the fullscreen control when the browser does not support it', () => {
    const deck = parseSlides(slidesSource)
    wrapper = mount(SlidesReader, { props: { deck, page: 1 } })
    expect(wrapper.find('.slide-fullscreen').exists()).toBe(false)
  })

  it('scales every slide font, persists the choice and resets it', async () => {
    const storage = installLocalStorageMock()
    const deck = parseSlides(slidesSource)
    wrapper = mount(SlidesReader, { attachTo: document.body, props: { deck, page: 1 } })
    const slider = wrapper.find('.slide-font-scale input')

    expect(slider.element.value).toBe('100')
    expect(slider.attributes('max')).toBe('200')
    expect(wrapper.find('.slides-reader').attributes('style')).toContain('--slide-font-scale: 1')

    await slider.setValue('120')
    expect(wrapper.find('.slides-reader').attributes('style')).toContain('--slide-font-scale: 1.2')
    expect(storage.getItem('teaching-hub:slide-font-scale')).toBe('120')

    await slider.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('change')).toBeUndefined()

    wrapper.unmount()
    wrapper = mount(SlidesReader, { attachTo: document.body, props: { deck, page: 1 } })
    expect(wrapper.find('.slide-font-scale input').element.value).toBe('120')

    await wrapper.find('.slide-font-scale input').setValue('200')
    expect(wrapper.find('.slides-reader').attributes('style')).toContain('--slide-font-scale: 2')
    expect(storage.getItem('teaching-hub:slide-font-scale')).toBe('200')

    await wrapper.find('.slide-font-reset').trigger('click')
    expect(wrapper.find('.slide-font-scale input').element.value).toBe('100')
    expect(storage.getItem('teaching-hub:slide-font-scale')).toBe('100')
  })

  it('warns without auto-shrinking when the selected size may clip the slide', async () => {
    const deck = parseSlides(slidesSource)
    wrapper = mount(SlidesReader, { attachTo: document.body, props: { deck, page: 1 } })
    const canvas = wrapper.find('.slide-canvas').element
    Object.defineProperties(canvas, {
      clientHeight: { configurable: true, value: 400 },
      scrollHeight: { configurable: true, value: 460 },
      clientWidth: { configurable: true, value: 700 },
      scrollWidth: { configurable: true, value: 700 },
    })

    await wrapper.find('.slide-font-scale input').setValue('125')
    await flushPromises()

    expect(wrapper.find('.slide-overflow-warning').attributes('role')).toBe('status')
    expect(wrapper.find('.slide-font-scale input').element.value).toBe('125')
  })

  it('detects locally clipped code even when the outer canvas fits, and clears the warning after resize', async () => {
    const deck = parseSlides('<!-- layout: tree -->\n# 关系图\n\n```text\nsource → 字典 → 列表\n```')
    wrapper = mount(SlidesReader, { attachTo: document.body, props: { deck, page: 1 } })
    const canvas = wrapper.find('.slide-canvas').element
    Object.defineProperties(canvas, {
      clientHeight: { configurable: true, value: 400 },
      scrollHeight: { configurable: true, value: 400 },
      clientWidth: { configurable: true, value: 700 },
      scrollWidth: { configurable: true, value: 700 },
    })
    Object.defineProperties(wrapper.find('.slide-tree-body').element, {
      clientHeight: { configurable: true, value: 300 },
      scrollHeight: { configurable: true, value: 300 },
      clientWidth: { configurable: true, value: 700 },
      scrollWidth: { configurable: true, value: 700 },
    })
    const rectangle = (x, y, width, height) => ({ x, y, width, height, left: x, top: y, right: x + width, bottom: y + height })
    vi.spyOn(canvas, 'getBoundingClientRect').mockReturnValue(rectangle(0, 0, 700, 400))
    vi.spyOn(wrapper.find('.slide-heading').element, 'getBoundingClientRect').mockReturnValue(rectangle(20, 20, 660, 60))
    vi.spyOn(wrapper.find('.slide-tree-body').element, 'getBoundingClientRect').mockReturnValue(rectangle(20, 100, 660, 280))
    const code = wrapper.find('pre').element
    Object.defineProperties(code, {
      clientHeight: { configurable: true, value: 200 },
      scrollHeight: { configurable: true, value: 246 },
      clientWidth: { configurable: true, value: 500 },
      scrollWidth: { configurable: true, value: 500 },
    })
    window.dispatchEvent(new Event('resize'))
    await flushPromises()
    expect(wrapper.find('.slide-overflow-warning').exists()).toBe(true)
    expect(wrapper.find('.slide-font-scale input').element.value).toBe('100')

    Object.defineProperty(code, 'scrollHeight', { configurable: true, value: 200 })
    window.dispatchEvent(new Event('resize'))
    await flushPromises()
    expect(wrapper.find('.slide-overflow-warning').exists()).toBe(false)
  })

  it('renders a vertical content list with a separate closing line', () => {
    const deck = parseSlides(slidesSource)
    const page = deck.slides.findIndex((slide) => slide.layout === 'content') + 1
    wrapper = mount(SlidesReader, { props: { deck, page } })
    expect(wrapper.find('.slide-content.has-footer').exists()).toBe(true)
    expect(wrapper.findAll('.slide-content-body li')).toHaveLength(3)
    expect(wrapper.find('.slide-footer').exists()).toBe(true)
  })

  it('renders a parsed tree page through its dedicated slide layout', () => {
    const deck = parseSlides('<!-- layout: tree -->\n# 目录树\n\n```text\n~/course/\n└── cli-lab/\n```')
    wrapper = mount(SlidesReader, { props: { deck, page: 1 } })
    expect(wrapper.find('.slide-tree').exists()).toBe(true)
    expect(wrapper.find('.slide-tree pre').text()).toContain('cli-lab')
  })

  it('keeps an ordinary content page footer-free', () => {
    const deck = parseSlides('# 普通页面\n\n- 一项内容')
    wrapper = mount(SlidesReader, { props: { deck, page: 1 } })
    expect(wrapper.find('.slide-content').exists()).toBe(true)
    expect(wrapper.find('.slide-content.has-footer').exists()).toBe(false)
    expect(wrapper.find('.slide-footer').exists()).toBe(false)
  })

  it('scopes comparison-table styling to marked content pages', () => {
    const deck = parseSlides('<!-- table-style: comparison -->\n# 对照表\n\n| 类别 | 内容 | |\n| --- | --- | --- |\n| 一类 | 左 | 右 |')
    wrapper = mount(SlidesReader, { props: { deck, page: 1 } })
    expect(wrapper.find('.slide-content.has-comparison-table').exists()).toBe(true)
  })

  it('copies the complete prompt from a prompt page', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const deck = parseSlides(slidesSource)
    const page = deck.slides.findIndex((slide) => slide.layout === 'prompt') + 1
    wrapper = mount(SlidesReader, { props: { deck, page } })
    await wrapper.find('.prompt-heading button').trigger('click')
    await flushPromises()
    expect(writeText).toHaveBeenCalledWith('请只执行指定命令。')
  })
})
