<script setup>
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { findTopic, findWeek } from '../lib/catalog.js'
import DerivativesDemo from '../components/demos/DerivativesDemo.vue'
import FunctionLimitDemo from '../components/demos/FunctionLimitDemo.vue'
import MvtTaylorDemo from '../components/demos/MvtTaylorDemo.vue'
import DerivativeApplicationsDemo from '../components/demos/DerivativeApplicationsDemo.vue'
import DefiniteIntegralDemo from '../components/demos/DefiniteIntegralDemo.vue'
import SequenceLimitDemo from '../components/demos/SequenceLimitDemo.vue'
import RolleLagrangeDemo from '../components/demos/RolleLagrangeDemo.vue'
import NotFoundView from './NotFoundView.vue'

const props = defineProps({
  termId: String,
  courseId: String,
  weekId: String,
  topicId: String,
  demoId: String,
})

const demoComponents = {
  'backtest-lab': defineAsyncComponent(() => import('../components/demos/BacktestLabDemo.vue')),
  'strategy-lab': defineAsyncComponent(() => import('../components/demos/StrategyLabDemo.vue')),
  derivatives: DerivativesDemo,
  'function-limit': FunctionLimitDemo,
  'mean-value': MvtTaylorDemo,
  'derivative-applications': DerivativeApplicationsDemo,
  'definite-integral': DefiniteIntegralDemo,
  'differential-equations': defineAsyncComponent(() => import('../components/demos/DifferentialEquationsDemo.vue')),
  'partial-derivatives': defineAsyncComponent(() => import('../components/demos/PartialDerivativesDemo.vue')),
  'sequence-limit': SequenceLimitDemo,
  'rolle-lagrange': RolleLagrangeDemo,
}

const isTopic = computed(() => Boolean(props.topicId))
const context = computed(() => (
  isTopic.value
    ? findTopic(props.termId, props.courseId, props.topicId)
    : findWeek(props.termId, props.courseId, props.weekId)
))
const unit = computed(() => context.value?.[isTopic.value ? 'topic' : 'week'])
const declaration = computed(() => (
  unit.value?.demos?.find((demo) => demo.id === props.demoId) ?? null
))
const demoComponent = computed(() => declaration.value && demoComponents[props.demoId])
const reader = ref(null)
const fullscreenSupported = ref(false)
const isFullscreen = ref(false)
const fullscreenFeedback = ref('')

function syncFullscreen() {
  isFullscreen.value = document.fullscreenElement === reader.value
}

async function toggleFullscreen() {
  fullscreenFeedback.value = ''
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await reader.value.requestFullscreen()
  } catch {
    fullscreenFeedback.value = '浏览器未允许进入全屏，请使用浏览器菜单重试。'
  }
}

onMounted(() => {
  fullscreenSupported.value = Boolean(reader.value?.requestFullscreen && document.exitFullscreen)
  syncFullscreen()
  document.addEventListener('fullscreenchange', syncFullscreen)
})

onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', syncFullscreen)
})

watchEffect(() => {
  document.title = demoComponent.value
    ? `${declaration.value.title} · ${unit.value.label} · Teaching Hub`
    : '未找到演示 · Teaching Hub'
})
</script>

<template>
  <div v-if="context && declaration && demoComponent" class="demo-page">
    <nav class="breadcrumbs" aria-label="当前位置">
      <RouterLink to="/">首页</RouterLink><span aria-hidden="true">/</span>
      <RouterLink :to="{ name: 'course', params: { termId, courseId } }">{{ context.course.title }}</RouterLink><span aria-hidden="true">/</span>
      <span>{{ unit.label }}</span><span aria-hidden="true">/</span><span aria-current="page">{{ declaration.title }}</span>
    </nav>
    <section ref="reader" class="demo-reader" :data-demo="demoId" :aria-label="`${declaration.title}演示`">
      <div v-if="fullscreenSupported" class="demo-reader-toolbar">
        <button
          class="demo-fullscreen"
          type="button"
          :aria-pressed="isFullscreen"
          @click="toggleFullscreen"
        >{{ isFullscreen ? '退出全屏' : '全屏' }}</button>
        <span class="sr-only" role="status" aria-live="polite">{{ fullscreenFeedback }}</span>
      </div>
      <component :is="demoComponent" />
    </section>
  </div>
  <NotFoundView v-else />
</template>
