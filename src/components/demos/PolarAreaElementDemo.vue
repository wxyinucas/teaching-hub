<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import MathFormula from '../MathFormula.vue'

const CARDIOID_SCALE = 1.6
const MIN_WIDTH = 0.02
const MAX_WIDTH = 0.7
const RESET_ANGLE = Number((Math.PI / 3).toFixed(3))
const RESET_WIDTH = 0.4

const angle = ref(RESET_ANGLE)
const angleWidth = ref(RESET_WIDTH)
const isCollapsing = ref(false)
let collapseFrame = null

const chart = {
  width: 720,
  height: 640,
  left: 70,
  right: 650,
  top: 30,
  bottom: 610,
  minX: -0.7,
  maxX: 3.9,
  minY: -2.3,
  maxY: 2.3,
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

function cardioidRadius(theta) {
  return CARDIOID_SCALE * (1 + Math.cos(theta))
}

function polarPoint(theta, radius = cardioidRadius(theta)) {
  return [radius * Math.cos(theta), radius * Math.sin(theta)]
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

const origin = [0, 0]
const curveAngles = sampleValues(0, 2 * Math.PI, 320)
const curvePoints = curveAngles.map((theta) => polarPoint(theta))
const curvePath = pathFromPoints(curvePoints, true)

const currentRadius = computed(() => cardioidRadius(angle.value))
const currentPoint = computed(() => polarPoint(angle.value, currentRadius.value))
const intervalStart = computed(() => angle.value - angleWidth.value / 2)
const intervalEnd = computed(() => angle.value + angleWidth.value / 2)
const wedgeAngles = computed(() => sampleValues(intervalStart.value, intervalEnd.value, 72))
const trueWedgePath = computed(() => pathFromPoints([
  origin,
  ...wedgeAngles.value.map((theta) => polarPoint(theta)),
  origin,
], true))
const sectorPath = computed(() => pathFromPoints([
  origin,
  ...wedgeAngles.value.map((theta) => polarPoint(theta, currentRadius.value)),
  origin,
], true))
const rayEnd = computed(() => polarPoint(angle.value, currentRadius.value))
const angleArcPath = computed(() => pathFromPoints(
  sampleValues(0, angle.value, Math.max(8, Math.ceil(angle.value / 0.08)))
    .map((theta) => polarPoint(theta, 0.45)),
))
const angleLabelPoint = computed(() => polarPoint(angle.value / 2, 0.66))
const approximateArea = computed(() => 0.5 * currentRadius.value ** 2 * angleWidth.value)
const coordinateFormula = computed(() => String.raw`(x,y)=\bigl(r\cos\theta,\,r\sin\theta\bigr)=\bigl(${format(currentPoint.value[0])},\,${format(currentPoint.value[1])}\bigr)`)
const areaFormula = computed(() => String.raw`\Delta A_{\mathrm{strip}}\approx\Delta A_{\mathrm{sector}}=\frac12r^2(\theta)\Delta\theta=\frac12\times${format(currentRadius.value)}^2\times${format(angleWidth.value)}=${format(approximateArea.value)}`)

function cancelCollapse() {
  if (collapseFrame !== null && typeof window !== 'undefined' && window.cancelAnimationFrame) {
    window.cancelAnimationFrame(collapseFrame)
  }
  collapseFrame = null
  isCollapsing.value = false
}

function resetDemo() {
  cancelCollapse()
  angle.value = RESET_ANGLE
  angleWidth.value = RESET_WIDTH
}

function playCollapse() {
  cancelCollapse()
  const from = angleWidth.value <= MIN_WIDTH + 0.002 ? RESET_WIDTH : angleWidth.value
  angleWidth.value = from

  if (typeof window === 'undefined') {
    angleWidth.value = MIN_WIDTH
    return
  }

  const requestFrame = window.requestAnimationFrame?.bind(window)
  if (!requestFrame || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    angleWidth.value = MIN_WIDTH
    return
  }

  const startedAt = window.performance?.now?.() ?? Date.now()
  const duration = 1700
  isCollapsing.value = true

  const tick = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration)
    const eased = 1 - ((1 - progress) ** 3)
    angleWidth.value = from + (MIN_WIDTH - from) * eased
    if (progress < 1) {
      collapseFrame = requestFrame(tick)
      return
    }
    angleWidth.value = MIN_WIDTH
    collapseFrame = null
    isCollapsing.value = false
  }

  collapseFrame = requestFrame(tick)
}

onBeforeUnmount(cancelCollapse)
</script>

