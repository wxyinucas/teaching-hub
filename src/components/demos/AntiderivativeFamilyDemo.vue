<script setup>
import { computed, ref } from 'vue'
import MathFormula from '../MathFormula.vue'
import { positiveWavePrimitive } from '../../lib/definiteIntegral.js'

const view = ref('family')
const anchor = ref(1.2)

const selectedConstant = computed(() => (
  view.value === 'upper-limit' ? -positiveWavePrimitive(anchor.value) : 0
))
const intercept = computed(() => selectedConstant.value)

const chart = {
  width: 980,
  height: 590,
  left: 72,
  right: 944,
  top: 34,
  bottom: 536,
  minX: -4,
  maxX: 4,
  minY: -10,
  maxY: 10,
}

const familyConstants = [-5, -3, -1, 0, 1, 3, 5]
const xTicks = [-4, -2, 0, 2, 4]
const yTicks = [-8, -4, 0, 4, 8]

const plotX = (value) => (
  chart.left
  + ((value - chart.minX) / (chart.maxX - chart.minX)) * (chart.right - chart.left)
)
const plotY = (value) => (
  chart.bottom
  - ((value - chart.minY) / (chart.maxY - chart.minY)) * (chart.bottom - chart.top)
)

function makeCurvePath(constant) {
  return Array.from({ length: 241 }, (_, index) => {
    const x = chart.minX + ((chart.maxX - chart.minX) * index) / 240
    const y = positiveWavePrimitive(x) + constant
    return `${index === 0 ? 'M' : 'L'} ${plotX(x).toFixed(2)} ${plotY(y).toFixed(2)}`
  }).join(' ')
}

const backgroundCurves = computed(() => familyConstants
  .filter((constant) => view.value !== 'family' || constant !== 0)
  .map((constant) => ({ constant, path: makeCurvePath(constant) })))
const selectedCurvePath = computed(() => makeCurvePath(selectedConstant.value))
const anchorPoint = computed(() => ({ x: plotX(anchor.value), y: plotY(0) }))
const interceptPoint = computed(() => ({ x: plotX(0), y: plotY(intercept.value) }))

const selectedFormula = computed(() => (
  view.value === 'family'
    ? String.raw`F_0(x)=x+\frac12\sin x`
    : String.raw`\Phi_a(x)=\int_a^x\left(1+\frac12\cos t\right)\,dt=F_0(x)-F_0(a)`
))
const interceptFormula = computed(() => (
  view.value === 'family'
    ? String.raw`F_0(0)=0`
    : String.raw`\Phi_a(0)=-F_0(a)=${format(intercept.value)}`
))

function format(value, digits = 2) {
  if (Math.abs(value) < 10 ** (-(digits + 1))) return '0'
  return Number(value.toFixed(digits)).toString()
}
</script>

