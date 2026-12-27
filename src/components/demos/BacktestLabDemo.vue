<script setup>
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import rows from './strategy/w14.json'

// 两条账户轨迹和成交记录来自同一次课堂回测，前端只做读数和比较。
const principal = rows[0].equity
const last = rows.length - 1
const indexOf = date => rows.findIndex(row => row.date === '2026-' + date)
const initial = indexOf('07-01')
const benchmarkStart = indexOf('06-08')
const labels = { trades: '信号与成交', assets: '资产与回撤', relative: '相对基准' }
const signals = { buy: '买入', sell: '卖出', hold: '观望' }
const skipped = { already_holding: '已有持仓，不加仓', no_position: '空仓，无股可卖', hold: '观望，不交易' }

let peak = 0
const data = rows.map((row, i) => {
  // 与课堂 Notebook 一致，等高时记录最近一次到达峰值的日期。
  if (row.equity >= rows[peak].equity) peak = i
  return { ...row, peak, drawdown: row.equity / rows[peak].equity - 1, gap: row.equity - row.benchmark }
})
const trough = data.reduce((low, row, i) => row.drawdown < data[low].drawdown ? i : low, 0)
const high = data[trough].peak
const shortcuts = {
  trades: [initial, indexOf('07-02'), indexOf('07-06'), last],
  assets: [high, trough, last],
  relative: [indexOf('06-25'), indexOf('07-24'), indexOf('07-31'), last],
}
const trades = data.flatMap((row, i) => row.status === 'filled' ? [i] : [])

const md = i => rows[i].date.slice(5).split('-').map(Number).join('/')
const options = { minimumFractionDigits: 2, maximumFractionDigits: 2 }
const money = new Intl.NumberFormat('en-US', options).format
const price = new Intl.NumberFormat('en-US', { ...options, maximumFractionDigits: 3 }).format
const signed = new Intl.NumberFormat('en-US', { ...options, signDisplay: 'exceptZero' }).format
const change = value => value == null ? '—' : signed(value).replace('-', '−')
const percent = value => change(value * 100) + '%'
const tone = value => Math.abs(value) < .005 ? '' : value > 0 ? 'buy' : 'sell'

const view = ref('trades')
const day = ref(initial)
const preview = ref(null)
const cursor = computed(() => preview.value ?? day.value)
const row = computed(() => data[cursor.value])
const previous = computed(() => data[cursor.value - 1])
const delta = key => previous.value ? row.value[key] - previous.value[key] : null

function select(i) {
  day.value = Math.min(last, Math.max(0, i))
  preview.value = null
}
function choose(id) {
  view.value = id
  preview.value = null
}
function keydown(event) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  if (event.target.closest?.('input,select,textarea,[contenteditable=true]')) return
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  select(day.value + (event.key === 'ArrowLeft' ? -1 : 1))
}

