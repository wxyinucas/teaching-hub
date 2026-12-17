<script setup>
import { computed, defineAsyncComponent, onBeforeUnmount, onDeactivated, ref } from 'vue'
import MathFormula from '../MathFormula.vue'
import MultiViewLayout from './MultiViewLayout.vue'
import RevolutionPlane from './RevolutionPlane.vue'
import { fullTurn, sectionAt } from '../../lib/revolution.js'

const RevolutionSpace = defineAsyncComponent(() => import('./RevolutionSpace.vue'))
const planes = [
  { id: 'front', label: '主视图' }, { id: 'top', label: '俯视图' },
  { id: 'side', label: '侧视图' }, { id: 'section', label: '动态截面' },
]
const views = [{ id: 'space', label: '3D' }, ...planes]
const space = ref(null)
const axis = ref('x')
const degrees = ref(360)
const fractions = ref({ x: 50, y: 50 })
const extent = computed(() => axis.value === 'x' ? Math.PI : 2)
const sweep = computed(() => ({
  axis: axis.value,
  angle: degrees.value / 360 * fullTurn,
  level: (fractions.value[axis.value] / 100) * extent.value,
}))
const number = value => String(Number(value.toFixed(2)))
const position = computed(() => {
  if (axis.value === 'y') return 'y = ' + number(sweep.value.level)
  const x = fractions.value.x
  return 'x = ' + (x === 0 ? '0' : x === 100 ? 'π' : x === 50 ? 'π/2' : number(x/100) + 'π')
})
const radii = computed(() => {
  const { inner, outer } = sectionAt(axis.value, sweep.value.level)
  const measure = r => (Number(number(r)) === r ? '=' : '≈') + number(r)
  if (axis.value === 'x') return ['半径' + measure(outer)]
  return ['内半径' + measure(inner), '外半径' + measure(outer)]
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
  degrees.value = angle
}
function play() {
  if (playing.value) return stop()
  if (degrees.value === 360) degrees.value = 0
  const start = degrees.value
  const time = performance.now()
  playing.value = true
  function tick(now) {
    degrees.value = Math.min(360, start + Math.round(Math.max(0, now - time) * .06))
    if (degrees.value === 360) stop()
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
      <div class="title">
        <h1>旋转体与动态截面</h1>
        <MathFormula tex="y=2\sin x,\quad 0\le x\le\pi" />
      </div>
      <div class="switch" role="group" aria-label="选择旋转轴">
        <button v-for="name in ['x', 'y']" :key="name" type="button" :data-axis="name"
          :aria-pressed="axis === name" @click="axis = name">
          绕 <MathFormula :tex="name" /> 轴
        </button>
      </div>
    </header>
    <MultiViewLayout :views="views" :initial-visible="['space', 'front', 'section']">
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
      <template #front-tools><span class="legend"><i></i>原区域中的线段</span></template>
      <template #top-tools><span class="note">整个立体的投影</span></template>
      <template #side-tools><span class="note">整个立体的投影</span></template>
      <template #section-tools>
        <span class="legend"><span>{{ position }}</span><span v-for="r in radii" :key="r">{{ r }}</span></span>
      </template>
    </MultiViewLayout>
    <div class="controls">
      <button type="button" class="play" @click="play">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path v-if="playing" d="M3 2H7V14H3Z M9 2H13V14H9Z"/>
          <path v-else d="M3 1L15 8 3 15Z"/>
        </svg>
        {{ playing ? '暂停旋转' : degrees === 0 || degrees === 360 ? '演示旋转' : '继续旋转' }}
      </button>
      <div class="slider">
        <div>
          <label for="sweep-angle">旋转角度</label>
          <output>{{ degrees }}°</output>
          <button type="button" @click="setAngle(0)">0°</button>
          <button type="button" @click="setAngle(360)">360°</button>
        </div>
        <input id="sweep-angle" type="range" min="0" max="360" step="1" :value="degrees"
          :aria-valuetext="degrees + '°'" @input="setAngle(Number($event.target.value))" />
      </div>
      <div class="slider slice-slider">
        <div>
          <label for="slice-level">截面位置</label>
          <output>{{ position }}</output>
          <button type="button" @click="fractions[axis] = 50">回到中点</button>
        </div>
        <input id="slice-level" type="range" min="0" max="100" step="1" v-model.number="fractions[axis]"
          :aria-valuetext="position" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.revolution-demo { --section-color: #007979; --multi-view-height: clamp(366px, 51vh, 580px); }
:root[data-theme="dark"] .revolution-demo { --section-color: #4ed6c6; }
header, .title, .switch, .controls, .slider > div, .play, .legend { display: flex; align-items: center; }
header { flex-wrap: wrap; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
.title { gap: 8px 20px; flex-wrap: wrap; color: var(--ink-muted); }
h1 { margin: 0; font-size: clamp(21px, 2vw, 27px); color: var(--accent-text); }
.switch { gap: 3px; padding: 3px; border-radius: 7px; background: var(--surface-muted); }
.switch button, .reset, .slider button {
  background: none; border: 1px solid transparent; border-radius: 5px; color: var(--ink-muted);
}
.switch button { padding: 6px 22px; font-weight: 600; }
.switch button[aria-pressed="true"], .play { color: var(--on-accent); background: var(--accent-solid); }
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
@media (max-width: 820px) {
  .controls { flex-wrap: wrap; gap: 14px; }
  .slider { flex-basis: 230px; }
  .camera-hint { display: none; }
}
@media (max-width: 610px) {
  .play { width: 100%; }
  .title { font-size: 14px; }
  .slider { flex-basis: 100%; }
}
</style>
