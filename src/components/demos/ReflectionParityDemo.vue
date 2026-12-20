<script setup>
import { computed, ref } from 'vue'
import MathFormula from '../MathFormula.vue'

const pi = Math.PI
const mode = ref('whole')
const split = computed(() => mode.value === 'split')
const progress = ref(0.4)
const distance = computed(() => progress.value * (split.value ? pi / 2 : pi))
const folds = computed(() => split.value
  ? [{ m: pi / 2, label: 'π/2' }, { m: 3 * pi / 2, label: '3π/2' }]
  : [{ m: pi, label: 'π' }])
const pairs = computed(() => folds.value.map(({ m, label }) => ({
  m, label, left: m - distance.value, right: m + distance.value,
})))

// [0, 2π] × [−π, π] occupies a square. Both axes use the same SVG units.
const unit = 286 / pi
const px = x => 54 + x * unit
const py = y => 340 - y * unit
const ticks = ['0', 'π/2', 'π', '3π/2', '2π']
const levels = [
  { y: pi, label: 'π' }, { y: pi / 2, label: 'π/2' }, { y: 1, label: '1' },
  { y: -1, label: '−1' }, { y: -pi / 2, label: '−π/2' }, { y: -pi, label: '−π' },
]

// Only the markers move. Keep the three paths and the scales fixed as curves are switched.
function pathFor(f) {
  return Array.from({ length: 401 }, (_, i) => {
    const x = i * pi / 200
    return (i ? 'L' : 'M') + px(x).toFixed(2) + ' ' + py(f(x)).toFixed(2)
  }).join(' ')
}
const curves = [
  { id: 'sine', tex: '|\\sin x|', name: '正弦的绝对值', f: x => Math.abs(Math.sin(x)), whole: '偶', split: '偶' },
  { id: 'linear', tex: 'x-\\pi', name: '一次项', f: x => x - pi, whole: '奇', split: '非奇非偶' },
  { id: 'cosine', tex: '\\cos x', name: '余弦', f: Math.cos, whole: '偶', split: '奇' },
].map(curve => ({ ...curve, path: pathFor(curve.f) }))
const visible = ref(curves.map(curve => curve.id))
function toggle(id) {
  visible.value = visible.value.includes(id)
    ? visible.value.filter(key => key !== id)
    : [...visible.value, id]
}
const active = computed(() => curves.filter(curve => visible.value.includes(curve.id)))
// A later marker would cover an earlier one at a crossing. Keep both centres exact.
function pointRadius(curve, index, x) {
  const y = py(curve.f(x))
  const gaps = active.value.slice(index + 1).map(other => Math.abs(y - py(other.f(x))))
  return 6.8 + Math.max(0, 5.8 - Math.min(...gaps))
}

const distanceLabel = computed(() => {
  const ratio = distance.value / pi
  if (!ratio) return '0'
  if (ratio === 1) return 'π'
  if (ratio === 0.5) return 'π/2'
  return Number(ratio.toFixed(3)) + 'π'
})
const description = computed(() => {
  const origins = split.value ? '分别以 π/2 和 3π/2 为原点' : '以 π 为原点'
  const names = active.value.map(c => c.name + '为' + c[mode.value] + '函数')
  return origins + '，' + (names.join('，') || '未显示曲线')
})
</script>