<template>
  <section class="polar-area-element-demo">
    <header class="polar-demo-heading">
      <p>极坐标面积 · 用角度扫描区域</p>
      <h1>一个角度确定方向，一个半径找到边界</h1>
      <span>
        以心形线 <strong>r={{ CARDIOID_SCALE }}(1+cos θ)</strong> 为例。移动 θ 观察边界点，再让 Δθ 缩小，比较真实角度窄条与近似小扇形。
      </span>
    </header>

    <div class="polar-controls">
      <div class="demo-slider-control">
        <label for="polar-area-angle">
          <span>扫描角度</span>
          <output for="polar-area-angle">θ = {{ format(angle) }} rad</output>
        </label>
        <input
          id="polar-area-angle"
          v-model.number="angle"
          data-action="polar-angle"
          type="range"
          min="0"
          :max="2 * Math.PI"
          step="0.001"
        >
      </div>
      <div class="demo-slider-control">
        <label for="polar-area-width">
          <span>角度窄条宽度</span>
          <output for="polar-area-width">Δθ = {{ format(angleWidth) }} rad</output>
        </label>
        <input
          id="polar-area-width"
          v-model.number="angleWidth"
          data-action="polar-width"
          type="range"
          :min="MIN_WIDTH"
          :max="MAX_WIDTH"
          step="0.005"
          @input="cancelCollapse"
        >
      </div>
      <div class="polar-actions">
        <button
          type="button"
          class="is-primary"
          data-action="polar-play"
          :disabled="isCollapsing"
          @click="playCollapse"
        >{{ isCollapsing ? '正在收缩…' : '播放 Δθ → 0' }}</button>
        <button type="button" data-action="polar-reset" @click="resetDemo">重置</button>
      </div>
    </div>

    <div class="polar-demo-layout">
      <div class="polar-plot">
        <svg
          :viewBox="`0 0 ${chart.width} ${chart.height}`"
          role="img"
          aria-labelledby="polar-area-title polar-area-description"
        >
          <title id="polar-area-title">心形线的极坐标边界与面积元素</title>
          <desc id="polar-area-description">
            当前角度为 {{ format(angle) }} 弧度，半径为 {{ format(currentRadius) }}，角度窄条宽度为 {{ format(angleWidth) }} 弧度。真实窄条与近似扇形同时显示。
          </desc>
          <defs>
            <clipPath id="polar-area-clip">
              <rect :x="chart.left" :y="chart.top" :width="chart.right - chart.left" :height="chart.bottom - chart.top" />
            </clipPath>
          </defs>

          <rect class="polar-frame" :x="chart.left" :y="chart.top" :width="chart.right - chart.left" :height="chart.bottom - chart.top" />
          <g class="polar-axes" aria-hidden="true">
            <line :x1="chart.left" :x2="chart.right" :y1="plotY(0)" :y2="plotY(0)" />
            <line :x1="plotX(0)" :x2="plotX(0)" :y1="chart.top" :y2="chart.bottom" />
            <text :x="chart.right - 8" :y="plotY(0) - 12" text-anchor="end">x</text>
            <text :x="plotX(0) + 12" :y="chart.top + 22">y</text>
          </g>

          <g clip-path="url(#polar-area-clip)">
            <path class="polar-region" :d="curvePath" />
            <path
              data-polar-mark="true-wedge"
              class="polar-true-wedge"
              :d="trueWedgePath"
            />
            <path
              data-polar-mark="approx-sector"
              class="polar-approx-sector"
              :d="sectorPath"
            />
            <path class="polar-curve" :d="curvePath" />
            <line
              data-polar-mark="ray"
              class="polar-ray"
              :x1="plotX(0)"
              :y1="plotY(0)"
              :x2="plotX(rayEnd[0])"
              :y2="plotY(rayEnd[1])"
            />
            <path
              data-polar-mark="angle-arc"
              class="polar-angle-arc"
              :d="angleArcPath"
            />
          </g>

          <circle class="polar-origin" :cx="plotX(0)" :cy="plotY(0)" r="5" />
          <circle
            data-polar-mark="boundary-point"
            class="polar-boundary-point"
            :cx="plotX(currentPoint[0])"
            :cy="plotY(currentPoint[1])"
            r="8"
          />
          <g class="polar-labels" aria-hidden="true">
            <text :x="plotX(2.12)" :y="plotY(1.23)">r=1.6(1+cos θ)</text>
            <text :x="plotX(currentPoint[0]) + 13" :y="plotY(currentPoint[1]) - 13">P</text>
            <text :x="plotX(rayEnd[0] / 2) + 8" :y="plotY(rayEnd[1] / 2) - 8">r(θ)</text>
            <text :x="plotX(angleLabelPoint[0]) + 6" :y="plotY(angleLabelPoint[1]) - 6">θ</text>
            <text :x="plotX(0) + 12" :y="plotY(0) + 25">O</text>
          </g>
        </svg>

        <div class="polar-legend" aria-label="极坐标面积图例">
          <span><i class="polar-key is-region"></i>目标区域</span>
          <span><i class="polar-key is-true"></i>真实角度窄条</span>
          <span><i class="polar-key is-sector"></i>近似扇形</span>
          <span><i class="polar-key is-ray"></i>当前射线</span>
        </div>
      </div>

      <aside
        class="polar-panel"
        :aria-live="isCollapsing ? 'off' : 'polite'"
        aria-atomic="true"
      >
        <span class="polar-panel-kicker">当前极坐标 (r, θ)</span>
        <div class="polar-panel-row">
          <span>角度 θ</span>
          <strong>{{ format(angle) }}</strong>
          <small>{{ format(angle / Math.PI) }}π</small>
        </div>
        <div class="polar-panel-row">
          <span>边界半径 r(θ)</span>
          <strong data-polar-value="radius">{{ format(currentRadius) }}</strong>
          <MathFormula :tex="`r=${CARDIOID_SCALE}(1+\\cos\\theta)`" />
        </div>
        <div class="polar-coordinates">
          <div>
            <span>x=r cos θ</span>
            <strong data-polar-value="x">{{ format(currentPoint[0]) }}</strong>
          </div>
          <div>
            <span>y=r sin θ</span>
            <strong data-polar-value="y">{{ format(currentPoint[1]) }}</strong>
          </div>
        </div>
        <div class="polar-area-value">
          <span>近似扇形面积</span>
          <strong data-polar-value="area">{{ format(approximateArea) }}</strong>
        </div>
      </aside>
    </div>

    <div class="polar-formula-row">
      <span>边界点的直角坐标</span>
      <MathFormula :tex="coordinateFormula" display />
    </div>
    <div class="polar-formula-row">
      <span>用扇形近似真实窄条</span>
      <MathFormula :tex="areaFormula" display />
    </div>

    <div class="polar-limit">
      <MathFormula tex="\Delta\theta\to0:\qquad \Delta A_{\mathrm{strip}}\approx\Delta A_{\mathrm{sector}}=\frac12r^2(\theta)\Delta\theta\quad\longrightarrow\quad dA=\frac12r^2(\theta)\,d\theta" display />
      <p>这里变化的是角度；每个角度上的函数值 r(θ)，决定射线沿该方向走到哪里。</p>
    </div>
  </section>
