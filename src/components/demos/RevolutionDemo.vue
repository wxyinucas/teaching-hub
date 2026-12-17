<script setup>
import { computed, defineAsyncComponent, inject, onBeforeUnmount, onDeactivated, reactive, ref, watch } from 'vue'
import { routeLocationKey, routerKey } from 'vue-router'
import MathFormula from '../MathFormula.vue'
import MultiViewLayout from './MultiViewLayout.vue'
import RevolutionPlane from './RevolutionPlane.vue'
import { fullTurn, slicesAt } from '../../lib/revolution.js'

const RevolutionSpace = defineAsyncComponent(() => import('./RevolutionSpace.vue'))
const planes = [
  { id: 'front', label: '主视图' }, { id: 'top', label: '俯视图' },
  { id: 'side', label: '侧视图' }, { id: 'section', label: '动态截面' },
]
const views = [{ id: 'space', label: '3D' }, ...planes]
const space = ref(null)
const route = inject(routeLocationKey, null)
const router = inject(routerKey, null)
const problems = [
  { id: 'sine', label: '正弦曲线' },
  { id: '649', label: '649 · 半圆与抛物线' },
]
const parts = [
  { id: 'both', label: '两部分' },
  { id: 'upper', label: '仅上半部' },
  { id: 'lower', label: '仅下半部' },
]
const problem = ref(route?.query?.problem === '649' ? '649' : 'sine')
const paired = computed(() => problem.value === '649')
const settings = reactive({
  sine: { axis: 'x', degrees: 360, fractions: { x: 50, y: 50 } },
  649: { axis: 'x', degrees: 0, fractions: { x: 50, y: 80 }, part: 'both' },
})
const state = computed(() => settings[problem.value])
function chooseProblem(id) {
  stop()
  problem.value = id
  if (router && route) {
    router.replace({ query: { ...route.query, problem: id === '649' ? id : undefined } })
  }
}
watch(() => route?.query?.problem, value => {
  stop()
  problem.value = value === '649' ? '649' : 'sine'
})

const sweep = computed(() => {
  const { axis, degrees, fractions, part } = state.value
  const alongX = axis === 'x'
  const level = paired.value
    ? (fractions[axis] - 50) / 50 + (alongX ? 2 : 0)
    : fractions[axis] / 100 * (alongX ? Math.PI : 2)
  return {
    axis, angle: degrees / 360 * fullTurn, level,
    problem: problem.value, part: alongX ? part : 'both',
  }
})
const number = value => String(Number(value.toFixed(2)))
const position = computed(() => {
  const { axis, level } = sweep.value
  if (paired.value || axis === 'y') return axis + ' = ' + number(level)
  const x = state.value.fractions.x
  return 'x = ' + (x === 0 ? '0' : x === 100 ? 'π' : x === 50 ? 'π/2' : number(x/100) + 'π')
})
const radii = computed(() => {
  const cuts = slicesAt(sweep.value)
  const { inner, outer } = cuts[0]
  const measure = r => (Math.abs(Number(number(r)) - r) < 1e-10 ? ' = ' : ' ≈ ') + number(r)
  if (state.value.axis === 'x') {
    const labels = { upper: '上段', lower: '下段', sine: '半径' }
    return cuts.map(({ kind, outer }) => ({ kind, text: labels[kind] + measure(outer) }))
  }
  return paired.value
    ? [{ text: 'r' + measure(inner) }, { text: 'R' + measure(outer) }, { kind: 'sum', text: 'R + r = ' + number(inner + outer) }]
    : [{ text: '内半径' + measure(inner) }, { text: '外半径' + measure(outer) }]
})

