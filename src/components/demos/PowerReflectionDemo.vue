<script setup>
import { computed, ref } from 'vue'
import MathFormula from '../MathFormula.vue'

const examples = [
  { p: '1/2', power: 0.5, f: '\\frac{1}{\\sqrt{x}}', inverse: '\\frac{1}{x^2}', tail: '\\frac{1}{y^2}' },
  { p: '1', power: 1, f: '\\frac{1}{x}', inverse: '\\frac{1}{x}', tail: '\\frac{1}{y}' },
  { p: '2', power: 2, f: '\\frac{1}{x^2}', inverse: '\\frac{1}{\\sqrt{x}}', tail: '\\frac{1}{\\sqrt{y}}' },
]
const modes = ['竖切', '横切', '沿 y = x 翻折']
const example = ref(examples[0])
const mode = ref(0)
const height = ref(2)
const reflected = computed(() => mode.value === 2)
const widthAt = y => y ** (-1 / example.value.power)
const width = computed(() => widthAt(height.value))
const format = n => Number(n.toFixed(3))
const pointLabel = computed(() => {
  const pair = [format(width.value), format(height.value)]
  if (reflected.value) pair.reverse()
  return (reflected.value ? "P'" : 'P') + '(' + pair.join(',\\,') + ')'
})
const integral = computed(() => {
  const { f, inverse, tail } = example.value
  if (mode.value === 0) return '\\int_0^1 ' + f + '\\,dx'
  if (mode.value === 1) return '1+\\int_1^{+\\infty}' + tail + '\\,dy'
  return '1+\\int_1^{+\\infty}' + inverse + '\\,dx'
})
const verdict = computed(() => {
  if (example.value.power === 1) return '翻折后仍是 1/x，两端都发散。'
  return example.value.power < 1
    ? '尾部面积为 1，加上正方形，总面积为 2。'
    : '翻折后的尾部面积无限大，原积分发散。'
})

// Sample by height so the curve stays smooth next to the vertical axis.
// The two axes use the same scale. Only the part above the unit square folds.
const unit = 84
const extent = 4
const curve = computed(() => Array.from({ length: 161 }, (_, i) => {
  const y = 1 + (extent - 1) * i / 160
  return (i ? 'L' : 'M') + (unit * widthAt(y)).toFixed(3) + ' ' + (unit * y).toFixed(3)
}).join(' '))
const region = computed(() => curve.value + ' H0 V' + unit + ' Z')
</script>

<template>
  <section class="power-reflection-demo">
    <header>
      <h1>零点附近的面积，翻到无穷远处</h1>
      <div class="switch" role="group" aria-label="选择幂指数">
        <button v-for="item in examples" :key="item.p" type="button"
          :aria-pressed="example.power === item.power" :data-power="item.power"
          @click="example=item">p = {{ item.p }}</button>
      </div>
    </header>
    <div class="layout">
      <svg class="chart" viewBox="0 0 440 420" role="img"
        :aria-label="'p = '+example.p+'，'+modes[mode]+'。'+(reflected?'单位正方形不动，上方区域翻到右侧。':'曲线经过 (1,1)，向上无限延伸。')">
        <g transform="translate(45 378) scale(1 -1)">
          <path v-for="n in [1,2,3,4]" :key="n" class="grid"
            :d="'M0 '+unit*n+'h336 M'+unit*n+' 0v336'"/>
          <path class="axis" d="M0 364V0H364 M-5 356l5 8 5-8 M356 -5l8 5-8 5"/>
          <rect :width="unit" :height="unit" :class="mode === 0 ? 'area' : 'square'" data-mark="square" />
          <path v-if="mode" class="diagonal" d="M84 84L336 336"/>
          <path v-if="reflected" class="ghost" :d="curve"/>
          <g class="fold" :class="{ reflected }" data-mark="tail">
            <path class="area" :d="region"/>
            <path class="boundary" :d="curve"/>
            <path class="extension" :d="'M'+unit*widthAt(extent)+' 336v17m-4-6 4 6 4-6'"/>
            <line v-if="mode" class="strip" x1="0" :y1="height*unit" :x2="width*unit" :y2="height*unit"/>
            <line v-else class="strip" :x1="width*unit" y1="0" :x2="width*unit" :y2="height*unit"/>
            <circle class="point" :cx="width*unit" :cy="height*unit" r="5"/>
          </g>
          <path class="edge" :d="mode ? 'M84 0V84H0' : 'M84 0V84'" :class="{ split: mode }"/>
          <circle class="corner" cx="84" cy="84" r="3.5"/>
        </g>
        <g class="labels">
          <text x="31" y="397">O</text>
          <text x="423" y="384" class="letter">x</text>
          <text x="27" y="21" class="letter">y</text>
          <g v-for="n in [1,2,3,4]" :key="n">
            <text :x="45+n*unit" y="399">{{ n }}</text>
            <text x="27" :y="383-n*unit">{{ n }}</text>
          </g>
          <text v-if="mode" x="87" y="341" class="square-label">面积 1</text>
          <text v-if="mode" x="335" y="63" class="letter">y = x</text>
          <text v-if="!reflected" x="160" y="316">(1, 1)</text>
          <text :x="45+unit*(reflected?height:width)+(reflected?22:12)" :y="378-unit*(reflected?width:height)-(reflected?10:18)"
            class="letter point-label">{{ reflected ? 'P′' : 'P' }}</text>
        </g>
      </svg>
      <div class="reading">
        <div class="switch steps" role="group" aria-label="选择观察方式">
          <button v-for="(name,i) in modes" :key="name" type="button" :data-cut="i"
            :aria-pressed="mode===i" @click="mode=i">{{ name }}</button>
        </div>
        <div v-if="mode===0" class="explanation">
          <strong>竖着切，量高度</strong>
          <MathFormula :tex="'y=x^{-p}='+example.f" />
          <p>从横轴量到曲线。越靠近零点，竖直线段越长。</p>
        </div>
        <div v-else-if="mode===1" class="explanation">
          <strong>横着切，量宽度</strong>
          <MathFormula :tex="'y=x^{-p}\\;\\Longrightarrow\\; x=y^{-1/p}='+example.tail" />
          <p>先留下单位正方形。上方的水平线段从纵轴一直伸到曲线。</p>
        </div>
        <div v-else class="explanation">
          <strong>翻折后，宽度变成高度</strong>
          <MathFormula :tex="'y=x^{-1/p}='+example.inverse" />
          <p>蓝色正方形留在原处。上方的紫色区域翻到右侧，面积不变。</p>
        </div>
        <div class="result" aria-live="polite">
          <MathFormula :tex="integral" display />
          <span v-if="reflected" data-mark="verdict">{{ verdict }}</span>
        </div>
        <label class="slider">
          <span>沿曲线移动切片</span><MathFormula :tex="pointLabel"/>
          <input type="range" v-model.number="height" min="1.1" max="3.9" step="0.05"
            aria-label="移动切片" :aria-valuetext="pointLabel"/>
        </label>
      </div>
    </div>
  </section>
