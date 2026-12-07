<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import MathFormula from '../MathFormula.vue'
import {
  GOLDEN_ALPHA as alpha,
  GOLDEN_BETA as beta,
  boundedAreaVerticalSlice,
} from '../../lib/definiteIntegral.js'

const sliceX = ref(0)
const stripWidth = ref(0.56)
const isCollapsing = ref(false)

const MIN_STRIP_WIDTH = 0.015
const MAX_STRIP_WIDTH = 0.7
const RESET_STRIP_WIDTH = 0.56
let collapseFrame = null

const chart = {
  width: 960,
  height: 590,
  left: 76,
  right: 914,
  top: 34,
  bottom: 522,
  minX: -1.28,
  maxX: 1.9,
  minY: -0.92,
  maxY: 1.88,
}

const plotX = (value) => chart.left
  + ((value - chart.minX) / (chart.maxX - chart.minX)) * (chart.right - chart.left)
const plotY = (value) => chart.bottom
  - ((value - chart.minY) / (chart.maxY - chart.minY)) * (chart.bottom - chart.top)

function sampleValues(start, end, count) {
  if (Math.abs(end - start) < 1e-9) return [start, end]
  return Array.from({ length: count + 1 }, (_, index) => (
    start + ((end - start) * index) / count
  ))
}

