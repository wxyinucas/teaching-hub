<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import MathFormula from '../MathFormula.vue'

const examples = {
  generic: {
    label: '一般函数与镜像函数',
    a: 1,
    b: 5,
    maxY: 4.25,
    f: (x) => 1 + (x - 1) / 4 + ((x - 2) ** 2) / 5,
    primitive: (x) => {
      const shifted = x - 1
      return shifted + (shifted ** 2) / 8 + ((shifted - 1) ** 3) / 15
    },
    fFormula: String.raw`f(x)=1+\frac{x-a}{4}+\frac{(x-a-1)^2}{5}`,
    gFormula: String.raw`g(x)=f(a+b-x)`,
    reflectionFormula: String.raw`R(x)=a+b-x`,
  },
  trigonometric: {
    label: '三角函数镜像',
    a: 0,
    b: Math.PI / 2,
    maxY: 1.12,
    f: (x) => Math.sin(x),
    primitive: (x) => -Math.cos(x),
    fFormula: String.raw`f(x)=\sin x`,
    gFormula: String.raw`g(x)=\cos x=\sin\!\left(\frac\pi2-x\right)`,
    reflectionFormula: String.raw`R(x)=\frac\pi2-x`,
  },
}

const selectedId = ref('trigonometric')
const viewMode = ref('point')
const progress = ref(0.28)
const isPlaying = ref(false)
let animationFrame = null

const selected = computed(() => examples[selectedId.value])
const midpoint = computed(() => (selected.value.a + selected.value.b) / 2)
const sourceX = computed(() => (
  selected.value.a + progress.value * (selected.value.b - selected.value.a)
))
const mirrorX = computed(() => selected.value.a + selected.value.b - sourceX.value)
const pointY = computed(() => selected.value.f(sourceX.value))
const sourceArea = computed(() => (
  selected.value.primitive(sourceX.value) - selected.value.primitive(selected.value.a)
))
const mirrorArea = computed(() => {
  const mirrorPrimitive = (x) => -selected.value.primitive(
    selected.value.a + selected.value.b - x,
  )
  return mirrorPrimitive(selected.value.b) - mirrorPrimitive(mirrorX.value)
})
const totalArea = computed(() => (
  selected.value.primitive(selected.value.b) - selected.value.primitive(selected.value.a)
))

const chart = {
  width: 460,
  height: 350,
  left: 52,
  right: 434,
  top: 28,
  bottom: 298,
}

const plotX = (value) => chart.left
  + ((value - selected.value.a) / (selected.value.b - selected.value.a))
  * (chart.right - chart.left)
const plotY = (value) => chart.bottom
  - (value / selected.value.maxY) * (chart.bottom - chart.top)
const mirrorValue = (x) => selected.value.f(selected.value.a + selected.value.b - x)

function sampleValues(start, end, count = 140) {
  if (Math.abs(end - start) < 1e-9) return [start]
  return Array.from({ length: count + 1 }, (_, index) => (
    start + ((end - start) * index) / count
  ))
}

function curvePath(fn) {
  return sampleValues(selected.value.a, selected.value.b)
    .map((x, index) => `${index === 0 ? 'M' : 'L'} ${plotX(x).toFixed(2)} ${plotY(fn(x)).toFixed(2)}`)
    .join(' ')
}

function areaPath(fn, start, end) {
  if (Math.abs(end - start) < 1e-9) return ''
  const curve = sampleValues(start, end, 90)
    .map((x) => `L ${plotX(x).toFixed(2)} ${plotY(fn(x)).toFixed(2)}`)
    .join(' ')
  return `M ${plotX(start).toFixed(2)} ${plotY(0).toFixed(2)} ${curve} L ${plotX(end).toFixed(2)} ${plotY(0).toFixed(2)} Z`
}

