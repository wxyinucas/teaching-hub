<script setup>
import { computed, ref } from 'vue'
import MathFormula from '../MathFormula.vue'

const paths = [
  { id: 'ray', label: '沿同一条射线' },
  { id: 'solution', label: '沿同一条解曲线' },
]
const mode = ref('ray')
const x = ref(3)
const onRay = computed(() => mode.value === 'ray')

// The ray through (x,y) has slope u. Its solution y = Cx² has C = u/x.
function point(name, x, u) {
  return { name, x, y: x * u, ratio: u, slope: 2 * u, coefficient: u / x }
}
const fixed = point('M', 1, 1 / 3)
const moving = computed(() => point('N', x.value, onRay.value ? fixed.ratio : x.value / 3))
const coincident = computed(() => x.value === fixed.x)

const readings = [
  { key: 'x', label: '横坐标', tex: 'x' },
  { key: 'y', label: '纵坐标', tex: 'y' },
  { key: 'ratio', label: '连线斜率', tex: 'u=y/x' },
  { key: 'slope', label: '切线斜率', tex: "y'=2u" },
]
function value(n) {
  if (Number.isInteger(n * 3) && !Number.isInteger(n)) return (n * 3) + '/3'
  const rounded = Number(n.toFixed(3))
  return Math.abs(n - rounded) < 1e-9 ? String(rounded) : '≈ ' + rounded
}
const conclusion = computed(() => {
  if (coincident.value) return '两点重合。向右拖动滑块，再比较切线。'
  return onRay.value
    ? '切线平行，两点在不同的解曲线上。'
    : 'N 越往右，连线和切线就越陡。'
})

// Both axes use the same scale. The quadratic Bézier traces y = Cx² exactly.
const unit = 100
const px = x => 44 + unit * x
const py = y => 390 - unit * y
const right = 4.35
const top = 3.55
function solution(c) {
  const end = Math.min(right, Math.sqrt(top / c))
  return 'M' + px(0) + ',' + py(0) + ' Q' + px(end / 2) + ',' + py(0) + ' ' + px(end) + ',' + py(c * end ** 2)
}
function ray(u) {
  const end = Math.min(right, top / u)
  return 'M' + px(0) + ',' + py(0) + ' L' + px(end) + ',' + py(end * u)
}
function tangent(p) {
  const dx = 0.5 / Math.hypot(1, p.slope)
  return {
    x1: px(p.x - dx), y1: py(p.y - dx * p.slope),
    x2: px(p.x + dx), y2: py(p.y + dx * p.slope),
  }
}
</script>

<template>
  <section class="homogeneous-demo">
    <header>
      <h1>切线平行的两点，一定在同一条解曲线上吗？</h1>
      <div class="paths" role="group" aria-label="动点 N 的走法">
        <button v-for="path in paths" :key="path.id" type="button" :data-path="path.id"
          :aria-pressed="mode === path.id" @click="mode = path.id">{{ path.label }}</button>
      </div>
    </header>
    <div class="comparison">
      <figure>
        <svg viewBox="0 0 520 434" role="img" :aria-label="conclusion">
          <g class="grid">
            <line v-for="i in 4" :key="'x'+i" :x1="px(i)" :x2="px(i)" :y1="py(0)" :y2="py(top)" />
            <line v-for="i in 3" :key="'y'+i" :x1="px(0)" :x2="px(right)" :y1="py(i)" :y2="py(i)" />
          </g>
          <path class="axis" d="M44 398V16m-5 9 5-9 5 9 M36 390H498m-9-5 9 5-9 5" />
          <text v-for="i in 4" :key="'tx'+i" :x="px(i)" :y="py(0)+26">{{ i }}</text>
          <text v-for="i in 3" :key="'ty'+i" :x="px(0)-19" :y="py(i)+7">{{ i }}</text>
          <g class="letters">
            <text x="23" y="412">O</text>
            <text x="497" y="416">x</text>
            <text x="23" y="26">y</text>
          </g>
          <line class="guide" :x1="px(moving.x)" :x2="px(moving.x)" :y1="py(0)" :y2="py(moving.y)" />
          <path class="solution" :d="solution(fixed.coefficient)" />
          <path v-if="onRay && !coincident" class="solution" :d="solution(moving.coefficient)" />
          <path class="ray" :d="ray(fixed.ratio)" />
          <path v-if="!onRay && !coincident" class="ray" :d="ray(moving.ratio)" />
          <circle class="origin" :cx="px(0)" :cy="py(0)" r="4.5" />
          <g v-for="p in coincident ? [moving] : [fixed, moving]" :key="p.name" :data-point="p.name">
            <line class="tangent" v-bind="tangent(p)" />
            <circle :class="p.name === 'M' ? 'fixed' : 'moving'" :cx="px(p.x)" :cy="py(p.y)" r="7.5" />
          </g>
          <g class="letters labels">
            <text :x="px(fixed.x)-12" :y="py(fixed.y)-22">{{ coincident ? 'M=N' : 'M' }}</text>
            <text v-if="!coincident" :x="px(moving.x)+18" :y="py(moving.y)+24">N</text>
          </g>
        </svg>
        <figcaption>
          <span class="solution">解曲线</span>
          <span class="ray">过原点的射线</span>
          <span class="tangent">切线</span>
        </figcaption>
      </figure>
      <div class="readings">
        <div class="equation">
          <MathFormula tex="y'=2\dfrac yx,\quad x>0" />
          <span>动点 N 沿 <MathFormula :tex="onRay ? 'y=x/3' : 'y=x^2/3'" /> 移动</span>
        </div>
        <table aria-label="两点的坐标与斜率">
          <thead>
            <tr><th scope="col">比较</th><th scope="col">定点 M</th><th scope="col">动点 N</th></tr>
          </thead>
          <tbody>
            <tr v-for="row in readings" :key="row.key" :class="row.key">
              <th scope="row">{{ row.label }} <MathFormula :tex="row.tex" /></th>
              <td>{{ value(fixed[row.key]) }}</td>
              <td>{{ value(moving[row.key]) }}</td>
            </tr>
          </tbody>
        </table>
        <p class="conclusion" aria-live="polite">{{ conclusion }}</p>
        <div class="move">
          <label for="homogeneous-position">移动 N</label>
          <input id="homogeneous-position" type="range" min="1" max="3" step="0.01"
            v-model.number="x" :aria-valuetext="'横坐标 ' + x" />
          <output for="homogeneous-position">x = {{ x.toFixed(2) }}</output>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
