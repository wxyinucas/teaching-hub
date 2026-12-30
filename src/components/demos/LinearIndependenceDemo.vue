<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import MathFormula from '../MathFormula.vue'
import FunctionValueSpace from './FunctionValueSpace.vue'
import { combination, examples, solutionFamily, translatedSolutions } from '../../lib/linearIndependence.js'

const props = defineProps({ translatePlane: Boolean })
const space = ref(null)
const selected = ref(0)
const example = computed(() => props.translatePlane ? solutionFamily : examples[selected.value])
const coefficients = ref([...example.value.initial])
const amount = ref(1)
const rhs = computed(() => Number((2 * amount.value).toFixed(2)))
const state = computed(() => props.translatePlane
  ? translatedSolutions(coefficients.value, amount.value)
  : combination(example.value, coefficients.value))
const plane = computed(() => coefficients.value.length === 2)
const matchCount = computed(() => state.value.matches.filter(Boolean).length)
const locations = computed(() => 'x=' + example.value.ticks.join(',\\,').replaceAll('π', '\\pi '))
const numbers = values => '(' + values.join(', ') + ')'
function select(i) {
  selected.value = i
  coefficients.value = [...examples[i].initial]
}

const playing = ref(false)
const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const playLabel = computed(() => {
  if (reduceMotion) return amount.value === 1 ? '移回原平面' : '加上特解'
  if (playing.value) return '暂停'
  return amount.value > 0 && amount.value < 1 ? '继续平移' : '演示平移'
})
let animation
function pause() {
  cancelAnimationFrame(animation)
  playing.value = false
}
onBeforeUnmount(pause)

function setAmount(value) {
  pause()
  amount.value = value
}
function play() {
  if (playing.value) return pause()
  if (reduceMotion) return setAmount(amount.value === 1 ? 0 : 1)
  if (amount.value === 1) amount.value = 0
  playing.value = true
  const start = performance.now() - 3000 * amount.value
  function tick(time) {
    const fraction = Math.max(0, Math.min(1, (time - start) / 3000))
    amount.value = Math.round(100 * fraction) / 100
    if (fraction < 1) animation = requestAnimationFrame(tick)
    else playing.value = false
  }
  animation = requestAnimationFrame(tick)
}
function resetTranslation() {
  setAmount(1)
  coefficients.value = [...solutionFamily.initial]
  space.value.reset()
}

const graph = computed(() => {
  const { domain: [left, right], range: [min, max], samples, ticks } = example.value
  const { target } = state.value
  const px = x => 42 + 432 * (x - left) / (right - left)
  const py = y => 265 - 246 * (y - min) / (max - min)
  const points = samples.map((x, i) => ({
    x: px(x), text: ticks[i], goal: py(target(x)), value: py(state.value.curve(x)),
  }))
  function path(fn) {
    return 'M' + Array.from({ length: 161 }, (_, i) => {
      const x = left + (right - left) * i / 160
      return px(x).toFixed(2) + ',' + py(fn(x)).toFixed(2)
    }).join('L')
  }
  const rules = []
  for (let n = Math.ceil(min); n <= max; n++) rules.push({ n, y: py(n) })
  return { points, rules, zero: px(0), axis: py(0), target: path(target), mix: path(state.value.curve) }
})
</script>