const canvas = ref(null)
const width = ref(780)
const height = ref(340)
let observer
onMounted(() => {
  window.addEventListener('keydown', keydown)
  if (!window.ResizeObserver) return
  observer = new ResizeObserver(([entry]) => {
    width.value = Math.max(240, Math.round(entry.contentRect.width))
    height.value = Math.max(160, Math.round(entry.contentRect.height))
  })
  observer.observe(canvas.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('keydown', keydown)
})

const gradientId = useId()
const series = computed(() => ({ trades: ['close'], assets: ['benchmark', 'equity'], relative: ['gap'] })[view.value])
const reference = computed(() => view.value === 'assets' ? principal : 0)
const left = 12
const right = computed(() => width.value - (view.value === 'assets' ? 68 : 53))
const bottom = computed(() => height.value - 34)
const x = i => left + (right.value - left) * i / last
const scale = computed(() => {
  const values = data.flatMap(row => series.value.map(key => row[key]))
  if (view.value === 'trades') values.push(...trades.map(i => data[i].fill))
  const min = Math.min(...values)
  const max = Math.max(...values)
  const ideal = (max - min) / Math.max(3, Math.min(9, Math.floor(bottom.value / 50)))
  const step = [5, 10, 15, 20, 25, 50, 100, 150, 200, 250, 300].find(n => n >= ideal)
  const ticks = []
  const start = reference.value + Math.ceil((min - reference.value) / step) * step
  for (let n = start; n <= max; n += step) ticks.push(n)
  return { min, max, ticks }
})
function y(value) {
  const { min, max } = scale.value
  const pad = view.value === 'assets' ? 24 : 14
  return pad + (max - value) / (max - min) * (bottom.value - 2 * pad)
}
const curves = computed(() => series.value.map(key => ({
  key, points: data.map((r, i) => x(i) + ',' + y(r[key])).join(' '),
})))
const tagX = computed(() => Math.min(right.value - 29, Math.max(left + 29, x(cursor.value))))
const dateTicks = computed(() => {
  const count = Math.max(2, Math.floor((right.value - left) / 92))
  return Array.from({ length: count + 1 }, (_, i) => Math.round(last * i / count))
    .filter(i => Math.abs(x(i) - tagX.value) > (i === 0 || i === last ? 78 : 56))
})

function dayAt(event) {
  const mark = event.target.closest?.('[data-index]')
  if (mark) return Number(mark.dataset.index)
  const px = event.clientX - canvas.value.getBoundingClientRect().left
  return Math.max(0, Math.min(last, Math.round((px - left) / (right.value - left) * last)))
}
function inspect(event) {
  if (event.pointerType === 'mouse') preview.value = dayAt(event)
}
</script>

<template>
  <div class="backtest-lab">
    <h1 class="sr-only">AAPL 通道突破策略 V1 回测</h1>
    <div class="tools">
      <nav aria-label="选择观察视角">
        <button v-for="(label, id) in labels" :key="id" type="button" :aria-pressed="id === view"
          @click="choose(id)">{{ label }}</button>
      </nav>
      <button type="button" class="reset" title="回到 7 月 1 日的信号与成交" @click="choose('trades'); select(initial)">复位</button>
    </div>

    <div class="terminal">
      <header>
        <div class="quote">
          <strong>AAPL<span>.US</span></strong>
          <span>收盘 <b>{{ price(row.close) }}</b></span>
          <time :datetime="row.date">{{ row.date }}</time>
          <small v-if="preview != null">预览</small>
        </div>
        <div class="settings">V1 · 5 日收盘通道<span>金额单位 USD</span></div>
      </header>

      <div class="ledger-display">
        <section class="visual" :aria-label="labels[view]">
          <div v-if="view === 'trades'" class="legend">
            <span><i class="close"></i>收盘价</span>
            <span><b class="buy">▲</b> 买入成交</span>
            <span><b class="sell">▼</b> 卖出成交</span>
          </div>
          <div v-else-if="view === 'assets'" class="legend">
            <span><i></i>V1 总资产</span>
            <span><i class="benchmark"></i>基准总资产</span>
            <span><i class="reference"></i>初始本金</span>
          </div>
          <div v-else class="legend">
            <span><i></i>差额 = V1 总资产 − 基准总资产</span>
            <span class="buy">正值领先</span><span class="sell">负值落后</span>
          </div>

          <div ref="canvas" class="chart" @pointermove="inspect" @pointerleave="preview = null"
            @click="select(dayAt($event))">
            <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="labels[view] + '，' + row.date">
              <g v-for="v in scale.ticks" :key="v">
                <line :x1="left" :x2="right" :y1="y(v)" :y2="y(v)" class="grid" />
                <text :x="right + 10" :y="y(v) + 5">{{ v.toLocaleString('en-US') }}</text>
              </g>
              <g v-if="view === 'relative'">
                <defs>
                  <linearGradient :id="gradientId" gradientUnits="userSpaceOnUse" x1="0" x2="0" :y1="y(0) - 1" :y2="y(0) + 1">
                    <stop offset="50%" stop-color="var(--rise)" />
                    <stop offset="50%" stop-color="var(--fall)" />
                  </linearGradient>
                </defs>
                <polygon :points="`${left},${y(0)} ${curves[0].points} ${right},${y(0)}`" :fill="`url(#${gradientId})`" opacity=".14" />
              </g>
              <line v-if="view !== 'trades'" :x1="left" :x2="right" :y1="y(reference)" :y2="y(reference)" class="reference" />
              <polyline v-for="line in curves" :key="line.key" :points="line.points" :class="line.key" />
              <g v-if="view === 'assets'">
                <g v-for="i in [high, trough]" :key="i" :data-index="i">
                  <circle :cx="x(i)" :cy="y(data[i].equity)" r="5.5" class="point equity" />
                  <text :x="x(i)" :y="y(data[i].equity) + (i === high ? -14 : 24)" class="annotation"
                    :text-anchor="i === high && width > 490 ? 'middle' : i === high ? 'start' : 'end'">
                    {{ i === high ? '峰' : '谷' }} {{ md(i) }} · {{ money(data[i].equity) }}
                  </text>
                </g>
              </g>
              <line :x1="x(cursor)" :x2="x(cursor)" y1="0" :y2="bottom + 5" class="cursor" />
              <circle v-for="key in series" :key="key" :cx="x(cursor)" :cy="y(row[key])" r="5.5" :class="['point', key]" />
              <g v-if="view === 'trades'">
                <path v-for="i in trades" :key="i" :class="['trade', data[i].action]" :data-index="i"
                  :transform="`translate(${x(i)} ${y(data[i].fill)}) scale(1 ${data[i].action === 'buy' ? 1 : -1})`"
                  d="M0 -7 L7 6 H-7 Z" />
              </g>
              <text v-for="i in dateTicks" :key="i" :x="x(i)" :y="height - 9"
                :text-anchor="i === 0 ? 'start' : i === last ? 'end' : 'middle'">{{ md(i) }}</text>
              <rect :x="tagX - 29" :y="height - 27" width="58" height="25" rx="4" fill="var(--accent-solid)" />
              <text class="tag" text-anchor="middle" :x="tagX" :y="height - 9">{{ md(cursor) }}</text>
            </svg>
          </div>

          <p v-if="view === 'trades'" class="caption">
            空仓买 10 股，持仓不加仓，卖出时清仓。取当日最高价和最低价的中点模拟成交。
          </p>
          <p v-else-if="view === 'assets'" class="caption">
            V1 全期最大回撤　{{ md(high) }} → {{ md(trough) }}　
            <strong>减少 {{ money(data[high].equity - data[trough].equity) }}（{{ money(-data[trough].drawdown * 100) }}%）</strong>
          </p>
          <p v-else class="caption">今日差额变化 = V1 今日资产变动 − 基准今日资产变动</p>
        </section>

        <aside :aria-label="row.date + ' 账户明细'">
          <template v-if="view === 'trades'">
            <section>
              <h2>今日执行
                <strong v-if="row.shares" :class="row.action">{{ signals[row.action] }} {{ row.shares }} 股</strong>
                <strong v-else>成交 0 股</strong>
              </h2>
              <dl>
                <dt>{{ previous ? md(cursor - 1) : '前日' }} 收盘信号</dt><dd>{{ previous ? signals[row.action] : '—' }}</dd>
                <dt>执行前持仓</dt><dd>{{ previous?.position ?? 0 }} 股</dd>
                <template v-if="row.shares">
                  <dt>模拟成交价</dt><dd>{{ price(row.fill) }}</dd>
                </template>
                <template v-else>
                  <dt>未成交原因</dt><dd>{{ previous ? skipped[row.status] : '首日无信号待执行' }}</dd>
                </template>
              </dl>
            </section>
            <section>
              <h2>收盘账户<strong>{{ row.position }} 股</strong></h2>
              <dl>
                <dt>现金</dt><dd>{{ money(row.cash) }}</dd>
                <dt>持仓市值</dt><dd>{{ money(row.position * row.close) }}</dd>
                <dt>V1 总资产</dt><dd class="result">{{ money(row.equity) }}</dd>
              </dl>
            </section>
            <section>
              <h2>今日收盘信号<strong :class="row.decision">{{ signals[row.decision] }}</strong></h2>
              <p v-if="cursor < last">下一个交易日 {{ md(cursor + 1) }} 处理。</p>
              <p v-else>样本到此结束，无下一交易日。</p>
            </section>
          </template>

          <template v-else-if="view === 'assets'">
            <section>
              <h2>收盘总资产</h2>
              <dl>
                <dt>V1</dt><dd class="result">{{ money(row.equity) }}</dd>
                <dt>基准</dt><dd>{{ money(row.benchmark) }}</dd>
                <dt>V1 今日变动</dt><dd :class="tone(delta('equity'))">{{ change(delta('equity')) }}</dd>
              </dl>
            </section>
            <section>
              <h2>V1 收益率<strong :class="tone(row.equity - principal)">{{ percent(row.equity / principal - 1) }}</strong></h2>
              <dl>
                <dt>初始本金</dt><dd>{{ money(principal) }}</dd>
                <dt>较本金盈亏</dt><dd>{{ change(row.equity - principal) }}</dd>
              </dl>
            </section>
            <section>
              <h2>V1 较峰值回撤<strong :class="tone(row.equity - data[row.peak].equity)">{{ percent(row.drawdown) }}</strong></h2>
              <dl>
                <dt>峰值 · {{ md(row.peak) }}</dt><dd>{{ money(data[row.peak].equity) }}</dd>
                <dt>较峰值变动</dt><dd>{{ change(row.equity - data[row.peak].equity) }}</dd>
              </dl>
            </section>
          </template>

          <template v-else>
            <section>
              <h2>今日资产变动</h2>
              <dl>
                <dt>V1</dt><dd>{{ change(delta('equity')) }}</dd>
                <dt>基准</dt><dd>{{ change(delta('benchmark')) }}</dd>
                <dt>差额变化</dt><dd class="result" :class="tone(delta('gap'))">{{ change(delta('gap')) }}</dd>
              </dl>
            </section>
            <section>
              <h2>收盘总资产</h2>
              <dl>
                <dt>V1 · {{ row.position }} 股</dt><dd>{{ money(row.equity) }}</dd>
                <dt>基准 · {{ cursor >= benchmarkStart ? 10 : 0 }} 股</dt><dd>{{ money(row.benchmark) }}</dd>
              </dl>
            </section>
            <section>
              <h2>V1 − 基准</h2>
              <dl>
                <dt>{{ previous ? md(cursor - 1) : '前日' }} 差额</dt><dd>{{ previous ? change(previous.gap) : '—' }}</dd>
                <dt>今日差额</dt><dd class="result" :class="tone(row.gap)">{{ change(row.gap) }}</dd>
              </dl>
            </section>
          </template>
        </aside>
      </div>

      <footer>
        <div class="transport">
          <button type="button" aria-label="上一交易日" title="上一交易日" :disabled="day === 0" @click="select(day - 1)">‹</button>
          <select aria-label="当前交易日" :value="day" @change="select(Number($event.target.value))">
            <option v-for="(item, i) in data" :key="item.date" :value="i">{{ item.date }}</option>
          </select>
          <button type="button" aria-label="下一交易日" title="下一交易日" :disabled="day === last" @click="select(day + 1)">›</button>
        </div>
        <span class="hint">点击图表选日，按 ← → 逐日查看</span>
        <div class="shortcuts" role="group" aria-label="快捷日期">
          快捷日期
          <button v-for="i in shortcuts[view]" :key="i" type="button" :aria-pressed="day === i"
            @click="select(i)">{{ md(i) }}</button>
        </div>
      </footer>
    </div>
    <p class="source">
      <span>课堂固定行情 · {{ data.length }} 个交易日 · {{ data[0].date }} 至 {{ data[last].date }}</span>
      <span>两账户各从 {{ money(principal) }} 美元起步，费用为 0。基准在 {{ md(benchmarkStart) }} 买入 10 股后一直持有。</span>
    </p>
  </div>
</template>

<style scoped>
:global(.demo-reader[data-demo="backtest-lab"]) { position: relative; margin-top: 12px; }
:global(.demo-reader[data-demo="backtest-lab"] .demo-reader-toolbar) { position: absolute; top: 7px; right: 0; width: auto; }
:global(.demo-reader[data-demo="backtest-lab"]:fullscreen) { margin: 0; padding: 10px 22px; }
:global(.demo-reader[data-demo="backtest-lab"]:fullscreen .demo-reader-toolbar) { top: 17px; right: 22px; }
:global(.demo-reader[data-demo="backtest-lab"]:fullscreen .backtest-lab) { min-height: calc(100dvh - 20px); }
.backtest-lab {
  --rise: #00796b;
  --fall: #bd4534;
  --benchmark: #007669;
  --gutter: clamp(15px, 1.7vw, 28px);
  --size: clamp(15px, 1.2vw, 21px);
  min-height: min(1040px, 100dvh - 147px);
  font-variant-numeric: tabular-nums;
  font-size: var(--size);
  line-height: 1.45;
}
:global(:root[data-theme="dark"] .backtest-lab) { --rise: #52d9b1; --fall: #ff9181; --benchmark: #5dd6c4; }
.backtest-lab, .terminal { display: flex; flex-direction: column; }
.terminal { flex: 1; border: 1px solid var(--border); border-radius: 10px; background: var(--surface); overflow: hidden; }
button, select { font: inherit; border: 0; background: transparent; padding: 0; color: inherit; }
button:not(:disabled):hover, select:hover { color: var(--accent); }
button:disabled { opacity: .32; }
select { cursor: pointer; }
h2, p, dl, dd { margin: 0; }
.tools, nav, header, .quote, .settings, .legend, h2, footer, .transport, .shortcuts, .source { display: flex; align-items: center; }
.tools, header, h2, footer, .source { justify-content: space-between; }
.tools { padding-right: 86px; margin-bottom: 11px; }
nav { gap: clamp(18px, 2.4vw, 40px); }
nav button { border-bottom: 3px solid transparent; padding: 11px 1px; color: var(--ink-muted); font-size: 1.05em; font-weight: 600; }
nav button[aria-pressed="true"] { color: var(--accent); border-color: currentColor; }
.reset, .shortcuts button {
  padding: 0 12px;
  height: 35px;
  font-size: 14px;
  color: var(--accent-text);
  border-radius: 5px;
  background: var(--surface);
  border: 1px solid var(--border);
}
header { padding: 12px var(--gutter); border-bottom: 1px solid var(--border); gap: 10px; }
.quote, .settings { gap: clamp(12px, 1.35vw, 23px); color: var(--ink-muted); }
.quote strong, .quote b { color: var(--ink); font-size: 1.45em; letter-spacing: -.025em; }
.quote b { margin-left: 4px; font-weight: 570; }
.quote strong span { color: var(--ink-muted); font-size: .72em; }
.quote small { color: var(--accent); font-weight: 600; }
.settings { font-weight: 550; color: var(--ink); }
.settings span { padding-left: 1.15em; border-left: 1px solid var(--border); color: var(--ink-muted); font-size: .9em; font-weight: 400; }

.ledger-display { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) clamp(305px, 28%, 460px); min-height: 404px; }
.visual { min-width: 0; display: grid; grid-template-rows: auto minmax(235px, 1fr) auto; padding: 16px var(--gutter); gap: 12px; }
.legend { gap: 20px; color: var(--ink-muted); font-size: .94em; }
.legend i { display: inline-block; width: 22px; border-bottom: 3px solid var(--accent); margin: 0 6px 4px 0; }
.legend .close { border-color: var(--ink); }
.legend .benchmark { border-color: var(--benchmark); border-bottom-style: dashed; }
.legend .reference { border-bottom: 2px dashed var(--ink-subtle); }
.legend b { font-size: .9em; }
.buy { color: var(--rise); }
.sell { color: var(--fall); }
.chart { position: relative; min-height: 0; touch-action: pan-y; user-select: none; cursor: crosshair; }
svg { position: absolute; inset: 0; width: 100%; height: 100%; }
text { fill: var(--ink-muted); font-size: clamp(13px, 1vw, 16px); }
.grid { stroke: var(--border); stroke-dasharray: 3 4; }
line.reference { stroke: var(--ink-subtle); stroke-dasharray: 7 4; stroke-width: 1.6; }
.cursor { stroke: var(--accent); stroke-dasharray: 4 3; stroke-width: 1.4; }
polyline { fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
polyline.benchmark { stroke-width: 2.2; stroke-dasharray: 7 3; }
svg .benchmark { color: var(--benchmark); }
.equity, .gap { color: var(--accent); }
.point, .trade { fill: currentColor; stroke: var(--surface); stroke-width: 2; }
.trade { stroke-width: 1.3; stroke-linejoin: round; }
.annotation { font-weight: 650; fill: var(--accent); stroke: var(--surface); stroke-width: 5; paint-order: stroke; }
.tag { font-size: 14px; font-weight: 600; fill: var(--on-accent); }
.caption { font-size: .92em; color: var(--ink-muted); }
.caption strong { font-size: 1.08em; color: var(--accent-text); }

aside {
  display: grid;
  border-left: 1px solid var(--border);
  background: color-mix(in srgb, var(--surface-muted) 35%, var(--surface));
  padding: 0 var(--gutter);
}
aside section { display: flex; justify-content: center; flex-direction: column; padding: 13px 0; gap: .62em; }
aside section + section { border-top: 1px solid var(--border); }
h2 { color: var(--accent-text); font-size: 1.08em; font-weight: 640; }
h2 strong { font-size: 1.06em; font-weight: 650; }
dl { display: grid; grid-template-columns: auto 1fr; gap: .38em 4px; }
dt, aside p { color: var(--ink-muted); }
dd { font-weight: 550; text-align: right; }
.result { font-weight: 670; color: var(--accent); }
.result.buy { color: var(--rise); }
.result.sell { color: var(--fall); }

footer { border-top: 1px solid var(--border); padding: 12px var(--gutter); gap: 10px; }
.transport { gap: 6px; }
.transport button { width: 39px; height: 38px; border-radius: 5px; background: var(--surface-muted); font: 25px/1 system-ui; }
select { font-weight: 600; color: var(--accent-text); height: 38px; }
.hint, .shortcuts { color: var(--ink-muted); font-size: .9em; }
.shortcuts { gap: 8px; }
.shortcuts button { font-size: 1.08em; height: 38px; min-width: 58px; font-weight: 550; }
.shortcuts button[aria-pressed="true"] { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-border); }
.source { margin-top: 10px; gap: 8px; font-size: clamp(12px, .95vw, 16px); color: var(--ink-muted); }

@media (max-height: 805px) {
  .backtest-lab { --size: 15px; }
  .ledger-display { min-height: 350px; }
  header, footer { padding-block: 9px; }
  aside section { gap: .45em; padding-block: 10px; }
  dl { row-gap: .26em; }
  .visual { padding-block: 12px; gap: 8px; }
}
@media (max-width: 1080px) {
  .ledger-display { grid-template-columns: minmax(0, 1fr) 278px; }
  .legend { gap: 13px; }
  .caption { min-height: 2.9em; display: flex; flex-wrap: wrap; align-content: center; }
  .hint { font-size: 13px; }
  .shortcuts button { padding-inline: 9px; min-width: 52px; }
}
@media (max-width: 950px) {
  .ledger-display { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(340px, 1fr) auto; }
  aside { grid-template-columns: repeat(3, 1fr); padding: 15px 0; border-left: 0; border-top: 1px solid var(--border); }
  aside section { justify-content: flex-start; padding: 0 14px; font-size: 14px; }
  aside section + section { border: 0; border-left: 1px solid var(--border); }
  .hint { display: none; }
  .caption { min-height: auto; }
  .source { font-size: 12px; flex-wrap: wrap; gap: 3px; }
}
@media (max-width: 740px) {
  header, footer, .legend { flex-wrap: wrap; }
  .settings span { display: none; }
  aside { grid-template-columns: 1fr; padding: 0 15px; }
  aside section { padding: 14px 0; }
  aside section + section { border-top: 1px solid var(--border); border-left: 0; }
  .tools { padding-right: 0; flex-wrap: wrap; }
  nav { flex-wrap: wrap; }
  .shortcuts { flex-wrap: wrap; }
}
</style>
