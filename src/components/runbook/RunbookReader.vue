<script setup>
import { computed, inject, nextTick, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { routeLocationKey } from 'vue-router'
import SegmentNotes from './SegmentNotes.vue'
import RoadmapPanel from '../shared/RoadmapPanel.vue'
import { parseRunbook } from '../../lib/runbook.js'
import { resolveRunbookNavigation } from '../../lib/runbookNavigation.js'
import { captureRunbookPosition, resolveRunbookPosition } from '../../lib/runbookReadingPosition.js'

const props = defineProps({
  source: { type: String, required: true },
  file: { type: String, required: true },
  variant: { type: String, default: '' },
  format: { type: String, default: 'runbook' },
  isCourseRunbook: { type: Boolean, default: false },
  pageTitle: { type: String, default: '' },
})

const route = inject(routeLocationKey, null)

const parsed = computed(() => {
  try { return { runbook: parseRunbook(props.source, { format: props.format }), error: null } }
  catch (error) { return { runbook: null, error: error.message } }
})
const runbook = computed(() => parsed.value.runbook)
const variantClass = computed(() => {
  const name = (props.format === 'cards' ? 'cards' : props.variant).trim().replace(/[^a-zA-Z0-9_-]+/g, '-')
  return name ? `runbook-reader--${name}` : ''
})
const isCalculusTopic = computed(() => props.variant === 'calculus-topic')
const usesLessonCards = computed(() => props.variant === 'lesson-cards')
const usesFreeCards = computed(() => props.format === 'cards')
const usesPersonalCards = computed(() => usesFreeCards.value && !props.isCourseRunbook)
const usesPeriodCards = computed(() => isCalculusTopic.value || usesLessonCards.value || usesFreeCards.value)
const routeTitle = computed(() => {
  if (usesPersonalCards.value) return '提示卡片'
  if (isCalculusTopic.value) return '专题路线'
  if (usesFreeCards.value) return '学习路线'
  if (usesLessonCards.value) return '本次课路线'
  return '课堂路线'
})
const roadmapTitle = computed(() => (usesPersonalCards.value ? '材料路线' : usesLessonCards.value ? '知识地图' : 'Road map'))
const navigationLabel = computed(() => (usesPersonalCards.value ? '提示卡片导航' : usesLessonCards.value ? '本周台本导航' : '专题台本导航'))
const segmentUnit = computed(() => {
  if (usesFreeCards.value) return usesPersonalCards.value ? '张卡片' : '个学习单元'
  return usesPeriodCards.value ? '个课时卡片' : '个教学动作段'
})
const sectionUnit = computed(() => (
  runbook.value?.sections.every((section) => /次课$/.test(section.label)) ? '次课' : '个教学区段'
))
const openSegments = ref(new Set())
const roadmapExpanded = ref(true)
const topicNavigationOpen = ref(!usesFreeCards.value)
const readerElement = ref(null)
const activeSectionId = ref('')
const activeSegmentId = ref('')
const visibleSegmentIds = ref([])
const triggers = new Map()
const sectionElements = new Map()
const segmentElements = new Map()
let navigationFrame = null
let navigationUsesTimeout = false
let navigationResizeObserver = null
let positionFrame = null
let positionUsesTimeout = false
let positionGeneration = 0
let restoringPosition = true
let renderedFile = props.file
const openStatePrefix = 'teaching-hub:runbook-open:'
const roadmapStatePrefix = 'teaching-hub:runbook-roadmap-collapsed:'

const currentSectionId = computed(() => (
  activeSectionId.value || runbook.value?.sections[0]?.id || ''
))
const navigationSegments = computed(() => {
  const sections = runbook.value?.sections ?? []
  if (isCalculusTopic.value || usesFreeCards.value) {
    const section = sections.find((item) => item.id === currentSectionId.value) ?? sections[0]
    return section?.segments.map((segment) => ({ section, segment })) ?? []
  }
  const entries = sections.flatMap((section) => section.segments.map((segment) => ({ section, segment })))
  const fallback = entries[0]?.segment.id
  const ids = visibleSegmentIds.value.length ? visibleSegmentIds.value : [activeSegmentId.value || fallback]
  return ids.map((id) => entries.find((entry) => entry.segment.id === id)).filter(Boolean)
})
const lessonCardEntries = computed(() => (
  runbook.value?.sections.flatMap((section) => section.segments.map((segment) => ({ section, segment }))) ?? []
))

function durationLabel(section) {
  return section.duration > 50 && section.duration % 50 === 0
    ? `${section.duration / 50} × 50 min`
    : `${section.duration} min`
}

function segmentStateKey(section, segment) {
  return segment.stateKey ?? (section.label + '::' + segment.start + '-' + segment.end)
}

function segmentEntries(book = runbook.value) {
  return book?.sections.flatMap((section) => section.segments.map((segment) => ({
    id: segment.id,
    key: segment.stateKey ?? `${section.label}::${segment.start}-${segment.end}`,
  }))) ?? []
}

function openStateKey(file = props.file) {
  return `${openStatePrefix}${file}`
}

function readRoadmapExpanded(file = props.file) {
  if (typeof window === 'undefined') return true
  try {
    return window.sessionStorage.getItem(`${roadmapStatePrefix}${file}`) !== '1'
  } catch {
    return true
  }
}

function toggleRoadmap() {
  roadmapExpanded.value = !roadmapExpanded.value
  try {
    const key = `${roadmapStatePrefix}${props.file}`
    if (roadmapExpanded.value) window.sessionStorage.removeItem(key)
    else window.sessionStorage.setItem(key, '1')
  } catch {
    // The roadmap remains usable when browser storage is unavailable.
  }
  nextTick(scheduleNavigationUpdate)
}

function readOpenSegmentKeys(file = props.file) {
  if (typeof window === 'undefined') return new Set()
  try {
    const stored = window.sessionStorage.getItem(openStateKey(file))
    const keys = stored ? JSON.parse(stored) : []
    return new Set(Array.isArray(keys) ? keys.filter((key) => typeof key === 'string') : [])
  } catch {
    return new Set()
  }
}

function persistOpenSegments(book = runbook.value) {
  if (!book || typeof window === 'undefined') return
  const keyById = new Map(segmentEntries(book).map((entry) => [entry.id, entry.key]))
  const keys = [...openSegments.value].map((id) => keyById.get(id)).filter(Boolean)
  try {
    if (keys.length) window.sessionStorage.setItem(openStateKey(), JSON.stringify(keys))
    else window.sessionStorage.removeItem(openStateKey())
  } catch {
    // The reader still works when browser storage is unavailable.
  }
}

function restoreOpenSegments(book = runbook.value) {
  if (!book) return
  const idByKey = new Map(segmentEntries(book).map((entry) => [entry.key, entry.id]))
  openSegments.value = new Set(
    [...readOpenSegmentKeys()].map((key) => idByKey.get(key)).filter(Boolean),
  )
  persistOpenSegments(book)
}

function readReadingPosition(file = props.file) {
  try {
    return JSON.parse(window.sessionStorage.getItem('teaching-hub:runbook-position:' + file) ?? 'null')
  } catch {
    return null
  }
}

function persistReadingPosition(file = renderedFile) {
  if (!usesPeriodCards.value || restoringPosition || typeof window === 'undefined') return null
  const position = captureRunbookPosition(readerElement.value, window.innerHeight)
  if (!position) return null
  try {
    window.sessionStorage.setItem('teaching-hub:runbook-position:' + file, JSON.stringify(position))
  } catch {
    // In-place updates can still restore the captured position without storage.
  }
  return position
}

function cancelPositionFrame() {
  if (positionFrame === null) return
  if (positionUsesTimeout) window.clearTimeout(positionFrame)
  else window.cancelAnimationFrame(positionFrame)
  positionFrame = null
}

function queuePositionFrame(callback) {
  positionUsesTimeout = !window.requestAnimationFrame
  positionFrame = positionUsesTimeout
    ? window.setTimeout(callback, 16)
    : window.requestAnimationFrame(callback)
}

// The second hash in #/…/runbook#标题 can point inside a collapsed lesson.
function linkedHeading() {
  const title = route?.hash?.slice(1)
  if (!title) return null
  for (const [id, segment] of segmentElements) {
    const heading = [...segment.querySelectorAll('.notes-content :is(h4,h5,h6)')]
      .find((item) => item.textContent.trim() === title)
    if (!heading) continue
    if (!openSegments.value.has(id)) {
      openSegments.value.add(id)
      persistOpenSegments()
    }
    return heading
  }
  return null
}

// A second click on the current URL does not trigger the router's hash watcher.
function revisitLinkedHeading(event) {
  if (!route?.hash || event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
  const link = event.target.closest?.('.notes-content a[href]')
  if (!link || link.href !== window.location.href || link.hasAttribute('download') ||
      (link.target && link.target !== '_self')) return
  const heading = linkedHeading()
  if (!heading) return
  event.preventDefault()
  restoreReadingPosition(null, heading)
}

async function restoreReadingPosition(position, heading = null) {
  const generation = ++positionGeneration
  cancelPositionFrame()
  restoringPosition = Boolean(heading || (position && usesPeriodCards.value))
  await nextTick()
  if (generation !== positionGeneration) return
  if (!restoringPosition || !readerElement.value) {
    restoringPosition = false
    scheduleNavigationUpdate()
    return
  }
  const align = () => {
    const target = heading ? { element: heading, offset: 24 } : resolveRunbookPosition(readerElement.value, position)
    if (target) {
      const delta = target.element.getBoundingClientRect().top - target.offset
      if (Math.abs(delta) > 1) window.scrollTo({ top: window.scrollY + delta, left: window.scrollX, behavior: 'instant' })
    }
  }
  // Let the route's initial scrolling and restored disclosures settle first.
  queuePositionFrame(() => {
    if (generation !== positionGeneration) return
    align()
    queuePositionFrame(() => {
      positionFrame = null
      if (generation !== positionGeneration) return
      align()
      restoringPosition = false
      updateNavigation()
    })
  })
}

function toggleSegment(id) {
  if (openSegments.value.has(id)) openSegments.value.delete(id)
  else openSegments.value.add(id)
  persistOpenSegments()
  nextTick(scheduleNavigationUpdate)
}

function collapseAll() {
  openSegments.value = new Set()
  persistOpenSegments()
  nextTick(scheduleNavigationUpdate)
}

async function closeSegment(id, restoreFocus = false) {
  const wasOpen = openSegments.value.delete(id)
  if (wasOpen) persistOpenSegments()
  if (wasOpen && restoreFocus) {
    await nextTick()
    triggers.get(id)?.focus()
  }
  scheduleNavigationUpdate()
}

function closeOnEscape(event, id) {
  if (openSegments.value.has(id)) {
    event.preventDefault()
    event.stopPropagation()
    closeSegment(id, true)
  }
}

function registerElement(map, id, element) {
  if (element) map.set(id, element)
  else map.delete(id)
}

function scrollToElement(element) {
  element?.scrollIntoView?.({ behavior: 'auto', block: 'start' })
}

function toggleTopicNavigation() {
  topicNavigationOpen.value = !topicNavigationOpen.value
}

function goToSection(id) {
  const section = sectionElements.get(id)
  const firstSegment = runbook.value?.sections.find((item) => item.id === id)?.segments[0]
  activeSectionId.value = id
  if (firstSegment) {
    activeSegmentId.value = firstSegment.id
    visibleSegmentIds.value = [firstSegment.id]
  }
  scrollToElement(section?.querySelector('.period-header') ?? section)
}

function goToSegment(id) {
  const section = runbook.value?.sections.find((item) => item.segments.some((segment) => segment.id === id))
  if (section) activeSectionId.value = section.id
  activeSegmentId.value = id
  visibleSegmentIds.value = [id]
  scrollToElement(triggers.get(id))
}

async function goToOutline(segmentId, outlineId) {
  if (!openSegments.value.has(segmentId)) {
    openSegments.value.add(segmentId)
    persistOpenSegments()
  }
  await nextTick()
  scrollToElement(readerElement.value?.querySelector(`[id="${outlineId}"]`))
  scheduleNavigationUpdate()
}

async function toggleSegmentFromNavigation(id) {
  const wasOpen = openSegments.value.has(id)
  if (wasOpen) {
    scrollToElement(triggers.get(id))
    openSegments.value.delete(id)
  } else openSegments.value.add(id)
  persistOpenSegments()
  await nextTick()
  scrollToElement(triggers.get(id))
  activeSegmentId.value = id
  scheduleNavigationUpdate()
}

function updateNavigation() {
  navigationFrame = null
  if (restoringPosition || !usesPeriodCards.value || !runbook.value || typeof window === 'undefined') return

  const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 768
  const readingLine = Math.max(88, Math.min(180, viewportHeight * 0.28))
  const entries = runbook.value.sections.flatMap((section) => section.segments.map((segment, index) => ({
    section,
    segment,
    index,
  })))
  const segmentPositions = entries.flatMap(({ section, segment, index }) => {
    const element = segmentElements.get(segment.id)
    if (!element) return []
    const rect = element.getBoundingClientRect()
    const sectionRect = index === 0 ? sectionElements.get(section.id)?.getBoundingClientRect() : null
    return [{ id: segment.id, top: sectionRect?.top ?? rect.top, bottom: rect.bottom }]
  })
  const focus = resolveRunbookNavigation(segmentPositions, viewportHeight, readingLine)
  activeSegmentId.value = focus.currentId
  visibleSegmentIds.value = focus.visibleIds
  activeSectionId.value = entries.find(({ segment }) => segment.id === focus.currentId)?.section.id ?? ''
  persistReadingPosition()
}

function scheduleNavigationUpdate() {
  if (restoringPosition || !usesPeriodCards.value || typeof window === 'undefined' || navigationFrame !== null) return
  if (window.requestAnimationFrame) {
    navigationUsesTimeout = false
    navigationFrame = window.requestAnimationFrame(updateNavigation)
  } else {
    navigationUsesTimeout = true
    navigationFrame = window.setTimeout(updateNavigation, 16)
  }
}

onMounted(() => {
  restoreOpenSegments()
  roadmapExpanded.value = readRoadmapExpanded()
  if (!usesPeriodCards.value) {
    restoringPosition = false
    return
  }
  window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true })
  window.addEventListener('resize', scheduleNavigationUpdate)
  window.addEventListener('pagehide', persistBeforeReload)
  import.meta.hot?.on('vite:beforeUpdate', persistBeforeReload)
  import.meta.hot?.on('vite:beforeFullReload', persistBeforeReload)
  if (window.ResizeObserver && readerElement.value) {
    navigationResizeObserver = new window.ResizeObserver(scheduleNavigationUpdate)
    navigationResizeObserver.observe(readerElement.value)
  }
  restoreReadingPosition(readReadingPosition(), linkedHeading())
})