<template>
  <section class="reflection-parity-demo">
    <header>
      <h1>换个原点，哪一项会抵消？</h1>
      <div class="modes" role="group" aria-label="对折方式">
        <button type="button" data-mode="whole" :aria-pressed="!split" @click="mode = 'whole'">整段对折</button>
        <button type="button" data-mode="split" :aria-pressed="split" @click="mode = 'split'">分两段对折</button>
      </div>
    </header>

    <div class="curves" role="group" aria-label="显示或隐藏曲线">
      <button v-for="curve in curves" :key="curve.id" :data-curve="curve.id"
        type="button" :class="curve.id" :aria-pressed="visible.includes(curve.id)"
        :aria-label="curve.name" @click="toggle(curve.id)">
        <span class="check" aria-hidden="true"></span>
        <MathFormula :tex="curve.tex" />
        <span class="relation">{{ visible.includes(curve.id) ? curve[mode] + '函数' : '已隐藏' }}</span>
      </button>
    </div>

    <svg viewBox="0 0 680 680" preserveAspectRatio="xMidYMid meet" role="img" :aria-label="description">
      <g v-for="level in levels" :key="level.label">
        <line class="grid" x1="54" x2="626" :y1="py(level.y)" :y2="py(level.y)" />
        <text class="level" x="42" :y="py(level.y)+6">{{ level.label }}</text>
      </g>
      <path class="axes" d="M54 633 V21 m-5 10 5-10 5 10 M42 340 H655 m-10 -5 10 5 -10 5" />
      <text class="variable" x="666" y="346">x</text>
      <text class="variable" x="37" y="25">y</text>
      <g v-for="(tick, i) in ticks" :key="tick">
        <line v-if="i > 0 && i < 4" class="grid" :x1="px(i*pi/2)" :x2="px(i*pi/2)" y1="54" y2="626" />
        <line class="axes" :x1="px(i*pi/2)" :x2="px(i*pi/2)" y1="336" y2="344" />
        <text :x="px(i*pi/2)" y="657">{{ tick }}</text>
      </g>

      <g v-for="pair in pairs" :key="pair.label" class="fold">
        <text :x="px(pair.m)" y="20">x = {{ pair.label }}</text>
        <line class="mirror" :x1="px(pair.m)" :x2="px(pair.m)" y1="28" y2="631" />
        <line class="span" :x1="px(pair.left)" :x2="px(pair.right)" y1="34" y2="34" />
        <g v-for="(x, i) in [pair.left, pair.right]" :key="i">
          <line class="guide" :x1="px(x)" :x2="px(x)" y1="34" y2="626" />
          <circle class="pin" :cx="px(x)" cy="34" r="3.6" />
        </g>
      </g>

      <path v-for="curve in active" :key="curve.id" :data-function="curve.id"
        :class="['curve', curve.id]" :d="curve.path" />
      <g v-for="(curve, index) in active" :key="'points-' + curve.id" :class="curve.id">
        <g v-for="pair in pairs" :key="pair.label">
          <line v-if="curve.id !== 'linear'" class="chord" :x1="px(pair.left)" :x2="px(pair.right)"
            :y1="py(curve.f(pair.left))" :y2="py(curve.f(pair.right))" />
          <circle v-for="(x, i) in [pair.left, pair.right]" :key="i" class="point"
            :data-on="curve.id" :data-x="x" :data-y="curve.f(x)"
            :cx="px(x)" :cy="py(curve.f(x))" :r="pointRadius(curve, index, x)" />
        </g>
      </g>
      <text v-if="!active.length" x="340" y="126">点选上方的函数，叠加图像</text>
    </svg>

    <label class="distance">
      <span>离中点的距离</span>
      <span class="limit">0</span>
      <input v-model.number="progress" type="range" min="0" max="1" step="0.002"
        aria-label="离中点的距离" :aria-valuetext="distanceLabel" />
      <span class="limit">{{ split ? 'π/2' : 'π' }}</span>
      <span class="value"><i>t</i> = {{ distanceLabel }}</span>
    </label>
  </section>
</template>