function pathFromPoints(points) {
  return points
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${plotX(x).toFixed(2)} ${plotY(y).toFixed(2)}`)
    .join(' ')
}

const linePath = pathFromPoints([
  [chart.minY, chart.minY],
  [chart.maxY, chart.maxY],
])
const parabolaPath = pathFromPoints(
  sampleValues(chart.minY, chart.maxY, 240).map((y) => [y * y - 1, y]),
)

const currentSlice = computed(() => boundedAreaVerticalSlice(sliceX.value))
const topY = computed(() => currentSlice.value.upper)
const bottomY = computed(() => currentSlice.value.lower)
const sliceLength = computed(() => currentSlice.value.height)
const lowerComesFromParabola = computed(() => sliceX.value < alpha - 0.002)
const atSwitch = computed(() => Math.abs(sliceX.value - alpha) < 0.008)
const lowerSource = computed(() => {
  if (atSwitch.value) return '两条曲线在交点处完成交接'
  return lowerComesFromParabola.value ? '抛物线下支' : '直线 y=x'
})
const stripStart = computed(() => Math.max(
  -1,
  Math.min(sliceX.value - stripWidth.value / 2, beta - stripWidth.value),
))
const stripEnd = computed(() => stripStart.value + stripWidth.value)
const stripApproximationArea = computed(() => currentSlice.value.height * stripWidth.value)
const trueStripPath = computed(() => {
  const values = sampleValues(stripStart.value, stripEnd.value, 56)
  const upper = values.map((x) => [x, boundedAreaVerticalSlice(x).upper])
  const lower = [...values]
    .reverse()
    .map((x) => [x, boundedAreaVerticalSlice(x).lower])
  return `${pathFromPoints([...upper, ...lower])} Z`
})
const rectangleX = computed(() => plotX(stripStart.value))
const rectangleWidth = computed(() => plotX(stripEnd.value) - plotX(stripStart.value))
const rectangleY = computed(() => plotY(currentSlice.value.upper))
const rectangleHeight = computed(() => plotY(currentSlice.value.lower) - plotY(currentSlice.value.upper))
const elementFormula = computed(() => String.raw`\Delta A_{\mathrm{rect}}\approx h(a)\Delta x=${format(currentSlice.value.height)}\times${format(stripWidth.value)}=${format(stripApproximationArea.value)}`)
const stripCrossesSwitch = computed(() => stripStart.value < alpha && stripEnd.value > alpha)
const stripIntervalFormula = computed(() => String.raw`I_{\Delta x}=[${format(stripStart.value)},\,${format(stripEnd.value)}]`)

const presets = [
  { label: '−1', value: -1 },
  { label: 'α', value: alpha },
  { label: '0', value: 0 },
  { label: 'β', value: beta },
]

function setSlice(value) {
  sliceX.value = value
}

function cancelCollapse() {
  if (collapseFrame !== null && typeof window !== 'undefined' && window.cancelAnimationFrame) {
    window.cancelAnimationFrame(collapseFrame)
  }
  collapseFrame = null
  isCollapsing.value = false
}

function resetDemo() {
  cancelCollapse()
  sliceX.value = 0
  stripWidth.value = RESET_STRIP_WIDTH
}

function playCollapse() {
  cancelCollapse()
  const from = stripWidth.value <= MIN_STRIP_WIDTH + 0.002
    ? RESET_STRIP_WIDTH
    : stripWidth.value
  stripWidth.value = from

  if (typeof window === 'undefined') {
    stripWidth.value = MIN_STRIP_WIDTH
    return
  }

  const requestFrame = window.requestAnimationFrame?.bind(window)
  if (!requestFrame || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    stripWidth.value = MIN_STRIP_WIDTH
    return
  }

  const startedAt = window.performance?.now?.() ?? Date.now()
  const duration = 1700
  isCollapsing.value = true

  const tick = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration)
    const eased = 1 - ((1 - progress) ** 3)
    stripWidth.value = from + (MIN_STRIP_WIDTH - from) * eased
    if (progress < 1) {
      collapseFrame = requestFrame(tick)
      return
    }
    stripWidth.value = MIN_STRIP_WIDTH
    collapseFrame = null
    isCollapsing.value = false
  }

  collapseFrame = requestFrame(tick)
}

function isCurrent(value) {
  return Math.abs(sliceX.value - value) < 0.008
}

function format(value, digits = 3) {
  if (Math.abs(value) < 10 ** (-(digits + 1))) return '0'
  return Number(value.toFixed(digits)).toString()
}

onBeforeUnmount(cancelCollapse)
</script>

<template>
  <section class="bounded-area-slicing-demo">
    <header class="area-demo-heading">
      <p>元素法 · 移动取样点，再让窄条收缩</p>
      <h1>同一条窄条，同时观察位置与宽度</h1>
      <span>
        移动 <strong>x=a</strong> 观察上下边界，再缩小 <strong>Δx</strong>。浅色区域是真实曲边窄条，虚线矩形用取样点高度近似它的面积。
      </span>
    </header>

    <div class="area-slice-control is-combined">
      <div class="demo-slider-control">
        <label for="bounded-area-slice">
          <span>取样点位置</span>
          <output for="bounded-area-slice">x = a = {{ format(sliceX) }}</output>
        </label>
        <input
          id="bounded-area-slice"
          v-model.number="sliceX"
          data-action="area-slice"
          type="range"
          min="-1"
          :max="beta"
          step="0.005"
        >
      </div>
      <div class="demo-slider-control">
        <label for="bounded-area-width">
          <span>窄条宽度</span>
          <output for="bounded-area-width">Δx = {{ format(stripWidth) }}</output>
        </label>
        <input
          id="bounded-area-width"
          v-model.number="stripWidth"
          data-action="strip-width"
          type="range"
          :min="MIN_STRIP_WIDTH"
          :max="MAX_STRIP_WIDTH"
          step="0.005"
          @input="cancelCollapse"
        >
      </div>
      <div class="area-element-actions">
        <button
          type="button"
          data-action="strip-play"
          class="is-primary"
          :disabled="isCollapsing"
          @click="playCollapse"
        >{{ isCollapsing ? '正在收缩…' : '播放 Δx → 0' }}</button>
        <button type="button" data-action="strip-reset" @click="resetDemo">重置</button>
      </div>
    </div>

    <div class="demo-shortcuts" aria-label="代表取样点位置">
      <span>代表位置</span>
      <button
        v-for="preset in presets"
        :key="preset.label"
        type="button"
        :class="{ 'is-active': isCurrent(preset.value) }"
        @click="setSlice(preset.value)"
      >{{ preset.label }}</button>
    </div>

    <div class="area-demo-layout">
      <div class="area-plot">
        <svg
          :viewBox="`0 0 ${chart.width} ${chart.height}`"
          role="img"
          aria-labelledby="bounded-area-title bounded-area-description"
        >
          <title id="bounded-area-title">可移动取样点与可收缩局部窄条</title>
          <desc id="bounded-area-description">
            取样点 x 等于 {{ format(sliceX) }}，窄条宽度为 {{ format(stripWidth) }}。上边界为 {{ format(topY) }}，下边界来自{{ lowerSource }}，近似矩形面积为 {{ format(stripApproximationArea) }}。
          </desc>
          <defs>
            <clipPath id="bounded-area-clip">
              <rect :x="chart.left" :y="chart.top" :width="chart.right - chart.left" :height="chart.bottom - chart.top" />
            </clipPath>
          </defs>

          <rect class="area-frame" :x="chart.left" :y="chart.top" :width="chart.right - chart.left" :height="chart.bottom - chart.top" />
          <g class="area-axes" aria-hidden="true">
            <line :x1="chart.left" :x2="chart.right" :y1="plotY(0)" :y2="plotY(0)" />
            <line :x1="plotX(0)" :x2="plotX(0)" :y1="chart.top" :y2="chart.bottom" />
            <text :x="chart.right - 8" :y="plotY(0) - 12" text-anchor="end">x</text>
            <text :x="plotX(0) + 12" :y="chart.top + 22">y</text>
          </g>

          <g clip-path="url(#bounded-area-clip)">
            <path class="area-curve is-line" :d="linePath" />
            <path class="area-curve is-parabola" :d="parabolaPath" />
            <path
              data-area-mark="true-strip"
              class="area-true-strip"
              :data-strip-start="stripStart"
              :data-strip-end="stripEnd"
              :d="trueStripPath"
            />
            <rect
              data-area-mark="approx-rectangle"
              class="area-approximation-rectangle"
              :x="rectangleX"
              :y="rectangleY"
              :width="rectangleWidth"
              :height="rectangleHeight"
            />
            <line
              class="area-current-slice is-element"
              :x1="plotX(sliceX)"
              :x2="plotX(sliceX)"
              :y1="plotY(topY)"
              :y2="plotY(bottomY)"
            />
          </g>

          <line class="area-width-guide" :x1="plotX(stripStart)" :x2="plotX(stripEnd)" :y1="plotY(-0.2)" :y2="plotY(-0.2)" />
          <line class="area-width-tick" :x1="plotX(stripStart)" :x2="plotX(stripStart)" :y1="plotY(-0.16)" :y2="plotY(-0.24)" />
          <line class="area-width-tick" :x1="plotX(stripEnd)" :x2="plotX(stripEnd)" :y1="plotY(-0.16)" :y2="plotY(-0.24)" />
          <text class="area-width-label" :x="(plotX(stripStart) + plotX(stripEnd)) / 2" :y="plotY(-0.28)" text-anchor="middle">Δx</text>
          <circle class="area-slice-point is-top" :cx="plotX(sliceX)" :cy="plotY(topY)" r="8" />
          <circle
            class="area-slice-point is-bottom"
            :class="{ 'from-line': !lowerComesFromParabola && !atSwitch, 'at-switch': atSwitch }"
            :cx="plotX(sliceX)"
            :cy="plotY(bottomY)"
            r="8"
          />
          <circle class="area-intersection" :cx="plotX(alpha)" :cy="plotY(alpha)" r="5" />
          <circle class="area-intersection" :cx="plotX(beta)" :cy="plotY(beta)" r="5" />

          <g class="area-labels" aria-hidden="true">
            <text class="is-line" :x="plotX(1.02)" :y="plotY(1.02) - 13">y=x</text>
            <text class="is-parabola" :x="plotX(-0.83)" :y="plotY(0.55) - 10">y²=x+1</text>
            <text :x="plotX(sliceX) + 12" :y="plotY(topY) - 12">上</text>
            <text :x="plotX(sliceX) + 12" :y="plotY(bottomY) + 24">下</text>
            <text :x="plotX(sliceX)" :y="plotY(0) + 28" text-anchor="middle">a</text>
            <text :x="plotX(alpha)" :y="plotY(alpha) + 30" text-anchor="middle">α</text>
            <text :x="plotX(beta)" :y="plotY(beta) - 14" text-anchor="middle">β</text>
          </g>
        </svg>

        <div class="area-legend" aria-label="局部窄条图例">
          <span><i class="area-key is-true-strip"></i>真实曲边窄条</span>
          <span><i class="area-key is-rectangle"></i>近似矩形</span>
          <span><i class="area-key is-slice"></i>取样点 a</span>
        </div>
      </div>

      <aside class="area-boundary-panel area-element-panel">
        <span class="area-panel-kicker">当前取样点 x=a={{ format(sliceX) }}</span>
        <div class="area-boundary-row is-top">
          <span>上边界 · 抛物线上支</span>
          <strong data-area-value="top">{{ format(topY) }}</strong>
          <MathFormula tex="y_{\mathrm{up}}(a)=\sqrt{a+1}" />
        </div>
        <div class="area-boundary-row is-bottom" :class="{ 'from-line': !lowerComesFromParabola && !atSwitch }">
          <span>下边界 · <b data-area-lower-source>{{ lowerSource }}</b></span>
          <strong data-area-value="bottom">{{ format(bottomY) }}</strong>
          <MathFormula v-if="sliceX <= alpha" tex="y_{\mathrm{down}}(a)=-\sqrt{a+1}" />
          <MathFormula v-else tex="y_{\mathrm{down}}(a)=a" />
        </div>
        <div class="area-slice-metrics">
          <div>
            <span>局部高度 h(a)</span>
            <strong data-area-value="strip-height" data-area-value-alias="length">{{ format(sliceLength) }}</strong>
          </div>
          <div>
            <span>窄条宽度 Δx</span>
            <strong data-area-value="strip-width">{{ format(stripWidth) }}</strong>
          </div>
          <div>
            <span>矩形近似面积</span>
            <strong data-area-value="strip-area">{{ format(stripApproximationArea) }}</strong>
          </div>
        </div>
        <p v-if="atSwitch" class="area-switch-note">在交点 α 处，两种下边界给出同一个值；越过这里以后，直线进入区域并成为下边界。</p>
        <p v-else-if="stripCrossesSwitch" class="area-switch-note">当前窄条跨过 α：真实下边界在窄条内部切换，虚线矩形仍只取 a 点的高度。</p>
      </aside>
    </div>

    <div class="area-active-formula">
      <span>当前矩形近似</span>
      <MathFormula :tex="elementFormula" display />
    </div>

    <div class="area-element-limit">
      <div>
        <MathFormula :tex="stripIntervalFormula" display />
        <MathFormula tex="\Delta x\to0:\qquad \Delta A\approx h(a)\Delta x\quad\longrightarrow\quad dA=h(a)\,dx" display />
      </div>
      <p>竖线只标记切片的位置与高度；面积仍由高度与公式中的宽度相乘得到。</p>
    </div>

    <div class="area-integral-summary">
      <div>
        <span>竖切：下边界改变，所以必须分段</span>
        <MathFormula
          tex="A=\int_{-1}^{\alpha}2\sqrt{x+1}\,dx+\int_{\alpha}^{\beta}\bigl(\sqrt{x+1}-x\bigr)\,dx"
          display
        />
      </div>
      <div>
        <span>横切对比：左右边界不变，只需一个积分</span>
        <MathFormula tex="A=\int_{\alpha}^{\beta}\bigl[y-(y^2-1)\bigr]\,dy" display />
      </div>
    </div>
  </section>
</template>

<style scoped>
.bounded-area-slicing-demo { color: var(--ink); }
.area-demo-heading { max-width: 920px; }
.area-demo-heading > p { margin: 0 0 7px; color: var(--purple); font-size: 14px; font-weight: 650; }
.area-demo-heading h1 { margin: 0; font-size: clamp(27px, 4vw, 42px); line-height: 1.25; letter-spacing: -.025em; }
.area-demo-heading > span { display: block; margin-top: 10px; color: var(--ink-muted); font-size: 14px; line-height: 1.75; }
.area-demo-heading strong { color: var(--ink); }
.area-element-actions button { padding: 8px 13px; border: 1px solid var(--border); border-radius: 5px; background: var(--surface); color: var(--ink-muted); cursor: pointer; }
.area-element-actions button.is-primary { border-color: var(--purple); background: var(--purple-light); color: var(--purple-dark); }
.area-element-actions button:focus-visible { outline: 2px solid var(--purple); outline-offset: 2px; }
.area-element-actions { display: flex; gap: 6px; padding-bottom: 3px; }
.area-element-actions button:disabled { cursor: default; opacity: .58; }
.area-slice-control { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)) auto; gap: 24px; align-items: end; margin: 24px 0 12px; padding: 15px 0 13px; border-block: 1px solid var(--border); }
.area-slice-control output { color: var(--purple-dark); }
.demo-shortcuts { display: flex; align-items: center; justify-content: flex-end; gap: 5px; margin-bottom: 12px; padding-bottom: 3px; }
.demo-shortcuts > span { margin-right: 3px; color: var(--ink-muted); font-size: 12px; }
.demo-shortcuts button { min-width: 42px; padding: 7px 11px; border: 1px solid var(--border); border-radius: 5px; background: var(--surface); color: var(--ink-muted); cursor: pointer; }
.demo-shortcuts button.is-active { border-color: var(--purple); background: var(--purple-light); color: var(--purple-dark); }
.area-demo-layout { display: grid; grid-template-columns: minmax(0, 1.65fr) minmax(260px, .7fr); gap: 24px; align-items: center; }
.area-plot { min-width: 0; }
.area-plot svg { display: block; width: 100%; height: auto; }
.area-frame { fill: var(--surface); stroke: var(--border); }
.area-axes line { stroke: var(--ink-subtle); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.area-axes text, .area-labels text { fill: var(--ink-muted); font-family: "KaTeX_Main", Georgia, serif; font-size: 18px; }
.area-curve { fill: none; stroke-width: 2.2; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.area-curve.is-line { stroke: var(--purple-dark); }
.area-curve.is-parabola { stroke: var(--purple); }
.area-labels .is-line { fill: var(--purple-dark); }
.area-labels .is-parabola { fill: var(--purple); }
.area-current-slice { stroke: var(--purple); stroke-width: 4; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.area-current-slice.is-element { stroke: var(--purple-dark); stroke-width: 3; }
.area-true-strip { fill: var(--purple); fill-opacity: .13; stroke: var(--purple); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.area-approximation-rectangle { fill: var(--purple-light); fill-opacity: .5; stroke: var(--purple-dark); stroke-width: 2; stroke-dasharray: 8 6; vector-effect: non-scaling-stroke; }
.area-width-guide,
.area-width-tick { stroke: var(--ink-muted); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.area-width-label { fill: var(--ink-muted); font-family: "KaTeX_Main", Georgia, serif; font-size: 18px; }
.area-slice-point { stroke: var(--surface); stroke-width: 3; vector-effect: non-scaling-stroke; }
.area-slice-point.is-top { fill: var(--purple); }
.area-slice-point.is-bottom { fill: var(--purple); }
.area-slice-point.is-bottom.from-line { fill: var(--purple-dark); }
.area-slice-point.is-bottom.at-switch { fill: var(--ink); }
.area-intersection { fill: var(--surface); stroke: var(--ink); stroke-width: 2.5; vector-effect: non-scaling-stroke; }
.area-legend { display: flex; min-height: 28px; flex-wrap: wrap; justify-content: center; gap: 10px 20px; color: var(--ink-muted); font-size: 12px; }
.area-legend span { display: inline-flex; align-items: center; gap: 7px; }
.area-key { width: 24px; height: 8px; }
.area-key.is-line { border-top: 3px solid var(--purple-dark); }
.area-key.is-parabola { border-top: 3px solid var(--purple); }
.area-key.is-slice { border-top: 4px solid var(--purple); }
.area-key.is-true-strip { border: 1px solid var(--purple); background: var(--purple-light); }
.area-key.is-rectangle { border: 2px dashed var(--purple-dark); background: transparent; }
.area-boundary-panel { overflow: hidden; border: 1px solid var(--border); border-radius: 8px; background: var(--surface); }
.area-panel-kicker { display: block; padding: 12px 15px; border-bottom: 1px solid var(--border); color: var(--ink-muted); font-size: 12px; font-weight: 700; }
.area-boundary-row { position: relative; display: grid; grid-template-columns: 1fr auto; gap: 5px 16px; padding: 15px; }
.area-boundary-row + .area-boundary-row { border-top: 1px solid var(--border); }
.area-boundary-row::before { position: absolute; top: 0; bottom: 0; left: 0; width: 4px; background: var(--purple); content: ""; }
.area-boundary-row.from-line::before { background: var(--purple-dark); }
.area-boundary-row > span { color: var(--ink-muted); font-size: 11px; }
.area-boundary-row b { color: var(--ink); font-weight: 650; }
.area-boundary-row strong { color: var(--ink); font-size: 24px; font-variant-numeric: tabular-nums; }
.area-boundary-row :deep(.math-formula) { grid-column: 1 / -1; color: var(--ink); font-size: 15px; }
.area-slice-metrics { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--border); background: var(--surface-soft, var(--surface)); }
.area-slice-metrics > div { min-width: 0; padding: 13px 10px; text-align: center; }
.area-slice-metrics > div + div { border-left: 1px solid var(--border); }
.area-slice-metrics span { display: block; color: var(--ink-muted); font-size: 11px; line-height: 1.4; }
.area-slice-metrics strong { display: block; margin-top: 4px; color: var(--purple-dark); font-size: 20px; font-variant-numeric: tabular-nums; }
.area-switch-note { margin: 0; padding: 13px 15px; border-top: 1px solid var(--border); color: var(--purple-dark); font-size: 12px; line-height: 1.65; }
.area-active-formula { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 22px; align-items: center; margin-top: 16px; padding-block: 13px; border-block: 1px solid var(--border); }
.area-active-formula > span { color: var(--ink-muted); font-size: 12px; font-weight: 650; }
.area-active-formula :deep(.katex-display) { margin: 0; text-align: left; }
.area-element-limit { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(220px, .8fr); gap: 20px; align-items: center; margin-top: 18px; padding: 15px 18px; border: 1px solid var(--border); border-radius: 8px; }
.area-element-limit :deep(.katex-display) { overflow-x: auto; margin: 0; text-align: left; }
.area-element-limit p { margin: 0; color: var(--ink-muted); font-size: 12px; line-height: 1.65; }
.area-integral-summary { display: grid; grid-template-columns: 1.35fr 1fr; gap: 0; margin-top: 18px; border: 1px solid var(--border); border-radius: 8px; }
.area-integral-summary > div { min-width: 0; padding: 15px 18px; }
.area-integral-summary > div + div { border-left: 1px solid var(--border); }
.area-integral-summary span { display: block; margin-bottom: 6px; color: var(--ink-muted); font-size: 11px; font-weight: 650; }
.area-integral-summary :deep(.katex-display) { overflow-x: auto; margin: 0; padding-block: 5px; text-align: left; }

@media (max-width: 820px) {
  .area-demo-layout, .area-integral-summary, .area-element-limit { grid-template-columns: 1fr; }
  .area-integral-summary > div + div { border-top: 1px solid var(--border); border-left: 0; }
  .area-slice-control { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .area-element-actions { grid-column: 1 / -1; justify-content: flex-end; }
}

@media (max-width: 620px) {
  .area-slice-control { grid-template-columns: 1fr; gap: 8px; }
  .area-element-actions { grid-column: auto; justify-content: center; }
  .demo-shortcuts { justify-content: center; }
  .area-slice-metrics { grid-template-columns: 1fr; }
  .area-slice-metrics > div + div { border-top: 1px solid var(--border); border-left: 0; }
  .area-active-formula { grid-template-columns: 1fr; gap: 6px; }
}
</style>