header, .paths, .move, .equation, figcaption { display: flex; align-items: center; }
header, .equation { justify-content: space-between; gap: 12px; flex-wrap: wrap; }
h1 { margin: 0; font-size: clamp(20px, 2vw, 27px); letter-spacing: -.015em; }
.paths { padding: 3px; gap: 3px; background: var(--surface-muted); border-radius: 8px; }
.paths button {
  min-height: 40px; padding: 7px 14px; border: 0; border-radius: 6px;
  background: transparent; color: var(--ink-muted); font-size: 16px; font-weight: 600;
}
.paths button[aria-pressed="true"] { background: var(--accent-solid); color: var(--on-accent); }
.comparison {
  display: grid; grid-template-columns: 1.1fr 1fr; align-items: center;
  gap: clamp(20px, 4vw, 64px); margin-top: 12px;
}
figure, .readings { margin: 0; min-width: 0; }
svg { display: block; width: 100%; max-height: clamp(310px, 100dvh - 392px, 466px); }
:fullscreen svg { max-height: calc(100dvh - 300px); }
svg text { text-anchor: middle; fill: var(--ink-muted); font: 20px KaTeX_Main, Georgia, serif; }
.letters text { font-size: 23px; fill: var(--ink); font-style: italic; }
.labels text { paint-order: stroke; stroke: var(--surface); stroke-width: 5px; }
.grid, .axis, .guide { fill: none; stroke: var(--border); stroke-width: 1.25; }
.axis, .guide { stroke: var(--ink-subtle); stroke-width: 1.7; }
.guide { stroke-dasharray: 3 6; }
.solution { color: var(--accent); }
.ray, .ratio { color: var(--teal); }
.tangent, .slope { color: var(--amber); }
svg .solution, svg .ray, svg .tangent { fill: none; stroke: currentColor; stroke-linecap: round; }
svg .solution { stroke-width: 3.5; }
svg .ray { stroke-width: 2.5; stroke-dasharray: 8 6; }
svg .tangent { stroke-width: 5; }
.fixed, .moving { fill: var(--ink); stroke: var(--surface); stroke-width: 2.5; }
.moving { fill: var(--accent); }
.origin { fill: var(--surface); stroke: var(--ink-subtle); stroke-width: 1.7; }
figcaption { justify-content: center; gap: 20px; font-size: 15px; font-weight: 600; }
figcaption span { display: inline-flex; align-items: center; gap: 6px; }
figcaption span::before { content: ''; width: 25px; border-top: 3px solid currentColor; }
figcaption .ray::before { border-top-style: dashed; }
.equation { font-size: clamp(18px, 1.6vw, 22px); }
.equation > span:last-child { font-size: 16px; color: var(--ink-muted); }
table { width: 100%; border-collapse: collapse; margin: 18px 0; }
th, td { border-bottom: 1px solid var(--border); padding: 12px 5px; text-align: center; }
th { font-weight: 550; }
th:first-child { text-align: left; }
thead { color: var(--ink-muted); font-size: 15px; }
tbody th { font-size: clamp(15px, 1.3vw, 18px); }
td { width: 24%; font: 21px KaTeX_Main, Georgia, serif; }
.conclusion {
  margin: 0; padding: 12px 16px; background: var(--accent-soft); border-radius: 6px;
  font-size: clamp(16px, 1.35vw, 18px); line-height: 1.55; color: var(--accent-text);
}
.move { gap: 15px; margin-top: 14px; font-weight: 600; }
input { flex: 1; min-width: 0; cursor: pointer; accent-color: var(--accent); height: 42px; margin: 0; }
output { min-width: 4.8em; text-align: right; font-variant-numeric: tabular-nums; color: var(--accent); }
@media (max-height: 850px), (max-width: 980px) {
  .comparison { margin-top: 6px; }
  table { margin: 10px 0; }
  th, td { padding-block: 8px; }
  .move { margin-top: 6px; }
  .conclusion { padding: 9px 12px; }
}
@media (max-width: 980px) {
  .comparison { grid-template-columns: 1fr 1fr; gap: 14px; }
  .equation { gap: 6px; }
  .equation > span:last-child { font-size: 14px; }
  .paths button { padding-inline: 10px; }
  figcaption { gap: 12px; font-size: 14px; }
  figcaption span::before { width: 19px; }
  td { font-size: 18px; }
}
</style>
