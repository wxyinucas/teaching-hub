<script setup>
import { computed, reactive, ref } from 'vue'
import MathFormula from '../MathFormula.vue'
import { limit, sliceAt } from '../../lib/partialDerivatives.js'
import SurfaceSlice from './SurfaceSlice.vue'

const axis = ref('x')
const point = reactive({ x: 1, y: 1 })
const space = ref(null)
const cut = computed(() => sliceAt(axis.value, point.x, point.y))
const fixed = computed(() => cut.value.fixedAxis)
const number = value => Number(value.toFixed(3))
const curveTex = computed(() => {
  const c = number(cut.value.fixed ** 2)
  if (axis.value === 'x') return c ? 'z=\\tfrac12(x^2-' + c + ')' : 'z=\\tfrac12 x^2'
  return c ? 'z=\\tfrac12(' + c + '-y^2)' : 'z=-\\tfrac12 y^2'
})
const pointTex = computed(() => 'P=(' + [point.x, point.y, number(cut.value.z)].join(',\\,') + ')')
const slopeTex = computed(() => '\\dfrac{\\partial f}{\\partial ' + axis.value + '}(' +
  point.x + ',\\,' + point.y + ')=' + number(cut.value.slope))

function reset() {
  axis.value = 'x'
  point.x = 1
  point.y = 1
  space.value?.reset()
}

const ticks = [-2, -1, 0, 1, 2]
const scale = 76
const px = t => 210 + t * scale
const py = z => 190 - z * scale
const projected = points => points.map(([t, z]) => px(t) + ',' + py(z)).join(' ')
function movePoint(event) {
  const svg = event.currentTarget
  if (event.type === 'pointerdown') {
    if (event.button !== 0) return
    svg.setPointerCapture(event.pointerId)
  }
  if (!svg.hasPointerCapture(event.pointerId)) return
  const local = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse())
  point[axis.value] = Math.max(-limit, Math.min(limit, Math.round(10 * (local.x - px(0)) / scale) / 10))
}
</script>

<template>
  <section class="partial-demo">
    <header>
      <div class="title">
        <h1>曲面、截线与偏导数</h1>
        <MathFormula tex="z=f(x,y)=\tfrac12(x^2-y^2)" />
      </div>
      <div class="directions" role="group" aria-label="求偏导的方向">
        <button v-for="dir in ['x','y']" :key="dir" type="button"
          :aria-pressed="axis === dir" @click="axis = dir">
          固定 {{ dir === 'x' ? 'y' : 'x' }}，沿 {{ dir }} 方向
        </button>
      </div>
    </header>

    <div class="views">
      <figure>
        <figcaption>
          <span>三维曲面</span>
          <span class="plane"><i></i>截平面 <MathFormula :tex="fixed + '=' + cut.fixed" /></span>
        </figcaption>
        <div class="plot">
          <SurfaceSlice ref="space" :section="cut" />
        </div>
        <p class="hint orbit-hint">拖动旋转 · 滚轮或双指缩放</p>
      </figure>
      <figure>
        <figcaption>
          <span>投影到 <MathFormula :tex="axis + 'Oz'" /> 平面</span>
          <MathFormula :tex="curveTex" />
        </figcaption>
        <div class="plot">
          <svg
            class="graph" viewBox="0 0 420 380" role="img"
            :aria-label="'截线在 ' + axis + 'Oz 平面上的投影，切线斜率为 ' + cut.slope"
            @pointerdown="movePoint" @pointermove="movePoint"
          >
            <g v-for="tick in ticks" :key="tick" class="grid">
              <line :x1="px(tick)" :x2="px(tick)" :y1="py(2)" :y2="py(-2)" />
              <line :y1="py(tick)" :y2="py(tick)" :x1="px(-2)" :x2="px(2)" />
              <text :x="px(tick)" :y="py(-2)+21">{{ tick }}</text>
              <text :x="px(-2)-18" :y="py(tick)+5">{{ tick }}</text>
            </g>
            <g class="axes">
              <path d="M58 190H383m-7 -4 7 4-7 4M210 342V17m-4 7 4-7 4 7" />
              <text x="398" y="196">{{ axis }}</text>
              <text x="226" y="22">z</text>
            </g>
            <path class="guides" :d="'M' + px(-2) + ' ' + py(cut.z) + 'H' + px(cut.u) + 'V' + py(-2)" />
            <polyline class="section-line" :points="projected(cut.curve)" />
            <polyline class="tangent" :points="projected(cut.tangent)" />
            <g :transform="'translate(' + px(cut.u) + ' ' + py(cut.z) + ')'">
              <circle r="6" />
              <text class="point-label" :x="cut.slope > 0 ? -15 : 15" :y="cut.z > 1.65 || cut.u === -2 ? 23 : -12">P′</text>
            </g>
          </svg>
        </div>
        <div class="legend">
          <span><i class="section-line"></i>截线</span>
          <span><i class="tangent"></i>切线</span>
          <span class="hint">拖动投影点 P′</span>
        </div>
      </figure>
    </div>

    <div class="controls">
      <label v-for="key in [fixed, axis]" :key="key">
        <span>{{ key === fixed ? '移动截平面' : '沿截线移动点 P' }}</span>
        <output><MathFormula :tex="key + '=' + point[key].toFixed(1)" /></output>
        <input v-model.number="point[key]" type="range" :min="-limit" :max="limit" step="0.1"
          :aria-label="key === fixed ? '移动截平面，改变 ' + key : '沿截线移动点，改变 ' + key" />
      </label>
    </div>

    <footer>
      <div class="result">
        <MathFormula :tex="pointTex" />
        <span>沿 {{ axis }} 方向的切线斜率</span>
        <MathFormula class="slope" :tex="slopeTex" />
      </div>
      <button type="button" @click="reset">全部重置</button>
    </footer>
  </section>
