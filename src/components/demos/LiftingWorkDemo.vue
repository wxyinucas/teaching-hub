<script setup>
import { computed, onBeforeUnmount, onDeactivated, ref } from 'vue'
import { workCell, workStrip } from '../../lib/liftingWork.js'
import MathFormula from '../MathFormula.vue'
import LiftingPool from './LiftingPool.vue'

const views = [
  { pool: false, byPath: false, name: '两桶水 · 按桶' },
  { pool: false, byPath: true, name: '两桶水 · 按路程' },
  { pool: true, byPath: false, name: '一池水 · 按水层' },
  { pool: true, byPath: true, name: '一池水 · 按路程' },
]
const view = ref(0)
const pool = computed(() => views[view.value].pool)
const byPath = computed(() => views[view.value].byPath)
const selection = ref([1, 1, 1, 1])
const index = computed(() => selection.value[view.value])
const columns = computed(() => pool.value ? ['上层', '下层'] : ['甲桶', '乙桶'])
const rows = ['0–1 m', '1–3 m']
const joules = computed(() => pool.value ? 'kJ' : 'J')
const cells = computed(() => rows.map((_, row) => columns.value.map((_, column) =>
  workCell({ pool: pool.value, row, column }))))
const parts = computed(() => rows.map((_, i) =>
  workStrip({ pool: pool.value, byPath: byPath.value, index: i })))
const selected = computed(() => parts.value[index.value])
const focus = computed(() => {
  const i = index.value
  if (!pool.value) {
    if (!byPath.value) return i ? '乙桶从 3 m 深处出发，走完上下两段。' : '甲桶从 1 m 深处出发，只走上面一段。'
    return i ? '甲桶停在台阶上，乙桶先上升 2 m。' : '两桶在 1 m 处会合，再一起上升 1 m。'
  }
  if (!byPath.value) return columns.value[i] + '水要提到池口，平均提升 ' + selected.value.distance + ' m。'
  return i ? '只有右侧的水加入，经过的水重从 0 增至 20 kN。' : '两侧的水都开始加入，经过的水重从 20 增至 40 kN。'
})
const partFormula = computed(() => {
  const { weight, distance, work } = selected.value
  return weight + '\\times ' + distance + '=' + work
})

const progress = ref(0)
const playing = ref(false)
const meeting = 2 / 3
const front = computed(() => 3 - 3 * progress.value)
const pathRow = computed(() => front.value > 1 ? 1 : 0)
// In the path view, every source below the sweep line travels with it.
// In the source view, each bucket or layer starts moving immediately.
function crossing(row, column) {
  if (progress.value <= 0 || progress.value >= 1) return false
  if (byPath.value) return row === pathRow.value && column >= row
  const lift = 3 - front.value
  if (pool.value) {
    const layers = parts.value
    return layers[column].start - lift < layers[row].end && layers[column].end - lift > layers[row].start
  }
  const depth = [1, 3][column] - lift
  return depth > 0 && (row === 0 ? depth <= 1 : depth > 1)
}
let frame
function pause() {
  if (frame != null) cancelAnimationFrame(frame)
  frame = undefined
  playing.value = false
}
function advance(value) {
  progress.value = value
  if (byPath.value) selection.value[view.value] = pathRow.value
}
function seek(value) {
  pause()
  advance(byPath.value && Math.abs(value - meeting) < .006 ? meeting : value)
}
function toggle() {
  if (playing.value) return pause()
  advance(progress.value >= 1 ? 0 : progress.value)
  const from = progress.value
  const start = performance.now()
  // Hold the two sources level for a moment before they rise together.
  const hold = byPath.value && from < meeting ? 850 : 0
  const toStep = (meeting - from) * 9000
  playing.value = true
  const tick = now => {
    const elapsed = Math.max(0, now - start)
    const atStep = hold && elapsed >= toStep && elapsed < toStep + hold
    const travel = elapsed >= toStep + hold ? elapsed - hold : elapsed
    advance(atStep ? meeting : Math.min(1, from + travel / 9000))
    if (progress.value < 1) frame = requestAnimationFrame(tick)
    else pause()
  }
  frame = requestAnimationFrame(tick)
}
onDeactivated(pause)
onBeforeUnmount(pause)

// Keep the same depth when comparing the two path views.
function choose(next, part) {
  if (views[next].pool !== pool.value && !(byPath.value && views[next].byPath)) seek(0)
  if (views[next].byPath !== byPath.value) pause()
  view.value = next
  if (part != null) {
    if (byPath.value) pause()
    selection.value[next] = part
  } else if (byPath.value) selection.value[next] = pathRow.value
}
function selectPart(path, i) {
  choose((pool.value ? 2 : 0) + Number(path), i)
}
</script>