<style scoped>
.reflection-parity-demo { --orange: #b45517; --teal: #087972; }
:root[data-theme="dark"] .reflection-parity-demo { --orange: #f5a96e; --teal: #62d6c6; }
header, .modes, button, .distance { display: flex; align-items: center; }
header { justify-content: space-between; gap: 8px; flex-wrap: wrap; }
h1 { font-size: clamp(20px, 2vw, 27px); letter-spacing: -.02em; margin: 0; }
.modes { padding: 3px; gap: 3px; border-radius: 7px; background: var(--surface-muted); }
button { border: none; border-radius: 5px; padding: 9px 17px; background: transparent; color: var(--ink-muted); font-size: 15px; }
button:hover { color: var(--accent); }
.modes [aria-pressed="true"] { background: var(--accent-solid); color: var(--on-accent); font-weight: 600; }
.curves { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 14px 0 8px; }
.sine { --line: var(--accent); }
.linear { --line: var(--orange); }
.cosine { --line: var(--teal); }
.curves button { border: 1px solid var(--border); padding: 9px 15px; gap: 10px; font-size: 17px; }
.curves [aria-pressed="true"] {
  color: var(--line);
  background: color-mix(in srgb, var(--line) 6%, var(--surface));
  border-color: color-mix(in srgb, var(--line) 38%, var(--surface));
}
.curves button:hover { border-color: var(--line); }
.check { width: 16px; height: 16px; border: 1px solid currentColor; border-radius: 4px; }
[aria-pressed="true"] .check { background: var(--line); }
[aria-pressed="true"] .check::after {
  content: ''; display: block; width: 4px; height: 8px; border: solid var(--surface);
  border-width: 0 2px 2px 0; margin: 1px auto; transform: rotate(45deg);
}
.relation { margin-left: auto; font-size: 14px; }
svg { display: block; width: min(100%, max(440px, 100dvh - 456px)); aspect-ratio: 1; margin: 6px auto 12px; }
.level { text-anchor: end; }
svg text, .value, .limit { font: 19px "KaTeX_Main", Georgia, serif; }
svg text { fill: var(--ink-muted); text-anchor: middle; }
.variable, .fold text { font-size: 22px; font-style: italic; }
.axes, .grid, .mirror, .guide, .span, .curve, .chord { fill: none; stroke-width: 1.5; }
.axes { stroke: var(--ink-muted); }
.grid { stroke: var(--border); stroke-width: 1; stroke-dasharray: 3 6; }
.fold text, .pin { fill: var(--accent); }
.mirror, .span { stroke: var(--accent); }
.mirror { stroke-dasharray: 7 5; stroke-width: 2; }
.guide { stroke: var(--ink-muted); stroke-dasharray: 3 4; opacity: .73; }
.curve, .chord { stroke: var(--line); }
.curve { stroke-linecap: round; stroke-linejoin: round; stroke-width: 3.4; }
.chord { stroke-width: 2; stroke-dasharray: 5 5; opacity: .8; }
.point { stroke: var(--surface); stroke-width: 2.4; fill: var(--line); }
.distance { gap: 14px; padding: 6px 18px; background: var(--surface-muted); border-radius: 6px; }
.distance > :first-child { font-weight: 600; margin-right: 8px; }
.distance input { flex: 1; min-width: 0; height: 36px; margin: 0; accent-color: var(--accent); cursor: pointer; }
.value { color: var(--accent); min-width: 6em; text-align: right; }
.limit { color: var(--ink-muted); }
@media (min-width: 920px) {
  .reflection-parity-demo {
    --plot-size: clamp(440px, 100dvh - 318px, 700px);
    display: grid;
    grid-template-columns: minmax(0, var(--plot-size)) minmax(320px, 410px);
    grid-template-rows: 1fr auto 1fr;
    column-gap: clamp(22px, 4vw, 64px);
    justify-content: center;
  }
  svg { grid-area: 1 / 1 / 4 / 2; width: 100%; margin: 0; align-self: center; }
  header { align-self: end; flex-direction: column; align-items: stretch; gap: 18px; }
  .modes button { flex: 1; }
  .curves { grid-template-columns: 1fr; gap: 8px; margin: 20px 0; }
  .distance {
    display: grid; grid-template-columns: auto 1fr 1fr auto;
    align-self: start; gap: 0 10px; padding: 12px 16px 6px;
  }
  .distance > :first-child { grid-column: 1 / 3; }
  .value { grid-area: 1 / 3 / 2 / 5; }
  .distance input { grid-column: 2 / 4; width: 100%; }
  :fullscreen .reflection-parity-demo { --plot-size: clamp(440px, 100dvh - 216px, 700px); }
}
@media (max-width: 919px) {
  .curves { gap: 8px; margin-top: 10px; }
  .curves button { padding-inline: 10px; gap: 7px; }
  .relation { font-size: 13px; }
  svg text { font-size: 20px; }
  .fold text { font-size: 24px; }
  .distance { gap: 9px; }
}
@media (max-width: 660px) {
  .curves button { flex-wrap: wrap; justify-content: center; padding-inline: 4px; }
  .relation { width: 100%; }
  .distance { flex-wrap: wrap; }
  .distance > :first-child { width: 100%; }
}
</style>