const playing = ref(false)
let frame
function stop() {
  if (frame != null) cancelAnimationFrame(frame)
  frame = null
  playing.value = false
}
function setAngle(angle) {
  stop()
  state.value.degrees = angle
}
function play() {
  if (playing.value) return stop()
  if (state.value.degrees === 360) state.value.degrees = 0
  const start = state.value.degrees
  const time = performance.now()
  playing.value = true
  function tick(now) {
    state.value.degrees = Math.min(360, start + Math.round(Math.max(0, now - time) * .06))
    if (state.value.degrees === 360) stop()
    else frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}
onDeactivated(stop)
onBeforeUnmount(stop)
</script>

<template>
  <section class="revolution-demo">
    <header>
      <h1 class="sr-only">旋转体与动态截面</h1>
      <div class="switch problems" role="group" aria-label="选择题目">
        <button v-for="item in problems" :key="item.id" type="button" :data-problem="item.id"
          :aria-pressed="problem === item.id" @click="chooseProblem(item.id)">{{ item.label }}</button>
      </div>
      <div v-if="paired" class="title">
        <span class="upper"><i></i><MathFormula tex="y=\sqrt{1-(x-2)^2}" /></span>
        <span class="lower"><i></i><MathFormula tex="y=(x-2)^2-1" /></span>
      </div>
      <MathFormula v-else tex="y=2\sin x,\quad 0\le x\le\pi" />
      <div class="switch" role="group" aria-label="选择旋转轴">
        <button v-for="name in ['x', 'y']" :key="name" type="button" :data-axis="name"
          :aria-pressed="state.axis === name" @click="state.axis = name">
          绕 <MathFormula :tex="name" /> 轴
        </button>
      </div>
    </header>
    <MultiViewLayout :views="views" :initial-visible="['space', 'front', 'section']">
      <template v-if="paired" #picker-tools>
        <div v-if="state.axis === 'x'" class="switch parts" role="group" aria-label="选择绕横轴旋转的区域">
          <button v-for="item in parts" :key="item.id" type="button" :data-part="item.id"
            :aria-pressed="state.part === item.id" @click="state.part = item.id">
            {{ item.label }}
          </button>
        </div>
        <span v-else class="boundary">
          {{ sweep.level > 0 ? '横条两端在半圆上' : sweep.level < 0 ? '横条两端在抛物线上' : '横条两端在两曲线的交点处' }}
        </span>
      </template>
      <template #space-tools>
        <span class="camera-hint">拖动旋转 · 滚轮缩放</span>
        <button type="button" class="reset" @click="space?.reset()">重置视角</button>
      </template>
      <template #space>
        <RevolutionSpace ref="space" :sweep="sweep" />
      </template>
      <template v-for="plane in planes" :key="plane.id" #[plane.id]="{ visible }">
        <RevolutionPlane v-if="visible" :view="plane.id" :sweep="sweep" />
      </template>
      <template #front-tools><span class="legend" :class="{ highlighted: paired }"><i></i>原区域中的线段</span></template>
      <template #top-tools><span class="note">整个立体的投影</span></template>
      <template #side-tools><span class="note">整个立体的投影</span></template>
      <template #section-tools>
        <span class="legend" :class="{ measures: paired }">
          <span>{{ position }}</span>
          <span v-for="r in radii" :key="r.text" :class="r.kind">{{ r.text }}</span>
        </span>
      </template>
    </MultiViewLayout>
    <div class="controls">
      <button type="button" class="play" @click="play">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path v-if="playing" d="M3 2H7V14H3Z M9 2H13V14H9Z"/>
          <path v-else d="M3 1L15 8 3 15Z"/>
        </svg>
        {{ playing ? '暂停旋转' : state.degrees === 0 || state.degrees === 360 ? '演示旋转' : '继续旋转' }}
      </button>
      <div class="slider">
        <div>
          <label for="sweep-angle">旋转角度</label>
          <output>{{ state.degrees }}°</output>
          <button type="button" @click="setAngle(0)">0°</button>
          <button v-if="paired" type="button" @click="setAngle(180)">180°</button>
          <button type="button" @click="setAngle(360)">360°</button>
        </div>
        <input id="sweep-angle" type="range" min="0" max="360" step="1" :value="state.degrees"
          :aria-valuetext="state.degrees + '°'" @input="setAngle(Number($event.target.value))" />
      </div>
      <div class="slider slice-slider">
        <div>
          <label for="slice-level">截面位置</label>
          <output>{{ position }}</output>
          <button v-if="paired && state.axis === 'x'" type="button" @click="state.fractions.x = 80">x = 2.6</button>
          <button type="button" @click="state.fractions[state.axis] = 50">回到中点</button>
        </div>
        <input id="slice-level" type="range" min="0" max="100" step="1" v-model.number="state.fractions[state.axis]"
          :aria-valuetext="position" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.revolution-demo { --section-color: #007979; --cut-color: #c45015; --multi-view-height: clamp(366px, 51vh, 580px); }
:root[data-theme="dark"] .revolution-demo { --section-color: #4ed6c6; --cut-color: #ffac69; }
header, .title, .switch, .controls, .slider > div, .play, .legend { display: flex; align-items: center; }
header { flex-wrap: wrap; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
.title { gap: 8px 20px; flex-wrap: wrap; color: var(--ink-muted); }
.title > span { display: inline-flex; align-items: center; gap: 6px; }
.title i { height: 10px; width: 10px; border-radius: 50%; background: currentColor; }
.upper { color: var(--accent); }
.lower { color: var(--section-color); }
.switch { gap: 3px; padding: 3px; border-radius: 7px; background: var(--surface-muted); }
.switch button, .reset, .slider button {
  background: none; border: 1px solid transparent; border-radius: 5px; color: var(--ink-muted);
}
.switch button { padding: 6px 22px; font-weight: 600; }
.switch button[aria-pressed="true"], .play { color: var(--on-accent); background: var(--accent-solid); }
.problems button { padding-inline: 14px; }
.parts, .boundary { margin-left: auto; }
.parts button { padding: 5px 12px; }
.boundary { color: var(--ink-muted); line-height: 36px; }
.legend.highlighted { color: var(--cut-color); }
.legend.measures { color: var(--ink); }
.measures .sum { font-weight: 650; color: var(--accent); }
.camera-hint, .note, .legend, .reset, .slider button { font-size: 13px; }
.camera-hint { margin-left: auto; }
.camera-hint, .note { color: var(--ink-muted); }
.legend { gap: 3px 9px; flex-wrap: wrap; white-space: nowrap; color: var(--section-color); font-variant-numeric: tabular-nums; }
.legend i { width: 21px; height: 4px; border-radius: 2px; background: currentColor; }
.reset, .slider button { padding: 3px 8px; border-color: var(--border); }
.reset:hover, .slider button:hover { border-color: var(--accent); color: var(--accent); }
.controls { gap: 3%; margin-top: 16px; }
.play { flex-shrink: 0; gap: 8px; justify-content: center; padding: 11px 17px; border: 0; border-radius: 6px; font-size: 15px; }
.play svg { width: 14px; height: 14px; fill: currentColor; }
.slider { flex: 1; min-width: 0; accent-color: var(--accent); }
.slice-slider { accent-color: var(--section-color); }
.slider > div { gap: 7px; font-size: 15px; }
.slider output { margin-right: auto; color: var(--accent); font-weight: 650; font-variant-numeric: tabular-nums; }
.slice-slider output { color: var(--section-color); }
.slider input { width: 100%; cursor: pointer; display: block; margin: 9px 0 0; }
@media (max-height: 800px) {
  .revolution-demo { --multi-view-height: clamp(330px, 100vh - 338px, 460px); }
  .controls { margin-top: 10px; }
}
:fullscreen .revolution-demo { --multi-view-height: clamp(320px, 100dvh - 324px, 740px); }
@media (max-width: 990px) {
  .title { order: 3; flex-basis: 100%; font-size: 14px; }
  .parts, .boundary { margin-left: 0; }
}
@media (max-width: 820px) {
  .controls { flex-wrap: wrap; gap: 14px; }
  .slider { flex-basis: 230px; }
  .camera-hint { display: none; }
}
@media (max-width: 610px) {
  .play { width: 100%; }
  .problems button, .parts button { padding-inline: 8px; }
  .slider { flex-basis: 100%; }
}
</style>