<template>
  <section class="antiderivative-family-demo">
    <header class="primitive-heading">
      <p>同一个被积函数 · 两种观察方式</p>
      <h1>一个起点怎样从原函数族中选出一条</h1>
      <span>
        固定 <MathFormula tex="f(x)=1+\frac12\cos x>0" />。所有原函数只相差常数；选定起点
        <MathFormula tex="a" /> 后，条件 <MathFormula tex="\Phi_a(a)=0" /> 会从整族曲线中选出唯一一条。
      </span>
    </header>

    <div class="primitive-controls">
      <fieldset class="demo-choice-group" aria-label="选择观察方式">
        <legend>展示方式</legend>
        <button
          type="button"
          data-primitive-view="family"
          :class="{ 'is-active': view === 'family' }"
          :aria-pressed="view === 'family'"
          @click="view = 'family'"
        >原函数族</button>
        <button
          type="button"
          data-primitive-view="upper-limit"
          :class="{ 'is-active': view === 'upper-limit' }"
          :aria-pressed="view === 'upper-limit'"
          @click="view = 'upper-limit'"
        >积分上限函数</button>
      </fieldset>

      <div v-if="view === 'upper-limit'" class="demo-slider-control">
        <label for="primitive-anchor-range">
          <span>移动积分起点 a</span>
          <output for="primitive-anchor-range">a = {{ format(anchor) }}</output>
        </label>
        <input
          id="primitive-anchor-range"
          v-model.number="anchor"
          data-action="primitive-anchor"
          type="range"
          min="-3"
          max="3"
          step="0.05"
        >
        <div class="primitive-range-labels" aria-hidden="true"><span>−3</span><span>0</span><span>3</span></div>
      </div>
      <p v-else class="primitive-control-note">
        浅色曲线只是整族 <MathFormula tex="F_0(x)+C" /> 的代表；曲线之间永远保持相同的竖直距离。
      </p>
    </div>

    <div class="primitive-layout">
      <figure class="primitive-figure">
        <svg
          :viewBox="`0 0 ${chart.width} ${chart.height}`"
          role="img"
          aria-labelledby="primitive-title primitive-description"
        >
          <title id="primitive-title">原函数族与积分上限函数</title>
          <desc id="primitive-description">
            当前展示{{ view === 'family' ? '原函数族' : `积分起点 a 等于 ${format(anchor)} 时的积分上限函数` }}。
            高亮曲线的纵截距为 {{ format(intercept) }}。
          </desc>
          <defs>
            <clipPath id="primitive-plot-clip">
              <rect :x="chart.left" :y="chart.top" :width="chart.right - chart.left" :height="chart.bottom - chart.top" />
            </clipPath>
          </defs>

          <rect class="primitive-frame" :x="chart.left" :y="chart.top" :width="chart.right - chart.left" :height="chart.bottom - chart.top" />
          <g class="primitive-grid" aria-hidden="true">
            <line v-for="tick in xTicks" :key="`x-${tick}`" :x1="plotX(tick)" :x2="plotX(tick)" :y1="chart.top" :y2="chart.bottom" />
            <line v-for="tick in yTicks" :key="`y-${tick}`" :x1="chart.left" :x2="chart.right" :y1="plotY(tick)" :y2="plotY(tick)" />
          </g>
          <g class="primitive-axes" aria-hidden="true">
            <line :x1="chart.left" :x2="chart.right" :y1="plotY(0)" :y2="plotY(0)" />
            <line :x1="plotX(0)" :x2="plotX(0)" :y1="chart.top" :y2="chart.bottom" />
            <text :x="chart.right - 8" :y="plotY(0) - 11" text-anchor="end">x</text>
            <text :x="plotX(0) + 11" :y="chart.top + 21">y</text>
          </g>
          <g class="primitive-ticks" aria-hidden="true">
            <text v-for="tick in xTicks.filter((value) => value !== 0)" :key="`xl-${tick}`" :x="plotX(tick)" :y="plotY(0) + 25" text-anchor="middle">{{ tick }}</text>
            <text v-for="tick in yTicks.filter((value) => value !== 0)" :key="`yl-${tick}`" :x="plotX(0) - 10" :y="plotY(tick) + 5" text-anchor="end">{{ tick }}</text>
          </g>

          <g clip-path="url(#primitive-plot-clip)">
            <path
              v-for="curve in backgroundCurves"
              :key="curve.constant"
              class="primitive-family-curve"
              :d="curve.path"
            />
            <path class="primitive-selected-curve" :d="selectedCurvePath" />
            <line
              v-if="view === 'upper-limit'"
              class="primitive-anchor-guide"
              :x1="anchorPoint.x"
              :x2="anchorPoint.x"
              :y1="chart.top"
              :y2="chart.bottom"
            />
          </g>

          <circle
            v-if="view === 'upper-limit'"
            class="primitive-anchor-point"
            data-primitive-point="anchor"
            :cx="anchorPoint.x"
            :cy="anchorPoint.y"
            r="8"
          />
          <circle
            class="primitive-intercept-point"
            data-primitive-point="intercept"
            :cx="interceptPoint.x"
            :cy="interceptPoint.y"
            r="8"
          />
          <text
            v-if="view === 'upper-limit'"
            class="primitive-point-label is-anchor"
            :x="anchorPoint.x + 12"
            :y="anchorPoint.y - 14"
          >(a, 0)</text>
          <text
            class="primitive-point-label is-intercept"
            :x="interceptPoint.x + 12"
            :y="interceptPoint.y + (intercept > 0 ? 24 : -13)"
          >(0, C)</text>
        </svg>
        <figcaption>
          <i class="primitive-key is-family"></i>代表性原函数
          <i class="primitive-key is-selected"></i>当前选中的原函数
          <template v-if="view === 'upper-limit'">
            <i class="primitive-key is-anchor"></i>起点条件 <MathFormula tex="\Phi_a(a)=0" />
          </template>
        </figcaption>
      </figure>

      <aside class="primitive-readout" aria-live="polite">
        <span class="primitive-kicker">当前曲线</span>
        <MathFormula :tex="selectedFormula" display />

        <template v-if="view === 'family'">
          <p>对任意常数 <MathFormula tex="C" />，都有 <MathFormula tex="(F_0+C)'=f" />。所以一条曲线只是无限多条原函数中的一个代表。</p>
          <div class="primitive-emphasis">
            <span>同一个导函数</span>
            <MathFormula tex="F_C'(x)=1+\frac12\cos x" display />
          </div>
        </template>
        <template v-else>
          <div class="primitive-emphasis">
            <span>起点条件选定积分常数</span>
            <MathFormula :tex="`C(a)=-F_0(a)=${format(intercept)}`" display />
          </div>
          <p>
            黑点 <MathFormula tex="(a,0)" /> 随起点移动；紫点把同一个常数读成纵截距。
            它们描述的是同一条曲线，而不是两个额外条件。
          </p>
        </template>

        <div class="primitive-intercept-readout">
          <span>纵截距</span>
          <MathFormula :tex="interceptFormula" display />
          <strong data-primitive-value="intercept">{{ format(intercept, 3) }}</strong>
        </div>
      </aside>
    </div>

    <div class="demo-result">
      <p v-if="view === 'family'">
        不定积分给出一整族互相平行平移的原函数；它没有指定哪一条必须穿过哪个点。
      </p>
      <p v-else>
        改变下限 <strong>a</strong> 不会改变导函数，只会改变积分常数：积分上限函数正是“经过 <strong>(a,0)</strong> 的那条原函数”。
      </p>
    </div>
  </section>
