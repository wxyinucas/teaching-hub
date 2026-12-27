<script setup>
import { computed, ref, shallowRef, watch, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { loadContent } from '../lib/catalog.js'
import { useResourceContext } from '../lib/useResourceContext.js'
import { assembleExamPapers, parseExamCollection } from '../lib/exams.js'
import ExamQuestion from '../components/ExamQuestion.vue'
import NotFoundView from './NotFoundView.vue'

const props = defineProps({ termId: String, courseId: String, topicId: String })
const { context, unit: topic, sourcePath, materialsLabel, tabs, tabLocation } = useResourceContext(props, 'exams')
const route = useRoute()
const collection = shallowRef(null)
const loading = ref(false)
const error = ref('')
const paper = computed(() => {
  const papers = collection.value?.papers
  if (!papers || route.query.year === 'basic') return null
  return papers.find((item) => String(item.year) === route.query.year) ?? papers[0]
})

function scrollToYear(year) {
  document.getElementById(`exam-year-${year}`)?.scrollIntoView({ block: 'start' })
}

async function readExams(path, course, archive) {
  const paths = archive ? course.topics.map((item) => item.resources.exams).filter(Boolean) : [path]
  const [collections, manuscripts] = await Promise.all([
    Promise.all(paths.map(async (file) => parseExamCollection(await loadContent(file)))),
    Promise.all((archive?.files ?? []).map(loadContent)),
  ])
  const current = collections[paths.indexOf(path)]
  if (archive) {
    current.papers = assembleExamPapers(collections, manuscripts)
    // Keep the original cross-topic collection available alongside the full papers.
    const solutions = new Map(current.papers.flatMap((item) => item.sections.flatMap((section) =>
      section.questions.map((q) => [q.sourceId, q])
    )))
    for (const group of current.years) {
      group.questions = group.questions.map((q) => q.topicOnly ? q : solutions.get(q.sourceId))
    }
  }
  return current
}

watch(sourcePath, async (path, _previous, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  collection.value = null
  error.value = ''
  if (!path) return
  loading.value = true
  try {
    const parsed = await readExams(path, context.value.course, topic.value.examPapers)
    if (active) collection.value = parsed
  } catch (cause) {
    if (active) error.value = cause.message
  } finally {
    if (active) loading.value = false
  }
}, { immediate: true })

watchEffect(() => {
  const title = paper.value ? `${paper.value.year} 年 · ${topic.value.examPapers.title}` : '真题'
  document.title = context.value && sourcePath.value
    ? `${topic.value.label} · ${title} · Teaching Hub`
    : '未找到真题 · Teaching Hub'
})
</script>

<template>
  <div v-if="context && sourcePath" class="exams-page">
    <nav class="breadcrumbs" aria-label="当前位置">
      <RouterLink to="/">首页</RouterLink><span aria-hidden="true">/</span>
      <RouterLink :to="{ name: 'course', params: { termId, courseId } }">{{ context.course.title }}</RouterLink><span aria-hidden="true">/</span>
      <span>{{ topic.label }}</span><span aria-hidden="true">/</span><span aria-current="page">真题</span>
    </nav>
    <nav v-if="tabs.length > 1 || !topic.examPapers" class="resource-tabs" :aria-label="materialsLabel">
      <RouterLink v-for="tab in tabs" :key="tab.id" :to="tabLocation(tab)">{{ tab.title }}</RouterLink>
    </nav>

    <p v-if="loading" class="reader-loading" role="status">正在打开真题…</p>
    <section v-else-if="error" class="error-state" role="alert">
      <h1>真题暂时无法读取</h1><p>{{ error }}</p>
    </section>
    <div v-else-if="collection" class="exam-reader">
      <nav v-if="collection.papers" class="paper-picker" aria-label="选择试卷">
        <span>历年真题</span>
        <RouterLink
          v-for="item in collection.papers"
          :key="item.year"
          :to="{ query: { year: item.year } }"
          :aria-current-value="item.year === paper?.year ? 'page' : 'false'"
        >{{ item.year }} 年</RouterLink>
        <RouterLink class="paper-basic" :to="{ query: { year: 'basic' } }" :aria-current-value="!paper ? 'page' : 'false'">
          {{ topic.examTitle }}
        </RouterLink>
      </nav>
      <article v-if="paper" :key="paper.year" class="exam-paper">
        <header class="paper-head">
          <p>{{ paper.year }} 年{{ topic.examPapers.edition }}</p>
          <h1>{{ topic.examPapers.title }}</h1>
          <span>共 {{ paper.sections.length }} 大题 · {{ paper.questionCount }} 题 · 满分 {{ paper.totalPoints }} 分</span>
        </header>
        <section v-for="section in paper.sections" :key="section.title" class="paper-section">
          <header>
            <h2>{{ section.title }}</h2>
            <span>{{ section.questions.length }} 题 · 共 {{ section.totalPoints }} 分</span>
          </header>
          <ExamQuestion
            v-for="(question, index) in section.questions"
            :key="question.sourceId"
            :question="question"
            :index="index"
            in-paper
          />
        </section>
      </article>

      <template v-else>
        <header class="exam-heading">
          <p class="eyebrow">{{ topic.label }} · 历年真题</p>
          <h1>{{ topic.examTitle ?? topic.title }}</h1>
          <p>{{ topic.examDescription ?? '题目按主要考查能力唯一归类，并按年份顺序排列。' }}</p>
          <div class="exam-totals" aria-label="真题统计">
            <span>{{ collection.questionCount }} 道题</span>
            <span v-if="collection.questionCount">{{ collection.totalPoints }} 分</span>
          </div>
        </header>

        <section v-if="!collection.questionCount" class="exam-empty">
          <span aria-hidden="true">0</span>
          <h2>暂无直接归入本专题的真题</h2>
          <p>当前题库没有直接考查本专题核心内容的题目；相邻专题的题目不在这里重复展示。</p>
        </section>

        <template v-else>
          <nav class="exam-year-index" aria-label="年份目录">
            <button
              v-for="group in collection.years"
              :key="group.year"
              type="button"
              @click="scrollToYear(group.year)"
            >{{ group.year }}</button>
          </nav>
          <section
            v-for="group in collection.years"
            :id="`exam-year-${group.year}`"
            :key="group.year"
            class="exam-year"
          >
            <header class="exam-year-heading">
              <h2>{{ group.year }} 年</h2>
              <p>{{ group.questions.length }} 道题 · {{ group.questions.reduce((sum, q) => sum + q.points, 0) }} 分</p>
            </header>
            <div class="exam-question-list">
              <ExamQuestion
                v-for="(question, index) in group.questions"
                :key="question.sourceId ?? `${group.year}-${index}`"
                :question="question"
                :index="index"
              />
            </div>
          </section>
        </template>
      </template>
    </div>
  </div>
  <NotFoundView v-else />
</template>
