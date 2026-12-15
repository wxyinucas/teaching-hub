<script setup>
import { computed, defineAsyncComponent, onBeforeUnmount, onDeactivated, ref, useId } from 'vue'
import MathFormula from '../MathFormula.vue'

const CylinderProjection = defineAsyncComponent(() => import('./CylinderProjection.vue'))
const id = useId()
const axis = ref('h')
const pressure = ref(false)
const byDepth = computed(() => axis.value === 'h')
// Use h/R to locate the same physical strip in both coordinates.
const depth = ref(0.6)
const halfWidth = computed(() => Math.sqrt(1 - depth.value ** 2))
const coordinate = computed(() => byDepth.value ? depth.value : -depth.value)
const from = computed(() => byDepth.value ? 0 : -1)
const position = computed(() => depth.value === 0 ? 'h=y=0'
  : 'h=-y=' + (depth.value === 1 ? '' : depth.value.toFixed(2)) + 'R')
const widthReadout = computed(() => depth.value === 1 ? 'w=0'
  : depth.value === 0 ? 'w=2R' : 'w\\approx '+(2*halfWidth.value).toFixed(2)+'R')
const thickness = computed(() => byDepth.value
  ? '\\int_0^R 1\\,dh=R' : '\\int_{-R}^0 1\\,dy=R')
const force = computed(() => byDepth.value
  ? 'F=\\int_0^R \\gamma h\\cdot 2\\sqrt{R^2-h^2}\\,dh'
  : 'F=\\int_{-R}^0 \\gamma(-y)\\cdot 2\\sqrt{R^2-y^2}\\,dy')

const cx = 261
const cy = 48
const radius = 186
const right = computed(() => cx + radius * halfWidth.value)
const level = computed(() => cy + radius * depth.value)
const state = ref('idle')
let frame
function stop(next = 'idle') {
  if (frame != null) cancelAnimationFrame(frame)
  frame = undefined
  state.value = next
}
function chooseAxis(value) {
  if (axis.value === value) return
  stop()
  axis.value = value
}
function move(d) {
  stop()
  depth.value = Math.round(Math.min(1, Math.max(0, d)) * 100) / 100
}
function drag(event) {
  const svg = event.currentTarget
  if (event.type === 'pointerdown') {
    if (event.button !== 0) return
    svg.setPointerCapture(event.pointerId)
  }
  if (!svg.hasPointerCapture(event.pointerId)) return
  const local = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse())
  move((local.y - cy) / radius)
}
function play() {
  if (state.value === 'playing') return stop('paused')
  const start = state.value === 'paused' ? coordinate.value : from.value
  const t0 = performance.now()
  state.value = 'playing'
  function advance(t) {
    const u = Math.min(from.value + 1, start + Math.max(0, t - t0) / 9000)
    depth.value = Math.abs(u)
    if (u >= from.value + 1) stop()
    else frame = requestAnimationFrame(advance)
  }
  advance(t0)
}
onBeforeUnmount(() => stop())
onDeactivated(() => stop())
</script>