watch(() => route?.hash, () => {
  const heading = linkedHeading()
  if (heading) restoreReadingPosition(null, heading)
}, { flush: 'post' })

function persistBeforeReload() {
  persistReadingPosition()
}

onBeforeUnmount(() => {
  if (typeof window === 'undefined') return
  persistReadingPosition()
  positionGeneration += 1
  cancelPositionFrame()
  window.removeEventListener('scroll', scheduleNavigationUpdate)
  window.removeEventListener('resize', scheduleNavigationUpdate)
  window.removeEventListener('pagehide', persistBeforeReload)
  import.meta.hot?.off?.('vite:beforeUpdate', persistBeforeReload)
  import.meta.hot?.off?.('vite:beforeFullReload', persistBeforeReload)
  navigationResizeObserver?.disconnect()
  if (navigationFrame !== null) {
    if (navigationUsesTimeout) window.clearTimeout(navigationFrame)
    else window.cancelAnimationFrame(navigationFrame)
  }
})

watch([() => props.source, () => props.file], async ([, file], [, previousFile]) => {
  const position = persistReadingPosition(previousFile) ?? readReadingPosition(previousFile)
  const sameFile = file === previousFile
  renderedFile = file
  restoreOpenSegments()
  if (!sameFile) {
    activeSectionId.value = ''
    activeSegmentId.value = ''
    visibleSegmentIds.value = []
    topicNavigationOpen.value = !usesFreeCards.value
  }
  if (sameFile) restoreReadingPosition(position)
  else restoreReadingPosition(readReadingPosition(file), linkedHeading())
})

