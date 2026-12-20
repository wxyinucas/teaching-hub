<script setup>
import { computed, ref } from 'vue'
import MathFormula from '../MathFormula.vue'

// Coordinates use units of π/24. Subdivide only the slider, not the highlighted neighbourhood.
const angleUnit = Math.PI / 24
const modes = [
  { id: 'shift-half', label: '平移 π/2', formula: 'u=x+\\pi/2', length: 12 },
  { id: 'reflect', label: '沿 x = π/2 对折', formula: 'u=\\pi-x', length: 12 },
  { id: 'shift-period', label: '平移 π', formula: 'u=x+\\pi', length: 24 },
]
const mode = ref(modes[0])
const position = ref(6)
const overlay = ref(false)
const reflecting = computed(() => mode.value.id === 'reflect')
const end = computed(() => mode.value.length)
const partner = i => reflecting.value ? 24 - i : i + end.value

function choose(item) {
  if (mode.value.id === item.id) return
  overlay.value = false
  position.value = Math.min(position.value, item.length)
  mode.value = item
}

// The same coordinate scale is used on both axes and for all three pairings.
const periodWidth = 448
const unit = periodWidth / Math.PI
const origin = 52
const base = 212
const px = i => origin + i * periodWidth / 24
const value = i => Math.abs(Math.sin(i * angleUnit))
const py = i => base - unit * value(i)
const ticks = [0, 6, 12, 18, 24, 30, 36, 42, 48]
function heightLabel(y) {
  const twice = Math.round(2 * y)
  return Math.abs(2 * y - twice) < 1e-10 ? '= ' + twice / 2 : '≈ ' + y.toFixed(3)
}
function angle(i) {
  if (!Number.isInteger(i)) return (i / 24).toFixed(4) + 'π'
  if (i === 0) return '0'
  const divisor = [24, 12, 8, 6, 4, 3, 2, 1].find(n => i % n === 0)
  return (i === divisor ? '' : i / divisor) + 'π' + (divisor === 24 ? '' : '/' + 24 / divisor)
}

function arc(from, to) {
  // A neighbourhood clipped at either endpoint can have a fractional width.
  const count = Math.max(1, Math.round((to - from) * 6))
  const points = []
  for (let n = 0; n <= count; n++) {
    const i = from + (to - from) * n / count
    points.push(px(i).toFixed(2) + ',' + py(i).toFixed(2))
  }
  return 'M' + points.join(' L')
}
const secondArch = arc(24, 48)
const source = computed(() => arc(0, end.value))
const target = computed(() => arc(end.value, 2 * end.value))
const points = computed(() => {
  const x = position.value
  // Follow the entire marked neighbourhood, even where it meets an endpoint.
  const lo = Math.max(0, x - 1)
  const hi = Math.min(end.value, x + 1)
  function point(name, i, left, right) {
    return { name, i, height: value(i), left: px(left), right: px(right), curve: arc(left, right) }
  }
  return [
    point('A', x, lo, hi),
    point('B', partner(x), Math.min(partner(lo), partner(hi)), Math.max(partner(lo), partner(hi))),
  ]
})
const sameHeight = computed(() => Math.abs(points.value[0].height - points.value[1].height) < 1e-10)
const verdict = computed(() => {
  if (mode.value.id === 'shift-half') {
    if (overlay.value) return '平移后的紫色弧与青色弧只在一点相交。'
    return sameHeight.value ? '两点等高。把 A 向右挪一点，再比较高度。' : '两点同向走，一边升高，另一边降低。'
  }
  if (reflecting.value) return overlay.value ? '整段重合。上升的一段翻过去，恰好盖住下降的一段。' : 'A 向右走，B 向左走。两点始终等高。'
  return overlay.value ? '整段重合。向右平移一个周期，对应点的高度始终相同。' : '两点同向走，横坐标始终相差 π，高度相同。'
})
</script>

