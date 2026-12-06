<script setup>
import { computed, ref } from 'vue'
import MathFormula from '../MathFormula.vue'
import {
  GOLDEN_ALPHA as alpha,
  GOLDEN_BETA as beta,
  boundedAreaVerticalSlice,
} from '../../lib/definiteIntegral.js'

const sliceX = ref(0)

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
const activeCase = computed(() => (
  sliceX.value <= alpha
    ? String.raw`-1\leq a\leq\alpha:\quad \Delta A\approx 2\sqrt{a+1}\,\Delta x`
    : String.raw`\alpha\leq a\leq\beta:\quad \Delta A\approx\bigl(\sqrt{a+1}-a\bigr)\Delta x`
))

const presets = [
  { label: '−1', value: -1 },
  { label: 'α', value: alpha },
  { label: '0', value: 0 },
  { label: 'β', value: beta },
]

function setSlice(value) {
  sliceX.value = value
}

function isCurrent(value) {
  return Math.abs(sliceX.value - value) < 0.008
}

function format(value, digits = 3) {
  if (Math.abs(value) < 10 ** (-(digits + 1))) return '0'
  return Number(value.toFixed(digits)).toString()
}
</script>

<template>
  <section class="bounded-area-slicing-demo">
    <header class="area-demo-heading">
      <p>竖切区域 · 边界不是从头到尾都由同一条曲线给出</p>
      <h1>一条铅直线怎样读出面积微元</h1>
      <span>
        移动 <strong>x=a</strong>。先看切片进入区域的位置，再观察下端点在
        <MathFormula tex="\alpha=(1-\sqrt5)/2" /> 处怎样从抛物线下支切换到直线。
      </span>
    </header>

    <div class="area-slice-control">
      <div class="demo-slider-control">
        <label for="bounded-area-slice">
          <span>移动铅直切片</span>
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
      <div class="demo-shortcuts" aria-label="代表切片位置">
        <button
          v-for="preset in presets"
          :key="preset.label"
          type="button"
          :class="{ 'is-active': isCurrent(preset.value) }"
          @click="setSlice(preset.value)"
        >{{ preset.label }}</button>
      </div>
    </div>

    <div class="area-demo-layout">
      <div class="area-plot">
        <svg
          :viewBox="`0 0 ${chart.width} ${chart.height}`"
          role="img"
          aria-labelledby="bounded-area-title bounded-area-description"
        >
          <title id="bounded-area-title">直线与抛物线围成区域的动态竖切</title>
          <desc id="bounded-area-description">
            当前竖线 x 等于 {{ format(sliceX) }}。上边界为抛物线上支 {{ format(topY) }}，下边界来自{{ lowerSource }}，值为 {{ format(bottomY) }}。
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
            <line
              class="area-current-slice"
              :x1="plotX(sliceX)"
              :x2="plotX(sliceX)"
              :y1="plotY(topY)"
              :y2="plotY(bottomY)"
            />
          </g>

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
            <text :x="plotX(alpha)" :y="plotY(alpha) + 30" text-anchor="middle">α</text>
            <text :x="plotX(beta)" :y="plotY(beta) - 14" text-anchor="middle">β</text>
          </g>
        </svg>

        <div class="area-legend" aria-label="曲线和区域图例">
          <span><i class="area-key is-line"></i>直线 y=x</span>
          <span><i class="area-key is-parabola"></i>抛物线 y²=x+1</span>
          <span><i class="area-key is-slice"></i>当前竖切</span>
        </div>
      </div>

      <aside class="area-boundary-panel" aria-live="polite">
        <span class="area-panel-kicker">当前切片 x=a</span>
        <div class="area-boundary-row is-top">
          <span>上边界 · 抛物线上支</span>
          <strong data-area-value="top">{{ format(topY) }}</strong>
          <MathFormula tex="y_{\mathrm{up}}=\sqrt{a+1}" />
        </div>
        <div class="area-boundary-row is-bottom" :class="{ 'from-line': !lowerComesFromParabola && !atSwitch }">
          <span>下边界 · <b data-area-lower-source>{{ lowerSource }}</b></span>
          <strong data-area-value="bottom">{{ format(bottomY) }}</strong>
          <MathFormula v-if="sliceX <= alpha" tex="y_{\mathrm{down}}=-\sqrt{a+1}" />
          <MathFormula v-else tex="y_{\mathrm{down}}=a" />
        </div>
        <div class="area-slice-length">
          <span>切片长度</span>
          <strong data-area-value="length">{{ format(sliceLength) }}</strong>
        </div>
        <p v-if="atSwitch" class="area-switch-note">在交点 α 处，两种下边界给出同一个值；越过这里以后，直线进入区域并成为下边界。</p>
      </aside>
    </div>

    <div class="area-active-formula">
      <span>当前局部贡献</span>
      <MathFormula :tex="activeCase" display />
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
.area-slice-control { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 24px; align-items: end; margin: 24px 0 12px; padding: 15px 0 13px; border-block: 1px solid var(--border); }
.area-slice-control output { color: var(--purple-dark); }
.demo-shortcuts { display: flex; gap: 5px; padding-bottom: 3px; }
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
.area-slice-length { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 14px 15px; border-top: 1px solid var(--border); background: var(--surface-soft, var(--surface)); }
.area-slice-length span { color: var(--ink-muted); font-size: 12px; }
.area-slice-length strong { color: var(--purple-dark); font-size: 22px; font-variant-numeric: tabular-nums; }
.area-switch-note { margin: 0; padding: 13px 15px; border-top: 1px solid var(--border); color: var(--purple-dark); font-size: 12px; line-height: 1.65; }
.area-active-formula { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 22px; align-items: center; margin-top: 16px; padding-block: 13px; border-block: 1px solid var(--border); }
.area-active-formula > span { color: var(--ink-muted); font-size: 12px; font-weight: 650; }
.area-active-formula :deep(.katex-display) { margin: 0; text-align: left; }
.area-integral-summary { display: grid; grid-template-columns: 1.35fr 1fr; gap: 0; margin-top: 18px; border: 1px solid var(--border); border-radius: 8px; }
.area-integral-summary > div { min-width: 0; padding: 15px 18px; }
.area-integral-summary > div + div { border-left: 1px solid var(--border); }
.area-integral-summary span { display: block; margin-bottom: 6px; color: var(--ink-muted); font-size: 11px; font-weight: 650; }
.area-integral-summary :deep(.katex-display) { overflow-x: auto; margin: 0; padding-block: 5px; text-align: left; }

@media (max-width: 820px) {
  .area-demo-layout, .area-integral-summary { grid-template-columns: 1fr; }
  .area-integral-summary > div + div { border-top: 1px solid var(--border); border-left: 0; }
}

@media (max-width: 620px) {
  .area-slice-control { grid-template-columns: 1fr; gap: 8px; }
  .demo-shortcuts { justify-content: center; }
  .area-active-formula { grid-template-columns: 1fr; gap: 6px; }
}
</style>