watch(() => props.file, () => {
  roadmapExpanded.value = readRoadmapExpanded()
})

watchEffect(() => {
  document.title = runbook.value
    ? props.pageTitle || `${runbook.value.code} · ${runbook.value.title} · Teaching Hub`
    : '台本暂时无法读取 · Teaching Hub'
})
</script>

<template>
  <section v-if="runbook" ref="readerElement" class="runbook-reader" :class="variantClass">
    <section class="lesson-heading" aria-labelledby="lesson-title">
      <div class="lesson-title-row"><span class="week-tag">{{ runbook.code }}</span><h1 id="lesson-title">{{ runbook.title }}</h1></div>
      <p class="lesson-meta">
        {{ runbook.subtitle }}<template v-if="!usesPeriodCards"><span class="meta-separator">·</span>{{ runbook.sections.length }} {{ sectionUnit }} / {{ runbook.segmentCount }} {{ segmentUnit }} / {{ runbook.duration }} 分钟<span class="meta-note">不含课间</span></template>
      </p>
    </section>

    <dl v-if="!usesPeriodCards || (usesFreeCards && runbook.overview.length)" class="anchors" :aria-label="usesPersonalCards ? '材料的方向' : '台本的方向'">
      <div v-for="(anchor, index) in runbook.overview" :key="anchor.label" class="anchor" :class="{ 'anchor-close': index === runbook.overview.length - 1 }">
        <dt>{{ anchor.label }}</dt><dd>{{ anchor.text }}</dd>
      </div>
    </dl>

    <RoadmapPanel
      v-if="usesPeriodCards && runbook.roadmap"
      :title="roadmapTitle"
      :subtitle="runbook.roadmap.title"
      :source="runbook.roadmap.source"
      :expanded="roadmapExpanded"
      title-id="topic-roadmap-title"
      content-id="topic-roadmap-content"
      :toggle-label="usesFreeCards ? `${roadmapExpanded ? '收起' : '展开'}${roadmapTitle}` : `${roadmapExpanded ? '收起' : '展开'}${usesLessonCards ? '知识地图' : ' Road map'}`"
      @toggle="toggleRoadmap"
    />

    <div class="workspace">
      <section id="lesson-route" class="route" aria-labelledby="route-title" @click="revisitLinkedHeading">
        <div class="route-toolbar">
          <h2 id="route-title">{{ routeTitle }} <span>{{ runbook.segmentCount }} {{ segmentUnit }}</span></h2>
          <button class="collapse-all" :disabled="openSegments.size === 0" @click="collapseAll">全部收起 <span aria-hidden="true">↑</span></button>
        </div>

        <section
          v-for="section in runbook.sections"
          :key="section.id"
          :ref="(element) => registerElement(sectionElements, section.id, element)"
          class="period"
          :data-reading-section="section.label"
          :class="{ 'is-dense': section.segments.length >= 6 }"
          :aria-labelledby="section.id"
        >
          <header class="period-header">
            <div><span v-if="!usesFreeCards" class="period-label">{{ section.label }}</span><h3 :id="section.id">{{ section.title }}</h3></div>
            <span v-if="!usesFreeCards" class="period-duration">{{ durationLabel(section) }}</span>
          </header>
          <template v-for="segment in section.segments" :key="segment.id">
            <div
              v-if="segment.periodBoundaryBefore"
              class="period-boundary"
              role="separator"
              :aria-label="`第 ${segment.periodNumber} 课时从第 ${segment.start} 分钟开始`"
            >
              <span>第 {{ segment.periodNumber }} 课时</span>
              <span>{{ segment.start }}–{{ Math.min(segment.start + 50, section.duration) }} min</span>
            </div>
            <article
              :ref="(element) => registerElement(segmentElements, segment.id, element)"
              class="segment"
              :data-reading-segment="segmentStateKey(section, segment)"
              :class="{ 'is-open': openSegments.has(segment.id) }"
              @keydown.esc="closeOnEscape($event, segment.id)"
            >
              <button
                :id="`${segment.id}-trigger`"
                :ref="(element) => element ? triggers.set(segment.id, element) : triggers.delete(segment.id)"
                class="segment-trigger"
                :aria-expanded="openSegments.has(segment.id)"
                :aria-controls="`${segment.id}-notes`"
                @click="toggleSegment(segment.id)"
              >
                <span v-if="!usesFreeCards" class="segment-time">{{ segment.time }}<small>min</small></span>
                <span class="segment-overview"><span class="segment-title">{{ segment.title }}</span><span v-if="segment.summary" class="segment-summary">{{ segment.summary }}</span></span>
                <span class="disclosure-icon" aria-hidden="true">{{ openSegments.has(segment.id) ? '−' : '+' }}</span>
              </button>
              <div v-show="openSegments.has(segment.id)" :id="`${segment.id}-notes`" class="segment-notes" role="region" :aria-labelledby="`${segment.id}-trigger`">
                <div class="notes-heading"><span>{{ usesPersonalCards ? '个人提示' : '教师提示' }}</span><span>卡片内按 Esc 收起</span></div>
                <SegmentNotes :source="segment.notes" :outline="segment.outline" />
                <button class="close-inline" @click="closeSegment(segment.id, true)">收起本段 ↑</button>
              </div>
            </article>
          </template>
        </section>
      </section>

      <aside v-if="!usesPeriodCards" class="side-notes" aria-labelledby="controls-title">
        <h2 id="controls-title">临场取舍</h2>
        <dl class="controls">
          <div v-for="(control, index) in runbook.controls" :key="control.label" class="control">
            <dt><span class="control-index" aria-hidden="true">0{{ index + 1 }}</span>{{ control.label }}</dt>
            <dd>{{ control.text }}</dd>
          </div>
        </dl>
        <div class="usage-note"><span aria-hidden="true">＋</span><p>先看完整备课单位的路线。<br />需要时，点开{{ usesPeriodCards ? '一个课时' : '一段' }}查细节。</p></div>
        <p class="machine-note">台本用于教师备课与临场决策。<br />Slides 与其他材料是否展示，按课程约定执行。</p>
      </aside>
    </div>

    <div
      v-if="usesPeriodCards"
      class="topic-floating-nav"
      :class="{ 'is-open': topicNavigationOpen }"
      @keydown.esc.stop="topicNavigationOpen = false"
    >
      <button
        type="button"
        class="topic-floating-nav-toggle"
        aria-controls="topic-floating-nav-panel"
        :aria-expanded="topicNavigationOpen"
        @click="toggleTopicNavigation"
      >{{ topicNavigationOpen ? '关闭目录' : '目录' }} <span aria-hidden="true">{{ topicNavigationOpen ? '×' : '☰' }}</span></button>

      <aside
        id="topic-floating-nav-panel"
        v-show="topicNavigationOpen"
        class="side-notes topic-side-nav"
        :aria-label="navigationLabel"
      >
        <nav v-if="isCalculusTopic || usesFreeCards" class="topic-lesson-index" :aria-label="usesFreeCards ? '分组索引' : '课次索引'">
          <span>{{ usesFreeCards ? '分组' : '课次' }}</span>
          <div>
            <button
              v-for="section in runbook.sections"
              :key="section.id"
              type="button"
              :class="{ 'is-current': section.id === currentSectionId }"
              :aria-current="section.id === currentSectionId ? 'location' : undefined"
              @click="goToSection(section.id)"
            >{{ usesFreeCards ? section.title : section.label }}</button>
          </div>
        </nav>

        <nav v-else class="topic-lesson-index" aria-label="课时索引">
          <span>课时</span>
          <div>
            <button
              v-for="entry in lessonCardEntries"
              :key="entry.segment.id"
              type="button"
              :class="{ 'is-current': entry.segment.id === activeSegmentId }"
              :aria-current="entry.segment.id === activeSegmentId ? 'location' : undefined"
              :aria-label="`第 ${entry.segment.periodNumber} 课时，${entry.segment.time} 分钟`"
              @click="goToSegment(entry.segment.id)"
            >第 {{ entry.segment.periodNumber }} 课时</button>
          </div>
        </nav>

        <nav class="topic-toc-stack" :aria-label="usesFreeCards ? '当前分组目录' : isCalculusTopic ? '当前课次目录' : '当前课时目录'">
          <section
            v-for="entry in navigationSegments"
            :key="entry.segment.id"
            class="topic-segment-toc"
            :class="{ 'is-current': entry.segment.id === activeSegmentId }"
            :aria-labelledby="`${entry.segment.id}-toc-title`"
          >
            <header class="topic-segment-toc-heading">
              <button
                type="button"
                class="topic-segment-link"
                :aria-current="entry.segment.id === activeSegmentId ? 'location' : undefined"
                @click="goToSegment(entry.segment.id)"
              >
                <span v-if="usesFreeCards">{{ entry.section.title }}</span>
                <span v-else>{{ isCalculusTopic ? entry.section.label : `第 ${entry.segment.periodNumber} 课时` }} · {{ entry.segment.time }}</span>
                <strong :id="`${entry.segment.id}-toc-title`">{{ entry.segment.title }}</strong>
              </button>
              <button
                type="button"
                class="topic-segment-toggle"
                :aria-label="usesFreeCards ? `${openSegments.has(entry.segment.id) ? '收起' : '展开'}卡片：${entry.segment.title}` : `${openSegments.has(entry.segment.id) ? '收起' : '展开'}左侧${isCalculusTopic ? entry.section.label : `第 ${entry.segment.periodNumber} 课时`}的${entry.segment.time}`"
                :aria-expanded="openSegments.has(entry.segment.id)"
                :aria-controls="`${entry.segment.id}-notes`"
                @click="toggleSegmentFromNavigation(entry.segment.id)"
              >{{ openSegments.has(entry.segment.id) ? '收起左侧' : '展开左侧' }}</button>
            </header>
            <ul v-if="entry.segment.outline.length" class="topic-outline">
              <li v-for="item in entry.segment.outline" :key="item.id">
                <button type="button" @click="goToOutline(entry.segment.id, item.id)">{{ item.text }}</button>
              </li>
            </ul>
          </section>
        </nav>
      </aside>
    </div>
    <footer v-if="!usesPeriodCards" class="page-footer"><span>总览里做取舍，展开后查细节。</span><span>{{ runbook.code }} · 内容与版式分开维护</span></footer>
  </section>
  <section v-else class="error-state" role="alert">
    <p class="eyebrow">备课台本</p><h1>台本暂时无法读取</h1><p>{{ parsed.error }}</p><p>请检查 <code>{{ file }}</code>，保存后页面会重新载入。</p>
  </section>
</template>