<template>
  <section class="independence-demo" :class="{ 'translation-demo': translatePlane }">
    <header v-if="translatePlane">
      <h1>加上一个特解，整个平面怎样移动？</h1>
      <div class="translation-actions">
        <button type="button" class="restart zero" @click="coefficients = [0, 0]">取 <MathFormula tex="a=b=0" /></button>
        <button type="button" class="align replay" @click="play">{{ playLabel }}</button>
        <button type="button" class="restart" @click="resetTranslation">重置</button>
      </div>
    </header>
    <header v-else>
      <h1>能用前面的函数拼出最后一个吗？</h1>
      <div class="cases" role="group" aria-label="选择函数组">
        <button v-for="(item, i) in examples" :key="item.id" type="button" :data-case="item.id"
          :aria-pressed="selected === i" @click="select(i)">
          <MathFormula :tex="item.choice + '\\ \\to\\ ' + item.goal" />
        </button>
      </div>
    </header>
    <p v-if="translatePlane" class="intro">
      记 <MathFormula tex="(u,v,w)=\bigl(y(-1),y(0),y(1)\bigr)" />。
      让 <MathFormula tex="t" /> 从 0 增至 1，给每条直线都加上 <MathFormula tex="tx^2" />。
    </p>
    <p v-else class="intro">
      在 <MathFormula :tex="locations" />
      处读取曲线的高度。把三个数依次作为坐标，就得到左图中的一个点。
    </p>
    <div class="panels">
      <figure>
        <figcaption>
          <MathFormula v-if="translatePlane" class="target" :tex="'u-2v+w=2t=' + rhs" />
          <template v-else>空间中的点</template>
          <span class="drag-tip">拖动旋转</span>
          <div class="view-tools">
            <button v-if="plane" type="button" data-view="edge" @click="space.side()">沿平面看</button>
            <button type="button" data-view="reset" @click="space.reset()">恢复视角</button>
          </div>
        </figcaption>
        <div class="plot">
          <FunctionValueSpace ref="space" :key="coefficients.length" :translate-plane="translatePlane" :example="example" :values="state.values" :goal="state.goal" />
        </div>
        <div class="keys triples">
          <span class="mix">{{ translatePlane ? '平移前' : '组合' }} {{ numbers(state.values) }}</span>
          <span class="target">{{ translatePlane ? '平移后' : '目标' }} {{ numbers(state.goal) }}</span>
        </div>
      </figure>
      <figure>
        <figcaption v-if="translatePlane">
          <MathFormula class="target" :tex="'y^{\\prime\\prime}=2t=' + rhs" />
          <span>{{ amount === 0 ? '两条直线完全重合' : '两端各升高 ' + amount + '，中点高度不变' }}</span>
        </figcaption>
        <figcaption v-else>函数图像 <span>取样点重合 {{ matchCount }} / 3</span></figcaption>
        <div class="plot">
          <svg viewBox="0 0 500 300" class="curves" role="img" :aria-label="translatePlane ? '比较添加特解前后的三个高度，两端增加相同的量，中点不变' : '三个位置上，比较组合函数和目标函数的高度'">
            <g v-for="rule in graph.rules" :key="rule.n">
              <path :d="'M34 ' + rule.y + 'H482'" :class="rule.n === 0 ? 'axis' : 'grid'" />
              <text x="26" :y="rule.y + 6" text-anchor="end">{{ rule.n }}</text>
            </g>
            <path class="axis" :d="'M' + graph.zero + ' 9V265 M475 ' + (graph.axis - 4) + 'l7 4 -7 4'" />
            <text x="494" :y="graph.axis - 8" text-anchor="end" font-style="italic">x</text>
            <g v-for="point in graph.points" :key="point.text">
              <path class="guide" :d="'M' + point.x + ' 12V268'" />
              <text :x="point.x" y="289" text-anchor="middle">{{ point.text }}</text>
            </g>
            <path :d="graph.target" class="target curve" />
            <path :d="graph.mix" class="mix curve" />
            <g v-for="point in graph.points" :key="point.text" class="sample">
              <line :x1="point.x" :x2="point.x" :y1="point.goal" :y2="point.value" />
              <circle class="target" :cx="point.x" :cy="point.goal" r="8" />
              <circle class="mix" :cx="point.x" :cy="point.value" r="5.2" />
            </g>
          </svg>
        </div>
        <div v-if="translatePlane" class="keys formulas">
          <span class="mix"><MathFormula tex="y_h=a+bx" /></span>
          <span class="target"><MathFormula :tex="'y=a+bx' + (amount ? '+' + (amount === 1 ? '' : amount) + 'x^2' : '')" /></span>
        </div>
        <div v-else class="keys formulas">
          <span class="mix">组合 <MathFormula :tex="example.formula" /></span>
          <span class="target">目标 <MathFormula :tex="example.goal" /></span>
        </div>
      </figure>
    </div>
    <div class="tune">
      <label v-for="(value, i) in coefficients" :key="i">
        <span><i>{{ i ? 'b' : 'a' }}</i> = {{ value.toFixed(1) }}</span>
        <input v-model.number="coefficients[i]" type="range" :aria-label="i ? '系数 b' : '系数 a'"
          :min="example.limits[0]" :max="example.limits[1]" step="0.1" />
      </label>
      <label v-if="translatePlane" class="amount">
        <span><i>t</i> = {{ amount.toFixed(2) }}</span>
        <input type="range" aria-label="平移进度 t" min="0" max="1" step="0.01" :value="amount"
          @input="setAmount($event.target.valueAsNumber)" />
      </label>
      <template v-else>
        <button type="button" class="align" @click="coefficients = [...example.align]">
          {{ plane ? '对齐两端' : '对齐中间点' }}
        </button>
        <button type="button" class="restart" @click="select(selected)">重置</button>
      </template>
    </div>
    <div v-if="translatePlane" class="finding">
      <template v-if="amount === 0">
        <strong>齐次通解</strong>
        <span>调节 a 和 b，三个高度始终满足 <MathFormula tex="u-2v+w=0" />。紫色平面经过原点。</span>
      </template>
      <template v-else-if="amount > 0.15 && space?.overlap">
        <strong>换个角度看</strong>
        <span>从这个方向看，两点的投影几乎重合。点“沿平面看”比较它们的位置。</span>
      </template>
      <template v-else>
        <strong>每个点都加上 {{ numbers([amount, 0, amount]) }}</strong>
        <span v-if="coefficients[0] === 0 && coefficients[1] === 0">紫点在原点。橙点对应的函数就是选定的特解。</span>
        <span v-else>固定 t，调节 a 和 b。两点之差始终相同，两个平面互相平行。</span>
      </template>
    </div>
    <div v-else class="finding" aria-live="polite">
      <template v-if="state.aligned">
        <strong>{{ example.identity ? '线性相关' : '线性无关' }}</strong>
        <span>{{ example.reason }}</span>
        <MathFormula v-if="example.identity" :tex="example.identity" />
      </template>
      <template v-else-if="space?.overlap">
        <strong>换个角度看</strong>
        <span>从这个方向看，两个点几乎重合，但坐标仍有差别。拖动左图，看看它们相隔多远。</span>
      </template>
      <template v-else>
        <strong>{{ plane ? '同一个平面' : '同一条直线' }}</strong>
        <span v-if="plane">调节 a 和 b，紫色曲线在中间取样点的高度始终等于两端的平均值。橙色目标也满足吗？</span>
        <span v-else>调节 a，紫点沿着直线移动。它能和橙色目标重合吗？</span>
      </template>
    </div>
  </section>
