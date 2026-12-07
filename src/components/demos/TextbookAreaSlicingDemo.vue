<script setup>
import { computed, ref } from 'vue'
import MathFormula from '../MathFormula.vue'

const mode = ref('horizontal')
const horizontalY = ref(1)
const verticalX = ref(4)

const chart = {
  width: 960,
  height: 600,
  left: 76,
  right: 914,
  top: 34,
  bottom: 530,
  minX: -0.75,
  maxX: 9.1,
  minY: -3,
  maxY: 5.25,
}

const plotX = (value) => chart.left
  + ((value - chart.minX) / (chart.maxX - chart.minX)) * (chart.right - chart.left)
const plotY = (value) => chart.bottom
  - ((value - chart.minY) / (chart.maxY - chart.minY)) * (chart.bottom - chart.top)

function sampleValues(start, end, count) {
  return Array.from({ length: count + 1 }, (_, index) => (
    start + ((end - start) * index) / count
  ))
}

function pathFromPoints(points, close = false) {
  const path = points
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${plotX(x).toFixed(2)} ${plotY(y).toFixed(2)}`)
    .join(' ')
  return close ? `${path} Z` : path
}

function format(value, digits = 3) {
  if (Math.abs(value) < 10 ** (-(digits + 1))) return '0'
  return Number(value.toFixed(digits)).toString()
}

const ySamples = sampleValues(chart.minY, chart.maxY, 260)
const parabolaPath = pathFromPoints(ySamples.map((y) => [y * y / 2, y]))
const linePath = pathFromPoints([
  [chart.minY + 4, chart.minY],
  [chart.maxY + 4, chart.maxY],
])

const regionSamples = sampleValues(-2, 4, 180)
const regionPath = pathFromPoints([
  ...regionSamples.map((y) => [y * y / 2, y]),
  ...[...regionSamples].reverse().map((y) => [y + 4, y]),
], true)

const horizontalLeft = computed(() => horizontalY.value ** 2 / 2)
const horizontalRight = computed(() => horizontalY.value + 4)
const horizontalLength = computed(() => horizontalRight.value - horizontalLeft.value)

const verticalTop = computed(() => Math.sqrt(2 * verticalX.value))
const verticalUsesParabolaBelow = computed(() => verticalX.value <= 2 + 0.002)
const verticalAtSwitch = computed(() => Math.abs(verticalX.value - 2) < 0.008)
const verticalBottom = computed(() => (
  verticalUsesParabolaBelow.value
    ? -Math.sqrt(2 * verticalX.value)
    : verticalX.value - 4
))
const verticalLength = computed(() => verticalTop.value - verticalBottom.value)

const scanValue = computed(() => (
  mode.value === 'horizontal' ? horizontalY.value : verticalX.value
))
const scanLength = computed(() => (
  mode.value === 'horizontal' ? horizontalLength.value : verticalLength.value
))
const currentFormula = computed(() => {
  if (mode.value === 'horizontal') {
    return String.raw`\Delta A\approx\left[(y+4)-\frac{y^2}{2}\right]\Delta y`
  }
  return verticalUsesParabolaBelow.value
    ? String.raw`0\leq x\leq2:\quad \Delta A\approx2\sqrt{2x}\,\Delta x`
    : String.raw`2\leq x\leq8:\quad \Delta A\approx\left[\sqrt{2x}-(x-4)\right]\Delta x`
})

function selectMode(value) {
  mode.value = value
}
</script>

<template>
  <section class="textbook-area-slicing-demo">
    <header class="textbook-area-heading">
      <p>教材第 184 页例 2 · 同一区域，两种扫描方向</p>
      <h1>切片方向改变，边界表达也会改变</h1>
      <span>区域由 <strong>y²=2x</strong> 与 <strong>y=x−4</strong> 围成。切换扫描方向，比较每条切片的两端由谁决定。</span>
    </header>

    <div class="scan-mode-switch" role="group" aria-label="选择扫描方向">
      <button
        type="button"
        data-scan-mode="horizontal"
        :class="{ 'is-active': mode === 'horizontal' }"
        :aria-pressed="mode === 'horizontal'"
        @click="selectMode('horizontal')"
      >平行 x 轴 · 水平扫描</button>
      <button
        type="button"
        data-scan-mode="vertical"
        :class="{ 'is-active': mode === 'vertical' }"
        :aria-pressed="mode === 'vertical'"
        @click="selectMode('vertical')"
      >平行 y 轴 · 竖直扫描</button>
    </div>

    <div class="scan-control">
      <div v-if="mode === 'horizontal'" class="demo-slider-control">
        <label for="textbook-horizontal-scan">
          <span>移动水平切片</span>
          <output for="textbook-horizontal-scan">y = {{ format(horizontalY) }}</output>
        </label>
        <input
          id="textbook-horizontal-scan"
          v-model.number="horizontalY"
          data-action="horizontal-scan"
          type="range"
          min="-2"
          max="4"
          step="0.01"
        >
      </div>
      <div v-else class="demo-slider-control">
        <label for="textbook-vertical-scan">
          <span>移动竖直切片</span>
          <output for="textbook-vertical-scan">x = {{ format(verticalX) }}</output>
        </label>
        <input
          id="textbook-vertical-scan"
          v-model.number="verticalX"
          data-action="vertical-scan"
          type="range"
          min="0"
          max="8"
          step="0.01"
        >
      </div>
      <div class="scan-range">
        <span>{{ mode === 'horizontal' ? '扫描范围' : '分段位置' }}</span>
        <MathFormula v-if="mode === 'horizontal'" tex="-2\leq y\leq4" />
        <MathFormula v-else tex="0\leq x\leq2\quad\big|\quad2\leq x\leq8" />
      </div>
    </div>

    <div class="textbook-area-layout">
      <div class="textbook-area-plot">
        <svg
          :viewBox="`0 0 ${chart.width} ${chart.height}`"
          role="img"
          aria-labelledby="textbook-area-title textbook-area-description"
        >
          <title id="textbook-area-title">抛物线与直线围成区域的横切和竖切</title>
          <desc id="textbook-area-description">
            当前采用{{ mode === 'horizontal' ? '水平' : '竖直' }}切片，位置为 {{ format(scanValue) }}，切片长度为 {{ format(scanLength) }}。
          </desc>
          <defs>
            <clipPath id="textbook-area-clip">
              <rect :x="chart.left" :y="chart.top" :width="chart.right - chart.left" :height="chart.bottom - chart.top" />
            </clipPath>
          </defs>

          <rect class="plot-frame" :x="chart.left" :y="chart.top" :width="chart.right - chart.left" :height="chart.bottom - chart.top" />
          <g class="plot-axes" aria-hidden="true">
            <line :x1="chart.left" :x2="chart.right" :y1="plotY(0)" :y2="plotY(0)" />
            <line :x1="plotX(0)" :x2="plotX(0)" :y1="chart.top" :y2="chart.bottom" />
            <text :x="chart.right - 8" :y="plotY(0) - 12" text-anchor="end">x</text>
            <text :x="plotX(0) + 12" :y="chart.top + 22">y</text>
          </g>

          <g clip-path="url(#textbook-area-clip)">
            <path data-area-mark="region" class="bounded-region" :d="regionPath" />
            <path class="boundary-curve is-parabola" :d="parabolaPath" />
            <path class="boundary-curve is-line" :d="linePath" />
            <line
              v-if="mode === 'horizontal'"
              data-area-mark="horizontal-slice"
              class="current-slice"
              :x1="plotX(horizontalLeft)"
              :x2="plotX(horizontalRight)"
              :y1="plotY(horizontalY)"
              :y2="plotY(horizontalY)"
            />
            <line
              v-else
              data-area-mark="vertical-slice"
              class="current-slice"
              :x1="plotX(verticalX)"
              :x2="plotX(verticalX)"
              :y1="plotY(verticalTop)"
              :y2="plotY(verticalBottom)"
            />
          </g>

          <template v-if="mode === 'horizontal'">
            <circle class="slice-point is-left" :cx="plotX(horizontalLeft)" :cy="plotY(horizontalY)" r="8" />
            <circle class="slice-point is-right" :cx="plotX(horizontalRight)" :cy="plotY(horizontalY)" r="8" />
            <text class="slice-label" :x="plotX(horizontalLeft) - 12" :y="plotY(horizontalY) - 13" text-anchor="end">左</text>
            <text class="slice-label" :x="plotX(horizontalRight) + 12" :y="plotY(horizontalY) - 13">右</text>
          </template>
          <template v-else>
            <circle class="slice-point is-top" :cx="plotX(verticalX)" :cy="plotY(verticalTop)" r="8" />
            <circle class="slice-point is-bottom" :class="{ 'from-line': !verticalUsesParabolaBelow }" :cx="plotX(verticalX)" :cy="plotY(verticalBottom)" r="8" />
            <text class="slice-label" :x="plotX(verticalX) + 12" :y="plotY(verticalTop) - 13">上</text>
            <text class="slice-label" :x="plotX(verticalX) + 12" :y="plotY(verticalBottom) + 25">下</text>
            <line class="split-guide" :x1="plotX(2)" :x2="plotX(2)" :y1="plotY(-2)" :y2="plotY(2)" />
            <text class="split-label" :x="plotX(2)" :y="plotY(-2) + 29" text-anchor="middle">x=2</text>
          </template>

          <g class="curve-labels" aria-hidden="true">
            <text class="is-parabola" :x="plotX(1.35)" :y="plotY(2.2)">y²=2x</text>
            <text class="is-line" :x="plotX(6.2)" :y="plotY(2.2)">y=x−4</text>
            <circle class="intersection" :cx="plotX(2)" :cy="plotY(-2)" r="5" />
            <circle class="intersection" :cx="plotX(8)" :cy="plotY(4)" r="5" />
          </g>
        </svg>

        <div class="plot-legend" aria-label="图形图例">
          <span><i class="legend-key is-region"></i>目标区域</span>
          <span><i class="legend-key is-parabola"></i>抛物线</span>
          <span><i class="legend-key is-line"></i>直线</span>
          <span><i class="legend-key is-slice"></i>当前切片</span>
        </div>
      </div>

      <aside class="boundary-panel">
        <span class="panel-kicker">{{ mode === 'horizontal' ? `当前 y=${format(horizontalY)}` : `当前 x=${format(verticalX)}` }}</span>
        <template v-if="mode === 'horizontal'">
          <div class="boundary-row is-first">
            <span>左边界 · 抛物线</span>
            <strong data-textbook-value="left">{{ format(horizontalLeft) }}</strong>
            <MathFormula tex="x_{\mathrm{left}}=y^2/2" />
          </div>
          <div class="boundary-row is-second from-line">
            <span>右边界 · 直线</span>
            <strong data-textbook-value="right">{{ format(horizontalRight) }}</strong>
            <MathFormula tex="x_{\mathrm{right}}=y+4" />
          </div>
        </template>
        <template v-else>
          <div class="boundary-row is-first">
            <span>上边界 · 抛物线上支</span>
            <strong data-textbook-value="top">{{ format(verticalTop) }}</strong>
            <MathFormula tex="y_{\mathrm{top}}=\sqrt{2x}" />
          </div>
          <div class="boundary-row is-second" :class="{ 'from-line': !verticalUsesParabolaBelow }">
            <span>下边界 · <b data-textbook-lower-source>{{ verticalUsesParabolaBelow ? '抛物线下支' : '直线' }}</b></span>
            <strong data-textbook-value="bottom">{{ format(verticalBottom) }}</strong>
            <MathFormula v-if="verticalUsesParabolaBelow" tex="y_{\mathrm{bottom}}=-\sqrt{2x}" />
            <MathFormula v-else tex="y_{\mathrm{bottom}}=x-4" />
          </div>
        </template>
        <div class="slice-length">
          <span>当前切片长度</span>
          <strong data-textbook-value="length">{{ format(scanLength) }}</strong>
        </div>
        <p v-if="mode === 'horizontal'" class="panel-note">从 y=−2 到 y=4，左右边界始终不变。</p>
        <p v-else-if="verticalAtSwitch" class="panel-note">在 x=2 处，直线进入区域，下边界开始换人。</p>
        <p v-else class="panel-note">竖直扫描时，下边界在 x=2 处发生切换。</p>
      </aside>
    </div>

    <div class="active-formula">
      <span>当前局部面积</span>
      <MathFormula :tex="currentFormula" display />
    </div>

    <div class="integral-comparison">
      <div :class="{ 'is-active': mode === 'horizontal' }">
        <span>水平切片 · 一个积分</span>
        <MathFormula tex="A=\int_{-2}^{4}\left[(y+4)-\frac{y^2}{2}\right]dy" display />
      </div>
      <div :class="{ 'is-active': mode === 'vertical' }">
        <span>竖直切片 · 两段积分</span>
        <MathFormula tex="A=\int_0^2 2\sqrt{2x}\,dx+\int_2^8\left[\sqrt{2x}-(x-4)\right]dx" display />
      </div>
    </div>
  </section>
</template>

<style scoped>
.textbook-area-slicing-demo { color: var(--ink); }
.textbook-area-heading { max-width: 920px; }
.textbook-area-heading > p { margin: 0 0 7px; color: var(--purple); font-size: 14px; font-weight: 650; }
.textbook-area-heading h1 { margin: 0; font-size: clamp(27px, 4vw, 42px); line-height: 1.25; letter-spacing: -.025em; }
.textbook-area-heading > span { display: block; margin-top: 10px; color: var(--ink-muted); font-size: 14px; line-height: 1.75; }
.textbook-area-heading strong { color: var(--ink); }
.scan-mode-switch { display: inline-flex; flex-wrap: wrap; gap: 5px; margin-top: 18px; }
.scan-mode-switch button { padding: 8px 13px; border: 1px solid var(--border); border-radius: 5px; background: var(--surface); color: var(--ink-muted); cursor: pointer; }
.scan-mode-switch button.is-active { border-color: var(--purple); background: var(--purple-light); color: var(--purple-dark); }
.scan-mode-switch button:focus-visible { outline: 2px solid var(--purple); outline-offset: 2px; }
.scan-control { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 24px; align-items: end; margin: 24px 0 16px; padding: 15px 0 13px; border-block: 1px solid var(--border); }
.scan-control output { color: var(--purple-dark); }
.scan-range { min-width: 210px; padding-bottom: 3px; }
.scan-range > span { display: block; margin-bottom: 5px; color: var(--ink-muted); font-size: 11px; }
.scan-range :deep(.math-formula) { color: var(--ink); font-size: 14px; }
.textbook-area-layout { display: grid; grid-template-columns: minmax(0, 1.65fr) minmax(260px, .7fr); gap: 24px; align-items: center; }
.textbook-area-plot { min-width: 0; }
.textbook-area-plot svg { display: block; width: 100%; height: auto; }
.plot-frame { fill: var(--surface); stroke: var(--border); }
.plot-axes line { stroke: var(--ink-subtle); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.plot-axes text, .curve-labels text, .slice-label, .split-label { fill: var(--ink-muted); font-family: "KaTeX_Main", Georgia, serif; font-size: 18px; }
.bounded-region { fill: var(--purple); fill-opacity: .1; stroke: none; }
.boundary-curve { fill: none; stroke-width: 2.2; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.boundary-curve.is-parabola { stroke: var(--purple); }
.boundary-curve.is-line { stroke: var(--purple-dark); }
.curve-labels .is-parabola { fill: var(--purple); }
.curve-labels .is-line { fill: var(--purple-dark); }
.current-slice { stroke: var(--purple-dark); stroke-width: 5; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.slice-point { stroke: var(--surface); stroke-width: 3; vector-effect: non-scaling-stroke; }
.slice-point.is-left, .slice-point.is-top { fill: var(--purple); }
.slice-point.is-right, .slice-point.is-bottom.from-line { fill: var(--purple-dark); }
.slice-point.is-bottom { fill: var(--purple); }
.intersection { fill: var(--surface); stroke: var(--ink); stroke-width: 2.5; vector-effect: non-scaling-stroke; }
.split-guide { stroke: var(--ink-muted); stroke-width: 1.5; stroke-dasharray: 6 5; vector-effect: non-scaling-stroke; }
.plot-legend { display: flex; min-height: 28px; flex-wrap: wrap; justify-content: center; gap: 10px 20px; color: var(--ink-muted); font-size: 12px; }
.plot-legend span { display: inline-flex; align-items: center; gap: 7px; }
.legend-key { width: 24px; height: 8px; }
.legend-key.is-region { border: 1px solid var(--purple); background: var(--purple-light); }
.legend-key.is-parabola { border-top: 3px solid var(--purple); }
.legend-key.is-line { border-top: 3px solid var(--purple-dark); }
.legend-key.is-slice { border-top: 5px solid var(--purple-dark); }
.boundary-panel { overflow: hidden; border: 1px solid var(--border); border-radius: 8px; background: var(--surface); }
.panel-kicker { display: block; padding: 12px 15px; border-bottom: 1px solid var(--border); color: var(--ink-muted); font-size: 12px; font-weight: 700; }
.boundary-row { position: relative; display: grid; grid-template-columns: 1fr auto; gap: 5px 16px; padding: 15px; }
.boundary-row + .boundary-row { border-top: 1px solid var(--border); }
.boundary-row::before { position: absolute; inset: 0 auto 0 0; width: 4px; background: var(--purple); content: ""; }
.boundary-row.from-line::before { background: var(--purple-dark); }
.boundary-row > span { color: var(--ink-muted); font-size: 11px; }
.boundary-row b { color: var(--ink); font-weight: 650; }
.boundary-row strong { color: var(--ink); font-size: 24px; font-variant-numeric: tabular-nums; }
.boundary-row :deep(.math-formula) { grid-column: 1 / -1; color: var(--ink); font-size: 15px; }
.slice-length { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 14px 15px; border-top: 1px solid var(--border); background: var(--surface-soft, var(--surface)); }
.slice-length span { color: var(--ink-muted); font-size: 12px; }
.slice-length strong { color: var(--purple-dark); font-size: 22px; font-variant-numeric: tabular-nums; }
.panel-note { margin: 0; padding: 13px 15px; border-top: 1px solid var(--border); color: var(--purple-dark); font-size: 12px; line-height: 1.65; }
.active-formula { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 22px; align-items: center; margin-top: 16px; padding-block: 13px; border-block: 1px solid var(--border); }
.active-formula > span { color: var(--ink-muted); font-size: 12px; font-weight: 650; }
.active-formula :deep(.katex-display) { margin: 0; text-align: left; }
.integral-comparison { display: grid; grid-template-columns: 1fr 1.35fr; gap: 0; margin-top: 18px; border: 1px solid var(--border); border-radius: 8px; }
.integral-comparison > div { min-width: 0; padding: 15px 18px; opacity: .6; }
.integral-comparison > div.is-active { background: var(--purple-light); opacity: 1; }
.integral-comparison > div + div { border-left: 1px solid var(--border); }
.integral-comparison span { display: block; margin-bottom: 6px; color: var(--ink-muted); font-size: 11px; font-weight: 650; }
.integral-comparison :deep(.katex-display) { overflow-x: auto; margin: 0; padding-block: 5px; text-align: left; }

@media (max-width: 820px) {
  .textbook-area-layout, .integral-comparison { grid-template-columns: 1fr; }
  .integral-comparison > div + div { border-top: 1px solid var(--border); border-left: 0; }
}

@media (max-width: 620px) {
  .scan-control, .active-formula { grid-template-columns: 1fr; gap: 8px; }
  .scan-range { min-width: 0; }
}
</style>