</template>

<style scoped>
.partial-demo {
  --section-line: #6633cc;
  --plane: #007f83;
  --tangent: #bc490b;
  max-width: 1180px; margin: 0 auto;
  padding: clamp(16px, 2.2vw, 30px);
  border: 1px solid var(--border); border-radius: 9px;
  background: var(--surface);
}
:root[data-theme="dark"] .partial-demo {
  --section-line: #caadff;
  --plane: #63d5d2;
  --tangent: #ffa35d;
}
header, .title, figcaption, .legend, .result, footer, .legend span, .plane {
  display: flex; align-items: center;
}
header, figcaption, footer { justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.title { flex-wrap: wrap; gap: 4px 22px; }
h1 { margin: 0; font-size: clamp(23px, 2.25vw, 31px); letter-spacing: -.025em; }
.title .math-formula { color: var(--accent-text); font-size: 17px; }
.directions { display: flex; border-radius: 7px; background: var(--surface-muted); padding: 4px; }
button { font-size: 14px; background: none; color: var(--ink-muted); padding: 9px 14px; border-radius: 5px; border: 0; }
button:hover { color: var(--accent); }
.directions button[aria-pressed="true"] { background: var(--accent-solid); color: var(--on-accent); font-weight: 600; }
.views, .controls { display: grid; grid-template-columns: 1fr 1fr; }
.views { margin: 18px 0 14px; padding-top: 15px; border-top: 1px solid var(--border); }
figure { min-width: 0; margin: 0; }
figure:first-child { padding-right: 22px; }
figure + figure { padding-left: 22px; border-left: 1px solid var(--border); }
figcaption { font-size: 16px; font-weight: 600; min-height: 34px; }
figcaption > .math-formula { color: var(--section-line); }
.plane { color: var(--plane); gap: 7px; font-size: 14px; }
.plane i { width: 15px; height: 12px; border: 1.5px solid currentColor; transform: skewY(-16deg); background: color-mix(in srgb, var(--plane) 14%, transparent); }
.plot { height: clamp(305px, 43vh, 456px); }
.graph { display: block; width: 100%; height: 100%; touch-action: pan-y; cursor: ew-resize; }
.graph text { text-anchor: middle; font: 15px KaTeX_Main, Georgia, serif; fill: var(--ink-muted); }
.grid line { stroke: var(--border); stroke-width: .8; opacity: .72; }
.axes path { fill: none; stroke: var(--ink-muted); stroke-width: 1.2; }
.axes text, .graph .point-label { fill: var(--ink); font-style: italic; font-size: 19px; }
.guides { stroke: var(--ink-subtle); stroke-dasharray: 4 5; fill: none; }
.section-line { color: var(--section-line); }
.tangent { color: var(--tangent); }
polyline { stroke: currentColor; stroke-width: 3.7; fill: none; stroke-linecap: round; stroke-linejoin: round; }
polyline.tangent { stroke-width: 2.8; }
.graph circle { fill: var(--ink); stroke: var(--surface); stroke-width: 2.5; }
.graph .point-label { stroke: var(--surface); stroke-width: 4px; paint-order: stroke; }
.legend, .hint { color: var(--ink-muted); font-size: 13px; line-height: 1.5; gap: 18px; margin: 7px 0 0; }
.orbit-hint { text-align: right; padding-left: 170px; min-height: 25px; }
.legend span { gap: 7px; }
.legend i { width: 22px; height: 3px; background: currentColor; border-radius: 5px; }
.legend .hint { margin: 0 0 0 auto; }
.controls { background: var(--surface-muted); padding: 12px 18px; gap: 48px; border-radius: 7px; }
label { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 12px; font-size: 14px; font-weight: 500; }
output { min-width: 72px; text-align: right; font-size: 15px; color: var(--accent-text); }
input { grid-area: 1 / 2; width: 100%; margin: 0; min-width: 0; height: 26px; accent-color: var(--accent); cursor: pointer; }
footer { margin-top: 16px; }
.result { font-size: 17px; gap: 10px 24px; flex-wrap: wrap; }
.result > span:not(.math-formula) { color: var(--ink-muted); font-size: 15px; }
.slope { color: var(--tangent); }
footer button { border: 1px solid var(--border); font-size: 13px; }
footer button:hover { border-color: var(--accent); }
:global(.demo-reader[data-demo="partial-derivatives"]:fullscreen) { padding: 12px 20px; }
.demo-reader:fullscreen .plot { height: clamp(265px, 100vh - 355px, 550px); }
@media (min-width: 760px) and (max-height: 800px) {
  .partial-demo { padding-block: 14px; }
  .views { margin-block: 10px; padding-top: 8px; }
  .plot { height: clamp(250px, 38vh, 304px); }
  footer { margin-top: 8px; }
  .controls { padding-block: 8px; }
}
@media (max-width: 980px) {
  .title { display: grid; }
  .views { margin-top: 12px; }
  figure:first-child { padding-right: 12px; }
  figure + figure { padding-left: 12px; }
  label { grid-template-columns: 1fr auto; gap: 4px; }
  input { grid-area: 2 / 1 / auto / -1; }
  .result { gap: 8px 12px; font-size: 15px; }
  .demo-reader:fullscreen .plot { height: clamp(265px, 100vh - 424px, 460px); }
}
@media (max-width: 759px) {
  .title, .directions { width: 100%; }
  .directions button { flex: 1; padding: 9px 4px; }
  .views, .controls { grid-template-columns: 1fr; gap: 12px; }
  .controls { padding: 10px 12px; }
  .plot, .demo-reader:fullscreen .plot { height: clamp(260px, 80vw, 375px); }
  figure:first-child { padding-right: 0; }
  figure + figure { padding-left: 0; padding-top: 12px; border-left: 0; border-top: 1px solid var(--border); }
  .result { font-size: 14px; }
  .result > .math-formula:first-child { width: 100%; }
  figcaption { font-size: 14px; gap: 6px; }
}
</style>