<template>
  <section class="water-pressure-demo">
    <header>
      <div class="pressure-title">
        <h1>半圆端面上的水压力</h1>
        <span>教材第 194–195 页 · 例 4</span>
      </div>
      <div class="switches" role="group" aria-label="选择积分变量">
        <button type="button" data-axis="h" :aria-pressed="byDepth" @click="chooseAxis('h')">
          水深 <MathFormula tex="h" /> ↓
        </button>
        <button type="button" data-axis="y" :aria-pressed="!byDepth" @click="chooseAxis('y')">
          纵坐标 <MathFormula tex="y" /> ↑
        </button>
      </div>
    </header>

    <div class="views">
      <CylinderProjection :depth="depth" :half-width="halfWidth" />
      <figure class="end-face">
        <figcaption>
          <strong>端面投影</strong>
          <output><MathFormula :tex="position" /></output>
        </figcaption>
        <svg class="diagram" viewBox="0 0 500 282" role="img"
          :aria-label="'半圆端面上的水平窄条，水深为半径的 ' + depth.toFixed(2) + ' 倍。' + (byDepth ? '从水面向下扫描' : '从桶底向上扫描')"
          @pointerdown="drag" @pointermove="drag"
        >
          <defs>
            <linearGradient :id="id + '-fill'" x2="0" y2="1">
              <stop stop-color="var(--water)" stop-opacity=".11" />
              <stop offset="1" stop-color="var(--water)" stop-opacity=".3" />
            </linearGradient>
          </defs>
          <path d="M75 48 A186 186 0 0 0 447 48Z" :fill="'url(#' + id + '-fill)'" stroke="var(--water)" stroke-width="2"/>
          <g class="axis">
            <path d="M75 48H477m-8 -4 8 4-8 4"/>
            <path d="M261 48V234" stroke-dasharray="4 5"/>
            <text x="489" y="53">x</text>
            <text x="261" y="33">O</text>
          </g>
          <text class="water-label" x="105" y="34">水面</text>
          <path d="M75 48H447" stroke="var(--water)" stroke-width="2.4"/>
          <path d="M44 48H74M44 234H261" class="guide" />
          <path :d="'M44 '+level+'H'+(2*cx-right)" class="guide" />
          <g class="direction">
            <path :d="byDepth ? 'M44 48V251m-5 -9 5 9 5-9' : 'M44 234V31m-5 9 5-9 5 9'" />
            <path d="M40 48H49M40 234H49" />
            <text x="21" y="54">0</text>
            <text x="19" y="240">{{ byDepth ? 'R' : '−R' }}</text>
            <text x="44" :y="byDepth ? 272 : 21">{{ axis }}</text>
            <circle cx="44" :cy="level" r="4.5"/>
          </g>
          <g class="triangle">
            <path :d="'M'+cx+' '+level+'V'+cy+'L'+right+' '+level" />
            <path v-if="depth>.09 && halfWidth>.09" :d="'M261 '+(level-12)+'h12v12'" />
            <circle :cx="cx" :cy="cy" r="3.5"/>
            <text v-if="depth>.2" :x="cx-22" :y="(cy+level)/2+6">{{ byDepth ? 'h' : '−y' }}</text>
            <text :x="(cx+right)/2 + 18*depth" :y="(cy+level)/2 - 20*halfWidth + 5">R</text>
            <text v-if="halfWidth>.37" :x="(cx+right)/2" :y="level+25">w/2</text>
          </g>
          <g data-mark="pressure-strip">
            <line v-for="size in [10,6]" :key="size" :x1="2*cx-right" :x2="right" :y1="level" :y2="level"
              :stroke-width="size" :stroke="size===6 ? 'var(--band)' : 'var(--surface)'" stroke-linecap="round"/>
            <circle v-for="(x,i) in [2*cx-right, right]" :key="i" :cx="x" :cy="level" r="5.5"/>
          </g>
        </svg>
        <div class="hint">
          上下拖动窄条 <span>·</span> 宽度 <MathFormula :tex="widthReadout" />
          <span>·</span> 厚度 <MathFormula :tex="byDepth ? 'dh' : 'dy'" />
        </div>
      </figure>
    </div>

    <div class="scan">
      <button class="play" type="button" data-action="pressure-play" @click="play">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path v-if="state === 'playing'" d="M3 2h4v12H3zM10 2h4v12h-4z" />
          <path v-else d="M3 1 15 8 3 15Z" />
        </svg>
        {{ state === 'playing' ? '暂停扫描' : state === 'paused' ? '继续扫描' : '扫描端面' }}
      </button>
      <div class="track">
        <input :key="axis" type="range" step="0.01" :min="from" :max="from+1" :value="coordinate"
          :aria-label="byDepth ? '水深 h 与半径之比' : '纵坐标 y 与半径之比'"
          data-action="pressure-coordinate" @input="move(Math.abs($event.target.valueAsNumber))" />
        <div class="ends">
          <button type="button" @click="move(byDepth ? 0 : 1)">
            {{ byDepth ? '水面' : '桶底' }} <MathFormula :tex="byDepth ? 'h=0' : 'y=-R'" />
          </button>
          <button type="button" @click="move(byDepth ? 1 : 0)">
            {{ byDepth ? '桶底' : '水面' }} <MathFormula :tex="byDepth ? 'h=R' : 'y=0'" />
          </button>
        </div>
      </div>
    </div>
    <footer>
      <div class="switches" role="group" aria-label="选择累加的量">
        <button type="button" :aria-pressed="!pressure" @click="pressure=false">只看厚度</button>
        <button type="button" :aria-pressed="pressure" @click="pressure=true">累加压力</button>
      </div>
      <div class="equation">
        <MathFormula v-if="!pressure" :tex="thickness" display />
        <template v-else>
          <MathFormula :tex="force" display />
          <MathFormula class="density" tex="\gamma=\rho g" />
        </template>
      </div>
    </footer>
  </section>