<template>
  <section class="graph-pairing-demo">
    <header>
      <h1>两个点等高，整段图像也能重合吗？</h1>
      <div class="modes" role="group" aria-label="选择配对方式">
        <button v-for="item in modes" :key="item.id" type="button"
          :data-pairing="item.id" :aria-pressed="mode.id === item.id" @click="choose(item)">
          {{ item.label }}
        </button>
      </div>
    </header>

    <figure>
      <div class="plot-key">
        <MathFormula tex="g(x)=|\sin x|" />
        <div class="legend">
          <span class="from">原来的一段</span>
          <span class="to">要比较的一段</span>
          <span v-if="overlay" class="copy">{{ reflecting ? '对折后' : '平移后' }}</span>
        </div>
      </div>
      <svg viewBox="0 0 1000 284" role="img"
        :data-x="position * angleUnit" :data-u="points[1].i * angleUnit"
        :data-height-a="points[0].height" :data-height-b="points[1].height"
        :aria-label="mode.label + '。' + verdict">
        <path class="grid" :d="'M52 ' + py(12) + ' H948'" />
        <path class="axis" d="M52 219V26 m-5 9 5-9 5 9 M37 212H978 m-9 -5 9 5 -9 5" />
        <text x="36" :y="py(12)+6" class="tick">1</text>
        <text class="letter" x="36" y="26">y</text>
        <text class="letter" x="978" y="237">x</text>
        <g v-for="i in ticks" :key="i">
          <line class="axis" :x1="px(i)" :x2="px(i)" y1="212" y2="218" />
          <text :x="px(i)" y="242" class="tick">{{ angle(i) }}</text>
        </g>
        <path v-if="end === 12" :d="secondArch" class="curve muted" />
        <path :d="source" class="curve from" />
        <path :d="target" class="curve to" />
        <g v-if="reflecting" class="mirror">
          <line :x1="px(12)" :x2="px(12)" y1="36" :y2="base" />
          <text :x="px(12)" y="26">x = π/2</text>
        </g>
        <g v-for="p in points" :key="p.name" :class="p.name === 'A' ? 'from' : 'to'">
          <rect :x="p.left" :width="p.right - p.left" :y="py(p.i)" :height="base - py(p.i)" class="strip" />
          <line :x1="px(p.i)" :x2="px(p.i)" :y1="py(p.i)" :y2="base" class="stem" />
          <path :d="p.curve" class="curve local" />
        </g>
        <!-- Turn a copy around the vertical fold, keeping both ends of the original visible. -->
        <g :key="mode.id" class="moving" :class="{ over: overlay, fold: reflecting }"
          :style="{ '--shift': (px(end)-origin) + 'px', '--pivot': px(12) + 'px' }">
          <path :d="source" class="curve copy" />
          <path :d="points[0].curve" class="curve from local" />
          <circle :cx="px(position)" :cy="py(position)" r="11" class="copy-point" />
        </g>
        <line v-if="sameHeight" class="equal" :x1="px(position)" :x2="px(points[1].i)"
          :y1="py(position)" :y2="py(position)" />
        <g v-for="(p,index) in points" :key="'dot'+p.name" :class="index === 0 ? 'from' : 'to'">
          <circle :cx="px(p.i)" :cy="py(p.i)" r="7" class="dot" />
          <text :x="px(p.i)+(index ? 15 : -15)" :y="py(p.i)-15" class="letter dot-label">{{ p.name }}</text>
        </g>
        <g v-for="(reverse,i) in [false,reflecting]" :key="i"
          :class="i ? 'to' : 'from'" :transform="'translate('+px(i*end)+' 263)'">
          <path class="direction" :d="'M9 0H'+(px(end)-origin-9)" />
          <path class="arrow" :transform="reverse ? 'translate(9 0) rotate(180)' : 'translate('+(px(end)-origin-9)+' 0)'"
            d="M1 0 -11 -5 -11 5Z" />
        </g>
      </svg>
      <figcaption>
        <div class="readouts">
          <span class="from"><b>A</b><span class="reading"><i>g</i>({{ angle(position) }})</span> {{ heightLabel(points[0].height) }}</span>
          <MathFormula class="rule" :tex="mode.formula" />
          <span class="to"><b>B</b><span class="reading"><i>g</i>({{ angle(points[1].i) }})</span> {{ heightLabel(points[1].height) }}</span>
        </div>
        <span aria-live="polite" class="verdict">{{ verdict }}</span>
      </figcaption>
    </figure>

    <div class="controls">
      <label for="pair-position">移动点 A</label>
      <input id="pair-position" data-action="pair-position" type="range" v-model.number="position"
        min="0" :max="end" step="0.01" :aria-valuetext="angle(position)" />
      <div class="presets" role="group" aria-label="快速设置点 A 的横坐标">
        <button type="button" v-for="i in [6,8]" :key="i" :aria-pressed="position===i" @click="position=i">
          {{ angle(i) }}
        </button>
      </div>
      <button type="button" data-action="overlay" class="action" :aria-pressed="overlay" @click="overlay=!overlay">
        {{ overlay ? '移回原处' : reflecting ? '对折整段' : '平移整段' }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.graph-pairing-demo { --teal: #087972; }
:root[data-theme="dark"] .graph-pairing-demo { --teal: #64d4c2; }
header, .plot-key, .legend, .controls, .presets, .modes, .readouts, .readouts > span, figcaption {
  display: flex;
  align-items: center;
}
header, figcaption, .plot-key { justify-content: space-between; gap: 10px 22px; flex-wrap: wrap; }
h1 { font-size: clamp(20px, 2vw, 27px); letter-spacing: -.02em; margin: 0; }
.modes { gap: 3px; padding: 3px; background: var(--surface-muted); border-radius: 7px; }
button { border-radius: 5px; background: transparent; border: none; color: var(--ink-muted); padding: 9px 16px; font-size: 15px; }
button:hover { color: var(--accent); }
.modes [aria-pressed="true"], .action { background: var(--accent-solid); color: var(--on-accent); font-weight: 600; }
figure { margin: 17px 0 0; border-top: 1px solid var(--border); }
.plot-key { padding: 14px 0 0; font-size: 19px; }
.legend { gap: 18px; font-size: 14px; }
.legend span::before { content: ""; display: inline-block; width: 22px; margin-right: 7px; border-top: 3px solid currentColor; vertical-align: middle; }
.legend .copy::before { border-top-style: dashed; }
.from, .copy { color: var(--accent); }
.to { color: var(--teal); }
svg { display: block; width: 100%; margin: 1px auto; }
svg text { text-anchor: middle; fill: var(--ink-muted); font: 19px "KaTeX_Main", Georgia, serif; }
.letter { font-style: italic; font-size: 22px; }
.grid, .axis, .curve, .equal, .direction, .copy-point, .mirror line, .stem { fill: none; stroke: currentColor; }
.axis { color: var(--ink-muted); stroke-width: 1.4; }
.grid, .mirror line { stroke-dasharray: 6 6; stroke-width: 1.4; }
.grid { color: var(--border); }
.mirror { color: var(--accent); }
.mirror text { fill: currentColor; font-style: italic; }
.curve { stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
.curve.muted { color: var(--ink-subtle); opacity: .36; stroke-width: 2.5; }
.strip { fill: currentColor; fill-opacity: .13; }
.stem { stroke-width: 1.6; stroke-dasharray: 5 4; }
.local { stroke-width: 7; }
.dot { stroke: var(--surface); stroke-width: 2.5; fill: currentColor; }
.dot-label { fill: currentColor; paint-order: stroke; stroke: var(--surface); stroke-width: 6; font-weight: 600; }
.equal { color: var(--ink-subtle); stroke-dasharray: 4 5; stroke-width: 1.4; }
.direction { stroke-width: 2.1; }
.arrow { fill: currentColor; }
.moving { opacity: 0; transition: transform 1.25s ease-in-out, opacity .15s 1.1s; }
.moving.over { opacity: 1; transform: translateX(var(--shift)); transition-delay: 0s; }
.moving.fold { transform-origin: var(--pivot) 212px; transform-box: view-box; transform: perspective(1050px) rotateY(0); }
.moving.fold.over { transform: perspective(1050px) rotateY(180deg); }
.curve.copy { stroke-width: 5; stroke-dasharray: 10 10; }
.copy-point { stroke: var(--accent); stroke-width: 3; }
figcaption { padding: 12px 16px; min-height: 64px; background: var(--surface-muted); border-radius: 6px; }
.readouts { font-size: 17px; font-variant-numeric: tabular-nums; gap: 20px; }
.readouts > span { gap: 6px; min-width: 11.5em; white-space: nowrap; }
.reading { font: 1.12em "KaTeX_Main", Georgia, serif; }
.reading i { font-family: "KaTeX_Math", Georgia, serif; }
.readouts b { display: inline-grid; place-items: center; width: 25px; height: 25px; border-radius: 50%; background: var(--surface); font: italic bold 17px Georgia, serif; }
.rule { padding: 0 20px; border-inline: 1px solid var(--border); }
.verdict { color: var(--ink); font-size: 15px; line-height: 1.6; }
.controls { gap: 16px; margin-top: 18px; }
.controls label { font-weight: 600; }
.controls input { flex: 1; min-width: 0; height: 30px; accent-color: var(--accent); margin: 0; cursor: pointer; }
.presets { gap: 5px; }
.presets button { font: 18px "KaTeX_Main", Georgia, serif; padding: 6px 14px; border: 1px solid var(--border); }
.presets [aria-pressed="true"] { color: var(--accent); background: var(--accent-soft); border-color: var(--accent-border); }
.action { min-width: 124px; background: var(--accent); }
.action:hover { background: var(--accent-solid); color: var(--on-accent); }
:root[data-theme="dark"] .action { background: var(--accent-solid); }
@media (max-height: 900px) {
  figure { margin-top: 10px; }
  .plot-key { padding-top: 6px; }
  figcaption { padding-block: 8px; min-height: 52px; }
  .controls { margin-top: 10px; }
  svg { max-height: max(225px, calc(100dvh - 475px)); }
  :fullscreen svg { max-height: calc(100dvh - 360px); }
}
@media (max-width: 1020px) {
  figcaption { justify-content: center; }
  .verdict { text-align: center; width: 100%; }
}
@media (max-width: 900px) {
  .modes button { padding: 9px 11px; }
  .controls { gap: 10px; }
  .readouts { font-size: 16px; gap: 12px; }
  svg text { font-size: 23px; }
  svg .letter { font-size: 25px; }
}
@media (prefers-reduced-motion: reduce) { .moving { transition: none; } }
</style>