const sourceCurve = computed(() => curvePath(selected.value.f))
const mirrorCurve = computed(() => curvePath(mirrorValue))
const sourceAreaPath = computed(() => areaPath(selected.value.f, selected.value.a, sourceX.value))
const mirrorAreaPath = computed(() => areaPath(mirrorValue, mirrorX.value, selected.value.b))
const sourceFunctionFormula = computed(() => (
  selectedId.value === 'trigonometric'
    ? String.raw`F(x)=\int_0^x\sin u\,du`
    : String.raw`F(x)=\int_a^x f(u)\,du`
))
const mirrorFunctionFormula = computed(() => (
  selectedId.value === 'trigonometric'
    ? String.raw`G(x)=-\int_{\frac\pi2}^{\frac\pi2-x}\cos u\,du`
    : String.raw`G(x)=-\int_b^{a+b-x}g(u)\,du`
))
const currentFunctionEquality = computed(() => String.raw`F(${format(sourceX.value)})=G(${format(sourceX.value)})=${format(sourceArea.value)}`)
const identityFormula = computed(() => (
  selectedId.value === 'trigonometric'
    ? String.raw`\int_0^{\frac\pi2}f(x)\,dx=\int_0^{\frac\pi2}f\!\left(\frac\pi2-x\right)\,dx`
    : String.raw`\int_a^bf(x)\,dx=\int_a^bf(a+b-x)\,dx`
))
const pointPositionFormula = computed(() => String.raw`t=${format(sourceX.value)},\qquad a+b-t=${format(mirrorX.value)}`)
const viewHeading = computed(() => (
  viewMode.value === 'point'
    ? {
        eyebrow: '反射代换 · 先看一个点怎样翻过去',
        title: '高度保持不变，横坐标绕区间中点翻转',
      }
    : {
        eyebrow: '反射代换 · 再看整段面积怎样对应',
        title: '左边向右走，镜像函数从右边向左走',
      }
))

function format(value, digits = 3) {
  if (Math.abs(value) < 10 ** (-(digits + 1))) return '0'
  return Number(value.toFixed(digits)).toString()
}

function selectExample(id) {
  cancelAnimation()
  selectedId.value = id
  progress.value = viewMode.value === 'point' ? 0.28 : 0.58
}

function selectView(mode) {
  cancelAnimation()
  viewMode.value = mode
  progress.value = mode === 'point' ? 0.28 : 0.58
}

function cancelAnimation() {
  if (animationFrame !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame?.(animationFrame)
  }
  animationFrame = null
  isPlaying.value = false
}

function playScan() {
  cancelAnimation()
  const startProgress = progress.value >= 0.995 ? 0 : progress.value
  progress.value = startProgress

  if (typeof window === 'undefined' || !window.requestAnimationFrame
    || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    progress.value = 1
    return
  }

  const startedAt = window.performance?.now?.() ?? Date.now()
  const duration = 2200 * (1 - startProgress)
  isPlaying.value = true

  const tick = (now) => {
    const elapsed = duration <= 0 ? 1 : Math.min(1, (now - startedAt) / duration)
    progress.value = startProgress + (1 - startProgress) * elapsed
    if (elapsed < 1) {
      animationFrame = window.requestAnimationFrame(tick)
      return
    }
    progress.value = 1
    animationFrame = null
    isPlaying.value = false
  }
  animationFrame = window.requestAnimationFrame(tick)
}

onBeforeUnmount(cancelAnimation)
</script>