</template>

<style scoped>
.water-pressure-demo {
  --water: #247dae;
  --band: #7038df;
  --plot-height: clamp(248px, min(35vh, 29vw), 335px);
}
:root[data-theme="dark"] .water-pressure-demo {
  --water: #78c7f4;
  --band: #bf99ff;
}
header, .pressure-title, figcaption, .switches, .ends, .scan, footer, .equation, .play {
  display: flex;
  align-items: center;
}
header, figcaption, .ends { justify-content: space-between; }
header, footer, .pressure-title, .equation { flex-wrap: wrap; gap: 8px 20px; }
h1 { margin: 0; font-size: clamp(21px, 2.1vw, 28px); letter-spacing: -.02em; }
.pressure-title span, .hint, .ends button { font-size: 13px; color: var(--ink-muted); }
.switches { padding: 3px; border-radius: 7px; background: var(--surface-muted); }
button { border: 0; border-radius: 5px; font-size: 14px; background: transparent; padding: 7px 15px; }
.switches button { color: var(--ink-muted); min-height: 34px; }
.switches button:hover, .ends button:hover { color: var(--accent); }
.switches button[aria-pressed="true"], .play { background: var(--accent-solid); color: var(--on-accent); font-weight: 600; }
.views { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); border-top: 1px solid var(--border); margin: 14px 0 16px; padding-top: 12px; }
.views > :first-child { padding-right: 22px; }
.end-face { margin: 0; min-width: 0; border-left: 1px solid var(--border); padding-left: 22px; }
figcaption { height: 32px; font-size: 15px; }
output { color: var(--band); font-size: 16px; }
.diagram { display: block; width: 100%; height: var(--plot-height); cursor: ns-resize; touch-action: none; user-select: none; }
.diagram text { font: italic 20px KaTeX_Main, Georgia, serif; fill: var(--ink); text-anchor: middle; }
.diagram .water-label { font-family: inherit; font-size: 15px; font-style: normal; fill: var(--water); }
.axis path, .triangle path, .direction path, .guide { fill: none; stroke: var(--ink-muted); stroke-width: 1.5; stroke-linejoin: round; }
.triangle path { stroke: var(--ink); stroke-width: 2; }
.triangle circle { fill: var(--ink); }
.triangle text { paint-order: stroke; stroke: var(--surface); stroke-width: 3px; }
.guide { opacity: .65; stroke-width: 1.2; stroke-dasharray: 4 4; }
.direction path { stroke: var(--band); stroke-width: 2.2; }
.direction text, .direction circle, [data-mark="pressure-strip"] circle { fill: var(--band); }
.hint { text-align: center; line-height: 18px; }
.hint span { margin: 0 4px; }
.hint .math-formula { color: var(--band); }
.scan { gap: 28px; padding: 10px 20px; border-radius: 8px; background: var(--surface-muted); }
.play { gap: 8px; min-height: 38px; }
.play:hover { background: var(--accent-solid-strong); }
.track { flex: 1; min-width: 0; }
input { display: block; margin: 0; width: 100%; accent-color: var(--accent); cursor: pointer; height: 24px; }
.ends button { padding: 1px 0; }
footer { gap: 10px 32px; margin-top: 12px; }
.equation { color: var(--accent-text); min-height: 56px; min-width: 0; font-size: 18px; }
.equation .math-display { max-width: 100%; }
.density { color: var(--ink-muted); font-size: 15px; }
@media (max-width: 960px) {
  .views > :first-child { padding-right: 12px; }
  .end-face { padding-left: 12px; }
  .equation { font-size: 16px; }
  footer { gap: 8px 16px; }
}
@media (max-width: 760px) {
  .water-pressure-demo { --plot-height: clamp(190px, 52vw, 294px); }
  .views { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .views > :first-child { padding: 0; }
  .end-face { padding: 10px 0 0; border-top: 1px solid var(--border); border-left: none; }
  .switches { width: 100%; }
  .switches button { flex: 1; }
  .scan { gap: 12px; padding: 9px; }
  .play { padding: 6px 10px; }
  .ends button { font-size: 12px; }
  .equation { justify-content: center; width: 100%; font-size: clamp(13px, 3.5vw, 17px); }
  .density { font-size: 13px; }
}
</style>