</template>

<style scoped>
.polar-area-element-demo { color: var(--ink); }
.polar-demo-heading { max-width: 920px; }
.polar-demo-heading > p { margin: 0 0 7px; color: var(--purple); font-size: 14px; font-weight: 650; }
.polar-demo-heading h1 { margin: 0; font-size: clamp(27px, 4vw, 42px); line-height: 1.25; letter-spacing: -.025em; }
.polar-demo-heading > span { display: block; margin-top: 10px; color: var(--ink-muted); font-size: 14px; line-height: 1.75; }
.polar-demo-heading strong { color: var(--ink); }
.polar-controls { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)) auto; gap: 24px; align-items: end; margin: 24px 0 16px; padding: 15px 0 13px; border-block: 1px solid var(--border); }
.polar-controls output { color: var(--purple-dark); }
.polar-actions { display: flex; gap: 6px; padding-bottom: 3px; }
.polar-actions button { padding: 8px 13px; border: 1px solid var(--border); border-radius: 5px; background: var(--surface); color: var(--ink-muted); cursor: pointer; }
.polar-actions button.is-primary { border-color: var(--purple); background: var(--purple-light); color: var(--purple-dark); }
.polar-actions button:focus-visible { outline: 2px solid var(--purple); outline-offset: 2px; }
.polar-actions button:disabled { cursor: default; opacity: .58; }
.polar-demo-layout { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(260px, .72fr); gap: 24px; align-items: center; }
.polar-plot { min-width: 0; }
.polar-plot svg { display: block; width: 100%; height: auto; }
.polar-frame { fill: var(--surface); stroke: var(--border); }
.polar-axes line { stroke: var(--ink-subtle); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.polar-axes text, .polar-labels text { fill: var(--ink-muted); font-family: "KaTeX_Main", Georgia, serif; font-size: 18px; }
.polar-region { fill: var(--purple); fill-opacity: .07; stroke: none; }
.polar-curve { fill: none; stroke: var(--purple); stroke-width: 2.4; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.polar-true-wedge { fill: var(--purple); fill-opacity: .17; stroke: var(--purple); stroke-width: 1.4; vector-effect: non-scaling-stroke; }
.polar-approx-sector { fill: var(--purple-light); fill-opacity: .46; stroke: var(--purple-dark); stroke-width: 2; stroke-dasharray: 8 6; vector-effect: non-scaling-stroke; }
.polar-ray { stroke: var(--purple-dark); stroke-width: 3.5; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.polar-angle-arc { fill: none; stroke: var(--purple-dark); stroke-width: 2; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.polar-origin { fill: var(--ink); stroke: var(--surface); stroke-width: 3; vector-effect: non-scaling-stroke; }
.polar-boundary-point { fill: var(--purple); stroke: var(--surface); stroke-width: 3; vector-effect: non-scaling-stroke; }
.polar-legend { display: flex; min-height: 28px; flex-wrap: wrap; justify-content: center; gap: 10px 18px; color: var(--ink-muted); font-size: 12px; }
.polar-legend span { display: inline-flex; align-items: center; gap: 7px; }
.polar-key { width: 24px; height: 8px; }
.polar-key.is-region { border: 1px solid var(--purple); background: var(--purple-light); }
.polar-key.is-true { border: 1px solid var(--purple); background: var(--purple-light); }
.polar-key.is-sector { border: 2px dashed var(--purple-dark); background: transparent; }
.polar-key.is-ray { border-top: 4px solid var(--purple-dark); }
.polar-panel { overflow: hidden; border: 1px solid var(--border); border-radius: 8px; background: var(--surface); }
.polar-panel-kicker { display: block; padding: 12px 15px; border-bottom: 1px solid var(--border); color: var(--ink-muted); font-size: 12px; font-weight: 700; }
.polar-panel-row { display: grid; grid-template-columns: 1fr auto; gap: 5px 16px; padding: 15px; border-left: 4px solid var(--purple); }
.polar-panel-row + .polar-panel-row { border-top: 1px solid var(--border); }
.polar-panel-row > span { color: var(--ink-muted); font-size: 11px; }
.polar-panel-row strong { color: var(--ink); font-size: 24px; font-variant-numeric: tabular-nums; }
.polar-panel-row small { grid-column: 1 / -1; color: var(--ink-muted); font-size: 12px; }
.polar-panel-row :deep(.math-formula) { grid-column: 1 / -1; color: var(--ink); font-size: 15px; }
.polar-coordinates { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--border); }
.polar-coordinates > div { min-width: 0; padding: 13px 12px; text-align: center; }
.polar-coordinates > div + div { border-left: 1px solid var(--border); }
.polar-coordinates span { display: block; color: var(--ink-muted); font-size: 11px; }
.polar-coordinates strong { display: block; margin-top: 4px; color: var(--ink); font-size: 20px; font-variant-numeric: tabular-nums; }
.polar-area-value { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 14px 15px; border-top: 1px solid var(--border); background: var(--surface-soft, var(--surface)); }
.polar-area-value span { color: var(--ink-muted); font-size: 12px; }
.polar-area-value strong { color: var(--purple-dark); font-size: 22px; font-variant-numeric: tabular-nums; }
.polar-formula-row { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 22px; align-items: center; padding-block: 13px; border-bottom: 1px solid var(--border); }
.polar-formula-row:first-of-type { margin-top: 16px; border-top: 1px solid var(--border); }
.polar-formula-row > span { color: var(--ink-muted); font-size: 12px; font-weight: 650; }
.polar-formula-row :deep(.katex-display) { overflow-x: auto; margin: 0; text-align: left; }
.polar-limit { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(220px, .65fr); gap: 20px; align-items: center; margin-top: 18px; padding: 15px 18px; border: 1px solid var(--border); border-radius: 8px; }
.polar-limit :deep(.katex-display) { overflow-x: auto; margin: 0; text-align: left; }
.polar-limit p { margin: 0; color: var(--ink-muted); font-size: 12px; line-height: 1.65; }

@media (max-width: 820px) {
  .polar-demo-layout, .polar-limit { grid-template-columns: 1fr; }
  .polar-controls { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .polar-actions { grid-column: 1 / -1; justify-content: flex-end; }
}

@media (max-width: 620px) {
  .polar-controls, .polar-formula-row { grid-template-columns: 1fr; gap: 8px; }
  .polar-actions { grid-column: auto; justify-content: center; }
  .polar-coordinates { grid-template-columns: 1fr; }
  .polar-coordinates > div + div { border-top: 1px solid var(--border); border-left: 0; }
}
</style>
