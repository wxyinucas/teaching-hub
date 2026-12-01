<script setup>
import { computed, ref } from 'vue'
import MathFormula from '../MathFormula.vue'
import {
  buildQuarterCircleLocalApproximation,
  quarterCircleValue,
} from '../../lib/definiteIntegral.js'

const interval = { start: 0.28, end: 0.72 }
const samplePercent = ref(50)
const approximation = computed(() => buildQuarterCircleLocalApproximation({
  ...interval,
  sampleRatio: samplePercent.value / 100,
}))

const chart = {
  width: 960,
  height: 520,
  left: 78,
  right: 922,
  top: 38,
  bottom: 438,
  maxY: 1.04,
}

const plotX = (value) => (
  chart.left
  + ((value - interval.start) / (interval.end - interval.start)) * (chart.right - chart.left)
)
const plotY = (value) => (
  chart.bottom
  - (value / chart.maxY) * (chart.bottom - chart.top)
)

const curvePoints = computed(() => Array.from({ length: 181 }, (_, index) => {
  const x = interval.start + ((interval.end - interval.start) * index) / 180
  return [plotX(x), plotY(quarterCircleValue(x))]
}))
const curvePath = computed(() => curvePoints.value
  .map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`)
  .join(' '))
const trueAreaPath = computed(() => (
  `M ${chart.left} ${chart.bottom} L ${curvePoints.value.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(' L ')} L ${chart.right} ${chart.bottom} Z`
))

const sampleRectangle = computed(() => ({
  y: plotY(approximation.value.sampleValue),
  height: chart.bottom - plotY(approximation.value.sampleValue),
}))
const lowerRectangle = computed(() => ({
  y: plotY(approximation.value.endValue),
  height: chart.bottom - plotY(approximation.value.endValue),
}))
const upperRectangle = computed(() => ({
  y: plotY(approximation.value.startValue),
  height: chart.bottom - plotY(approximation.value.startValue),
}))
const estimateStatus = computed(() => {
  const difference = approximation.value.sample - approximation.value.trueArea
  if (Math.abs(difference) < 0.00005) return '几乎等于真实窄区域面积'
  return difference > 0 ? '高于真实窄区域面积' : '低于真实窄区域面积'
})

function format(value) {
  return value.toFixed(4)
}
</script>

<template>
  <section class="local-riemann-microscope-demo">
    <header class="integral-demo-heading">
      <p>局部显微镜 · 暂时只看一个小区间</p>
      <h1>代表点任取，局部矩形会怎样改变</h1>
      <span>固定小区间与矩形宽度，只移动代表点。观察变化的是矩形高度和局部估计，不变的是上下估计给出的共同边界。</span>
    </header>

    <div class="local-control">
      <label for="local-riemann-sample">
        <span>代表点在小区间内的位置</span>
        <output for="local-riemann-sample">ξᵢ = {{ format(approximation.samplePoint) }}</output>
      </label>
      <input
        id="local-riemann-sample"
        v-model.number="samplePercent"
        data-action="local-sample"
        type="range"
        min="0"
        max="100"
        step="1"
      >
      <div class="local-control-labels" aria-hidden="true">
        <span>左端点</span>
        <span>在区间内任取</span>
        <span>右端点</span>
      </div>
    </div>

    <div class="local-plot">
      <svg
        :viewBox="`0 0 ${chart.width} ${chart.height}`"
        role="img"
        aria-labelledby="local-riemann-title local-riemann-description"
      >
        <title id="local-riemann-title">一个小区间内的任取矩形</title>
        <desc id="local-riemann-description">
          小区间固定为 {{ format(interval.start) }} 到 {{ format(interval.end) }}。代表点为 {{ format(approximation.samplePoint) }}，对应矩形面积为 {{ format(approximation.sample) }}，当前{{ estimateStatus }}。
        </desc>

        <path class="local-true-area" :d="trueAreaPath" />
        <rect
          class="local-upper-rectangle"
          :x="chart.left"
          :y="upperRectangle.y"
          :width="chart.right - chart.left"
          :height="upperRectangle.height"
        />
        <rect
          class="local-lower-rectangle"
          :x="chart.left"
          :y="lowerRectangle.y"
          :width="chart.right - chart.left"
          :height="lowerRectangle.height"
        />
        <rect
          class="local-sample-rectangle"
          :x="chart.left"
          :y="sampleRectangle.y"
          :width="chart.right - chart.left"
          :height="sampleRectangle.height"
        />

        <line class="local-axis" :x1="chart.left - 12" :x2="chart.right + 12" :y1="chart.bottom" :y2="chart.bottom" />
        <line class="local-boundary" :x1="chart.left" :x2="chart.left" :y1="chart.top" :y2="chart.bottom" />
        <line class="local-boundary" :x1="chart.right" :x2="chart.right" :y1="chart.top" :y2="chart.bottom" />
        <line
          class="local-sample-guide"
          :x1="plotX(approximation.samplePoint)"
          :x2="plotX(approximation.samplePoint)"
          :y1="plotY(approximation.sampleValue)"
          :y2="chart.bottom"
        />
        <path class="local-function-curve" :d="curvePath" />
        <circle
          class="local-sample-point"
          :cx="plotX(approximation.samplePoint)"
          :cy="plotY(approximation.sampleValue)"
          r="7"
        />

        <g class="local-axis-labels" aria-hidden="true">
          <text :x="chart.left" :y="chart.bottom + 34" text-anchor="middle">xᵢ₋₁</text>
          <text
            v-if="samplePercent > 8 && samplePercent < 92"
            :x="plotX(approximation.samplePoint)"
            :y="chart.bottom + 34"
            text-anchor="middle"
          >ξᵢ</text>
          <text :x="chart.right" :y="chart.bottom + 34" text-anchor="middle">xᵢ</text>
          <text :x="chart.left - 18" :y="upperRectangle.y + 5" text-anchor="end">Mᵢ</text>
          <text :x="chart.left - 18" :y="lowerRectangle.y + 5" text-anchor="end">mᵢ</text>
        </g>
      </svg>
    </div>

    <div class="local-legend" aria-label="局部矩形图例">
      <span><i class="local-key is-area"></i>真实窄区域</span>
      <span><i class="local-key is-lower"></i>最低矩形</span>
      <span><i class="local-key is-sample"></i>任取矩形</span>
      <span><i class="local-key is-upper"></i>最高矩形</span>
    </div>

    <div class="local-readouts tabular-nums" aria-live="polite">
      <div><span>小区间宽度 Δxᵢ</span><strong data-local-value="width">{{ format(approximation.width) }}</strong></div>
      <div><span>任取矩形面积</span><strong data-local-value="sample">{{ format(approximation.sample) }}</strong></div>
      <div><span>与真实窄区域比较</span><strong data-local-value="status">{{ estimateStatus }}</strong></div>
    </div>

    <div class="local-conclusion">
      <div class="local-formulas">
        <MathFormula tex="m_i\Delta x_i\leq\Delta A_i\leq M_i\Delta x_i" display />
        <MathFormula tex="m_i\Delta x_i\leq f(\xi_i)\Delta x_i\leq M_i\Delta x_i" display />
      </div>
      <p>
        真实窄区域与任取矩形都被同一对上下估计夹住；二者之间没有固定的大小关系。
        本视图只回答“任取改变什么”，所有小区间怎样一起变细留到全局视图。
      </p>
    </div>
  </section>
</template>

<style scoped>
.local-riemann-microscope-demo { color: var(--ink); }
.integral-demo-heading { max-width: 900px; }
.integral-demo-heading p { margin: 0 0 7px; color: var(--purple); font-size: 14px; font-weight: 650; }
.integral-demo-heading h1 { margin: 0; font-size: clamp(27px, 4vw, 42px); line-height: 1.25; letter-spacing: -.025em; }
.integral-demo-heading span { display: block; margin-top: 10px; color: var(--ink-muted); font-size: 14px; line-height: 1.75; }
.local-control { margin: 25px 0 8px; padding: 15px 0 13px; border-block: 1px solid var(--border); }
.local-control label { display: flex; align-items: baseline; justify-content: space-between; gap: 18px; margin-bottom: 8px; color: var(--ink-muted); font-size: 12px; font-weight: 650; }
.local-control output { color: var(--purple-dark); font-size: 18px; font-variant-numeric: tabular-nums; }
.local-control input { width: 100%; min-height: 34px; margin: 0; accent-color: var(--purple); }
.local-control-labels { display: flex; justify-content: space-between; color: var(--ink-subtle); font-size: 11px; }
.local-plot svg { display: block; width: 100%; height: auto; }
.local-true-area { fill: var(--surface-strong, var(--border)); fill-opacity: .55; stroke: none; }
.local-upper-rectangle { fill: none; stroke: var(--ink-muted); stroke-width: 2.4; stroke-dasharray: 10 7; vector-effect: non-scaling-stroke; }
.local-lower-rectangle { fill: var(--purple-light); fill-opacity: .6; stroke: var(--purple-dark); stroke-width: 2.2; vector-effect: non-scaling-stroke; }
.local-sample-rectangle { fill: var(--purple-border); fill-opacity: .42; stroke: var(--purple); stroke-width: 2.6; vector-effect: non-scaling-stroke; }
.local-axis { stroke: var(--ink-subtle); stroke-width: 1.6; vector-effect: non-scaling-stroke; }
.local-boundary { stroke: var(--border); stroke-width: 1.4; vector-effect: non-scaling-stroke; }
.local-sample-guide { stroke: var(--purple-dark); stroke-width: 1.8; stroke-dasharray: 6 5; vector-effect: non-scaling-stroke; }
.local-function-curve { fill: none; stroke: var(--ink); stroke-width: 3.2; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.local-sample-point { fill: var(--surface); stroke: var(--purple-dark); stroke-width: 3; vector-effect: non-scaling-stroke; }
.local-axis-labels text { fill: var(--ink-muted); font-family: "KaTeX_Main", Georgia, serif; font-size: 18px; }
.local-legend { display: flex; min-height: 28px; flex-wrap: wrap; justify-content: center; gap: 10px 24px; margin: 0 0 14px; color: var(--ink-muted); font-size: 12px; }
.local-legend span { display: inline-flex; align-items: center; gap: 7px; }
.local-key { width: 26px; height: 9px; }
.local-key.is-area { background: var(--surface-strong, var(--border)); }
.local-key.is-lower { background: var(--purple-light); border-block: 2px solid var(--purple-dark); }
.local-key.is-sample { background: var(--purple-border); border-block: 2px solid var(--purple); }
.local-key.is-upper { border-block: 2px dashed var(--ink-muted); }
.local-readouts { display: grid; grid-template-columns: .8fr 1fr 1.4fr; border-block: 1px solid var(--border); }
.local-readouts > div { min-width: 0; padding: 12px 16px; }
.local-readouts > div + div { border-left: 1px solid var(--border); }
.local-readouts span { display: block; margin-bottom: 3px; color: var(--ink-muted); font-size: 11px; }
.local-readouts strong { color: var(--purple-dark); font-size: clamp(16px, 2.2vw, 22px); font-weight: 650; }
.local-conclusion { display: grid; grid-template-columns: minmax(360px, 1.1fr) minmax(0, .9fr); gap: 26px; align-items: center; margin-top: 18px; }
.local-formulas { display: grid; gap: 8px; }
.local-formulas :deep(.katex-display) { margin: 0; text-align: left; }
.local-conclusion p { margin: 0; color: var(--ink-muted); font-size: 14px; line-height: 1.75; }
@media (max-width: 760px) {
  .local-readouts, .local-conclusion { grid-template-columns: 1fr; }
  .local-readouts > div + div { border-top: 1px solid var(--border); border-left: 0; }
}
</style>