</template>

<style scoped>
.independence-demo { --mix: var(--accent); --goal: var(--amber); }
header, .cases, .keys, .keys > span, figcaption, .tune, label, .finding { display: flex; align-items: center; }
header { justify-content: space-between; flex-wrap: wrap; gap: 8px; }
h1 { margin: 0; font-size: clamp(20px, 1.9vw, 27px); letter-spacing: -.02em; }
button { min-height: 40px; border-radius: 6px; border: none; padding: 7px 15px; font-size: 16px; font-weight: 600; }
.cases { padding: 3px; gap: 3px; background: var(--surface-muted); border-radius: 8px; }
.cases button { color: var(--ink-muted); background: transparent; }
.cases button:hover { color: var(--accent); }
.cases button[aria-pressed="true"], .align { background: var(--accent-solid); color: var(--on-accent); }
.intro { margin: 8px 0 14px; line-height: 1.6; font-size: clamp(15px, 1.3vw, 18px); color: var(--ink-muted); }
.panels { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-block: 1px solid var(--border); }
figure { margin: 0; padding: 10px 12px; }
figure:first-child { border-right: 1px solid var(--border); padding-left: 0; }
figure:last-child { padding-right: 0; }
figcaption { min-height: 34px; gap: 12px; font-size: 17px; font-weight: 600; }
.view-tools { display: flex; gap: 6px; margin-left: auto; }
.view-tools button {
  min-height: 32px; padding: 5px 10px; font-size: 14px; font-weight: 500; color: var(--ink-muted);
  border: 1px solid var(--border); background: var(--surface);
}
.view-tools button:hover { color: var(--accent); border-color: var(--accent); }
figcaption span { font-size: 14px; font-weight: 400; color: var(--ink-muted); }
.plot { height: clamp(246px, calc(100dvh - 585px), 345px); }
:fullscreen .plot { height: clamp(250px, calc(100dvh - 460px), 430px); }
.curves { width: 100%; height: 100%; display: block; }
.curves path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.axis, .guide { stroke: var(--ink-subtle); stroke-width: 1.3; }
.grid { stroke: var(--border); stroke-width: 1; opacity: .65; }
.guide { stroke-dasharray: 4 5; opacity: .65; }
.sample line { stroke: var(--ink-muted); stroke-width: 1.6; stroke-dasharray: 3 3; }
.curves text { font: 18px Georgia, serif; fill: var(--ink-muted); }
.curves .curve { stroke: currentColor; stroke-width: 3.6; }
.curves .curve.target { stroke-dasharray: 7 6; stroke-width: 4; }
.independence-demo :deep(.mix) { color: var(--mix); }
.independence-demo :deep(.target) { color: var(--goal); }
.independence-demo :deep(.mix circle), circle.mix { fill: var(--mix); stroke: var(--surface); stroke-width: 1.4; }
.independence-demo :deep(.target circle), circle.target { stroke: var(--goal); fill: var(--surface); stroke-width: 2.6; }
.keys { min-height: 38px; justify-content: center; flex-wrap: wrap; gap: 4px clamp(12px, 2vw, 24px); }
.keys > span { gap: 7px; font-weight: 600; }
.keys > span::before { content: ""; border-radius: 50%; width: 9px; height: 9px; background: currentColor; }
.keys > span.target::before { border: 2px solid currentColor; background: transparent; }
.triples { font-size: 16px; font-variant-numeric: tabular-nums; }
.formulas { font-size: 17px; }
.tune { gap: 12px; margin: 12px 0; }
.tune label { flex: 1; font-size: 18px; gap: 8px; font-variant-numeric: tabular-nums; }
.tune label span { min-width: 78px; }
.tune i { font-family: Georgia, serif; font-size: 22px; }
input { width: 100%; min-width: 56px; height: 40px; margin: 0; cursor: pointer; accent-color: var(--mix); }
.restart { color: var(--accent-text); background: var(--surface); border: 1px solid var(--border); }
.finding { gap: 6px 16px; flex-wrap: wrap; background: var(--surface-muted); border-radius: 6px; padding: 12px 16px; line-height: 1.5; }
.finding strong { color: var(--accent-text); font-size: 18px; }
.translation-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.translation-actions .replay { min-width: 106px; }
.translation-demo .tune .amount { color: var(--goal); }
.translation-demo .amount input { accent-color: var(--goal); }
.translation-demo .amount span { min-width: 84px; }
.translation-demo .curves .sample line { stroke: var(--goal); stroke-width: 2; }
.translation-demo .curves .target.curve { stroke-dasharray: none; }
.translation-demo .curves .mix.curve { stroke-dasharray: 8 5; }
@media (max-width: 1080px) {
  .translation-demo .drag-tip { display: none; }
  .translation-demo figcaption { gap: 6px; font-size: 16px; }
  .translation-demo .view-tools { gap: 4px; }
  .cases button { padding-inline: 9px; font-size: 15px; }
  .triples { font-size: 14px; }
  .keys { gap: 5px 10px; }
  .keys > span { gap: 4px; }
}
@media (max-width: 930px) {
  .drag-tip { display: none; }
  .view-tools button { padding-inline: 7px; }
  .cases { flex: 1 0 100%; }
  .cases button { flex: auto; }
  .keys { align-items: flex-start; flex-direction: column; gap: 5px; }
  .keys > span { min-height: 22px; }
  .formulas { font-size: 15px; }
  .triples { font-size: 16px; }
  .tune { gap: 8px; }
  .tune label { gap: 0; font-size: 16px; }
  .tune label span { min-width: 70px; }
  .intro { font-size: 15px; }
  .plot { height: clamp(236px, 33dvh, 305px); }
}
@media (max-height: 845px) {
  figure { padding-block: 5px; }
  .intro { margin-block: 5px 9px; }
  .tune { margin: 6px 0; }
  .finding { padding-block: 8px; font-size: 15px; }
  .plot { height: clamp(202px, calc(100dvh - 551px), 274px); }
}
</style>