<template>
  <section class="reflection-substitution-demo">
    <header class="reflection-heading">
      <p>{{ viewHeading.eyebrow }}</p>
      <h1>{{ viewHeading.title }}</h1>
      <span v-if="viewMode === 'point'">
        拖动原点 <MathFormula tex="P=(t,f(t))" />：镜像点始终保持相同高度，横坐标则变为
        <MathFormula tex="a+b-t" />。先看懂一个点，再把同样的对应关系用于整段图像。
      </span>
      <span v-else>
        两条扫描线始终关于区间中点对称。左图定义变限积分函数 <MathFormula tex="F" />，右图定义
        <MathFormula tex="G" />；同一个 <MathFormula tex="x" /> 驱动两侧扫描，并得到 <MathFormula tex="F(x)=G(x)" />。
      </span>
    </header>

    <fieldset class="demo-choice-group reflection-view-choice" aria-label="选择观察步骤">
      <legend>观察顺序</legend>
      <button
        type="button"
        data-reflection-view="point"
        :class="{ 'is-active': viewMode === 'point' }"
        :aria-pressed="viewMode === 'point'"
        @click="selectView('point')"
      >1 · 镜像一个点</button>
      <button
        type="button"
        data-reflection-view="integral"
        :class="{ 'is-active': viewMode === 'integral' }"
        :aria-pressed="viewMode === 'integral'"
        @click="selectView('integral')"
      >2 · 比较两段积分</button>
    </fieldset>

    <div class="reflection-controls">
      <fieldset class="demo-choice-group" aria-label="选择反射代换示例">
        <legend>示例</legend>
        <button
          v-for="(example, id) in examples"
          :key="id"
          type="button"
          :data-reflection-example="id"
          :class="{ 'is-active': selectedId === id }"
          :aria-pressed="selectedId === id"
          @click="selectExample(id)"
        >{{ example.label }}</button>
      </fieldset>

      <div class="demo-slider-control">
        <label for="reflection-progress">
          <span>{{ viewMode === 'point' ? '原点位置 t' : '同步扫描进度' }}</span>
          <output for="reflection-progress">
            {{ viewMode === 'point' ? format(sourceX) : `${Math.round(progress * 100)}%` }}
          </output>
        </label>
        <input
          id="reflection-progress"
          v-model.number="progress"
          data-action="reflection-progress"
          type="range"
          min="0"
          max="1"
          step="0.005"
          @input="cancelAnimation"
        >
      </div>

      <button
        type="button"
        class="reflection-play is-primary"
        data-action="reflection-play"
        :disabled="isPlaying"
        @click="playScan"
      >{{ isPlaying ? '正在播放…' : (viewMode === 'point' ? '播放对称运动' : '播放扫描') }}</button>
    </div>

    <div class="reflection-formulas" aria-live="polite">
      <div>
        <span>原函数</span>
        <MathFormula :tex="selected.fFormula" />
      </div>
      <div class="is-reflection">
        <span>关于区间中点镜像</span>
        <MathFormula :tex="selected.reflectionFormula" />
      </div>
      <div>
        <span>镜像函数</span>
        <MathFormula :tex="selected.gFormula" />
      </div>
    </div>

    <figure v-if="viewMode === 'point'" class="reflection-point-plot">
      <svg
        viewBox="0 0 460 350"
        role="img"
        aria-labelledby="reflection-point-title reflection-point-desc"
        data-reflection-point-view
        :data-source-x="format(sourceX)"
        :data-mirror-x="format(mirrorX)"
      >
        <title id="reflection-point-title">函数图像上的一点及其关于区间中点的镜像点</title>
        <desc id="reflection-point-desc">
          原点横坐标为 {{ format(sourceX) }}，镜像点横坐标为 {{ format(mirrorX) }}，二者高度相同。
        </desc>
        <defs>
          <clipPath id="reflection-point-clip"><rect :x="chart.left" :y="chart.top" :width="chart.right-chart.left" :height="chart.bottom-chart.top" /></clipPath>
        </defs>
        <rect class="reflection-frame" :x="chart.left" :y="chart.top" :width="chart.right-chart.left" :height="chart.bottom-chart.top" />
        <g class="reflection-axis" aria-hidden="true">
          <line :x1="chart.left" :x2="chart.right" :y1="plotY(0)" :y2="plotY(0)" />
          <line :x1="chart.left" :x2="chart.left" :y1="chart.top" :y2="chart.bottom" />
        </g>
        <g clip-path="url(#reflection-point-clip)">
          <path class="reflection-curve is-source" :d="sourceCurve" />
          <path class="reflection-curve is-mirror" :d="mirrorCurve" />
          <line
            class="reflection-mirror-axis"
            :x1="plotX(midpoint)"
            :x2="plotX(midpoint)"
            :y1="chart.top"
            :y2="chart.bottom"
          />
          <line
            class="reflection-point-connector"
            :x1="plotX(sourceX)"
            :x2="plotX(mirrorX)"
            :y1="plotY(pointY)"
            :y2="plotY(pointY)"
          />
          <circle
            class="reflection-point is-source"
            data-reflection-point="source"
            :cx="plotX(sourceX)"
            :cy="plotY(pointY)"
            r="6"
          />
          <circle
            class="reflection-point is-mirror"
            data-reflection-point="mirror"
            :cx="plotX(mirrorX)"
            :cy="plotY(pointY)"
            r="6"
          />
        </g>
        <text class="reflection-endpoint" :x="plotX(selected.a)" :y="chart.bottom+25" text-anchor="middle">a</text>
        <text class="reflection-endpoint" :x="plotX(midpoint)" :y="chart.bottom+25" text-anchor="middle">m</text>
        <text class="reflection-endpoint" :x="plotX(selected.b)" :y="chart.bottom+25" text-anchor="middle">b</text>
        <text
          class="reflection-point-label is-source"
          :x="plotX(sourceX)+(sourceX <= midpoint ? -10 : 10)"
          :y="Math.max(chart.top+18, plotY(pointY)-14)"
          :text-anchor="sourceX <= midpoint ? 'end' : 'start'"
        >P</text>
        <text
          class="reflection-point-label is-mirror"
          :x="plotX(mirrorX)+(mirrorX <= midpoint ? -10 : 10)"
          :y="Math.max(chart.top+18, plotY(pointY)-14)"
          :text-anchor="mirrorX <= midpoint ? 'end' : 'start'"
        >P*</text>
        <text class="reflection-mirror-label" :x="plotX(midpoint)+8" :y="chart.top+20">x=m</text>
      </svg>
      <figcaption class="reflection-point-steps" aria-live="polite">
        <div>
          <span>原图像上的点</span>
          <MathFormula tex="P=(t,f(t))" display />
        </div>
        <div>
          <span>左右翻转：高度不变</span>
          <MathFormula tex="P^*=(a+b-t,f(t))" display />
        </div>
        <div>
          <span>由镜像位置反求原位置</span>
          <MathFormula tex="x=a+b-t\Longleftrightarrow t=a+b-x" display />
        </div>
      </figcaption>
      <div class="reflection-point-result" aria-live="polite">
        <MathFormula :tex="pointPositionFormula" display />
        <span>因此</span>
        <MathFormula tex="\boxed{g(x)=f(a+b-x)}" display />
      </div>
    </figure>

    <div v-else class="reflection-plots">
      <figure class="reflection-plot is-source">
        <svg viewBox="0 0 460 350" role="img" aria-labelledby="reflection-source-title reflection-source-desc">
          <title id="reflection-source-title">从左向右累计原函数的面积</title>
          <desc id="reflection-source-desc">扫描点为 {{ format(sourceX) }}，当前累计面积为 {{ format(sourceArea) }}。</desc>
          <defs>
            <clipPath id="reflection-source-clip"><rect :x="chart.left" :y="chart.top" :width="chart.right-chart.left" :height="chart.bottom-chart.top" /></clipPath>
          </defs>
          <rect class="reflection-frame" :x="chart.left" :y="chart.top" :width="chart.right-chart.left" :height="chart.bottom-chart.top" />
          <g class="reflection-axis" aria-hidden="true">
            <line :x1="chart.left" :x2="chart.right" :y1="plotY(0)" :y2="plotY(0)" />
            <line :x1="chart.left" :x2="chart.left" :y1="chart.top" :y2="chart.bottom" />
          </g>
          <g clip-path="url(#reflection-source-clip)">
            <path class="reflection-area is-source" :d="sourceAreaPath" />
            <path class="reflection-curve is-source" :d="sourceCurve" />
            <line class="reflection-scanner is-source" :x1="plotX(sourceX)" :x2="plotX(sourceX)" :y1="chart.top" :y2="chart.bottom" />
          </g>
          <text class="reflection-endpoint" :x="plotX(selected.a)" :y="chart.bottom+25" text-anchor="middle">a</text>
          <text class="reflection-endpoint" :x="plotX(selected.b)" :y="chart.bottom+25" text-anchor="middle">b</text>
          <text class="reflection-scan-label" :x="plotX(sourceX)" :y="chart.top+20" text-anchor="middle">x</text>
        </svg>
        <figcaption>
          <div class="reflection-function-formula">
            <MathFormula :tex="sourceFunctionFormula" display />
          </div>
          <span>当前函数值</span>
          <b data-reflection-value="source-area">{{ format(sourceArea) }}</b>
        </figcaption>
      </figure>

      <div class="reflection-arrow" aria-hidden="true"><span>镜像</span><strong>⇄</strong></div>

      <figure class="reflection-plot is-mirror">
        <svg viewBox="0 0 460 350" role="img" aria-labelledby="reflection-mirror-title reflection-mirror-desc">
          <title id="reflection-mirror-title">从右向左累计镜像函数的面积</title>
          <desc id="reflection-mirror-desc">镜像扫描点为 {{ format(mirrorX) }}，当前累计面积为 {{ format(mirrorArea) }}。</desc>
          <defs>
            <clipPath id="reflection-mirror-clip"><rect :x="chart.left" :y="chart.top" :width="chart.right-chart.left" :height="chart.bottom-chart.top" /></clipPath>
          </defs>
          <rect class="reflection-frame" :x="chart.left" :y="chart.top" :width="chart.right-chart.left" :height="chart.bottom-chart.top" />
          <g class="reflection-axis" aria-hidden="true">
            <line :x1="chart.left" :x2="chart.right" :y1="plotY(0)" :y2="plotY(0)" />
            <line :x1="chart.left" :x2="chart.left" :y1="chart.top" :y2="chart.bottom" />
          </g>
          <g clip-path="url(#reflection-mirror-clip)">
            <path class="reflection-area is-mirror" :d="mirrorAreaPath" />
            <path class="reflection-curve is-mirror" :d="mirrorCurve" />
            <line class="reflection-scanner is-mirror" :x1="plotX(mirrorX)" :x2="plotX(mirrorX)" :y1="chart.top" :y2="chart.bottom" />
          </g>
          <text class="reflection-endpoint" :x="plotX(selected.a)" :y="chart.bottom+25" text-anchor="middle">a</text>
          <text class="reflection-endpoint" :x="plotX(selected.b)" :y="chart.bottom+25" text-anchor="middle">b</text>
          <text class="reflection-scan-label is-mirror" :x="plotX(mirrorX)" :y="chart.top+20" text-anchor="middle">a+b−x</text>
        </svg>
        <figcaption>
          <div class="reflection-function-formula">
            <MathFormula :tex="mirrorFunctionFormula" display />
          </div>
          <span>当前函数值</span>
          <b data-reflection-value="mirror-area">{{ format(mirrorArea) }}</b>
        </figcaption>
      </figure>
    </div>

    <div v-if="viewMode === 'integral'" class="reflection-equality" aria-live="polite">
      <span>当前对应位置</span>
      <MathFormula :tex="`x=${format(sourceX)},\\quad a+b-x=${format(mirrorX)}`" display />
      <div>
        <MathFormula :tex="currentFunctionEquality" display />
        <strong class="sr-only" data-reflection-value="source-readout">{{ format(sourceArea) }}</strong>
        <strong class="sr-only" data-reflection-value="mirror-readout">{{ format(mirrorArea) }}</strong>
      </div>
      <p>不是两个函数分别轴对称，而是 <MathFormula tex="g(x)=f(a+b-x)" /> 让两块面积逐段一一对应。</p>
    </div>

    <div v-if="viewMode === 'integral'" class="demo-result">
      <p>
        扫描到终点时，当前等式变成 <MathFormula :tex="identityFormula" />。上下限反向与
        <MathFormula tex="dx=-du" /> 的负号相消，因此两个完整积分相等；总面积为
        <strong data-reflection-value="total-area">{{ format(totalArea) }}</strong>。
      </p>
    </div>
  </section>