</template>

<style scoped>
.antiderivative-family-demo { color: var(--ink); }
.primitive-heading { max-width: 920px; }
.primitive-heading > p { margin: 0 0 7px; color: var(--purple); font-size: 14px; font-weight: 650; }
.primitive-heading h1 { margin: 0; font-size: clamp(27px, 4vw, 42px); line-height: 1.25; letter-spacing: -.025em; }
.primitive-heading > span { display: block; margin-top: 10px; color: var(--ink-muted); font-size: 14px; line-height: 1.75; }
.primitive-controls { display: grid; grid-template-columns: minmax(250px, auto) minmax(320px, 1fr); gap: 24px; align-items: end; margin: 25px 0 18px; padding: 16px 0; border-block: 1px solid var(--border); }
.primitive-control-note { align-self: center; margin: 0; color: var(--ink-muted); font-size: 13px; line-height: 1.65; }
.primitive-range-labels { display: flex; justify-content: space-between; color: var(--ink-subtle); font-size: 11px; }
.primitive-layout { display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(270px, .78fr); gap: 28px; align-items: start; }
.primitive-figure { min-width: 0; margin: 0; }
.primitive-figure svg { display: block; width: 100%; height: auto; }
.primitive-frame { fill: var(--surface); stroke: var(--border); stroke-width: 1; }
.primitive-grid line { stroke: var(--border); stroke-width: .8; opacity: .65; vector-effect: non-scaling-stroke; }
.primitive-axes line { stroke: var(--ink-subtle); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.primitive-axes text, .primitive-ticks text { fill: var(--ink-muted); font-family: "KaTeX_Main", Georgia, serif; font-size: 16px; }
.primitive-family-curve { fill: none; stroke: var(--purple-border); stroke-width: 2.1; stroke-linecap: round; opacity: .58; vector-effect: non-scaling-stroke; }
.primitive-selected-curve { fill: none; stroke: var(--ink); stroke-width: 4.2; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.primitive-anchor-guide { stroke: var(--ink-muted); stroke-width: 1.4; stroke-dasharray: 7 6; vector-effect: non-scaling-stroke; }
.primitive-anchor-point { fill: var(--ink); stroke: var(--surface); stroke-width: 3; vector-effect: non-scaling-stroke; }
.primitive-intercept-point { fill: var(--purple); stroke: var(--surface); stroke-width: 3; vector-effect: non-scaling-stroke; }
.primitive-point-label { fill: var(--ink); font-size: 17px; font-weight: 650; }
.primitive-point-label.is-intercept { fill: var(--purple-dark); }
.primitive-figure figcaption { display: flex; min-height: 28px; flex-wrap: wrap; justify-content: center; gap: 8px 17px; align-items: center; color: var(--ink-muted); font-size: 12px; }
.primitive-key { display: inline-block; width: 24px; height: 0; margin-right: -4px; border-top: 3px solid; }
.primitive-key.is-family { border-color: var(--purple-border); }
.primitive-key.is-selected { border-color: var(--ink); border-top-width: 4px; }
.primitive-key.is-anchor { width: 9px; height: 9px; border: 0; border-radius: 50%; background: var(--ink); }
.primitive-readout { min-width: 0; padding: 18px 20px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface); }
.primitive-kicker, .primitive-emphasis > span, .primitive-intercept-readout > span { color: var(--ink-muted); font-size: 11px; font-weight: 650; }
.primitive-readout > :deep(.katex-display) { margin: 12px 0 18px; text-align: left; }
.primitive-readout p { margin: 13px 0; color: var(--ink-muted); font-size: 13px; line-height: 1.72; }
.primitive-emphasis { margin: 18px -20px 0; padding: 14px 20px; border-block: 1px solid var(--border); background: var(--purple-light); }
.primitive-emphasis :deep(.katex-display) { margin: 7px 0 0; text-align: left; }
.primitive-intercept-readout { position: relative; margin-top: 16px; padding-top: 15px; border-top: 1px solid var(--border); }
.primitive-intercept-readout :deep(.katex-display) { margin: 7px 0 0; text-align: left; }
.primitive-intercept-readout strong { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); }
@media (max-width: 860px) {
  .primitive-layout { grid-template-columns: 1fr; }
  .primitive-readout { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 20px; }
  .primitive-readout > .primitive-kicker, .primitive-readout > :deep(.math-display), .primitive-readout > p, .primitive-intercept-readout { grid-column: 1 / -1; }
  .primitive-emphasis { margin-inline: 0; border: 1px solid var(--border); border-radius: 6px; }
}
@media (max-width: 620px) {
  .primitive-controls, .primitive-readout { grid-template-columns: 1fr; }
  .demo-choice-group { display: grid; grid-template-columns: 1fr 1fr; }
  .primitive-axes text, .primitive-ticks text, .primitive-point-label { font-size: 20px; }
}
</style>