<template>
  <section class="lifting-work-demo">
    <header>
      <h1>同一份功，两种算法</h1>
      <div class="choices" role="group" aria-label="选择提水演示">
        <button v-for="(scene,i) in views" :key="i" type="button" :data-lift-view="i"
          :aria-pressed="view===i" @click="choose(i)">{{ scene.name }}</button>
      </div>
    </header>
    <div class="layout">
      <div class="stage">
        <LiftingPool :pool="pool" :by-path="byPath" :index="index" :strip="selected" :front="front"
          @pick="selectPart(byPath, $event)" />
        <div class="transport">
          <button type="button" class="play" data-lift-action="play" @click="toggle">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path :d="playing?'M3 2h4v12H3zM10 2h4v12h-4z':'M3 1 15 8 3 15Z'" fill="currentColor"/>
            </svg>
            {{ playing ? '暂停' : progress===1 ? '重播' : progress>0 ? '继续' : '向上提' }}
          </button>
          <input type="range" min="0" max="1" step="0.001" aria-label="提水演示进度"
            :aria-valuetext="Math.round(100*progress)+'%'" :value="progress" @input="seek($event.target.valueAsNumber)"/>
          <button v-if="byPath" type="button" class="reset" data-lift-action="step" @click="seek(meeting)">停在 1 m</button>
          <button type="button" class="reset" data-lift-action="reset" @click="seek(0)">复位</button>
        </div>
      </div>
      <div class="ledger">
        <div class="reading">
          <strong>{{ byPath ? '横着加 · 谁会经过这一段？' : pool ? '竖着加 · 这层水要提升多远？' : '竖着加 · 这桶水要提升多远？' }}</strong>
          <p>{{ focus }}</p>
        </div>
        <table aria-label="每桶或每层水在各段路程上对应的功">
          <thead><tr>
            <th scope="col">功（{{ joules }}）</th>
            <th v-for="(name,c) in columns" :key="c" scope="col" :class="{lit:!byPath && c===index}">
              <button type="button" :data-lift-column="c" :aria-pressed="!byPath && c===index"
                @click="selectPart(false,c)">{{ name }} ↓</button>
            </th>
          </tr></thead>
          <tbody>
            <tr v-for="(name,row) in rows" :key="row">
              <th scope="row" :class="{lit:byPath && row===index}">
                <button type="button" :data-lift-row="row" :aria-pressed="byPath && row===index"
                  @click="selectPart(true,row)">{{ name }} →</button>
              </th>
              <td v-for="(value,c) in cells[row]" :key="c"
                :class="{lit:(byPath?row:c)===index, empty:!value, passing:crossing(row,c)}">
                <button type="button" tabindex="-1" :aria-label="columns[c]+'，'+name+'，'+value+joules"
                  @click="selectPart(byPath,byPath?row:c)">{{ value || '—' }}</button>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="hint">
          <span v-if="progress>0 && progress<1" class="now">圆点标出此刻正在通过的路段。</span>
          <span v-else>{{ pool ? '上层与下层各重 20 kN，在本层内平均走半段。' : '每格只算一桶水在一段路上的功。' }}</span>
        </div>
        <div class="amount" aria-live="polite">
          <span v-if="pool">{{ byPath ? '平均水重 × 路段长度' : '水层重量 × 平均距离' }}</span>
          <span v-else>{{ byPath ? '这段路' : '这桶水' }}</span>
          <MathFormula :tex="partFormula" />
          <span class="unit">{{ joules }}</span>
        </div>
      </div>
    </div>
    <footer>
      <div class="sum" data-lift-total>
        <strong>总功</strong>
        <template v-for="(part,i) in parts" :key="i">
          <span v-if="i">+</span>
          <button type="button" :class="{current:i===index}" @click="selectPart(byPath,i)">{{ part.work }}</button>
        </template>
        <span>=</span><b>{{ selected.total }} {{ joules }}</b>
      </div>
      <div v-if="pool" class="integral">
        <MathFormula :tex="byPath ? 'W=\\int_0^H g[M-m(h)]\\,dh' : 'W=\\int_0^H gh\\,m^{\\prime}(h)\\,dh'" />
      </div>
      <span v-else class="units">重量（N）× 路程（m）= 功（J）</span>
    </footer>
  </section>
</template>