</template>

<style scoped>
.reflection-substitution-demo { color: var(--ink); }
.reflection-heading { max-width: 900px; }
.reflection-heading > p { margin: 0 0 7px; color: var(--purple); font-size: 14px; font-weight: 650; }
.reflection-heading h1 { margin: 0; font-size: clamp(27px, 4vw, 42px); line-height: 1.25; letter-spacing: -.025em; }
.reflection-heading > span { display: block; margin-top: 10px; color: var(--ink-muted); font-size: 14px; line-height: 1.75; }
.reflection-view-choice { margin-top: 22px; }
.reflection-controls { display: grid; grid-template-columns: minmax(290px, auto) minmax(280px, 1fr) auto; gap: 22px; align-items: end; margin: 25px 0 16px; padding: 16px 0; border-block: 1px solid var(--border); }
.reflection-play { min-height: 39px; white-space: nowrap; }
.reflection-formulas { display: grid; grid-template-columns: 1fr auto 1fr; gap: 18px; align-items: center; margin: 0 0 18px; }
.reflection-formulas > div { min-width: 0; padding: 11px 14px; border: 1px solid var(--border); border-radius: 7px; background: var(--surface); }
.reflection-formulas > div > span { display: block; margin-bottom: 5px; color: var(--ink-muted); font-size: 11px; font-weight: 650; }
.reflection-formulas .is-reflection { border: 0; background: transparent; text-align: center; }
.reflection-plots { display: grid; grid-template-columns: minmax(0,1fr) 52px minmax(0,1fr); gap: 8px; align-items: center; }
.reflection-plot { min-width: 0; margin: 0; }
.reflection-plot svg { display: block; width: 100%; height: auto; }
.reflection-frame { fill: var(--surface); stroke: var(--border); stroke-width: 1; }
.reflection-axis line { stroke: var(--ink-subtle); stroke-width: 1.3; vector-effect: non-scaling-stroke; }
.reflection-area { fill: var(--purple); opacity: .13; }
.reflection-area.is-mirror { opacity: .2; }
.reflection-curve { fill: none; stroke-width: 3.5; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.reflection-curve.is-source { stroke: var(--ink); }
.reflection-curve.is-mirror { stroke: var(--purple); }
.reflection-point-plot { margin: 0; }
.reflection-point-plot > svg { display: block; width: min(100%, 760px); height: auto; margin: 0 auto; }
.reflection-mirror-axis { stroke: var(--purple); stroke-width: 1.5; stroke-dasharray: 5 6; opacity: .72; vector-effect: non-scaling-stroke; }
.reflection-point-connector { stroke: var(--ink-muted); stroke-width: 1.5; stroke-dasharray: 4 5; vector-effect: non-scaling-stroke; }
.reflection-point { stroke: var(--surface); stroke-width: 3; vector-effect: non-scaling-stroke; }
.reflection-point.is-source { fill: var(--ink); }
.reflection-point.is-mirror { fill: var(--purple); }
.reflection-point-label { fill: var(--ink); font-size: 16px; font-weight: 650; paint-order: stroke; stroke: var(--surface); stroke-width: 5px; }
.reflection-point-label.is-mirror, .reflection-mirror-label { fill: var(--purple-dark); }
.reflection-mirror-label { font-size: 14px; font-weight: 650; paint-order: stroke; stroke: var(--surface); stroke-width: 5px; }
.reflection-point-steps { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 0; margin-top: 14px; border-block: 1px solid var(--border); }
.reflection-point-steps > div { min-width: 0; padding: 12px 18px; }
.reflection-point-steps > div + div { border-left: 1px solid var(--border); }
.reflection-point-steps span { display: block; margin-bottom: 6px; color: var(--ink-muted); font-size: 11px; font-weight: 650; }
.reflection-point-steps :deep(.katex-display) { margin: 0; text-align: left; }
.reflection-point-result { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px 22px; padding: 15px 18px; background: var(--purple-light); }
.reflection-point-result > span { color: var(--ink-muted); font-size: 13px; }
.reflection-point-result :deep(.katex-display) { margin: 0; }
.reflection-scanner { stroke-width: 3; vector-effect: non-scaling-stroke; }
.reflection-scanner.is-source { stroke: var(--ink); }
.reflection-scanner.is-mirror { stroke: var(--purple); }
.reflection-endpoint { fill: var(--ink-muted); font-family: "KaTeX_Main", Georgia, serif; font-size: 17px; }
.reflection-scan-label { fill: var(--ink); font-size: 16px; font-weight: 650; paint-order: stroke; stroke: var(--surface); stroke-width: 5px; }
.reflection-scan-label.is-mirror { fill: var(--purple-dark); }
.reflection-plot figcaption { display: grid; grid-template-columns: 1fr; justify-items: center; gap: 4px; min-height: 104px; color: var(--ink-muted); font-size: 12px; text-align: center; }
.reflection-function-formula { width: 100%; color: var(--ink); font-size: 17px; }
.reflection-function-formula :deep(.katex-display) { margin: 0 0 3px; }
.reflection-plot figcaption b { color: var(--ink); font-size: 22px; font-variant-numeric: tabular-nums; }
.reflection-plot.is-mirror figcaption b { color: var(--purple-dark); }
.reflection-arrow { display: grid; justify-items: center; gap: 3px; color: var(--ink-muted); font-size: 11px; }
.reflection-arrow strong { color: var(--purple); font-size: 28px; font-weight: 500; }
.reflection-equality { display: grid; grid-template-columns: minmax(180px,.7fr) minmax(250px,1fr) auto; gap: 10px 22px; align-items: center; margin-top: 18px; padding: 15px 18px; border-block: 1px solid var(--border); background: var(--purple-light); }
.reflection-equality > span { color: var(--ink-muted); font-size: 11px; font-weight: 650; }
.reflection-equality :deep(.katex-display) { margin: 0; text-align: left; }
.reflection-equality > div { display: flex; align-items: center; gap: 11px; color: var(--ink); font-size: 17px; }
.reflection-equality strong { min-width: 58px; color: var(--ink); font-size: 22px; font-variant-numeric: tabular-nums; text-align: center; }
.reflection-equality > div strong:last-child { color: var(--purple-dark); }
.reflection-equality i { color: var(--ink-muted); font-size: 20px; font-style: normal; }
.reflection-equality p { grid-column: 1 / -1; margin: 0; color: var(--ink-muted); font-size: 13px; line-height: 1.7; }
@media (max-width: 860px) {
  .reflection-controls { grid-template-columns: 1fr 1fr; }
  .reflection-play { grid-column: 1 / -1; justify-self: start; }
  .reflection-formulas { grid-template-columns: 1fr; }
  .reflection-formulas .is-reflection { text-align: left; }
  .reflection-point-steps { grid-template-columns: 1fr; }
  .reflection-point-steps > div + div { border-top: 1px solid var(--border); border-left: 0; }
  .reflection-plots { grid-template-columns: 1fr; }
  .reflection-arrow { transform: rotate(90deg); }
  .reflection-equality { grid-template-columns: 1fr; }
}
@media (max-width: 620px) {
  .reflection-controls { grid-template-columns: 1fr; }
  .reflection-play { grid-column: auto; }
  .demo-choice-group { display: grid; grid-template-columns: 1fr; }
  .reflection-scan-label, .reflection-endpoint { font-size: 20px; }
}
</style>