</template>

<style scoped>
.power-reflection-demo { --curve: #7041ce; --square: #14799b; --slice: #bf5014; }
:root[data-theme="dark"] .power-reflection-demo { --curve: #c09cff; --square: #75ceef; --slice: #ffc381; }
header, .switch { display: flex; align-items: center; }
header { gap: 12px; flex-wrap: wrap; justify-content: space-between; padding-bottom: 14px; border-bottom: 1px solid var(--border); }
h1 { font-size: clamp(20px,2vw,27px); margin: 0; }
.switch { background: var(--surface-muted); padding: 3px; border-radius: 7px; }
.switch button { background: transparent; border: none; border-radius: 5px; padding: 8px 16px; color: var(--ink-muted); font-size: 15px; }
.switch button:hover { color: var(--curve); }
.switch button[aria-pressed="true"] { color: var(--on-accent); background: var(--accent-solid); font-weight: 600; }
.layout { display: grid; gap: 4%; grid-template-columns: 1.1fr 1fr; align-items: center; padding: 12px 0 0; }
.chart { display: block; width: 100%; height: clamp(360px, 51vh, 475px); }
.grid, .axis, .diagonal, .edge, .boundary, .extension, .ghost { fill: none; stroke: var(--ink-muted); stroke-linecap: round; stroke-linejoin: round; }
.grid { stroke: var(--border); stroke-dasharray: 3 5; }
.axis { stroke-width: 1.7; }
.diagonal, .ghost { stroke-dasharray: 6 6; stroke-width: 1.5; }
.ghost { stroke: var(--curve); opacity: .55; }
.area { fill: var(--curve); fill-opacity: .21; }
.square { fill: var(--square); fill-opacity: .2; }
.edge, .boundary, .extension { stroke: var(--curve); stroke-width: 3; }
.edge.split { stroke: var(--square); stroke-width: 2; }
.corner { fill: var(--curve); }
.fold { transform-origin: 0 0; transform-box: view-box; transform: rotate3d(1,1,0,0deg); transition: transform 1s ease-in-out; }
.fold.reflected { transform: rotate3d(1,1,0,180deg); }
.strip { stroke: var(--slice); stroke-linecap: round; stroke-width: 5; }
.point { fill: var(--slice); stroke: var(--surface); stroke-width: 2; }
.labels { fill: var(--ink-muted); text-anchor: middle; font-size: 15px; }
.letter { font: italic 19px Georgia,serif; }
.square-label { fill: var(--square); font-weight: 650; }
.point-label { fill: var(--slice); stroke: var(--surface); stroke-width: 4; paint-order: stroke; }
.reading { min-width: 0; padding-right: 3%; }
.steps button { flex: 1; white-space: nowrap; }
.steps button:last-child { flex: 1.45; }
.explanation { margin: 18px 0 12px; }
.explanation strong { display: block; font-size: 18px; margin-bottom: 8px; }
.explanation .math-formula { color: var(--curve); font-size: 20px; }
p, .slider { font-size: 15px; color: var(--ink-muted); line-height: 1.6; }
p { margin: 8px 0 0; }
.result { display: grid; align-content: center; min-height: 102px; text-align: center; font-size: 20px; border-block: 1px solid var(--border); }
.result :deep(.katex-display) { margin: 8px 0; }
.result span { font-size: 15px; color: var(--curve); padding-bottom: 6px; }
.slider { margin-top: 14px; display: grid; align-items: center; grid-template-columns: 1fr auto; }
.slider .math-formula { color: var(--slice); }
input { grid-column: 1/-1; width: 100%; margin: 5px 0 0; height: 25px; accent-color: var(--slice); }
@media (prefers-reduced-motion: reduce) { .fold { transition: none; } }
@media (max-width: 910px) { .switch button { padding-inline: 8px; } .reading { padding: 0; } }
@media (max-width: 740px) {
  .layout { grid-template-columns: 1fr; gap: 14px; }
  .chart { height: auto; max-height: 345px; }
  header { justify-content: center; }
}
</style>