<style scoped>
.lifting-work-demo { --lift: #6933d1; --water: #2377a7; --tint: color-mix(in srgb, var(--lift) 11%, var(--surface)); }
:root[data-theme="dark"] .lifting-work-demo { --lift: #c0a0ff; --water: #79c4f0; }
header, .choices, .transport, .amount, footer, .sum, .play { display: flex; align-items: center; }
header, footer { justify-content: space-between; gap: 10px; flex-wrap: wrap; }
header { padding-bottom: 14px; border-bottom: 1px solid var(--border); }
h1 { margin: 0; font-size: clamp(21px, 2.15vw, 28px); letter-spacing: -.02em; }
button { color: var(--ink-muted); background: transparent; border: none; font-size: 14px; border-radius: 5px; }
button:hover { color: var(--lift); }
.choices { background: var(--surface-muted); padding: 3px; border-radius: 7px; }
.choices button { padding: 8px 14px; white-space: nowrap; }
.choices button:nth-child(3) { margin-left: 8px; }
.choices button[aria-pressed="true"], .play { background: var(--accent-solid); color: var(--on-accent); font-weight: 600; }
.layout { display: grid; grid-template-columns: minmax(0,1.23fr) minmax(0,1fr); align-items: center; gap: 4%; padding: 12px 0 18px; }
.stage { min-width: 0; }
.stage svg.lift-pool { display: block; width: 100%; height: clamp(276px,40vh,370px); }
.transport { gap: 14px; margin-top: 12px; padding: 8px 13px; background: var(--surface-muted); border-radius: 8px; }
.play { justify-content: center; min-width: 95px; padding: 9px; gap: 7px; }
.play:hover { color: var(--on-accent); background: var(--accent-solid-strong); }
input { min-width: 0; flex: 1; height: 26px; accent-color: var(--accent); cursor: pointer; }
.reset { padding: 6px; white-space: nowrap; }
.ledger { min-width: 0; }
.reading strong { font-size: clamp(16px,1.52vw,20px); }
.reading p { font-size: 15px; margin: 7px 0 14px; line-height: 1.6; }
table { table-layout: fixed; width: 100%; border-collapse: collapse; color: var(--ink); }
th, td { border-bottom: 1px solid var(--border); padding: 0; transition: background .18s; }
th { color: var(--ink-muted); font-size: 14px; font-weight: 500; }
th:first-child { width: 24%; }
table button { width: 100%; padding: 10px 0; }
th button { font-size: 15px; }
td button { font-family: KaTeX_Main, Georgia, serif; font-size: 21px; line-height: 1.2; color: inherit; }
td { position: relative; }
.now::before, .passing::before { content: ''; display: inline-block; background: var(--water); height: 8px; width: 8px; border-radius: 50%; }
.now::before { margin-right: 7px; vertical-align: 1px; }
.passing::before { position: absolute; left: 14%; top: calc(50% - 4px); pointer-events: none; }
td.empty button { font-size: 16px; color: var(--ink-subtle); }
th button:hover, td button:hover { background: var(--accent-soft); }
.lit { background: var(--tint); }
.lit button, .lit.empty button { color: var(--lift); font-weight: 650; }
.hint, .units { color: var(--ink-muted); font-size: 14px; }
.hint { margin: 12px 0; line-height: 1.6; }
.amount { gap: 6px; color: var(--lift); font-size: 17px; min-height: 36px; }
.amount span:first-child { margin-right: 8px; font-size: 15px; }
footer { min-height: 60px; padding-top: 12px; border-top: 1px solid var(--border); }
.sum { gap: 8px; font-size: 22px; }
.sum strong { font-size: 16px; margin-right: 6px; }
.sum button { font-size: inherit; padding: 3px 8px; color: var(--ink); }
.sum button:hover, .sum .current { background: var(--tint); color: var(--lift); }
.sum b { color: var(--accent-text); }
.integral { font-size: 17px; }
@media (max-width: 970px) {
  .transport { gap: 5px; padding: 7px; }
  .play { min-width: 74px; }
  .reset { padding: 4px; }
  .layout { gap: 20px; grid-template-columns: minmax(0,1.08fr) minmax(0,1fr); }
  .choices button { padding: 8px 10px; }
  .stage svg.lift-pool { height: auto; }
  .sum { font-size: 19px; gap: 4px; }
  td button { padding-block: 8px; }
  .amount { font-size: 15px; }
  .reading p, th button { font-size: 14px; }
  .hint { font-size: 13px; }
}
@media (max-width: 760px) {
  .layout { grid-template-columns: 1fr; gap: 20px; }
  .choices { width: 100%; display: grid; grid-template-columns: repeat(2,1fr); }
  .choices button:nth-child(3) { margin: 0; }
  .stage svg.lift-pool { max-height: 300px; }
  .ledger { width: 100%; }
  .sum { font-size: 18px; gap: 3px; }
  .amount { flex-wrap: wrap; }
}
</style>
